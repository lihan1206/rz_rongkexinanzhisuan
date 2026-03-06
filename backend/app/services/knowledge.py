from sqlalchemy.orm import Session
from app.models.knowledge import KnowledgeBase, KnowledgeItem
from app.schemas.knowledge import KnowledgeBaseCreate, KnowledgeItemCreate

def get_kb(db: Session, kb_id: int):
    return db.query(KnowledgeBase).filter(KnowledgeBase.id == kb_id).first()

def get_kbs(db: Session, skip: int = 0, limit: int = 100):
    return db.query(KnowledgeBase).offset(skip).limit(limit).all()

def create_kb(db: Session, kb: KnowledgeBaseCreate):
    db_kb = KnowledgeBase(name=kb.name, description=kb.description)
    db.add(db_kb)
    db.commit()
    db.refresh(db_kb)
    return db_kb

def delete_kb(db: Session, kb_id: int):
    db_kb = db.query(KnowledgeBase).filter(KnowledgeBase.id == kb_id).first()
    if db_kb:
        db.delete(db_kb)
        db.commit()
    return db_kb

def get_items(db: Session, kb_id: int, skip: int = 0, limit: int = 100):
    return db.query(KnowledgeItem).filter(KnowledgeItem.kb_id == kb_id).offset(skip).limit(limit).all()

def create_item(db: Session, item: KnowledgeItemCreate):
    db_item = KnowledgeItem(**item.model_dump())
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item
