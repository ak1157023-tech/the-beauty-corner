import { db } from '../config/db.js';
import { verifyAccessToken } from '../services/adminAuthService.js';
import { asyncHandler, HttpError } from './errorHandler.js';

export const requireAdmin = asyncHandler(async (req, res, next) => {
  const header = req.get('authorization') ?? '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  const payload = verifyAccessToken(token);
  if (!payload) throw new HttpError(401, 'UNAUTHENTICATED', 'Please sign in to continue.');

  const admin = await db('admin_users')
    .where({ id: Number(payload.sub), is_active: true })
    .first('id', 'full_name', 'email', 'role');
  if (!admin) throw new HttpError(401, 'UNAUTHENTICATED', 'Your admin session is no longer active.');
  req.admin = admin;
  return next();
});

export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.admin || !roles.includes(req.admin.role)) {
      return next(new HttpError(403, 'FORBIDDEN', 'You do not have permission to perform this action.'));
    }
    return next();
  };
}
