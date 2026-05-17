# Demo Guide

This document describes a short demo flow and QA steps to verify the application works locally.

Prerequisites

- Node.js 18+ installed
- MongoDB running locally or accessible via `MONGODB_URI`

Start servers

1. Start backend

```powershell
cd backend
npm install
cp .env.example .env
# edit .env to set MONGODB_URI and JWT_SECRET
npm run dev
```

2. Start frontend

```powershell
cd frontend
npm install
npm run dev
```

Quick demo flow (manual)

- Open the frontend in your browser (usually http://localhost:5173)
- Sign up with an email and password
- Create categories, create a note, edit content
- Use "Generate AI" to request AI output (mock provider by default)
- Click "Share" to create a public snapshot and open `/shared/:shareId`
- Visit Dashboard to view metrics


Demo tips

- If OTP emails are needed for password reset, the backend prints the OTP to the console when SMTP is not configured.
- Replace the mocked Gemini provider (`backend/src/providers/gemini.provider.ts`) with a real implementation and set the API key in `.env` to demonstrate real AI outputs.
