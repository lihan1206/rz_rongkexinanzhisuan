from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api.v1.api import api_router
from app.db.session import engine, Base
from app.models.user import User
from app.models.knowledge import KnowledgeBase, KnowledgeItem
from app.models.audit import AuditLog, SystemMetric
from app.models.config import SystemConfig

app = FastAPI(
    title=settings.PROJECT_NAME,
    openapi_url=f"{settings.API_V1_STR}/openapi.json"
)

@app.on_event("startup")
def startup_event():
    Base.metadata.create_all(bind=engine)

# Set all CORS enabled origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "Welcome to Rongke Xinan Knowledge Base Optimization System API"}

app.include_router(api_router, prefix=settings.API_V1_STR)
