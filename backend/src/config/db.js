import knex from 'knex';
import { env } from './env.js';

// Knex only connects when the first query runs, so importing this is safe in tests.
export const db = knex({
  client: 'pg',
  connection: env.DATABASE_URL,
  pool: { min: 0, max: 5 },
});
