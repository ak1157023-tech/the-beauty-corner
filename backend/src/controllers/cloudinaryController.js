import crypto from 'node:crypto';
import { env } from '../config/env.js';
import { asyncHandler, HttpError } from '../middleware/errorHandler.js';

export const cloudinaryUploadSignature = asyncHandler(async (_req, res) => {
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = env;
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    throw new HttpError(503, 'IMAGE_STORAGE_NOT_CONFIGURED', 'Image storage is not configured yet. Add Cloudinary credentials to the backend environment.');
  }
  const timestamp = Math.floor(Date.now() / 1000);
  const folderName = ['homepage', 'categories'].includes(_req.body?.folder) ? _req.body.folder : 'products';
  const folder = `the-beauty-corner/${folderName}`;
  const params = { folder, timestamp };
  const toSign = Object.keys(params).sort().map((key) => key + '=' + params[key]).join('&');
  const signature = crypto.createHash('sha1').update(toSign + CLOUDINARY_API_SECRET).digest('hex');
  res.json({ cloudName: CLOUDINARY_CLOUD_NAME, apiKey: CLOUDINARY_API_KEY, timestamp, folder, signature });
});
