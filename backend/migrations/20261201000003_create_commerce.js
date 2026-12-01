export async function up(knex) {
  await knex.schema.createTable('customers', (t) => {
    t.increments('id').primary();
    t.text('full_name').notNullable();
    t.text('email');
    t.text('phone').notNullable();
    t.timestamp('created_at', { useTz: true }).notNullable().defaultTo(knex.fn.now());
    t.timestamp('updated_at', { useTz: true }).notNullable().defaultTo(knex.fn.now());
    t.index('phone');
  });
  await knex.schema.createTable('orders', (t) => {
    t.increments('id').primary();
    t.text('order_number').notNullable().unique();
    t.integer('customer_id').references('id').inTable('customers').onDelete('SET NULL');
    t.text('customer_name').notNullable();
    t.text('customer_email');
    t.text('customer_phone').notNullable();
    t.text('shipping_address').notNullable();
    t.text('shipping_city').notNullable();
    t.text('shipping_area');
    t.text('customer_note');
    t.text('payment_method').notNullable();
    t.text('payment_status').notNullable().defaultTo('pending');
    t.text('status').notNullable().defaultTo('pending');
    t.integer('subtotal_minor').notNullable();
    t.integer('delivery_fee_minor').notNullable().defaultTo(0);
    t.integer('discount_minor').notNullable().defaultTo(0);
    t.integer('total_minor').notNullable();
    t.text('currency').notNullable().defaultTo('BDT');
    t.jsonb('items_snapshot').notNullable();
    t.timestamps(true, true);
    t.index(['status', 'created_at']);
    t.index('customer_phone');
  });
  await knex.schema.createTable('order_status_history', (t) => {
    t.increments('id').primary();
    t.integer('order_id').notNullable().references('id').inTable('orders').onDelete('CASCADE');
    t.text('status').notNullable();
    t.integer('changed_by').references('id').inTable('admin_users').onDelete('SET NULL');
    t.text('note');
    t.timestamp('created_at', { useTz: true }).notNullable().defaultTo(knex.fn.now());
  });
  await knex.schema.createTable('coupons', (t) => {
    t.increments('id').primary();
    t.text('code').notNullable().unique();
    t.text('discount_type').notNullable();
    t.integer('discount_value').notNullable();
    t.integer('min_order_minor').notNullable().defaultTo(0);
    t.integer('max_discount_minor');
    t.integer('usage_limit');
    t.integer('used_count').notNullable().defaultTo(0);
    t.timestamp('starts_at', { useTz: true });
    t.timestamp('expires_at', { useTz: true });
    t.boolean('is_active').notNullable().defaultTo(true);
    t.timestamps(true, true);
  });
  await knex.raw("ALTER TABLE coupons ADD CONSTRAINT coupons_discount_type_chk CHECK (discount_type IN ('percentage','fixed'))");
  await knex.schema.createTable('product_reviews', (t) => {
    t.increments('id').primary();
    t.integer('product_id').notNullable().references('id').inTable('products').onDelete('CASCADE');
    t.text('customer_name').notNullable();
    t.integer('rating').notNullable();
    t.text('review_text');
    t.text('status').notNullable().defaultTo('pending');
    t.timestamp('created_at').notNullable().defaultTo(knex.fn.now());
    t.timestamp('updated_at', { useTz: true }).notNullable().defaultTo(knex.fn.now());
  });
  await knex.raw("ALTER TABLE product_reviews ADD CONSTRAINT product_reviews_rating_chk CHECK (rating BETWEEN 1 AND 5), ADD CONSTRAINT product_reviews_status_chk CHECK (status IN ('pending','approved','rejected'))");
}
export async function down(knex) {
  await knex.schema.dropTableIfExists('product_reviews');
  await knex.schema.dropTableIfExists('coupons');
  await knex.schema.dropTableIfExists('order_status_history');
  await knex.schema.dropTableIfExists('orders');
  await knex.schema.dropTableIfExists('customers');
}
