import { Schema, model, Document, Types } from 'mongoose';

export interface IActivity extends Document {
  userId: Types.ObjectId;
  type: string;
  noteId?: Types.ObjectId;
  meta?: any;
  createdAt: Date;
}

const ActivitySchema = new Schema<IActivity>({
  userId: { type: Schema.Types.ObjectId, required: true, ref: 'User' },
  type: { type: String, required: true },
  noteId: { type: Schema.Types.ObjectId, ref: 'Note' },
  meta: { type: Schema.Types.Mixed }
}, { timestamps: { createdAt: true, updatedAt: false } });

export const Activity = model<IActivity>('Activity', ActivitySchema);
