import { db } from '../config/db.js';
import { verifyCustomerAccessToken } from '../services/customerAuthService.js';
import { asyncHandler, HttpError } from './errorHandler.js';

export const requireCustomer = asyncHandler(async (req, res, next) => {
  const header = req.get('authorization') ?? '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  const payload = verifyCustomerAccessToken(token);
  if (!payload) throw new HttpError(401, 'UNAUTHENTICATED', 'Please sign in to continue.');
  const customer = await db('customers').where({ id: Number(payload.sub) }).first('id', 'full_name', 'email', 'phone');
  if (!customer) throw new HttpError(401, 'UNAUTHENTICATED', 'Your customer account is no longer active.');
  req.customer = { id: customer.id, fullName: customer.full_name, email: customer.email, phone: customer.phone };
  return next();
});
