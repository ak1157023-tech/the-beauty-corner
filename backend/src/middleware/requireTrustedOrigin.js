import { env } from '../config/env.js';
import { HttpError } from './errorHandler.js';

export function requireTrustedOrigin(req, res, next) {
  const origin = req.get('origin');
  if (origin && !env.corsOrigins.includes(origin.replace(/\/$/, ''))) {
    return next(new HttpError(403, 'UNTRUSTED_ORIGIN', 'This request origin is not allowed.'));
  }
  return next();
}
