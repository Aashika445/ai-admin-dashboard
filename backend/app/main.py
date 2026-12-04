from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import FRONTEND_ORIGINS
from app.database import Base, engine
from app import models
from app.routers import auth, users, orders, dashboard, ai

# Creates newly added tables (including reviews) for this starter project.
# Use Alembic migrations for production schema changes.
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Atlas Admin Dashboard API",
    version="2.0.0",
    description="React + FastAPI + PostgreSQL + Groq/LangGraph AI dashboard"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=FRONTEND_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(auth.router)
app.include_router(users.router)
app.include_router(orders.router)
app.include_router(dashboard.router)
app.include_router(ai.router)

@app.get("/")
def root():
    return {"message": "Atlas Admin Dashboard API is running"}

@app.get("/health")
def health():
    return {"status": "healthy"}
