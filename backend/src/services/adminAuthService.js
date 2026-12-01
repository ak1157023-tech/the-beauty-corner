import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import argon2 from 'argon2';
import { db } from '../config/db.js';
import { env } from '../config/env.js';

const ACCESS_TTL_SECONDS = 900;
const REFRESH_TTL_MS = 14 * 86400000;
const hashToken = (token) => createHash('sha256').update(token).digest('hex');
const b64 = (value) => Buffer.from(value).toString('base64url');

function signAccessToken(admin) {
  if (!env.ACCESS_TOKEN_SECRET) throw new Error('ACCESS_TOKEN_SECRET is not configured.');
  const now = Math.floor(Date.now() / 1000);
  const head = b64(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const body = b64(JSON.stringify({ sub: String(admin.id), role: admin.role, iat: now, exp: now + ACCESS_TTL_SECONDS, iss: 'the-beauty-corner-api', aud: 'the-beauty-corner-admin' }));
  const input = head + '.' + body;
  return input + '.' + createHmac('sha256', env.ACCESS_TOKEN_SECRET).update(input).digest('base64url');
}
export const getAccessToken = signAccessToken;

export function verifyAccessToken(token) {
  if (typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const input = parts[0] + '.' + parts[1];
  const expected = createHmac('sha256', env.ACCESS_TOKEN_SECRET ?? 'missing-secret').update(input).digest();
  const supplied = Buffer.from(parts[2], 'base64url');
  if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) return null;
  try {
    const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
    const now = Math.floor(Date.now() / 1000);
    if (payload.iss !== 'the-beauty-corner-api' || payload.aud !== 'the-beauty-corner-admin' || !payload.sub || !payload.exp || payload.exp <= now) return null;
    return payload;
  } catch { return null; }
}

export const getRefreshCookieOptions = () => ({
  httpOnly: true, secure: env.NODE_ENV === 'production', sameSite: env.COOKIE_SAME_SITE,
  path: '/api/v1/admin/auth', maxAge: REFRESH_TTL_MS,
});

export async function createRefreshSession(admin, req, trx = db) {
  const token = randomBytes(48).toString('base64url');
  await trx('admin_refresh_tokens').insert({
    admin_user_id: admin.id, token_hash: hashToken(token), expires_at: new Date(Date.now() + REFRESH_TTL_MS),
    user_agent: req.get('user-agent')?.slice(0, 500) ?? null, ip_address: req.ip ?? null,
  });
  return token;
}

export async function createFirstAdmin({ fullName, email, password }, setupToken) {
  const configured = env.ADMIN_SETUP_TOKEN;
  if (!configured || !setupToken) return { error: 'SETUP_UNAVAILABLE' };
  const expected = Buffer.from(configured), supplied = Buffer.from(setupToken);
  if (expected.length !== supplied.length || !timingSafeEqual(expected, supplied)) return { error: 'INVALID_SETUP_TOKEN' };
  return db.transaction(async (trx) => {
    await trx.raw('SELECT pg_advisory_xact_lock(?)', [721903114]);
    const existing = await trx('admin_users').count({ total: '*' }).first();
    if (Number(existing.total) > 0) return { error: 'SETUP_ALREADY_COMPLETED' };
    const passwordHash = await argon2.hash(password, { type: argon2.argon2id });
    const [admin] = await trx('admin_users').insert({
      full_name: fullName.trim(), email: email.toLowerCase().trim(), password_hash: passwordHash, role: 'owner',
    }).returning(['id', 'full_name', 'email', 'role', 'is_active']);
    await trx('admin_audit_logs').insert({ admin_user_id: admin.id, action: 'admin.initial_setup', metadata: JSON.stringify({ email: admin.email }) });
    return { admin };
  });
}

export async function authenticateAdmin(email, password, req) {
  const admin = await db('admin_users').where({ email: email.toLowerCase().trim() }).first();
  if (!admin || !admin.is_active) return null;
  const valid = await argon2.verify(admin.password_hash, password).catch(() => false);
  if (!valid) return null;
  await db('admin_users').where({ id: admin.id }).update({ last_login_at: db.fn.now(), updated_at: db.fn.now() });
  const safeAdmin = { id: admin.id, full_name: admin.full_name, email: admin.email, role: admin.role };
  const refreshToken = await createRefreshSession(safeAdmin, req);
  await db('admin_audit_logs').insert({ admin_user_id: admin.id, action: 'admin.login', ip_address: req.ip ?? null, metadata: JSON.stringify({}) });
  return { admin: safeAdmin, accessToken: signAccessToken(safeAdmin), refreshToken };
}

export async function rotateRefreshSession(token, req) {
  if (!token) return null;
  return db.transaction(async (trx) => {
    const current = await trx('admin_refresh_tokens').where({ token_hash: hashToken(token) })
      .whereNull('revoked_at').where('expires_at', '>', trx.fn.now()).forUpdate().first();
    if (!current) return null;
    const admin = await trx('admin_users').where({ id: current.admin_user_id, is_active: true }).first();
    if (!admin) return null;
    await trx('admin_refresh_tokens').where({ id: current.id }).update({ revoked_at: trx.fn.now() });
    const safeAdmin = { id: admin.id, full_name: admin.full_name, email: admin.email, role: admin.role };
    const refreshToken = await createRefreshSession(safeAdmin, req, trx);
    return { admin: safeAdmin, accessToken: signAccessToken(safeAdmin), refreshToken };
  });
}

export async function revokeRefreshSession(token) {
  if (token) await db('admin_refresh_tokens').where({ token_hash: hashToken(token) }).whereNull('revoked_at').update({ revoked_at: db.fn.now() });
}
