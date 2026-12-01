import { IS_PREVIEW } from '../config/env.js';
import { apiPost } from './api.js';

export async function subscribeToNewsletter(email) {
  if (IS_PREVIEW) {
    throw new Error('Newsletter sign-up will work once the store backend is connected.');
  }
  return apiPost('/newsletter', { email });
}
