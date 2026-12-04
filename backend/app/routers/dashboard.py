from fastapi import APIRouter, Depends
from sqlalchemy import func
from sqlalchemy.orm import Session
from app.database import get_db
from app.dependencies import get_current_user
from app.models import User, Order

router = APIRouter(prefix="/api/dashboard", tags=["Dashboard"])

@router.get("/stats")
def get_stats(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    total_users = db.query(User).count()
    total_orders = db.query(Order).count()
    revenue = db.query(func.coalesce(func.sum(Order.amount), 0)).filter(Order.status == "Completed").scalar()
    completed = db.query(Order).filter(Order.status == "Completed").count()
    pending = db.query(Order).filter(Order.status == "Pending").count()
    return {
        "total_users": total_users,
        "total_orders": total_orders,
        "revenue": float(revenue or 0),
        "completed_orders": completed,
        "pending_orders": pending
    }

@router.get("/recent-orders")
def recent_orders(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    orders = db.query(Order).order_by(Order.created_at.desc()).limit(5).all()
    return [
        {"id": o.id, "customer_name": o.customer_name, "product": o.product, "amount": float(o.amount), "status": o.status}
        for o in orders
    ]
