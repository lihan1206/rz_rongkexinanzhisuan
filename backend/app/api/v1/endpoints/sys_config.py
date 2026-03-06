from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.config import SystemConfig
from pydantic import BaseModel

router = APIRouter()

class ConfigSchema(BaseModel):
    id: int
    key: str
    value: str
    description: str

    class Config:
        from_attributes = True

class ConfigUpdate(BaseModel):
    value: str

@router.get("/", response_model=List[ConfigSchema])
def get_configs(db: Session = Depends(get_db)):
    configs = db.query(SystemConfig).all()
    if not configs:
        # Initial seed if empty
        default_configs = [
            SystemConfig(key="system_name", value="融科信安智算一体机本地知识库缓存优化系统", description="系统显示名称"),
            SystemConfig(key="cache_expire", value="3600", description="缓存过期时间(秒)"),
            SystemConfig(key="max_upload_size", value="100", description="最大上传文件限制(MB)"),
            SystemConfig(key="enable_audit", value="true", description="是否开启安全审计"),
        ]
        db.add_all(default_configs)
        db.commit()
        configs = db.query(SystemConfig).all()
    return configs

@router.put("/{config_id}", response_model=ConfigSchema)
def update_config(config_id: int, config_in: ConfigUpdate, db: Session = Depends(get_db)):
    config = db.query(SystemConfig).filter(SystemConfig.id == config_id).first()
    if not config:
        raise HTTPException(status_code=404, detail="Config not found")
    config.value = config_in.value
    db.commit()
    db.refresh(config)
    return config
