from app.db.session import SessionLocal, engine, Base
from app.models.user import User
from app.models.knowledge import KnowledgeBase, KnowledgeItem
from app.core.security import get_password_hash

def init_db():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    
    # Check if admin exists
    admin = db.query(User).filter(User.username == "admin").first()
    if not admin:
        admin = User(
            username="admin",
            hashed_password=get_password_hash("123456"),
            role="admin"
        )
        db.add(admin)
        
        # Add demo KB
        kb = KnowledgeBase(name="融科信安产品手册", description="智算一体机相关产品说明")
        db.add(kb)
        db.flush()
        
        item = KnowledgeItem(
            kb_id=kb.id,
            title="一体机特性",
            content="融科信安智算一体机具备高性能、低延迟、高安全性等特点...",
            tags="产品,介绍"
        )
        db.add(item)
        
        db.commit()
    db.close()

if __name__ == "__main__":
    init_db()
