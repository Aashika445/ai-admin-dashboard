# Atlas Admin Dashboard — AI Edition

The project has been upgraded with Groq API + LangGraph AI features. Follow **README-AI-UPGRADE.md** for setup, environment variables, endpoint testing, architecture and security notes.

Existing dashboard features are retained: authentication, users, orders, overview, analytics and settings.

# Full-Stack Admin Dashboard

React + Vite + Tailwind CSS frontend, FastAPI backend, SQLAlchemy, PostgreSQL, JWT authentication.

## Features
- Registration and login with hashed passwords and JWT access tokens
- Protected frontend routes
- Dashboard statistics from PostgreSQL
- User CRUD (list, create, update, activate/deactivate, delete)
- Orders CRUD and analytics summary
- Responsive sidebar layout
- Swagger API docs

## Requirements
- Node.js 20+
- Python 3.10+
- PostgreSQL 14+ (or a compatible hosted PostgreSQL database)

## 1. Configure PostgreSQL
Create a database, for example:

```sql
CREATE DATABASE admin_dashboard;
```

Copy `backend/.env.example` to `backend/.env` and update `DATABASE_URL` and `SECRET_KEY`.

Generate a secret:
```bash
python -c "import secrets; print(secrets.token_hex(32))"
```

Example local URL:
```env
DATABASE_URL=postgresql+psycopg://postgres:YOUR_PASSWORD@localhost:5432/admin_dashboard
```

For Supabase, use its PostgreSQL connection string and ensure the driver URL starts with `postgresql+psycopg://`.

## 2. Start the backend
```bash
cd backend
python -m venv .venv
# macOS/Linux
source .venv/bin/activate
# Windows PowerShell
# .venv\Scripts\Activate.ps1

pip install -r requirements.txt
uvicorn app.main:app --reload
```
Backend: http://127.0.0.1:8000  
Swagger: http://127.0.0.1:8000/docs

Register the first account using `POST /api/auth/register`. The first registered account is a regular user; use the app's Users page to manage users. For a production app, implement role-based access control before exposing admin operations.

## 3. Start the frontend
In another terminal:
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Frontend: http://localhost:5173

## API configuration
Set `VITE_API_URL` in `frontend/.env` if your backend is hosted elsewhere. It should be the API origin, e.g. `https://your-api.example.com`.

## Notes
- Local development uses a browser-held access token for simplicity. For production, prefer secure HttpOnly cookies or a carefully designed token lifecycle, add refresh-token rotation, CSRF protections if cookie-based, rate limiting, email verification, password reset, and role-based permissions.
- `Base.metadata.create_all()` is used for easy local setup. Use Alembic migrations for production schema changes.
- Dashboard sample order totals are calculated from actual order records. New accounts start with no orders.
