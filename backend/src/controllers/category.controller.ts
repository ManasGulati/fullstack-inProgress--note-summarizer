import { Request, Response } from 'express';
import { Category } from '../models/Category';
import { recordActivity } from '../services/activity.service';
import { sanitize } from '../utils/sanitize';

export async function createCategory(req: Request, res: Response) {
  const userId = req.userId!;
  const { name } = req.body;
  const cat = await Category.create({ userId, name: sanitize(name) });
  recordActivity(userId, 'category_created');
  res.json(cat);
}

export async function listCategories(req: Request, res: Response) {
  const userId = req.userId!;
  const cats = await Category.find({ userId }).sort({ createdAt: -1 });
  res.json(cats);
}

export async function deleteCategory(req: Request, res: Response) {
  const userId = req.userId!;
  const { id } = req.params;
  const cat = await Category.findOneAndDelete({ _id: id, userId });
  if (!cat) return res.status(404).json({ error: 'Not found' });
  res.json({ success: true });
}
