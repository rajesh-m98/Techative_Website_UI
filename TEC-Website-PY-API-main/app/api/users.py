from fastapi import APIRouter, Depends, HTTPException, Request,status,Form
from sqlalchemy.orm import Session
from app.crud.users import *
from app.db.session import get_db
from app.operations.utils import *
from app.operations.utils import *
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from datetime import timedelta
from dotenv import load_dotenv
import os
from jose import jwt,JWTError

load_dotenv('.env')

ACCESS_TOKEN_EXPIRE_MINUTES = int(os.environ.get('ACCESS_TOKEN_EXPIRE_MINUTES', '526000'))
REFRESH_TOKEN_EXPIRE_MINUTES = int(os.environ.get('REFRESH_TOKEN_EXPIRE_MINUTES', '526000'))
SECRET_KEY = os.environ.get('SECRET_KEY', '5f22a994450bc15c848ca601a9dcdf099701f9f150f9d42faee659069b44b996')
ALGORITHM = os.environ.get('ALGORITHM', 'HS256')

router = APIRouter()

logger = get_logger(__name__)

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/v1/users/login")


@router.post("/login/")
def superadminlogin(request:Request,logindetails: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    try:
        email = logindetails.username
        password = logindetails.password
        verify = admin_user_login(db=db,email=email,password=password)
        if verify is None:
            raise HTTPException(status_code=401, detail="Invalid username or password") 
        access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
        refresh_token_expires = timedelta(minutes=REFRESH_TOKEN_EXPIRE_MINUTES)
        print("point 1")
        access_token = create_access_token(data={"sub": str(verify)}, expires_delta=access_token_expires)
        refresh_token = create_refresh_token(data={"sub": str(verify)}, expires_delta=refresh_token_expires)
        print("point 2",access_token,refresh_token)
        call_log(logger, description='Login Successful', status_code=200, api=request.url.path, ip=request.client.host)
        if access_token and refresh_token is None:
            data={
                "status":False,
                "message":"Failed"
            }   
            return data    
        data={
                "status":True,
                "access_token":access_token,
                "refresh_token":refresh_token,
                "message":"Success"
            }   
        return data
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Internal Server Error: {str(e)}")