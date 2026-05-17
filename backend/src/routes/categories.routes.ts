import { Router } from 'express';
import { createCategory, listCategories, deleteCategory } from '../controllers/category.controller';
import { requireAuth } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { createCategorySchema } from '../validators/category.validators';

const router = Router();

router.use(requireAuth);
router.post('/', validate(createCategorySchema), createCategory);
router.get('/', listCategories);
router.delete('/:id', deleteCategory);

export default router;
