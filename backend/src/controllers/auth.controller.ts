import { Request, Response } from 'express';
import { User } from '../models/User';
import { hashPassword, comparePassword } from '../services/password.service';
import { signJwt } from '../services/token.service';
import { ApiError } from '../utils/ApiError';
// OTP-based signup removed: no imports needed

export async function signup(req: Request, res: Response) {
  const { email, password } = req.body;
  const existing = await User.findOne({ email });
  if (existing) throw new ApiError(400, 'Email already in use');
  const passwordHash = await hashPassword(password);
  const user = await User.create({ email, passwordHash });
  const token = signJwt({ userId: user._id.toString() });
  res.json({ token });
}


export async function login(req: Request, res: Response) {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) throw new ApiError(401, 'Invalid credentials');
  const ok = await comparePassword(password, user.passwordHash);
  if (!ok) throw new ApiError(401, 'Invalid credentials');
  const token = signJwt({ userId: user._id.toString() });
  res.json({ token });
}
