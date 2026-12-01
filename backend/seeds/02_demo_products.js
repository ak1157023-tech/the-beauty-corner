import { DEMO_PRODUCTS, buildVariants } from './data/demoProducts.js';
import { slugify } from './data/baseData.js';

/** DEMO DATA ONLY. Run `npm run seed:base` first. Never run this on a live store. */
export async function seed(knex) {
  const categories = await knex('categories').select('id', 'parent_id', 'slug');
  if (categories.length === 0) throw new Error('No categories found. Run "npm run seed:base" first.');

  await knex('products').whereRaw("'demo' = ANY(tags)").del(); // variants, images and stock cascade

  for (const p of DEMO_PRODUCTS) {
    const dept = categories.find((c) => c.parent_id === null && c.slug === p.dept);
    const sub = dept && categories.find((c) => c.parent_id === dept.id && c.slug === p.sub);
    if (!dept || !sub) throw new Error(`Category not found for ${p.name}`);

    const [product] = await knex('products')
      .insert({
        sku: p.sku,
        slug: slugify(p.name),
        name: p.name,
        description: p.description,
        category_id: dept.id,
        subcategory_id: sub.id,
        product_type: p.type,
        regular_price_minor: p.price,
        sale_price_minor: p.sale,
        status: 'active',
        is_featured: p.isFeatured,
        is_new_arrival: p.isNew,
        is_best_seller: p.isBest,
        sales_count: p.sales,
        tags: ['demo'],
      })
      .returning('id');

    const variants = buildVariants(p);
    const inserted = await knex('product_variants')
      .insert(
        variants.map((v) => ({
          product_id: product.id,
          sku: v.sku,
          attributes: JSON.stringify(v.attributes),
        })),
      )
      .returning(['id', 'sku']);

    await knex('inventory').insert(
      inserted.map((row) => ({
        variant_id: row.id,
        quantity_on_hand: variants.find((v) => v.sku === row.sku).stock,
      })),
    );
  }
}
