import { Router } from 'express';
import { signup, login } from '../controllers/auth.controller';
import { validate } from '../middlewares/validate.middleware';
import { signupSchema, loginSchema } from '../validators/auth.validators';
import { authLimiter } from '../middlewares/rateLimit.middleware';
// import { sendSignupOtp, verifySignupOtp } from '../controllers/auth.controller';

const router = Router();

router.post('/signup', authLimiter, validate(signupSchema), signup);
router.post('/login', authLimiter, validate(loginSchema), login);
// OTP signup endpoints removed
// router.post('/signup-send-otp', authLimiter, sendSignupOtp);
// router.post('/signup-verify', authLimiter, verifySignupOtp);

export default router;
