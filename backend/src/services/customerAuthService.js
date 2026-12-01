import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import argon2 from 'argon2';
import { db } from '../config/db.js';
import { env } from '../config/env.js';

const ACCESS_TTL_SECONDS = 900;
const REFRESH_TTL_MS = 14 * 86400000;
const hashToken = (token) => createHash('sha256').update(token).digest('hex');
const b64 = (value) => Buffer.from(value).toString('base64url');
const normalizePhone = (value) => String(value || '').replace(/\s+/g, '').trim();

function signAccessToken(customer) {
  if (!env.ACCESS_TOKEN_SECRET) throw new Error('ACCESS_TOKEN_SECRET is not configured.');
  const now = Math.floor(Date.now() / 1000);
  const head = b64(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const body = b64(JSON.stringify({ sub: String(customer.id), role: 'customer', iat: now, exp: now + ACCESS_TTL_SECONDS, iss: 'the-beauty-corner-api', aud: 'the-beauty-corner-customer' }));
  const input = head + '.' + body;
  return input + '.' + createHmac('sha256', env.ACCESS_TOKEN_SECRET).update(input).digest('base64url');
}

export function verifyCustomerAccessToken(token) {
  if (typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const input = parts[0] + '.' + parts[1];
  const expected = createHmac('sha256', env.ACCESS_TOKEN_SECRET ?? 'missing-secret').update(input).digest();
  const supplied = Buffer.from(parts[2], 'base64url');
  if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) return null;
  try {
    const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
    if (payload.iss !== 'the-beauty-corner-api' || payload.aud !== 'the-beauty-corner-customer' || payload.role !== 'customer' || !payload.sub || !payload.exp || payload.exp <= Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch { return null; }
}

export const getCustomerRefreshCookieOptions = () => ({
  httpOnly: true, secure: env.NODE_ENV === 'production', sameSite: env.COOKIE_SAME_SITE,
  path: '/api/v1/customer/auth', maxAge: REFRESH_TTL_MS,
});

async function createRefreshSession(customer, req, trx = db) {
  const token = randomBytes(48).toString('base64url');
  await trx('customer_refresh_tokens').insert({
    customer_id: customer.id, token_hash: hashToken(token), expires_at: new Date(Date.now() + REFRESH_TTL_MS),
    user_agent: req.get('user-agent')?.slice(0, 500) ?? null, ip_address: req.ip ?? null,
  });
  return token;
}

function safeCustomer(row) {
  return { id: row.id, fullName: row.full_name, email: row.email, phone: row.phone };
}

export async function registerCustomer({ fullName, phone, email, password }, req) {
  const normalizedPhone = normalizePhone(phone);
  return db.transaction(async (trx) => {
    const existing = await trx('customers').where({ phone: normalizedPhone }).forUpdate().first();
    if (existing?.password_hash) return { error: 'ACCOUNT_EXISTS' };
    const passwordHash = await argon2.hash(password, { type: argon2.argon2id });
    let row;
    if (existing) {
      [row] = await trx('customers').where({ id: existing.id }).update({
        full_name: fullName.trim(), email: email?.trim().toLowerCase() || existing.email,
        password_hash: passwordHash, updated_at: trx.fn.now(),
      }).returning('*');
    } else {
      [row] = await trx('customers').insert({
        full_name: fullName.trim(), phone: normalizedPhone,
        email: email?.trim().toLowerCase() || null, password_hash: passwordHash,
      }).returning('*');
    }
    const customer = safeCustomer(row);
    const refreshToken = await createRefreshSession(customer, req, trx);
    return { customer, accessToken: signAccessToken(customer), refreshToken };
  });
}

export async function authenticateCustomer(phone, password, req) {
  const customer = await db('customers').where({ phone: normalizePhone(phone) }).first();
  if (!customer?.password_hash) return null;
  const valid = await argon2.verify(customer.password_hash, password).catch(() => false);
  if (!valid) return null;
  const safe = safeCustomer(customer);
  const refreshToken = await createRefreshSession(safe, req);
  return { customer: safe, accessToken: signAccessToken(safe), refreshToken };
}

export async function rotateCustomerRefreshSession(token, req) {
  if (!token) return null;
  return db.transaction(async (trx) => {
    const current = await trx('customer_refresh_tokens').where({ token_hash: hashToken(token) })
      .whereNull('revoked_at').where('expires_at', '>', trx.fn.now()).forUpdate().first();
    if (!current) return null;
    const row = await trx('customers').where({ id: current.customer_id }).first();
    if (!row?.password_hash) return null;
    await trx('customer_refresh_tokens').where({ id: current.id }).update({ revoked_at: trx.fn.now() });
    const customer = safeCustomer(row);
    const refreshToken = await createRefreshSession(customer, req, trx);
    return { customer, accessToken: signAccessToken(customer), refreshToken };
  });
}

export async function revokeCustomerRefreshSession(token) {
  if (token) await db('customer_refresh_tokens').where({ token_hash: hashToken(token) }).whereNull('revoked_at').update({ revoked_at: db.fn.now() });
}
