export async function up(knex) {
  await knex.schema.alterTable('orders', (t) => {
    t.text('coupon_code');
  });
}

export async function down(knex) {
  await knex.schema.alterTable('orders', (t) => {
    t.dropColumn('coupon_code');
  });
}
