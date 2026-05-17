import { Router } from 'express';
import { createNote, getNotes, getNote, updateNote, deleteNote } from '../controllers/note.controller';
import { requireAuth } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { createNoteSchema } from '../validators/note.validators';
import { uploadPdfMiddleware, uploadPdf } from '../controllers/upload.controller';

const router = Router();

router.use(requireAuth);
router.post('/upload', uploadPdfMiddleware, uploadPdf);
router.post('/', validate(createNoteSchema), createNote);
router.get('/', getNotes);
router.get('/:id', getNote);
router.put('/:id', updateNote);
router.delete('/:id', deleteNote);

export default router;
