from fastapi import APIRouter, Depends, HTTPException, Request,status, Form, File, UploadFile
from sqlalchemy.orm import Session
from app.schemas.blog import *
from app.crud.blog import *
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

@router.post("/add_blog/")
def addblog(request:Request, blogdetails: CreateBlog, blog_id:Optional[int] = None, db: Session = Depends(get_db),token: str = Depends(oauth2_scheme)):
    try:
        payload = jwt.decode(token,SECRET_KEY, algorithms=[ALGORITHM])
        id: str = payload.get("sub")
        userid = id
        if userid:
            if blog_id:
                blog=update_blog(db=db,blogdetails=blogdetails,blog_id=blog_id)
                if blog is None:
                    data={
                        "status":False,
                        "data":{},
                        "message":"Failed"
                    }   
                    return data    
                data={
                        "status":True,
                        "data":blog,
                        "message":"Success"
                    }   
                return data
            else:
                blog=add_blog(db=db,blogdetails=blogdetails)
                call_log(logger, description='blog created', status_code=200, api=request.url.path, ip=request.client.host)
                if blog is None:
                    data={
                        "status":False,
                        "data":{},
                        "message":"Failed"
                    }   
                    return data    
                data={
                        "status":True,
                        "data":blog,
                        "message":"Success"
                    }   
                return data
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Internal Server Error: {str(e)}")

@router.patch("/create_blog_image/")
async def createblogimage(images:List[UploadFile] = File(...),db: Session = Depends(get_db),token: str = Depends(oauth2_scheme)):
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
                s3_file_path =  f"Techactive/dynamicwebsite/blog/{uuid.uuid4().hex}_{image.filename}"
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


@router.get("/get_blog/")
def getblog(blog_id:int,db: Session = Depends(get_db)):
    try:
        blog = get_blog(db=db,blog_id=blog_id)
        if blog is None:
            data={
                "status":False,
                "data":{},
                "message":"Failed"
            }   
            return data    
        data={
                "status":True,
                "data":blog,
                "message":"Success"
            }   
        return data
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Internal Server Error: {str(e)}")
        
@router.get("/get_all_blog/")
def getallblog(is_paginate:bool,industry:Optional[str]=None,db: Session = Depends(get_db),params: Params = Depends()):
    try:
        blogall = get_all_blog(db=db,industry=industry) 
        blog_responses = [CreateBlogResponse.model_validate(blog) if hasattr(CreateBlogResponse, 'model_validate') else CreateBlogResponse.from_orm(blog) for blog in blogall] 
        paginated_blog = paginate(blog_responses, params)
        if blogall is None:
            data={
                "status":False,
                "data":{},
                "message":"Failed"
            }   
            return data 
        if is_paginate: 
            data={
                    "status":True,
                    "data":paginated_blog,
                    "message":"Success"
                }   
            return data
        else:
            data={
                "status":True,
                "data":blogall,
                "message":"Success"
            }   
            return data
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Internal Server Error: {str(e)}")

@router.delete("/delete_blog/")
def deleteblog(blog_id:int,db: Session = Depends(get_db),token: str = Depends(oauth2_scheme)):
    try:
        payload = jwt.decode(token,SECRET_KEY, algorithms=[ALGORITHM])
        id: str = payload.get("sub")
        userid = id
        if userid:
            blog=delete_blog(db=db,blog_id=blog_id)
            if blog is None:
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