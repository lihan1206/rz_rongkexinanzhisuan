from fastapi import APIRouter
from app.api.v1.endpoints import knowledge, cache, monitor, auth, audit, sys_config

api_router = APIRouter()
api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(knowledge.router, prefix="/knowledge", tags=["knowledge"])
api_router.include_router(cache.router, prefix="/cache", tags=["cache"])
api_router.include_router(monitor.router, prefix="/monitor", tags=["monitor"])
api_router.include_router(audit.router, prefix="/audit", tags=["audit"])
api_router.include_router(sys_config.router, prefix="/config", tags=["config"])
