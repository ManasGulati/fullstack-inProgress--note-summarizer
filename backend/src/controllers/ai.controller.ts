import { Request, Response } from 'express';
import { Note } from '../models/Note';
import { AiOutput } from '../models/AiOutput';
import { callGemini } from '../providers/gemini.provider';
import { ApiError } from '../utils/ApiError';
import { recordActivity } from '../services/activity.service';

export async function generateSummary(req: Request, res: Response) {
  const userId = req.userId!;
  const { id } = req.params;
  const note = await Note.findOne({ _id: id, userId });
  if (!note) throw new ApiError(404, 'Note not found');

  // Call Gemini (provider isolated)
  const text = `${note.title}\n\n${note.content}`;
  const aiResponse = await callGemini(text);
  if (!aiResponse || !aiResponse.summary) throw new ApiError(502, 'AI generation failed');

  const aiOutput = await AiOutput.create({ userId, noteId: note._id, summary: aiResponse.summary, action_items: aiResponse.action_items || [], suggested_title: aiResponse.suggested_title || '' });
  recordActivity(userId, 'ai_generated', note._id.toString());

  res.json({ summary: aiOutput.summary, action_items: aiOutput.action_items, suggested_title: aiOutput.suggested_title });
}
