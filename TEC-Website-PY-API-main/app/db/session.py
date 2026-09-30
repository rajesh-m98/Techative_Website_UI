from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from .base import Base
from dotenv import load_dotenv
import os

load_dotenv('.env')

SQLALCHEMY_DATABASE_URL = os.environ.get(
    'DB_URL',
    "postgresql://postgres.umrnjpxnlqlwdoqnlqmg:UTAPzEvjtCyvxvT3@aws-1-ap-south-1.pooler.supabase.com:6543/postgres"
)

if SQLALCHEMY_DATABASE_URL and "supabase.com" in SQLALCHEMY_DATABASE_URL and "sslmode" not in SQLALCHEMY_DATABASE_URL:
    delimiter = "&" if "?" in SQLALCHEMY_DATABASE_URL else "?"
    SQLALCHEMY_DATABASE_URL += f"{delimiter}sslmode=require"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    pool_pre_ping=True,
    pool_recycle=300
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()    

