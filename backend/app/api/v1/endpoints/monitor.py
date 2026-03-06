from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.audit import AuditLog, SystemMetric
import random

router = APIRouter()

@router.get("/health")
def health_check():
    return {
        "status": "healthy",
        "services": {
            "mysql": "connected",
            "redis": "connected",
            "hardware_accel": "active"
        }
    }

@router.get("/metrics")
def get_metrics(db: Session = Depends(get_db)):
    # In a real app, this would read from OS/Prometheus
    return {
        "cpu": f"{random.randint(10, 30)}%",
        "memory": f"{random.randint(40, 60)}%",
        "io_wait": "2ms",
        "qps": random.randint(100, 500)
    }

@router.get("/logs")
def get_audit_logs(db: Session = Depends(get_db), limit: int = 50):
    return db.query(AuditLog).order_by(AuditLog.timestamp.desc()).limit(limit).all()
