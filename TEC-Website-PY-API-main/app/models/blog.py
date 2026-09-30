from datetime import datetime
from sqlalchemy import Column, Integer, String, Boolean, DateTime, JSON
from sqlalchemy.sql import func
from app.db.base import Base

class Blogs(Base):
    __tablename__ = "blogs"

    id = Column(Integer, primary_key=True, autoincrement=True)
    heading = Column(String, nullable=True)
    description = Column(JSON, nullable=True)
    images = Column(JSON, nullable=True)
    industry = Column(String, nullable=True)
    is_deleted = Column(Boolean, nullable=True, default=False)
    created_at = Column(DateTime, default=func.now())
    updated_at = Column(DateTime, default=func.now(), onupdate=func.now())
    deleted_at = Column(DateTime, nullable=True)
