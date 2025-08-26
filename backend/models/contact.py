from pydantic import BaseModel, Field, EmailStr, validator
from typing import Optional
from datetime import datetime
import uuid

class ContactMessageCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    email: EmailStr
    subject: str = Field(..., min_length=1, max_length=200)
    message: str = Field(..., min_length=10, max_length=2000)
    
    @validator('name')
    def validate_name(cls, v):
        # Allow only letters, spaces, hyphens, and apostrophes
        import re
        if not re.match(r"^[a-zA-Z\s\-']+$", v.strip()):
            raise ValueError('Name can only contain letters, spaces, hyphens, and apostrophes')
        return v.strip()
    
    @validator('subject')
    def validate_subject(cls, v):
        return v.strip()
    
    @validator('message') 
    def validate_message(cls, v):
        return v.strip()

class ContactMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    subject: str
    message: str
    read: bool = Field(default=False)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    ip_address: Optional[str] = None
    user_agent: Optional[str] = None

    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

class ContactMessageResponse(BaseModel):
    success: bool
    message: str
    id: Optional[str] = None

class ContactMessageListResponse(BaseModel):
    success: bool
    messages: list[ContactMessage]
    total: int