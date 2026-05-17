import { Router } from 'express';
import { forgotPassword, resetPassword } from '../controllers/password.controller';
import { validate } from '../middlewares/validate.middleware';
import { forgotSchema, resetSchema } from '../validators/password.validators';
import { authLimiter } from '../middlewares/rateLimit.middleware';

const router = Router();

router.post('/forgot', authLimiter, validate(forgotSchema), forgotPassword);
router.post('/reset', authLimiter, validate(resetSchema), resetPassword);

export default router;
