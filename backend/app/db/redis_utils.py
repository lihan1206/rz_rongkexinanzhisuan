import redis
import json
from app.core.config import settings

redis_client = redis.Redis(
    host=settings.REDIS_HOST,
    port=settings.REDIS_PORT,
    decode_responses=True
)

def set_cache(key: str, value: any, expire: int = 3600):
    if isinstance(value, (dict, list)):
        value = json.dumps(value)
    redis_client.setex(key, expire, value)

def get_cache(key: str):
    data = redis_client.get(key)
    if data:
        try:
            return json.loads(data)
        except:
            return data
    return None

def delete_cache(key: str):
    redis_client.delete(key)

def clear_cache_by_pattern(pattern: str):
    keys = redis_client.keys(pattern)
    if keys:
        redis_client.delete(*keys)
