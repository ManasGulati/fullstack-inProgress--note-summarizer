import { z } from 'zod';

export const createNoteSchema = z.object({ body: z.object({ title: z.string().optional(), content: z.string().optional(), categoryId: z.string().optional() }) });
