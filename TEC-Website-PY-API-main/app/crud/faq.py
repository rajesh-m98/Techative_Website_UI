from sqlalchemy.orm import Session
from app.schemas.faq import *
from app.models.faq import *
from app.operations.utils import *

def add_faq(db: Session, faqdetails:Createfaq):
    db_faq = FAQ(**faqdetails.dict())
    db.add(db_faq)
    db.commit()
    db.refresh(db_faq)
    return db_faq

def update_faq(db: Session, faqdetails:Createfaq,faq_id:int):
    db_faq = db.query(FAQ).filter(FAQ.id == faq_id,FAQ.is_deleted == False).first()
    if db_faq:
        db_faq.question = faqdetails.question
        db_faq.answer = faqdetails.answer
        db_faq.pages = faqdetails.pages
        db.commit()
        db.refresh(db_faq)
    return db_faq

def get_faq(db:Session,faq_id):
    db_faq = db.query(FAQ).filter(FAQ.id == faq_id,FAQ.is_deleted == False).first()
    return db_faq

def get_all_faq(db:Session,pages):
    if pages:
        db_faq = db.query(FAQ).filter(FAQ.pages == pages,FAQ.is_deleted == False).all()
    else:    
        db_faq = db.query(FAQ).filter(FAQ.is_deleted == False).all()
    return db_faq

def delete_faq(db:Session,faq_id):
    db_faq = db.query(FAQ).filter(FAQ.id == faq_id,FAQ.is_deleted == False).first()
    if db_faq:
        db_faq.is_deleted = True
        db.commit()
        db.refresh(db_faq)
    return db_faq