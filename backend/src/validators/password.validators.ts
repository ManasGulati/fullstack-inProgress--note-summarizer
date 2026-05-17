import { z } from 'zod';

export const forgotSchema = z.object({ body: z.object({ email: z.string().email() }) });

export const resetSchema = z.object({ body: z.object({ email: z.string().email(), otp: z.string().min(6), newPassword: z.string().min(6) }) });
