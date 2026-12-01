import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import health from './health.js';
import { categories, home, publicSettings } from '../controllers/catalogController.js';
import { subscribe } from '../controllers/newsletterController.js';
import { validateBody } from '../middleware/validate.js';
import { newsletterSchema } from '../validators/newsletter.js';
import { adminSetupSchema, adminLoginSchema } from '../validators/adminAuth.js';
import { adminSetupStatus, setupAdmin, loginAdmin, refreshAdmin, logoutAdmin, currentAdmin } from '../controllers/adminAuthController.js';
import { requireAdmin } from '../middleware/requireAdmin.js';
import { requireTrustedOrigin } from '../middleware/requireTrustedOrigin.js';

const router = Router();
const newsletterLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, limit: 10, standardHeaders: 'draft-7', legacyHeaders: false,
  message: { error: { code: 'RATE_LIMITED', message: 'Too many attempts. Please try again later.' } },
});
const adminAuthLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: 'draft-7', legacyHeaders: false,
  message: { error: { code: 'RATE_LIMITED', message: 'Too many sign-in attempts. Please try again later.' } },
});

router.use('/health', health);
router.get('/settings/public', publicSettings);
router.get('/catalog/categories', categories);
router.get('/catalog/home', home);
router.post('/newsletter', newsletterLimiter, validateBody(newsletterSchema), subscribe);

router.get('/admin/auth/setup-status', adminSetupStatus);
router.post('/admin/auth/setup', requireTrustedOrigin, adminAuthLimiter, validateBody(adminSetupSchema), setupAdmin);
router.post('/admin/auth/login', requireTrustedOrigin, adminAuthLimiter, validateBody(adminLoginSchema), loginAdmin);
router.post('/admin/auth/refresh', requireTrustedOrigin, adminAuthLimiter, refreshAdmin);
router.post('/admin/auth/logout', requireTrustedOrigin, logoutAdmin);
router.get('/admin/auth/me', requireAdmin, currentAdmin);

export default router;
