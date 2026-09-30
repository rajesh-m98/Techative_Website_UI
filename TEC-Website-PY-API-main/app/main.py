from fastapi import FastAPI
from app.api.users import router as users_router
from app.api.casestudy import router as casestudy_router
from app.api.blog import router as blog_router
from app.api.faq import router as faq_router
from app.api.contacts import router as contacts_router
from fastapi.middleware.cors import CORSMiddleware
# logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

from app.db.session import engine
from app.db.base import Base
import app.models.casestudy
import app.models.blog
import app.models.faq
import app.models.logs

try:
    Base.metadata.create_all(bind=engine)
except Exception as e:
    print(f"Database table creation notice: {e}")

app = FastAPI(title='Daynamic Website',description="Daynamic Website API backend", version='1.0.0',contact={
        "name": "Contact",
        "url": "https://www.menem.in/"
    })

app.add_middleware(

    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(users_router, prefix="/api/v1/users", tags=["Users"])
app.include_router(casestudy_router, prefix="/api/v1/casestudy", tags=["CaseStudy"])
app.include_router(blog_router, prefix="/api/v1/blog", tags=["Blog"])
app.include_router(faq_router, prefix="/api/v1/fqa", tags=["FAQ"])
app.include_router(contacts_router, prefix="/api/v1/contacts", tags=["Contacts"])






@app.get('/')
async def root():
    return { 'status' : 'alive' }