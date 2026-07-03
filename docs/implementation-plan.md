# PraSouls Website — Implementation Plan

## Context
Academic project (CET333 Product Development) for "PraSouls" (Pranjali's Solutions) — an AI-powered software solutions startup. The goal is a responsive website with a contact form, admin panel, and FAQ chatbot. Tech: Next.js + FastAPI + MySQL monorepo.

---

## 1. Project Structure

```
Pranjali7SemProj/
├── resources/                  # Existing requirement docs
├── frontend/                   # Next.js (App Router + Tailwind)
│   ├── src/app/
│   │   ├── layout.tsx          # Root layout (Navbar + Footer + ChatBot)
│   │   ├── page.tsx            # Homepage
│   │   ├── solutions/page.tsx  # Software solutions grid
│   │   ├── contact/page.tsx    # Contact Us form
│   │   └── admin/
│   │       ├── login/page.tsx
│   │       └── dashboard/page.tsx
│   ├── src/components/         # Navbar, Footer, HeroSection, SolutionCard, ContactForm, ChatBot, InquiryTable
│   └── src/lib/api.ts          # Fetch helper for backend
├── backend/
│   ├── app/
│   │   ├── main.py             # FastAPI entry + CORS
│   │   ├── database.py         # SQLAlchemy engine/session
│   │   ├── models.py           # ORM models
│   │   ├── schemas.py          # Pydantic schemas
│   │   ├── auth.py             # bcrypt + JWT utils
│   │   ├── routers/            # contact.py, auth.py, admin.py
│   │   └── seed.py             # Create default admin user
│   ├── requirements.txt
│   └── .env
├── schema.sql                  # MySQL DDL
└── .gitignore
```

## 2. Database Schema

```sql
CREATE DATABASE IF NOT EXISTS prasouls;
USE prasouls;

CREATE TABLE admin_users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE inquiries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(30),
    company_name VARCHAR(100),
    country VARCHAR(60),
    job_title VARCHAR(100),
    job_details TEXT NOT NULL,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 3. Backend API Endpoints

| Method | Path | Auth | Purpose |
|--------|------|------|---------|
| POST | `/api/contact` | None | Submit contact form → insert into `inquiries` |
| POST | `/api/auth/login` | None | Login → returns JWT (24h expiry) |
| GET | `/api/admin/inquiries` | JWT | List all inquiries (newest first) |

**Dependencies:** fastapi, uvicorn, sqlalchemy, pymysql, python-jose[cryptography], passlib[bcrypt], pydantic, python-dotenv

## 4. Frontend Pages

| Page | Description |
|------|-------------|
| `/` | Hero + company intro + quick links |
| `/solutions` | Grid of SolutionCards (hardcoded data) |
| `/contact` | 7-field form → POST to backend |
| `/admin/login` | Username/password → JWT stored in localStorage |
| `/admin/dashboard` | Protected. Fetches + displays inquiries table |

**ChatBot:** Floating bottom-right widget. Client-side keyword matching (services, contact, location, etc.). No API calls.

**Styling:** Tailwind CSS with brand colors defined in config.

## 5. Implementation Phases

### Phase 1: Scaffolding
- `npx create-next-app@latest frontend --typescript --tailwind --app --src-dir`
- Create backend FastAPI boilerplate
- Create `schema.sql` and run it
- Set up `.gitignore`, `.env` files

### Phase 2: Backend Core
- database.py, models.py, schemas.py
- POST /api/contact
- POST /api/auth/login (bcrypt + JWT)
- GET /api/admin/inquiries (JWT-protected)
- seed.py for default admin user

### Phase 3: Frontend Public Pages
- Navbar + Footer in layout.tsx
- Homepage with HeroSection
- Solutions page with SolutionCard grid
- Contact page with form → wired to backend

### Phase 4: Admin Panel
- Login page → stores JWT
- Dashboard → fetches and displays inquiries
- Auth guard (redirect if no token)

### Phase 5: ChatBot + Polish
- ChatBot floating widget
- Keyword-matching FAQ logic
- Responsive testing + final polish

## 6. Key Decisions
- **JWT auth** (simple for decoupled frontend/backend)
- **SQLAlchemy ORM** (prevents SQL injection, convenient)
- **Solutions data hardcoded** (no admin editing needed)
- **No Next.js API routes** — all API logic in FastAPI
- **ChatBot is 100% client-side** (no external API costs)
- **Local dev only** (no budget for hosting)

## 7. Verification
1. Start MySQL, run `schema.sql`
2. Start backend: `uvicorn app.main:app --reload --port 8000`
3. Start frontend: `cd frontend && npm run dev`
4. Test: submit contact form, verify data appears in admin dashboard
5. Test: admin login/logout flow
6. Test: chatbot responses
7. Test: responsive layout on mobile viewport (Chrome DevTools)
