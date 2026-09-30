from fastapi import APIRouter, Depends, HTTPException, Request,status, Form, File, UploadFile
from sqlalchemy.orm import Session
from app.schemas.faq import *
from app.crud.faq import *
from app.db.session import get_db
from app.operations.utils import *
from app.operations.utils import *
from fastapi.security import OAuth2PasswordBearer
import uuid, boto3, base64, os
from fastapi_pagination import paginate, Params

router = APIRouter()

logger = get_logger(__name__)

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/v1/users/login")


aws_access_key_id = os.environ.get("AWS_ACCESS_KEY_ID")
aws_secret_access_key = os.environ.get("AWS_SECRET_ACCESS_KEY")
region_name = os.environ.get("AWS_REGION", "ap-south-1")

if aws_access_key_id and aws_secret_access_key:
    session = boto3.Session(
        aws_access_key_id=aws_access_key_id,
        aws_secret_access_key=aws_secret_access_key,
        region_name=region_name
    )
    s3 = session.client('s3')
else:
    session = None
    s3 = None
verification_bucket_name = os.environ.get("AWS_BUCKET_NAME", "")
cloudfront_url = os.environ.get("CLOUDFRONT_URL")

@router.post("/add_faq/")
def addfaq(request:Request, faqdetails: Createfaq, faq_id:Optional[int] = None, db: Session = Depends(get_db),token: str = Depends(oauth2_scheme)):
    try:
        payload = jwt.decode(token,SECRET_KEY, algorithms=[ALGORITHM])
        id: str = payload.get("sub")
        userid = id
        if userid:
            if faq_id:
                faq=update_faq(db=db,faqdetails=faqdetails,faq_id=faq_id)
                if faq is None:
                    data={
                        "status":False,
                        "data":{},
                        "message":"Failed"
                    }   
                    return data    
                data={
                        "status":True,
                        "data":faq,
                        "message":"Success"
                    }   
                return data
            else:
                faq=add_faq(db=db,faqdetails=faqdetails)
                call_log(logger, description='faq created', status_code=200, api=request.url.path, ip=request.client.host)
                if faq is None:
                    data={
                        "status":False,
                        "data":{},
                        "message":"Failed"
                    }   
                    return data    
                data={
                        "status":True,
                        "data":faq,
                        "message":"Success"
                    }   
                return data
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Internal Server Error: {str(e)}")

@router.get("/get_faq/")
def getfaq(faq_id:int,db: Session = Depends(get_db)):
    try:
        faq = get_faq(db=db,faq_id=faq_id)
        if faq is None:
            data={
                "status":False,
                "data":{},
                "message":"Failed"
            }   
            return data    
        data={
                "status":True,
                "data":faq,
                "message":"Success"
            }   
        return data
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Internal Server Error: {str(e)}")
        
@router.get("/get_all_faq/")
def getallfaq(is_paginate:bool,pages:Optional[str]=None,db: Session = Depends(get_db),params: Params = Depends()):
    try:
        faqall = get_all_faq(db=db,pages=pages) 
        faq_responses = [CreatefaqResponse.from_orm(faq) for faq in faqall] 
        paginated_faq = paginate(faq_responses, params)
        if faqall is None:
            data={
                "status":False,
                "data":{},
                "message":"Failed"
            }   
            return data 
        if is_paginate: 
            data={
                    "status":True,
                    "data":paginated_faq,
                    "message":"Success"
                }   
            return data
        else:
            data={
                "status":True,
                "data":faqall,
                "message":"Success"
            }   
            return data
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Internal Server Error: {str(e)}")

@router.delete("/delete_faq/")
def deletefaq(faq_id:int,db: Session = Depends(get_db),token: str = Depends(oauth2_scheme)):
    try:
        payload = jwt.decode(token,SECRET_KEY, algorithms=[ALGORITHM])
        id: str = payload.get("sub")
        userid = id
        if userid:
            faq=delete_faq(db=db,faq_id=faq_id)
            if faq is None:
                data={
                    "status":False,
                    "data":{},
                    "message":"Failed"
                }   
                return data    
            data={
                    "status":True,
                    "data":"product deleted",
                    "message":"Success"
                }   
            return data
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Internal Server Error: {str(e)}")