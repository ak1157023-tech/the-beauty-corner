import { Router } from 'express';
import { db } from '../config/db.js';

const router = Router();

router.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'the-beauty-corner-api', time: new Date().toISOString() });
});

// Open this URL after deployment to confirm the database connection works.
router.get('/db', async (req, res) => {
  try {
    await db.raw('select 1');
    res.json({ status: 'ok', database: 'connected' });
  } catch (err) {
    console.error('Database health check failed:', err.message);
    res.status(503).json({ status: 'error', database: 'unreachable' });
  }
});

export default router;
