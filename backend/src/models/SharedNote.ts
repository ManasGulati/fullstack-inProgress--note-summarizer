import { Schema, model, Document, Types } from 'mongoose';

export interface ISharedNote extends Document {
  shareId: string;
  title: string;
  content: string;
  createdAt: Date;
}

const SharedNoteSchema = new Schema<ISharedNote>({
  shareId: { type: String, required: true, unique: true },
  title: { type: String },
  content: { type: String },
  createdAt: { type: Date, default: () => new Date() }
});

export const SharedNote = model<ISharedNote>('SharedNote', SharedNoteSchema);
