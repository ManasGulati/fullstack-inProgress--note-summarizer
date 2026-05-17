import { Request, Response } from 'express';
import { Note } from '../models/Note';
import { SharedNote } from '../models/SharedNote';
import { generateShareId } from '../utils/generateShareId';
import { ApiError } from '../utils/ApiError';
import { AiOutput } from '../models/AiOutput';
import { recordActivity } from '../services/activity.service';

export async function createShare(req: Request, res: Response) {
  const userId = req.userId!;
  const { id } = req.params;
  const note = await Note.findOne({ _id: id, userId });
  if (!note) throw new ApiError(404, 'Note not found');

  const shareId = generateShareId();

  const shared = await SharedNote.create({ shareId, title: note.title, content: note.content });
  recordActivity(userId, 'shared_created', note._id.toString());
  res.json({ shareId: shared.shareId, url: `/shared/${shared.shareId}` });
}

export async function createShareAi(req: Request, res: Response) {
  const userId = req.userId!;
  const { id } = req.params; // note id
  const ai = await AiOutput.findOne({ noteId: id, userId }).sort({ createdAt: -1 });
  if (!ai) throw new ApiError(404, 'No AI output for this note');

  const shareId = generateShareId();
  const shared = await SharedNote.create({ shareId, title: ai.suggested_title || 'AI Summary', content: ai.summary });
  recordActivity(userId, 'shared_ai_created', id);
  res.json({ shareId: shared.shareId, url: `/shared/${shared.shareId}` });
}

export async function getShared(req: Request, res: Response) {
  const { shareId } = req.params;
  const shared = await SharedNote.findOne({ shareId });
  if (!shared) return res.status(404).json({ error: 'Not found' });
  res.json({ title: shared.title, content: shared.content, createdAt: shared.createdAt });
}
