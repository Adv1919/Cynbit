import { Router } from 'express';
import { generatePath } from '../gemini.js';
import { savePath } from '../db/connection.js';

const router = Router();

router.post('/', async (req, res) => {
  const { skillLevel, track, hoursPerDay, goal, technologies } = req.body;

  // Validate required fields
  if (!skillLevel || !track || !hoursPerDay || !goal) {
    return res.status(400).json({
      error: 'Missing required fields: skillLevel, track, hoursPerDay, goal',
    });
  }

  const profile = { skillLevel, track, hoursPerDay, goal, technologies: technologies || '' };

  try {
    const path = await generatePath(profile);

    // Persist to DB (non-blocking — don't fail the response if DB errors)
    savePath(profile, path).then((saved) => {
      console.log(`Path saved with id=${saved.id} track=${track}`);
    }).catch((err) => {
      console.warn('DB save skipped:', err.message);
    });

    return res.json({ success: true, path });
  } catch (err) {
    console.error('Generation error:', err.message);
    return res.status(500).json({
      error: err.message || 'Failed to generate path. Ensure GEMINI_API_KEY is set.',
    });
  }
});

export default router;
