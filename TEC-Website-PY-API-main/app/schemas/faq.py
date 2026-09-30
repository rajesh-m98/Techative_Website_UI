from typing import List, Optional
from pydantic import BaseModel
from datetime import date ,datetime

class Createfaq(BaseModel):
    question: Optional[str] = None
    answer: Optional[str] = None
    pages: Optional[str] = None

class CreatefaqResponse(BaseModel):
    id: int
    question: Optional[str] = None
    answer: Optional[str] = None
    pages: Optional[str] = None
    is_deleted: Optional[bool] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None
    deleted_at: Optional[datetime] = None

    class Config:
        orm_mode = True
        from_attributes = True