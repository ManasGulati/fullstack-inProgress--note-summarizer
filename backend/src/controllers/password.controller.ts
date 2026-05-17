import { Request, Response } from 'express';
import { User } from '../models/User';
import { hashPassword } from '../services/password.service';
import { ApiError } from '../utils/ApiError';

export async function forgotPassword(req: Request, res: Response) {
  const { email } = req.body;
  const user = await User.findOne({ email });
  // Password reset via OTP has been removed. Respond generically for compatibility.
  res.json({ message: 'If an account exists, a reset link would be sent. Password reset via OTP is disabled.' });
}

export async function resetPassword(req: Request, res: Response) {
  throw new ApiError(410, 'Password reset via OTP is disabled');
}
