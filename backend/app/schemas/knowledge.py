from datetime import datetime
from typing import Optional, List, Any
from pydantic import BaseModel, Field

class KnowledgeBaseBase(BaseModel):
    name: str = Field(..., max_length=100)
    description: Optional[str] = Field(None, max_length=500)

class KnowledgeBaseCreate(KnowledgeBaseBase):
    pass

class KnowledgeBaseUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    status: Optional[str] = None

class KnowledgeBase(KnowledgeBaseBase):
    id: int
    created_at: datetime
    status: str

    class Config:
        from_attributes = True

class KnowledgeItemBase(BaseModel):
    title: str = Field(..., max_length=200)
    content: str
    tags: Optional[str] = None
    meta_info: Optional[dict] = None

class KnowledgeItemCreate(KnowledgeItemBase):
    kb_id: int

class KnowledgeItem(KnowledgeItemBase):
    id: int
    kb_id: int
    created_at: datetime

    class Config:
        from_attributes = True
