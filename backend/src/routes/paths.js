import { Router } from 'express';
import { getRecentPaths } from '../db/connection.js';

const router = Router();

// GET /api/paths — fetch recent generated paths (for transparency/stats)
router.get('/', async (req, res) => {
  try {
    const paths = await getRecentPaths(20);
    res.json({ success: true, count: paths.length, paths });
  } catch (err) {
    console.error('Fetch paths error:', err.message);
    res.status(500).json({ error: 'Failed to fetch paths' });
  }
});

export default router;
