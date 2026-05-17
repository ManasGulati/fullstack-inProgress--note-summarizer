# Collaborative AI Notes Workspace

> A full-stack note-taking platform with JWT authentication, category management, AI-powered summarisation, PDF ingestion, and public shareable snapshots, built end-to-end with TypeScript, Node.js, React, and MongoDB.

---

## Table of Contents

1. [Overview](#overview)
2. [Tools and Technologies](#tools-and-technologies)
3. [Project Structure](#project-structure)
4. [Key Features](#key-features)
5. [How to Run This Project](#how-to-run-this-project)
6. [Sample Output](#sample-output)
7. [Results and Conclusion](#results-and-conclusion)
8. [Future Work](#future-work)
9. [Author and Contact](#author-and-contact)

---

## Overview

This workspace is a production-oriented, multi-phase full-stack application covering the complete lifecycle of a note-taking SaaS product, from user registration and JWT-secured sessions, through structured note and category management, to on-demand AI summarisation via a provider-abstracted LLM layer (OpenAI-compatible, with a built-in mock fallback). It includes PDF upload and auto-extraction, immutable public share links, a per-user activity dashboard, and hardening layers (rate limiting, input sanitisation, Helmet headers, Zod validation). The frontend is a single-page React + Vite application with full routing, 401 auto-redirect, and loading-state UX.

---

## Tools and Technologies

| Layer | Technology |
|---|---|
| **Backend runtime** | Node.js 18+ · Express 5 |
| **Language** | TypeScript (strict, full-stack) |
| **Database** | MongoDB · Mongoose ODM |
| **Auth** | JWT (jsonwebtoken) · bcrypt · OTP via Nodemailer |
| **Validation** | Zod schemas |
| **Security** | Helmet · express-rate-limit · custom sanitiser |
| **AI layer** | OpenAI Chat Completions API (provider-abstracted, mock fallback) |
| **PDF processing** | multer (memory storage) · pdf-parse |
| **Frontend** | React 19 · React Router v7 · Vite · TypeScript |
| **HTTP client** | Axios (frontend + backend) |
| **Dev tooling** | ts-node-dev · nodemon · smoke-test script |

---

## Project Structure

```
.
├── backend/
│   └── src/
│       ├── controllers/      # Route handlers (auth, notes, AI, share, dashboard, upload)
│       ├── middlewares/      # Auth guard, error handler, rate limiter, validator
│       ├── models/           # Mongoose schemas (User, Note, Category, AiOutput, SharedNote, Activity, Otp)
│       ├── providers/        # LLM provider abstraction (Gemini/OpenAI-compatible)
│       ├── routes/           # Express router definitions
│       ├── services/         # OTP, mail, token, password, activity services
│       ├── types/            # Express type augmentation
│       ├── utils/            # ApiError, sanitize, generateShareId
│       ├── app.ts            # Express app setup
│       └── server.ts         # Entry point
├── frontend/
│   └── src/
│       ├── app/              # App root + React Router config
│       ├── components/       # UploadPdf component
│       ├── lib/              # Axios API client (JWT interceptor)
│       ├── pages/            # Login, Signup, Notes, Categories, Dashboard, SharedView, ForgotPassword, ResetPassword
│       └── styles.css
├── scripts/
│   ├── smoke-test.js         # End-to-end API smoke test
│   └── cleanup-testdata.js   # Test data teardown
├── samples/
│   └── sample-ai-outputs/    # Sample JSON AI response
├── Docs/
│   └── demo.md               # Manual demo + QA walkthrough
├── package.json              # Root workspace + shared deps
└── .env.example
```

---

## Key Features

**Authentication & Security**
- Email/password signup and login with bcrypt hashing and JWT issuance
- OTP-based password reset flow with Nodemailer (console fallback when SMTP is absent)
- Rate-limited auth endpoints (20 req / 15 min window)
- Helmet security headers and CORS environment-aware configuration
- Zod-validated request bodies on all write routes
- HTML sanitisation on note content before persistence

**Notes & Categories**
- Full CRUD for notes with soft-archive support
- Full-text search (MongoDB `$regex`) across title and content
- Filter by category, archive status; sort by `updatedAt` or `createdAt`
- Category management scoped per user

**AI Summarisation**
- Per-note AI generation: summary, action items, and a suggested title
- Provider abstraction in `gemini.provider.ts` — swap to any OpenAI-compatible endpoint via env vars; built-in mock ensures zero-dependency local dev
- AI outputs persisted in `AiOutput` collection and retrievable independently
- PDF upload → text extraction -> auto AI summarisation in a single request

**PDF Ingestion**
- Multipart file upload via multer (in-memory, no disk writes)
- Text extraction with pdf-parse, note auto-created from content, AI run immediately

**Public Sharing**
- Immutable frozen snapshot of a note or its AI summary at a unique share ID
- Publicly accessible at `/shared/:shareId` with no auth requirement

**Dashboard & Activity**
- Per-user counts: total notes, categories, AI outputs
- 7-day rolling window: notes created, edits made
- Notes-per-category aggregation pipeline

---

## How to Run This Project

**Prerequisites:** Node.js 18+, MongoDB (local or Atlas URI)

**1. Clone and configure**

```bash
git clone <repo-url>
cd collaborative-ai-notes-workspace

cp backend/.env.example backend/.env
# Edit backend/.env — set MONGODB_URI, JWT_SECRET
# Optionally: OPENAI_API_KEY, OPENAI_MODEL, MAIL_* for real AI and email

cp frontend/.env.example frontend/.env
# Set VITE_API_URL=http://localhost:5000/api
```

**2. Install dependencies**

```bash
# From root (installs shared deps)
npm install

# Backend
cd backend && npm install

# Frontend
cd frontend && npm install
```

**3. Start servers**

```bash
# Terminal 1 — backend
cd backend && npm run dev

# Terminal 2 — frontend
cd frontend && npm run dev
```

Frontend runs at `http://localhost:5173`, backend at `http://localhost:5000`.

**4. Smoke test (optional)**

```bash
node scripts/smoke-test.js
```

> **AI provider:** The app works out of the box without an API key (mock mode). Set `OPENAI_API_KEY` in `backend/.env` to enable real summarisation.

> **OTP emails:** If SMTP is not configured, the backend prints the OTP to the console.

---

## Sample Output

Sample AI response format (`samples/sample-ai-outputs/sample1.json`):

```json
{
  "summary": "Meeting discussed Q3 targets and blockers...",
  "action_items": ["Schedule follow-up", "Update roadmap doc"],
  "suggested_title": "Q3 Planning — Action Items"
}
```

---

## Results and Conclusion

This project demonstrates end-to-end ownership of a feature-rich full-stack application: schema design, layered middleware, service abstractions, provider patterns, and a React SPA , all in TypeScript. The architecture separates concerns cleanly , making it straightforward to extend, swap the AI provider, or add a real mailer without touching unrelated code.

---

## Future Work

- Replace mock LLM provider with streaming Gemini / OpenAI responses
- Add collaborative real-time editing (WebSockets or CRDTs)
- Role-based access control and team workspaces
- Persistent frontend state management (Zustand / Redux Toolkit)
- Containerisation with Docker Compose for one-command local setup
- Unit and integration test suite (Vitest + Supertest)

---

## Author and Contact

Built and maintained as a personal full-stack project.

| | |
|---|---|
| **GitHub** | [ManasGulati](https://github.com/ManasGulati) |
| **Email** | manasgulati222@gmail.com |
| **LinkedIn** | [linkedin.com/in/manasgulatiryu](https://linkedin.com/in/manasgulatiryu) |

> Replace the placeholder links above with your actual details before publishing.
