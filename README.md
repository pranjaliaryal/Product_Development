# PraSouls - AI-Powered Software Solutions

PraSouls (Pranjali's Solutions) is a full-stack web application for an AI-powered software solutions startup. It features a public-facing website with a contact form, solution showcases with project portfolios, an admin panel for managing content and inquiries, and an AI chatbot assistant.

## Tech Stack

| Layer    | Technology            |
|----------|-----------------------|
| Frontend | Next.js (App Router)  |
| Styling  | Tailwind CSS          |
| Backend  | FastAPI (Python)      |
| Database | MySQL                 |
| Auth     | JWT + bcrypt          |

## Project Structure

```
├── frontend/               # Next.js application
│   └── src/
│       ├── app/            # Pages (Home, Solutions, Contact, Admin)
│       │   ├── solutions/[id]/  # Solution detail page with projects
│       │   └── admin/      # Login, Dashboard (tabbed)
│       ├── components/     # Reusable UI components
│       └── lib/api.ts      # Backend API helper functions
├── backend/                # FastAPI application
│   └── app/
│       ├── main.py         # App entry point + CORS
│       ├── database.py     # SQLAlchemy MySQL connection
│       ├── models.py       # ORM models (AdminUser, Solution, Project, Inquiry)
│       ├── schemas.py      # Pydantic request/response schemas
│       ├── auth.py         # JWT + bcrypt password utilities
│       ├── routers/        # API route handlers
│       │   ├── contact.py  # Contact form submission
│       │   ├── auth.py     # Admin login
│       │   ├── admin.py    # Inquiry management (view, mark viewed, delete)
│       │   ├── solutions.py # Solutions CRUD
│       │   └── projects.py # Projects CRUD
│       └── seed.py         # Populate initial data (admin user, solutions, projects)
├── schema.sql              # MySQL database schema (4 tables)
├── docs/                   # Project documentation
│   ├── implementation-plan.md
│   ├── mysql-guide.md      # MySQL CLI debugging guide
│   └── chatbot-technical.md # ChatBot implementation details
└── .env.example files      # Template environment configs
```

## Prerequisites

- **Node.js** (v18 or later)
- **Python** (3.10 or later)
- **MySQL** server running locally

## Getting Started

### 1. Set Up the Database

```bash
# Create the database and tables
mysql -u root -p < schema.sql
```

This creates the `prasouls` database with 4 tables:

| Table         | Purpose                                   |
|---------------|-------------------------------------------|
| `admin_users` | Admin credentials (bcrypt-hashed passwords) |
| `solutions`   | Solution categories (AI Consulting, etc.)  |
| `projects`    | Projects linked to solutions               |
| `inquiries`   | Contact form submissions with viewed status |

### 2. Set Up the Backend

```bash
cd backend
.venv\Scripts\activate
fastapi dev
```

The API will be available at `http://localhost:8000`.
Interactive API docs at `http://localhost:8000/docs`.

> **Note:** `seed.py` is safe to run multiple times — it checks for existing data before inserting. It does NOT run automatically when the backend starts; it is a one-time manual command.

### 3. Set Up the Frontend

Open a new terminal:

```bash
cd frontend
npm run dev
```

The website will be available at `http://localhost:3000`.

## API Endpoints

### Public

| Method | Path                          | Description                          |
|--------|-------------------------------|--------------------------------------|
| GET    | `/api/solutions`              | List all solution categories         |
| GET    | `/api/solutions/{id}`         | Get solution with its projects       |
| GET    | `/api/projects/by-solution/{id}` | Get projects for a solution       |
| POST   | `/api/contact`                | Submit a contact form inquiry        |
| POST   | `/api/auth/login`             | Admin login, returns JWT token       |

### Admin (JWT required)

| Method | Path                                  | Description                     |
|--------|---------------------------------------|---------------------------------|
| GET    | `/api/admin/inquiries`                | List all inquiries              |
| PATCH  | `/api/admin/inquiries/{id}/viewed`    | Mark inquiry as viewed          |
| DELETE | `/api/admin/inquiries/{id}`           | Delete an inquiry               |
| POST   | `/api/solutions`                      | Create a solution               |
| PUT    | `/api/solutions/{id}`                 | Update a solution               |
| DELETE | `/api/solutions/{id}`                 | Delete a solution + its projects|
| GET    | `/api/projects`                       | List all projects               |
| POST   | `/api/projects`                       | Create a project                |
| PUT    | `/api/projects/{id}`                  | Update a project                |
| DELETE | `/api/projects/{id}`                  | Delete a project                |

## Pages

| Route              | Description                                      |
|--------------------|--------------------------------------------------|
| `/`                | Homepage with company introduction                |
| `/solutions`       | Solution categories grid                         |
| `/solutions/[id]`  | Solution details + project portfolio             |
| `/contact`         | Contact form (7 fields)                          |
| `/admin`           | Auto-redirects to dashboard or login             |
| `/admin/login`     | Admin authentication                             |
| `/admin/dashboard` | Tabbed panel: Inquiries, Solutions, Projects     |

## Default Admin Credentials

After running the seed script:

- **Username:** `admin`
- **Password:** `prasouls2026`

> Change these credentials in production.

## How It Works

1. **Visitors** browse the website to learn about PraSouls' services.
2. **Solutions page** lists service categories fetched from the database. Clicking a category navigates to a detail page showing the description and a list of completed/in-progress projects.
3. **Contact form** submissions are stored in MySQL via `POST /api/contact`.
4. **Admin** navigates to `/admin/login` (no public link — by design), authenticates, and gets a JWT token stored in the browser.
5. **Admin dashboard** has three tabs:
   - **Inquiries** — view submissions with read/unread status, click to view details, delete when done
   - **Solutions** — add, edit, or delete solution categories
   - **Projects** — add, edit, or delete projects under any solution category
6. **ChatBot** (bottom-right floating widget) fetches solution data from the backend and answers questions about services, pricing, location, etc. It is resizable by dragging the top-left corner.

## Requirements Checklist

### Functional Requirements (Core)

| # | Requirement | Status |
|---|-------------|--------|
| 1 | Homepage with company introduction | Done |
| 2 | Section to display software solutions | Done |
| 3 | Contact Us form (Name, Email, Phone, Company, Country, Job Title, Job Details) | Done |
| 4 | Data stored in a database | Done |
| 5 | Password-protected admin panel | Done |
| 6 | Admin can view all customer inquiries | Done |
| 7 | Website should be responsive (mobile-friendly) | Done |
| 8 | AI ChatBot | Done |

### Non-Functional Requirements

| # | Requirement | Status |
|---|-------------|--------|
| 1 | System should be user-friendly and easy to use | Done |
| 2 | Website should be responsive (mobile and desktop) | Done |
| 3 | Pages should load quickly | Done |
| 4 | Basic security for admin login | Done |
| 5 | System should be reliable and maintainable | Done |

### Wish List

| # | Item | Status |
|---|------|--------|
| 1 | Customer feedback section with ratings | Not implemented |
| 2 | Articles/blog section | Not implemented |
| 3 | Event gallery (past and upcoming events) | Not implemented |
| 4 | Search or filter functionality in admin panel | Not implemented |
| 5 | Data visualization (e.g., number of inquiries) | Not implemented |

### Extras (beyond requirements)

- Projects portfolio under each solution category with full CRUD
- Inquiry viewed/unviewed tracking with delete capability
- Admin can manage solutions and projects (add/edit/delete) from dashboard
- Resizable chatbot window with drag handle
- Solution detail pages (`/solutions/[id]`) showing related projects
- `.env.example` template files for easy onboarding
- MySQL CLI debugging guide and chatbot technical documentation

## Architecture Notes

- **Database setup** happens in two steps: `schema.sql` creates the tables, `seed.py` populates initial data. Both are idempotent (safe to re-run).
- **The backend (`uvicorn`) does not modify the database on startup.** It only serves API requests. The seed script is a separate manual step.
- **JWT tokens** expire after 24 hours. The frontend stores them in `localStorage`.
- **Deleting a solution** cascades to delete all its projects (foreign key constraint).
- **The chatbot** is 100% client-side keyword matching — no external AI API needed.
