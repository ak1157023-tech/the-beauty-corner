/**
 * Phase 2 foundation: categories, products, variants, inventory, images,
 * public store settings and newsletter subscribers.
 *
 * Money is stored as whole numbers in the smallest unit (paisa for BDT):
 * 1,290 taka is saved as 129000. This avoids rounding errors.
 */
export async function up(knex) {
  await knex.schema.createTable('categories', (t) => {
    t.increments('id');
    t.integer('parent_id').references('id').inTable('categories').onDelete('RESTRICT');
    t.text('name').notNullable();
    t.text('slug').notNullable();
    t.text('description');
    t.text('image_url');
    t.integer('sort_order').notNullable().defaultTo(0);
    t.boolean('is_active').notNullable().defaultTo(true);
    t.timestamps(true, true);
    t.index('parent_id');
  });
  // "Shirts" exists under both Men and Women, so slugs are unique per parent.
  await knex.raw('CREATE UNIQUE INDEX categories_root_slug_uq ON categories (slug) WHERE parent_id IS NULL');
  await knex.raw(
    'CREATE UNIQUE INDEX categories_child_slug_uq ON categories (parent_id, slug) WHERE parent_id IS NOT NULL',
  );

  await knex.schema.createTable('products', (t) => {
    t.increments('id');
    t.text('sku').notNullable().unique();
    t.text('slug').notNullable().unique();
    t.text('name').notNullable();
    t.text('description');
    t.integer('category_id').notNullable().references('id').inTable('categories').onDelete('RESTRICT');
    t.integer('subcategory_id').references('id').inTable('categories').onDelete('RESTRICT');
    t.text('product_type').notNullable().defaultTo('clothing');
    t.text('brand');
    t.integer('regular_price_minor').notNullable();
    t.integer('sale_price_minor');
    t.text('currency').notNullable().defaultTo('BDT');
    t.text('status').notNullable().defaultTo('draft');
    t.boolean('is_featured').notNullable().defaultTo(false);
    t.boolean('is_new_arrival').notNullable().defaultTo(false);
    t.boolean('is_best_seller').notNullable().defaultTo(false);
    t.specificType('tags', 'text[]').notNullable().defaultTo('{}');
    t.text('seo_title');
    t.text('seo_description');
    t.integer('sales_count').notNullable().defaultTo(0);
    t.timestamps(true, true);
    t.index('category_id');
    t.index('subcategory_id');
    t.index('status');
  });
  await knex.raw(`ALTER TABLE products
    ADD CONSTRAINT products_regular_price_chk CHECK (regular_price_minor >= 0),
    ADD CONSTRAINT products_sale_price_chk CHECK (sale_price_minor IS NULL OR (sale_price_minor >= 0 AND sale_price_minor < regular_price_minor)),
    ADD CONSTRAINT products_status_chk CHECK (status IN ('draft', 'active', 'archived')),
    ADD CONSTRAINT products_type_chk CHECK (product_type IN ('clothing', 'cosmetics', 'jewellery', 'accessory', 'other'))`);
  await knex.raw(`CREATE INDEX products_new_idx ON products (created_at DESC) WHERE status = 'active' AND is_new_arrival`);
  await knex.raw(`CREATE INDEX products_best_idx ON products (sales_count DESC) WHERE status = 'active' AND is_best_seller`);
  await knex.raw(`CREATE INDEX products_featured_idx ON products (created_at DESC) WHERE status = 'active' AND is_featured`);
  await knex.raw('CREATE INDEX products_tags_idx ON products USING GIN (tags)');

  await knex.schema.createTable('product_images', (t) => {
    t.increments('id');
    t.integer('product_id').notNullable().references('id').inTable('products').onDelete('CASCADE');
    t.text('url').notNullable();
    t.text('alt');
    t.text('cloudinary_public_id');
    t.integer('sort_order').notNullable().defaultTo(0);
    t.timestamps(true, true);
    t.index(['product_id', 'sort_order']);
  });

  await knex.schema.createTable('product_variants', (t) => {
    t.increments('id');
    t.integer('product_id').notNullable().references('id').inTable('products').onDelete('CASCADE');
    t.text('sku').notNullable().unique();
    // Flexible options: {"size": "M", "color": "Black", "colorHex": "#111111"} or {"shade": "Rose"}
    t.jsonb('attributes').notNullable().defaultTo('{}');
    t.integer('price_override_minor');
    t.boolean('is_active').notNullable().defaultTo(true);
    t.timestamps(true, true);
    t.index('product_id');
  });
  await knex.raw('CREATE INDEX product_variants_attributes_idx ON product_variants USING GIN (attributes)');

  await knex.schema.createTable('inventory', (t) => {
    t.integer('variant_id').primary().references('id').inTable('product_variants').onDelete('CASCADE');
    t.integer('quantity_on_hand').notNullable().defaultTo(0);
    t.integer('reserved').notNullable().defaultTo(0);
    t.integer('low_stock_threshold').notNullable().defaultTo(5);
    t.timestamp('updated_at').notNullable().defaultTo(knex.fn.now());
  });
  await knex.raw(`ALTER TABLE inventory
    ADD CONSTRAINT inventory_on_hand_chk CHECK (quantity_on_hand >= 0),
    ADD CONSTRAINT inventory_reserved_chk CHECK (reserved >= 0)`);

  await knex.schema.createTable('store_settings', (t) => {
    t.text('key').primary();
    t.jsonb('value').notNullable();
    t.boolean('is_public').notNullable().defaultTo(false);
    t.timestamp('updated_at').notNullable().defaultTo(knex.fn.now());
  });

  await knex.schema.createTable('newsletter_subscribers', (t) => {
    t.increments('id');
    t.text('email').notNullable().unique();
    t.timestamp('created_at').notNullable().defaultTo(knex.fn.now());
  });
}

export async function down(knex) {
  await knex.schema.dropTableIfExists('newsletter_subscribers');
  await knex.schema.dropTableIfExists('store_settings');
  await knex.schema.dropTableIfExists('inventory');
  await knex.schema.dropTableIfExists('product_variants');
  await knex.schema.dropTableIfExists('product_images');
  await knex.schema.dropTableIfExists('products');
  await knex.schema.dropTableIfExists('categories');
}
