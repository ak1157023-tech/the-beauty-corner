import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import health from './health.js';
import { categories, home, publicSettings } from '../controllers/catalogController.js';
import { subscribe } from '../controllers/newsletterController.js';
import { validateBody } from '../middleware/validate.js';
import { newsletterSchema } from '../validators/newsletter.js';

const router = Router();

const newsletterLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: { code: 'RATE_LIMITED', message: 'Too many attempts. Please try again later.' } },
});

router.use('/health', health);
router.get('/settings/public', publicSettings);
router.get('/catalog/categories', categories);
router.get('/catalog/home', home);
router.post('/newsletter', newsletterLimiter, validateBody(newsletterSchema), subscribe);

export default router;
