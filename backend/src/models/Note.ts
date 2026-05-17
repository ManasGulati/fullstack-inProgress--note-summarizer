import { Schema, model, Document, Types } from 'mongoose';

export interface INote extends Document {
  userId: Types.ObjectId;
  title: string;
  content: string;
  categoryId?: Types.ObjectId;
  archived?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const NoteSchema = new Schema<INote>({
  userId: { type: Schema.Types.ObjectId, required: true, ref: 'User' },
  title: { type: String, default: '' },
  content: { type: String, default: '' },
  categoryId: { type: Schema.Types.ObjectId, ref: 'Category', required: false },
  archived: { type: Boolean, default: false }
}, { timestamps: true });

export const Note = model<INote>('Note', NoteSchema);
