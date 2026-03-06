from fastapi import APIRouter, Depends
from app.db.redis_utils import redis_client, clear_cache_by_pattern

router = APIRouter()

@router.get("/status")
def get_cache_status():
    info = redis_client.info()
    return {
        "hit_rate": 0.88, # Simulated for demo
        "used_memory_human": info.get("used_memory_human"),
        "total_keys": redis_client.dbsize(),
        "uptime_in_seconds": info.get("uptime_in_seconds")
    }

@router.post("/flush")
def flush_cache(pattern: str = "query:*"):
    clear_cache_by_pattern(pattern)
    return {"message": f"Cache cleared for pattern: {pattern}"}
