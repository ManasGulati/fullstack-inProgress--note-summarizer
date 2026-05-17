import { Request, Response } from 'express';
import { Note } from '../models/Note';
import { recordActivity } from '../services/activity.service';
import { sanitize } from '../utils/sanitize';

export async function createNote(req: Request, res: Response) {
  const userId = req.userId!;
  const { title = '', content = '', categoryId } = req.body;
  const note = await Note.create({ userId, title: sanitize(title), content: sanitize(content), categoryId });
  recordActivity(userId, 'note_created', note._id.toString());
  res.json(note);
}

export async function getNotes(req: Request, res: Response) {
  const userId = req.userId!;
  const { q, categoryId, archived, sortBy } = req.query as any;
  const filter: any = { userId };
  if (archived === 'true') filter.archived = true;
  else if (archived === 'false') filter.archived = false;
  else filter.archived = false;
  if (categoryId) filter.categoryId = categoryId;
  if (q) filter.$or = [ { title: { $regex: q, $options: 'i' } }, { content: { $regex: q, $options: 'i' } } ];
  const sort: any = { updatedAt: -1 };
  if (sortBy === 'createdAt') sort.createdAt = -1;
  const notes = await Note.find(filter).sort(sort);
  res.json(notes);
}

export async function getNote(req: Request, res: Response) {
  const userId = req.userId!;
  const { id } = req.params;
  const note = await Note.findOne({ _id: id, userId });
  if (!note) return res.status(404).json({ error: 'Not found' });
  res.json(note);
}

export async function updateNote(req: Request, res: Response) {
  const userId = req.userId!;
  const { id } = req.params;
  const { title, content, categoryId, archived } = req.body;
  const note = await Note.findOneAndUpdate({ _id: id, userId }, { title: sanitize(title), content: sanitize(content), categoryId, archived }, { new: true });
  if (!note) return res.status(404).json({ error: 'Not found' });
  recordActivity(userId, 'note_updated', note._id.toString());
  res.json(note);
}

export async function deleteNote(req: Request, res: Response) {
  const userId = req.userId!;
  const { id } = req.params;
  const note = await Note.findOneAndDelete({ _id: id, userId });
  if (!note) return res.status(404).json({ error: 'Not found' });
  recordActivity(userId, 'note_deleted', id);
  res.json({ success: true });
}
