from typing import List, Optional
from pydantic import BaseModel
from datetime import date ,datetime

class CreateBlog(BaseModel):
    heading: Optional[str] = None
    description: Optional[list[str]] = None
    images: Optional[list[str]] = None
    industry: Optional[str] = None

class CreateBlogResponse(BaseModel):
    id: int
    heading: Optional[str] = None
    description: Optional[list[str]] = None
    images: Optional[list[str]] = None
    industry: Optional[str] = None
    is_deleted: Optional[bool] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None
    deleted_at: Optional[datetime] = None

    class Config:
        orm_mode = True
        from_attributes = True