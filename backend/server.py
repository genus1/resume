from fastapi import FastAPI, APIRouter, HTTPException, Request
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ValidationError
from typing import List, Optional
import uuid
from datetime import datetime, timedelta
from models.contact import ContactMessageCreate, ContactMessage, ContactMessageResponse, ContactMessageListResponse


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Rate limiting storage (in production, use Redis)
rate_limit_storage = {}

def check_rate_limit(ip_address: str, limit: int = 5, window_minutes: int = 60) -> bool:
    """Simple rate limiting - max 5 requests per hour per IP"""
    now = datetime.utcnow()
    window_start = now - timedelta(minutes=window_minutes)
    
    if ip_address not in rate_limit_storage:
        rate_limit_storage[ip_address] = []
    
    # Clean old requests
    rate_limit_storage[ip_address] = [
        req_time for req_time in rate_limit_storage[ip_address] 
        if req_time > window_start
    ]
    
    # Check if limit exceeded
    if len(rate_limit_storage[ip_address]) >= limit:
        return False
    
    # Add current request
    rate_limit_storage[ip_address].append(now)
    return True

# Define Models
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Roger Johnsrud Portfolio API"}

@api_router.post("/contact", response_model=ContactMessageResponse)
async def create_contact_message(contact_data: ContactMessageCreate, request: Request):
    try:
        # Get client IP
        client_ip = request.client.host if request.client else "unknown"
        
        # Check rate limiting
        if not check_rate_limit(client_ip):
            raise HTTPException(
                status_code=429, 
                detail="Too many requests. Please try again later."
            )
        
        # Get user agent
        user_agent = request.headers.get("user-agent", "")
        
        # Create contact message
        contact_message = ContactMessage(
            **contact_data.dict(),
            ip_address=client_ip,
            user_agent=user_agent
        )
        
        # Save to database
        contact_dict = contact_message.dict()
        contact_dict['_id'] = contact_dict.pop('id')  # MongoDB uses _id
        
        result = await db.contact_messages.insert_one(contact_dict)
        
        if result.inserted_id:
            return ContactMessageResponse(
                success=True,
                message="Contact message sent successfully",
                id=contact_message.id
            )
        else:
            raise HTTPException(status_code=500, detail="Failed to save contact message")
            
    except ValidationError as e:
        raise HTTPException(status_code=400, detail=f"Validation error: {str(e)}")
    except Exception as e:
        logger.error(f"Error creating contact message: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

@api_router.get("/contact", response_model=ContactMessageListResponse)
async def get_contact_messages(skip: int = 0, limit: int = 50):
    """Admin endpoint to get contact messages"""
    try:
        # Get total count
        total = await db.contact_messages.count_documents({})
        
        # Get messages with pagination
        cursor = db.contact_messages.find().sort("created_at", -1).skip(skip).limit(limit)
        messages_data = await cursor.to_list(length=limit)
        
        # Convert to response format
        messages = []
        for msg_data in messages_data:
            msg_data['id'] = str(msg_data.pop('_id'))  # Convert _id back to id
            messages.append(ContactMessage(**msg_data))
        
        return ContactMessageListResponse(
            success=True,
            messages=messages,
            total=total
        )
        
    except Exception as e:
        logger.error(f"Error fetching contact messages: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.dict()
    status_obj = StatusCheck(**status_dict)
    _ = await db.status_checks.insert_one(status_obj.dict())
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**status_check) for status_check in status_checks]

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
