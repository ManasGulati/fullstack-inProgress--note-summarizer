import { Request, Response } from 'express';
import { Note } from '../models/Note';
import { Activity } from '../models/Activity';
import { AiOutput } from '../models/AiOutput';
import { Category } from '../models/Category';
import mongoose from 'mongoose';

export async function getDashboard(req: Request, res: Response) {
  const userId = req.userId!;

  const totalNotes = await Note.countDocuments({ userId });
  const totalCategories = await Category.countDocuments({ userId });
  const totalAi = await AiOutput.countDocuments({ userId });


  const since = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

  const notesCreated = await Note.countDocuments({ userId, createdAt: { $gte: since } });
  const noteEdits = await Activity.countDocuments({ userId, type: 'note_updated', createdAt: { $gte: since } });


  const categories = await Note.aggregate([
    { $match: { userId: new mongoose.Types.ObjectId(userId) } },
    { $group: { _id: '$categoryId', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 10 }
  ]);

  res.json({ totalNotes, totalCategories, totalAi, notesCreated, noteEdits, categories });
}
