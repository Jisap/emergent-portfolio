from fastapi import APIRouter, HTTPException
from motor.motor_asyncio import AsyncIOMotorClient
from models.portfolio import ContactMessage
from datetime import datetime
import os
from dotenv import load_dotenv
from pathlib import Path

# Load environment variables
ROOT_DIR = Path(__file__).parent.parent
load_dotenv(ROOT_DIR / '.env')

router = APIRouter()

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]
contact_collection = db.contact_messages


@router.post("/contact")
async def send_contact_message(message: ContactMessage):
    """Receive and store contact form message"""
    message_data = message.dict()
    message_data['created_at'] = datetime.utcnow()
    message_data['read'] = False
    
    result = await contact_collection.insert_one(message_data)
    
    if not result.inserted_id:
        raise HTTPException(status_code=500, detail="Failed to save message")
    
    return {
        "message": "Mensaje recibido correctamente. Te responderemos pronto.",
        "success": True
    }


@router.get("/contact/messages")
async def get_contact_messages():
    """Get all contact messages (for admin use)"""
    messages = await contact_collection.find().sort("created_at", -1).to_list(100)
    
    # Convert ObjectId to string for JSON serialization
    for msg in messages:
        msg['_id'] = str(msg['_id'])
    
    return messages