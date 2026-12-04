
import logging

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies import get_current_user
from app.models import User, Review
from app.schemas import AIChatRequest, AISearchRequest, SentimentRequest
from app.ai_service import (
    ask_dashboard,
    generate_insights,
    generate_report,
    analyze_sentiment
)

router = APIRouter(prefix="/api/ai", tags=["AI"])

logger = logging.getLogger(__name__)


def ai_error(exc: Exception):
    logger.exception("AI request failed: %s", exc)
    raise HTTPException(
        status_code=502,
        detail="AI request failed. Check backend terminal for the actual error."
    )


@router.post("/chat")
def chat(
    data: AIChatRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    try:
        return ask_dashboard(data.message, db, current_user.id)
    except Exception as exc:
        ai_error(exc)


@router.post("/search")
def natural_search(
    data: AISearchRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    try:
        question = "Search the database and answer this request: " + data.query
        return ask_dashboard(question, db, current_user.id)
    except Exception as exc:
        ai_error(exc)


@router.get("/insights")
def insights(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    try:
        return generate_insights(db, current_user.id)
    except Exception as exc:
        ai_error(exc)


@router.get("/report")
def report(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    try:
        return generate_report(db, current_user.id)
    except Exception as exc:
        ai_error(exc)


@router.post("/sentiment")
def sentiment(
    data: SentimentRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    try:
        result = analyze_sentiment(data.review_text)

        review = Review(
            customer_name=data.customer_name,
            review_text=data.review_text,
            sentiment=result["sentiment"],
            sentiment_reason=result["reason"],
            created_by=current_user.id,
        )

        db.add(review)
        db.commit()
        db.refresh(review)

        return {
            "id": review.id,
            **result,
            "created_at": review.created_at
        }

    except Exception as exc:
        db.rollback()
        ai_error(exc)
