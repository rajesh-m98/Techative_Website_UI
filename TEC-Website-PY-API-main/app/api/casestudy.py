from fastapi import APIRouter, Depends, HTTPException, Request,status, Form, File, UploadFile
from sqlalchemy.orm import Session
from app.schemas.casestudy import *
from app.crud.casestudy import *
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

@router.post("/add_casestudy/")
def addcasestudy(request:Request, casestudydetails: CreateCaseStudy, casestudy_id:Optional[int] = None, db: Session = Depends(get_db),token: str = Depends(oauth2_scheme)):
    try:
        payload = jwt.decode(token,SECRET_KEY, algorithms=[ALGORITHM])
        id: str = payload.get("sub")
        userid = id
        if userid:
            if casestudy_id:
                casestudy=update_casestudy(db=db,casestudydetails=casestudydetails,casestudy_id=casestudy_id)
                if casestudy is None:
                    data={
                        "status":False,
                        "data":{},
                        "message":"Failed"
                    }   
                    return data    
                data={
                        "status":True,
                        "data":casestudy,
                        "message":"Success"
                    }   
                return data
            else:
                casestudy=add_casestudy(db=db,casestudydetails=casestudydetails)
                call_log(logger, description='casestudy created', status_code=200, api=request.url.path, ip=request.client.host)
                if casestudy is None:
                    data={
                        "status":False,
                        "data":{},
                        "message":"Failed"
                    }   
                    return data    
                data={
                        "status":True,
                        "data":casestudy,
                        "message":"Success"
                    }   
                return data
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Internal Server Error: {str(e)}")

@router.patch("/create_casestudy_image/")
async def createcasestudyimage(images:List[UploadFile] = File(...),db: Session = Depends(get_db),token: str = Depends(oauth2_scheme)):
    try:
        payload = jwt.decode(token,SECRET_KEY, algorithms=[ALGORITHM])
        id: str = payload.get("sub")
        userid = id
        if userid:
            unique_filename=[]
            for image in images:
                image.file.seek(0)
                file_content = image.file.read()
                bannerimage=base64.b64encode(file_content)
                s3_file_path =  f"Techactive/dynamicwebsite/casestudy/{uuid.uuid4().hex}_{image.filename}"
                s3.put_object(Bucket=verification_bucket_name, Key=s3_file_path, Body=base64.b64decode(bannerimage))
                url = s3.generate_presigned_url(ClientMethod = 'get_object', Params = { 'Bucket': verification_bucket_name, 'Key': s3_file_path }, ExpiresIn=None)
                all_unique_filename = cloudfront_url + s3_file_path
                unique_filename.append(all_unique_filename)
            if unique_filename is None:
                data={
                    "status":False,
                    "data":{},
                    "message":"Failed"
                }   
                return data 
            data={
                    "status":True,
                    "data":unique_filename,
                    "message":"Success"
                }   
            return data
        else:
            raise HTTPException(status_code=403, detail="Permission denied")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Internal Server Error: {str(e)}")


@router.get("/get_casestudy/")
def getcasestudy(casestudy_id:int,db: Session = Depends(get_db)):
    try:
        casestudy = get_casestudy(db=db,casestudy_id=casestudy_id)
        if casestudy is None:
            data={
                "status":False,
                "data":{},
                "message":"Failed"
            }   
            return data    
        data={
                "status":True,
                "data":casestudy,
                "message":"Success"
            }   
        return data
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Internal Server Error: {str(e)}")
        
@router.get("/get_all_casestudy/")
def getallcasestudy(is_paginate:bool,industry:Optional[str]=None,db: Session = Depends(get_db),params: Params = Depends()):
    try:
        casestudyall = get_all_casestudy(db=db,industry=industry) 
        casestudy_responses = [CreateCaseStudyResponse.model_validate(casestudy) if hasattr(CreateCaseStudyResponse, 'model_validate') else CreateCaseStudyResponse.from_orm(casestudy) for casestudy in casestudyall] 
        paginated_casestudy = paginate(casestudy_responses, params)
        if casestudyall is None:
            data={
                "status":False,
                "data":{},
                "message":"Failed"
            }   
            return data 
        if is_paginate: 
            data={
                    "status":True,
                    "data":paginated_casestudy,
                    "message":"Success"
                }   
            return data
        else:
            data={
                "status":True,
                "data":casestudyall,
                "message":"Success"
            }   
            return data
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Internal Server Error: {str(e)}")

@router.delete("/delete_casestudy/")
def deletecasestudy(casestudy_id:int,db: Session = Depends(get_db),token: str = Depends(oauth2_scheme)):
    try:
        payload = jwt.decode(token,SECRET_KEY, algorithms=[ALGORITHM])
        id: str = payload.get("sub")
        userid = id
        if userid:
            casestudy=delete_casestudy(db=db,casestudy_id=casestudy_id)
            if casestudy is None:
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