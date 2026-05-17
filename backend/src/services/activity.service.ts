import { Activity } from '../models/Activity';

export async function recordActivity(userId: string, type: string, noteId?: string, meta?: any) {
  try {
    await Activity.create({ userId, type, noteId, meta });
  } catch (e) {

    console.error('Failed to record activity', e);
  }
}
