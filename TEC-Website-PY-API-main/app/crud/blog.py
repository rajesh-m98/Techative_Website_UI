from sqlalchemy.orm import Session
from app.schemas.blog import *
from app.models.blog import *
from app.operations.utils import *

def add_blog(db: Session, blogdetails:CreateBlog):
    db_blog = Blogs(**blogdetails.dict())
    db.add(db_blog)
    db.commit()
    db.refresh(db_blog)
    return db_blog

def update_blog(db: Session, blogdetails:CreateBlog,blog_id:int):
    db_blog = db.query(Blogs).filter(Blogs.id == blog_id,Blogs.is_deleted == False).first()
    if db_blog:
        db_blog.heading = blogdetails.heading
        db_blog.description = blogdetails.description
        db_blog.images = blogdetails.images
        db_blog.industry = blogdetails.industry
        db.commit()
        db.refresh(db_blog)
    return db_blog

def get_blog(db:Session,blog_id):
    db_blog = db.query(Blogs).filter(Blogs.id == blog_id,Blogs.is_deleted == False).first()
    return db_blog

def get_all_blog(db:Session,industry):
    if industry:
        db_blog = db.query(Blogs).filter(Blogs.industry == industry,Blogs.is_deleted == False).all()
    else:
        db_blog = db.query(Blogs).filter(Blogs.is_deleted == False).all()    
    return db_blog

def delete_blog(db:Session,blog_id):
    db_blog = db.query(Blogs).filter(Blogs.id == blog_id,Blogs.is_deleted == False).first()
    if db_blog:
        db_blog.is_deleted = True
        db.commit()
        db.refresh(db_blog)
    return db_blog