from sqlalchemy.orm import Session
from app.schemas.casestudy import *
from app.models.casestudy import *
from app.operations.utils import *

def add_casestudy(db: Session, casestudydetails:CreateCaseStudy):
    db_casestudy = CaseStudy(**casestudydetails.dict())
    db.add(db_casestudy)
    db.commit()
    db.refresh(db_casestudy)
    return db_casestudy

def update_casestudy(db: Session, casestudydetails:CreateCaseStudy,casestudy_id:int):
    db_casestudy = db.query(CaseStudy).filter(CaseStudy.id == casestudy_id,CaseStudy.is_deleted == False).first()
    if db_casestudy:
        db_casestudy.heading = casestudydetails.heading
        db_casestudy.subheading = casestudydetails.subheading
        db_casestudy.images = casestudydetails.images
        db_casestudy.industry = casestudydetails.industry
        db.commit()
        db.refresh(db_casestudy)
    return db_casestudy

def get_casestudy(db:Session,casestudy_id):
    db_casestudy = db.query(CaseStudy).filter(CaseStudy.id == casestudy_id,CaseStudy.is_deleted == False).first()
    return db_casestudy

def get_all_casestudy(db:Session,industry):
    if industry:
        db_casestudy = db.query(CaseStudy).filter(CaseStudy.industry == industry,CaseStudy.is_deleted == False).all()
    else:    
        db_casestudy = db.query(CaseStudy).filter(CaseStudy.is_deleted == False).all()
    return db_casestudy

def delete_casestudy(db:Session,casestudy_id):
    db_casestudy = db.query(CaseStudy).filter(CaseStudy.id == casestudy_id,CaseStudy.is_deleted == False).first()
    if db_casestudy:
        db_casestudy.is_deleted = True
        db.commit()
        db.refresh(db_casestudy)
    return db_casestudy