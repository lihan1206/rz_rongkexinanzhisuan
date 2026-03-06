from sqlalchemy.orm import Session
from app.services import knowledge as kb_service
from app.db.redis_utils import get_cache, set_cache

def smart_query(db: Session, kb_id: int, query: str):
    # 1. Check Cache
    cache_key = f"query:{kb_id}:{query}"
    cached_result = get_cache(cache_key)
    if cached_result:
        return cached_result, True # result, is_cached

    # 2. Simulated Vector/Full-text Search
    items = kb_service.get_items(db, kb_id)
    # Filter items by query (simple case-insensitive match for now)
    results = [
        {
            "id": it.id,
            "title": it.title,
            "content": it.content,
            "score": 0.95 if query.lower() in it.content.lower() else 0.5
        }
        for it in items
    ]
    # Sort by score
    results = sorted(results, key=lambda x: x["score"], reverse=True)[:5]
    
    # 3. Cache the result
    set_cache(cache_key, results, expire=600)
    
    return results, False
