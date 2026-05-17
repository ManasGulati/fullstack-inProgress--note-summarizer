import crypto from 'crypto';
import { Otp } from '../models/Otp';
import { hashPassword, comparePassword } from './password.service';

export async function createOtpForEmail(email: string) {
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  const hash = await hashPassword(code);
  const expiresAt = new Date(Date.now() + 1000 * 60 * 10); // 10 minutes
  await Otp.create({ email, otpHash: hash, expiresAt, used: false });
  return code;
}

export async function verifyOtp(email: string, code: string) {
  const otp = await Otp.findOne({ email, used: false }).sort({ createdAt: -1 });
  if (!otp) return false;
  const ok = await comparePassword(code, otp.otpHash);
  if (!ok) return false;
  otp.used = true;
  await otp.save();
  return true;
}
