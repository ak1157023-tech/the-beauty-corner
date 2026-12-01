export async function up(knex) {
  await knex.schema.createTable('admin_users', (t) => {
    t.increments('id').primary();
    t.text('full_name').notNullable();
    t.text('email').notNullable().unique();
    t.text('password_hash').notNullable();
    t.text('role').notNullable().defaultTo('owner');
    t.boolean('is_active').notNullable().defaultTo(true);
    t.timestamp('last_login_at');
    t.timestamps(true, true);
  });
  await knex.raw("ALTER TABLE admin_users ADD CONSTRAINT admin_users_role_chk CHECK (role IN ('owner', 'admin', 'manager'))");

  await knex.schema.createTable('admin_refresh_tokens', (t) => {
    t.increments('id').primary();
    t.integer('admin_user_id').notNullable().references('id').inTable('admin_users').onDelete('CASCADE');
    t.text('token_hash').notNullable().unique();
    t.timestamp('expires_at').notNullable();
    t.timestamp('revoked_at');
    t.text('user_agent');
    t.text('ip_address');
    t.timestamp('created_at').notNullable().defaultTo(knex.fn.now());
    t.index(['admin_user_id', 'expires_at']);
  });

  await knex.schema.createTable('admin_audit_logs', (t) => {
    t.increments('id').primary();
    t.integer('admin_user_id').references('id').inTable('admin_users').onDelete('SET NULL');
    t.text('action').notNullable();
    t.text('ip_address');
    t.jsonb('metadata').notNullable().defaultTo('{}');
    t.timestamp('created_at').notNullable().defaultTo(knex.fn.now());
    t.index(['admin_user_id', 'created_at']);
  });
}

export async function down(knex) {
  await knex.schema.dropTableIfExists('admin_audit_logs');
  await knex.schema.dropTableIfExists('admin_refresh_tokens');
  await knex.schema.dropTableIfExists('admin_users');
}
