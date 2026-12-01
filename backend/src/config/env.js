import 'dotenv/config';
import { z } from 'zod';

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(4000),
  DATABASE_URL: z.string().min(1).optional(),
  CORS_ORIGINS: z.string().default('http://localhost:5173'),
  ACCESS_TOKEN_SECRET: z.string().min(32).optional(),
  ADMIN_SETUP_ENABLED: z.enum(['true', 'false']).default('false'),
  ADMIN_SETUP_TOKEN: z.string().min(32).optional(),
  COOKIE_SAME_SITE: z.enum(['strict', 'lax', 'none']).default('lax'),
  CLOUDINARY_CLOUD_NAME: z.string().optional(),
  CLOUDINARY_API_KEY: z.string().optional(),
  CLOUDINARY_API_SECRET: z.string().optional(),
});
const parsed = schema.safeParse(process.env);
if (!parsed.success) {
  console.error('Invalid environment configuration:', parsed.error.flatten().fieldErrors);
  process.exit(1);
}
if (parsed.data.NODE_ENV === 'production') {
  const missing = [];
  if (!parsed.data.DATABASE_URL) missing.push('DATABASE_URL');
  if (!parsed.data.ACCESS_TOKEN_SECRET) missing.push('ACCESS_TOKEN_SECRET');
  if (parsed.data.ADMIN_SETUP_ENABLED === 'true' && !parsed.data.ADMIN_SETUP_TOKEN) missing.push('ADMIN_SETUP_TOKEN');
  if (missing.length) {
    console.error('Missing production environment variables:', missing.join(', '));
    process.exit(1);
  }
}
export const env = {
  ...parsed.data,
  ADMIN_SETUP_ENABLED: parsed.data.ADMIN_SETUP_ENABLED === 'true',
  corsOrigins: parsed.data.CORS_ORIGINS.split(',').map((origin) => origin.trim().replace(/\/$/, '')).filter(Boolean),
};
