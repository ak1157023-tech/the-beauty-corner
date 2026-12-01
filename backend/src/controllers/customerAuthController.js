import { asyncHandler, HttpError } from '../middleware/errorHandler.js';
import { db } from '../config/db.js';
import {
  authenticateCustomer, getCustomerRefreshCookieOptions, registerCustomer,
  revokeCustomerRefreshSession, rotateCustomerRefreshSession,
} from '../services/customerAuthService.js';

const COOKIE_NAME = 'tbc_customer_refresh';

export const register = asyncHandler(async (req, res) => {
  const result = await registerCustomer(req.body, req);
  if (result.error === 'ACCOUNT_EXISTS') throw new HttpError(409, 'ACCOUNT_EXISTS', 'An account already exists for this phone number. Please sign in.');
  res.cookie(COOKIE_NAME, result.refreshToken, getCustomerRefreshCookieOptions());
  res.status(201).json({ customer: result.customer, accessToken: result.accessToken, tokenType: 'Bearer', expiresIn: 900 });
});

export const login = asyncHandler(async (req, res) => {
  const session = await authenticateCustomer(req.body.phone, req.body.password, req);
  if (!session) throw new HttpError(401, 'INVALID_CREDENTIALS', 'Phone number or password is incorrect.');
  res.cookie(COOKIE_NAME, session.refreshToken, getCustomerRefreshCookieOptions());
  res.json({ customer: session.customer, accessToken: session.accessToken, tokenType: 'Bearer', expiresIn: 900 });
});

export const refresh = asyncHandler(async (req, res) => {
  const session = await rotateCustomerRefreshSession(req.cookies?.[COOKIE_NAME], req);
  if (!session) {
    res.clearCookie(COOKIE_NAME, getCustomerRefreshCookieOptions());
    throw new HttpError(401, 'SESSION_EXPIRED', 'Your session has expired. Please sign in again.');
  }
  res.cookie(COOKIE_NAME, session.refreshToken, getCustomerRefreshCookieOptions());
  res.json({ customer: session.customer, accessToken: session.accessToken, tokenType: 'Bearer', expiresIn: 900 });
});

export const logout = asyncHandler(async (req, res) => {
  await revokeCustomerRefreshSession(req.cookies?.[COOKIE_NAME]);
  res.clearCookie(COOKIE_NAME, getCustomerRefreshCookieOptions());
  res.status(204).end();
});

export const currentCustomer = (req, res) => res.json({ customer: req.customer });

export const customerOrders = asyncHandler(async (req, res) => {
  const orders = await db('orders').where({ customer_id: req.customer.id })
    .select('id', 'order_number', 'status', 'payment_method', 'payment_status', 'total_minor', 'created_at')
    .orderBy('created_at', 'desc').limit(50);
  res.json({ orders: orders.map((order) => ({
    id: order.id, orderNumber: order.order_number, status: order.status,
    paymentMethod: order.payment_method, paymentStatus: order.payment_status,
    total: order.total_minor / 100, createdAt: order.created_at,
  })) });
});
