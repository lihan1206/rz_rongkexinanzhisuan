from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.db.session import get_db
from app.schemas import knowledge as schemas
from app.services import knowledge as service
from app.services.search import smart_query

router = APIRouter()

@router.get("/", response_model=List[schemas.KnowledgeBase])
def read_knowledge_bases(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return service.get_kbs(db, skip=skip, limit=limit)

@router.post("/", response_model=schemas.KnowledgeBase)
def create_knowledge_base(kb: schemas.KnowledgeBaseCreate, db: Session = Depends(get_db)):
    return service.create_kb(db=db, kb=kb)

@router.get("/{kb_id}", response_model=schemas.KnowledgeBase)
def read_knowledge_base(kb_id: int, db: Session = Depends(get_db)):
    db_kb = service.get_kb(db, kb_id=kb_id)
    if db_kb is None:
        raise HTTPException(status_code=404, detail="Knowledge base not found")
    return db_kb

@router.delete("/{kb_id}")
def delete_knowledge_base(kb_id: int, db: Session = Depends(get_db)):
    db_kb = service.delete_kb(db, kb_id=kb_id)
    if db_kb is None:
        raise HTTPException(status_code=404, detail="Knowledge base not found")
    return {"message": "Knowledge base deleted successfully"}

@router.get("/{kb_id}/query")
def query_knowledge_base(kb_id: int, q: str, db: Session = Depends(get_db)):
    results, is_cached = smart_query(db, kb_id, q)
    return {
        "results": results,
        "is_cached": is_cached,
        "kb_id": kb_id,
        "query": q
    }

@router.post("/{kb_id}/items", response_model=schemas.KnowledgeItem)
def add_item_to_kb(kb_id: int, item: schemas.KnowledgeItemCreate, db: Session = Depends(get_db)):
    if item.kb_id != kb_id:
        raise HTTPException(status_code=400, detail="Mismatched knowledge base ID")
    return service.create_item(db=db, item=item)
