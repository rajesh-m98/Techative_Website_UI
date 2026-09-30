from sqlalchemy.orm import Session
from app.operations.utils import *


def admin_user_login(db: Session, email, password):
    admins = [
        {"id": 1, "email": "sanjeevsanju929@gmail.com", "password": "admin"},
        {"id": 2, "email": "user2@gmail.com", "password": "pass2"},
        {"id": 3, "email": "user3@gmail.com", "password": "pass3"},
    ]

    for admin in admins:
        if admin["email"] == email and admin["password"] == password:
            userid = admin["id"]
            return userid

    return None
