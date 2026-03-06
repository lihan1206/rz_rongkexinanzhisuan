from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, DateTime
from app.db.session import Base

class AuditLog(Base):
    __tablename__ = "audit_logs"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(100), index=True)
    action = Column(String(200))
    details = Column(Text)
    timestamp = Column(DateTime, default=datetime.utcnow)

class SystemMetric(Base):
    __tablename__ = "system_metrics"
    
    id = Column(Integer, primary_key=True, index=True)
    cpu_usage = Column(String(20))
    memory_usage = Column(String(20))
    cache_hit_rate = Column(String(20))
    timestamp = Column(DateTime, default=datetime.utcnow)
