# Atlas Admin Dashboard — Groq + LangGraph AI Upgrade

This is an upgrade of the existing React + FastAPI + PostgreSQL dashboard. Existing authentication, users, orders, dashboard, analytics and settings pages remain. A new **AI Studio** page adds:
- AI Chat Assistant
- Business Insights
- Natural-language database search
- AI management report generation
- Customer sentiment analysis with persisted reviews

## Architecture

React AI Studio → authenticated FastAPI `/api/ai/*` routes → LangGraph workflow → Groq model → allow-listed read-only SQLAlchemy tools → PostgreSQL.

The LLM does **not** receive a database connection and cannot submit SQL. The planner may select only:
- `dashboard_summary`
- `recent_orders`
- `search_orders`
- `top_products`
- `sentiment_summary`

The backend validates tool names and arguments and executes fixed SQLAlchemy ORM queries. User input is bounded with Pydantic. The review sentiment endpoint is a separate, authenticated write operation that saves the submitted review and its classification.

## Requirements

- Python 3.10+
- Node.js 18+
- PostgreSQL 14+
- Groq API key from https://console.groq.com/keys

Groq API use is separate from ChatGPT. Check Groq's current pricing, model availability and rate limits; a free allowance, if offered to your account, can change.

## 1. Extract and configure PostgreSQL

Create a database, for example:

```sql
CREATE DATABASE admin_dashboard;
```

Extract the ZIP, then open a terminal in the project folder.

## 2. Start backend

```bash
cd admin-dashboard/backend
python3 -m venv venv
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
cp .env.example .env
```

Edit `backend/.env`:
- `DATABASE_URL=postgresql+psycopg://postgres:YOUR_PASSWORD@localhost:5432/admin_dashboard`
- Set `SECRET_KEY` to a long random value. Generate one with `python -c "import secrets; print(secrets.token_urlsafe(48))"`.
- Add your `GROQ_API_KEY`.
- Keep `GROQ_MODEL=openai/gpt-oss-20b` unless you select another model currently available in your Groq account.

Start API:

```bash
uvicorn app.main:app --reload
```

API: http://127.0.0.1:8000  
Swagger: http://127.0.0.1:8000/docs

The app uses `Base.metadata.create_all()` for this learning starter. On first upgraded start, it creates the new `reviews` table without dropping existing users/orders. For a production app, use Alembic migrations.

## 3. Start frontend

Open a second terminal:

```bash
cd admin-dashboard/frontend
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:5173, register or sign in, then select **AI Studio** from the sidebar.

## 4. Test AI endpoints

Sign in using the frontend first, or obtain a bearer token from `/docs`. All AI endpoints require the existing JWT bearer token.

- `POST /api/ai/chat` body: `{"message":"How many completed orders do we have?"}`
- `POST /api/ai/search` body: `{"query":"Find pending orders for laptop"}`
- `GET /api/ai/insights`
- `GET /api/ai/report`
- `POST /api/ai/sentiment` body: `{"customer_name":"Sam","review_text":"Delivery was quick and the product is excellent."}`

## 5. Security notes before production

This project is a development starter, not a production security certification.
- Never put `GROQ_API_KEY`, `SECRET_KEY`, or database credentials in frontend `.env`, React code, Git, or browser requests.
- Use a dedicated least-privilege PostgreSQL database role. The AI query layer uses fixed read-only ORM queries, but the rest of the existing application still has write permissions.
- Existing dashboard routes allow any authenticated account to access shared users/orders. Add admin roles and per-record authorization before exposing this to real customers.
- Existing JWT storage uses localStorage. For production, prefer secure HttpOnly, SameSite cookies, short-lived access tokens and refresh-token rotation.
- Add rate limiting, audit logging, request timeouts, monitoring, migrations, automated tests, backups and a privacy/retention policy.
- Do not send sensitive personal/customer data to an external model unless your organization has approved that data flow.
- Treat model-generated insights/reports as drafts and verify their numbers against PostgreSQL.
- Sentiment analysis sends review text to Groq and stores the text, sentiment and reason in the local reviews table.

## Data limitations

The starter's orders table has no quantity, item-level line data, refunds, cost, or historical customer cohorts. Therefore, product ranking is based on order amount and order count, not units sold or profit. Sales forecasting and profit margin analysis are not claimed. Sentiment analysis works on review text entered into AI Studio; it does not magically infer sentiment for customers without review records.

## Troubleshooting

- `GROQ_API_KEY is missing`: check `backend/.env`, then restart Uvicorn.
- Groq 401/404: check the API key and that `GROQ_MODEL` is an active model in your Groq account.
- Database connection refused: start PostgreSQL and verify `DATABASE_URL`.
- CORS error: set `FRONTEND_ORIGINS=http://localhost:5173`.
- `ModuleNotFoundError`: activate `venv` and rerun `pip install -r requirements.txt`.
