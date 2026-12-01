export async function up(knex) {
  await knex.schema.alterTable('customers', (t) => {
    t.text('password_hash');
  });
  await knex.raw('CREATE UNIQUE INDEX customers_phone_unique_idx ON customers(phone)');
  await knex.schema.createTable('customer_refresh_tokens', (t) => {
    t.increments('id').primary();
    t.integer('customer_id').notNullable().references('id').inTable('customers').onDelete('CASCADE');
    t.text('token_hash').notNullable().unique();
    t.timestamp('expires_at', { useTz: true }).notNullable();
    t.timestamp('revoked_at', { useTz: true });
    t.text('user_agent');
    t.text('ip_address');
    t.timestamp('created_at', { useTz: true }).notNullable().defaultTo(knex.fn.now());
    t.index(['customer_id', 'expires_at']);
  });
}

export async function down(knex) {
  await knex.schema.dropTableIfExists('customer_refresh_tokens');
  await knex.raw('DROP INDEX IF EXISTS customers_phone_unique_idx');
  await knex.schema.alterTable('customers', (t) => { t.dropColumn('password_hash'); });
}
