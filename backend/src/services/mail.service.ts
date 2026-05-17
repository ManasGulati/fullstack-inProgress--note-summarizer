import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST || undefined,
  port: process.env.MAIL_PORT ? Number(process.env.MAIL_PORT) : undefined,
  auth: process.env.MAIL_USER
    ? { user: process.env.MAIL_USER, pass: process.env.MAIL_PASS }
    : undefined,
  secure: false
});

export async function sendOtpEmail(to: string, code: string) {
  if (!process.env.MAIL_HOST || !process.env.MAIL_USER) {

    console.log(`OTP for ${to}: ${code}`);
    return;
  }

  await transporter.sendMail({
    from: process.env.MAIL_USER,
    to,
    subject: 'Your password reset code',
    text: `Your OTP code is ${code}`
  });
}
