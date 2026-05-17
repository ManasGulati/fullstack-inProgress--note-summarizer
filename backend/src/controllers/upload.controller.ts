import { Request, Response } from 'express';
import multer from 'multer';
import pdf from 'pdf-parse';
import { Note } from '../models/Note';
import { AiOutput } from '../models/AiOutput';
import { callGemini } from '../providers/gemini.provider';
import { recordActivity } from '../services/activity.service';

const upload = multer({ storage: multer.memoryStorage() });

export const uploadPdfMiddleware = upload.single('file');

export async function uploadPdf(req: Request, res: Response) {
  const userId = req.userId!;
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  try {
    const data = await pdf(req.file.buffer as Buffer);
    const text = data.text || '';
    const title = (req.body.title as string) || (text.split('\n')[0] || 'Uploaded PDF');
    const note = await Note.create({ userId, title, content: text });

    // Optionally call AI provider immediately
    let aiResponse = null;
    try {
      aiResponse = await callGemini(`${note.title}\n\n${note.content}`);
      if (aiResponse && aiResponse.summary) {
        await AiOutput.create({ userId, noteId: note._id, summary: aiResponse.summary, action_items: aiResponse.action_items || [], suggested_title: aiResponse.suggested_title || '' });
        recordActivity(userId, 'ai_generated', note._id.toString());
      }
    } catch (_e) {
      // swallow AI errors but return note
    }

    recordActivity(userId, 'note_created', note._id.toString());
    return res.json({ note, ai: aiResponse });
  } catch (err: any) {
    console.error('Upload PDF error', err);
    return res.status(500).json({ error: 'Failed to process PDF' });
  }
}
