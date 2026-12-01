import { CATEGORY_TREE, DEFAULT_SETTINGS, slugify } from './data/baseData.js';

/**
 * Safe to run on a live store: it only ADDS missing categories and settings
 * and never overwrites anything you have already changed.
 */
export async function seed(knex) {
  for (const [index, dept] of CATEGORY_TREE.entries()) {
    let row = await knex('categories').whereNull('parent_id').andWhere({ slug: dept.slug }).first('id');
    if (!row) {
      [row] = await knex('categories')
        .insert({ name: dept.name, slug: dept.slug, description: dept.description, sort_order: index + 1 })
        .returning('id');
    }
    for (const [childIndex, childName] of dept.children.entries()) {
      const slug = slugify(childName);
      const exists = await knex('categories').where({ parent_id: row.id, slug }).first('id');
      if (!exists) {
        await knex('categories').insert({ parent_id: row.id, name: childName, slug, sort_order: childIndex + 1 });
      }
    }
  }

  for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
    await knex('store_settings')
      .insert({ key, value: JSON.stringify(value), is_public: true })
      .onConflict('key')
      .ignore();
  }
}
