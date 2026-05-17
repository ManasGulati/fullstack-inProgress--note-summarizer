import { Schema, model, Document, Types } from 'mongoose';

export interface IAiOutput extends Document {
  userId: Types.ObjectId;
  noteId: Types.ObjectId;
  summary: string;
  action_items: string[];
  suggested_title: string;
  createdAt: Date;
}

const AiOutputSchema = new Schema<IAiOutput>({
  userId: { type: Schema.Types.ObjectId, required: true, ref: 'User' },
  noteId: { type: Schema.Types.ObjectId, required: true, ref: 'Note' },
  summary: { type: String, required: true },
  action_items: [{ type: String }],
  suggested_title: { type: String }
}, { timestamps: { createdAt: true, updatedAt: false } });

export const AiOutput = model<IAiOutput>('AiOutput', AiOutputSchema);
