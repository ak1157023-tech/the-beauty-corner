import { asyncHandler, HttpError } from '../middleware/errorHandler.js';
import {
  authenticateAdmin,
  createFirstAdmin,
  createRefreshSession,
  getAccessToken,
  getRefreshCookieOptions,
  revokeRefreshSession,
  rotateRefreshSession,
} from '../services/adminAuthService.js';

const COOKIE_NAME = 'tbc_admin_refresh';

export const setupAdmin = asyncHandler(async (req, res) => {
  const result = await createFirstAdmin(req.body, req.get('x-admin-setup-token'));
  if (result.error === 'SETUP_UNAVAILABLE') throw new HttpError(503, 'SETUP_UNAVAILABLE', 'Admin setup is not enabled on the server.');
  if (result.error === 'INVALID_SETUP_TOKEN') throw new HttpError(403, 'INVALID_SETUP_TOKEN', 'The setup key is incorrect.');
  if (result.error === 'SETUP_ALREADY_COMPLETED') throw new HttpError(409, 'SETUP_ALREADY_COMPLETED', 'The first admin account has already been created.');
  const refreshToken = await createRefreshSession(result.admin, req);
  res.cookie(COOKIE_NAME, refreshToken, getRefreshCookieOptions());
  res.status(201).json({ admin: result.admin, accessToken: getAccessToken(result.admin), tokenType: 'Bearer', expiresIn: 900 });
});

export const loginAdmin = asyncHandler(async (req, res) => {
  const session = await authenticateAdmin(req.body.email, req.body.password, req);
  if (!session) throw new HttpError(401, 'INVALID_CREDENTIALS', 'Email or password is incorrect.');
  res.cookie(COOKIE_NAME, session.refreshToken, getRefreshCookieOptions());
  res.json({ admin: session.admin, accessToken: session.accessToken, tokenType: 'Bearer', expiresIn: 900 });
});

export const refreshAdmin = asyncHandler(async (req, res) => {
  const session = await rotateRefreshSession(req.cookies?.[COOKIE_NAME], req);
  if (!session) {
    res.clearCookie(COOKIE_NAME, getRefreshCookieOptions());
    throw new HttpError(401, 'SESSION_EXPIRED', 'Your session has expired. Please sign in again.');
  }
  res.cookie(COOKIE_NAME, session.refreshToken, getRefreshCookieOptions());
  res.json({ admin: session.admin, accessToken: session.accessToken, tokenType: 'Bearer', expiresIn: 900 });
});

export const logoutAdmin = asyncHandler(async (req, res) => {
  await revokeRefreshSession(req.cookies?.[COOKIE_NAME]);
  res.clearCookie(COOKIE_NAME, getRefreshCookieOptions());
  res.status(204).end();
});

export const currentAdmin = (req, res) => res.json({ admin: req.admin });
