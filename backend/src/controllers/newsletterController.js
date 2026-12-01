import { db } from '../config/db.js';
import { asyncHandler } from '../middleware/errorHandler.js';

export const subscribe = asyncHandler(async (req, res) => {
  // Same answer whether or not the address already existed, so nobody can probe who subscribed.
  await db('newsletter_subscribers').insert({ email: req.body.email }).onConflict('email').ignore();
  res.status(201).json({ ok: true, message: 'Thank you for subscribing.' });
});
