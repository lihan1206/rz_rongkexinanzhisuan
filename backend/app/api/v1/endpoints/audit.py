from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.audit import AuditLog
from pydantic import BaseModel
from datetime import datetime

router = APIRouter()

class AuditLogSchema(BaseModel):
    id: int
    username: str
    action: str
    details: str
    timestamp: datetime

    class Config:
        from_attributes = True

@router.get("/", response_model=List[AuditLogSchema])
def get_audit_logs(db: Session = Depends(get_db), limit: int = 100):
    return db.query(AuditLog).order_by(AuditLog.timestamp.desc()).limit(limit).all()
