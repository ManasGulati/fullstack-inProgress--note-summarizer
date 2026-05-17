import { Router } from 'express';
import { generateSummary } from '../controllers/ai.controller';
import { requireAuth } from '../middlewares/auth.middleware';

const router = Router();

router.post('/:id/generate-summary', requireAuth, generateSummary);

// Get latest AI output for a note
router.get('/:id/ai', requireAuth, async (req, res) => {
	const { id } = req.params;
	const userId = (req as any).userId;
	const { AiOutput } = await import('../models/AiOutput');
	const ai = await AiOutput.findOne({ noteId: id, userId }).sort({ createdAt: -1 });
	if (!ai) return res.status(404).json({ error: 'No AI output' });
	res.json({ summary: ai.summary, action_items: ai.action_items, suggested_title: ai.suggested_title, createdAt: ai.createdAt });
});

export default router;
