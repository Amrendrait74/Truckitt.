from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta
from passlib.context import CryptContext
import jwt

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()

SECRET_KEY = os.environ.get('JWT_SECRET_KEY', 'your-secret-key-change-in-production')
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 10080

class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    name: str
    phone: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    name: str
    phone: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str
    user: User

class TruckType(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    type: str
    name: str
    base_price: float
    capacity: str
    description: str
    image_url: str
    dimensions: str

class BookingCreate(BaseModel):
    truck_type: str
    pickup_location: str
    drop_location: str
    pickup_date: str
    pickup_time: str
    contact_phone: str
    notes: Optional[str] = ""

class PriceEstimate(BaseModel):
    truck_type: str
    pickup_location: str
    drop_location: str

class PriceEstimateResponse(BaseModel):
    estimated_price: float
    base_price: float
    distance_charge: float
    truck_type: str

class Booking(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    truck_type: str
    pickup_location: str
    drop_location: str
    pickup_date: str
    pickup_time: str
    contact_phone: str
    notes: str
    price: float
    status: str = "pending"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def create_access_token(data: dict) -> str:
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)) -> dict:
    try:
        token = credentials.credentials
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id is None:
            raise HTTPException(status_code=401, detail="Invalid authentication credentials")
        return {"user_id": user_id}
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token has expired")
    except jwt.JWTError:
        raise HTTPException(status_code=401, detail="Could not validate credentials")

@api_router.post("/auth/register", response_model=Token)
async def register(user_data: UserCreate):
    existing_user = await db.users.find_one({"email": user_data.email}, {"_id": 0})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    user = User(
        email=user_data.email,
        name=user_data.name,
        phone=user_data.phone
    )
    
    user_dict = user.model_dump()
    user_dict['password_hash'] = get_password_hash(user_data.password)
    user_dict['created_at'] = user_dict['created_at'].isoformat()
    
    await db.users.insert_one(user_dict)
    
    access_token = create_access_token(data={"sub": user.id})
    return Token(access_token=access_token, token_type="bearer", user=user)

@api_router.post("/auth/login", response_model=Token)
async def login(credentials: UserLogin):
    user_doc = await db.users.find_one({"email": credentials.email}, {"_id": 0})
    if not user_doc:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    if not verify_password(credentials.password, user_doc['password_hash']):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    if isinstance(user_doc['created_at'], str):
        user_doc['created_at'] = datetime.fromisoformat(user_doc['created_at'])
    
    user = User(**{k: v for k, v in user_doc.items() if k != 'password_hash'})
    access_token = create_access_token(data={"sub": user.id})
    return Token(access_token=access_token, token_type="bearer", user=user)

@api_router.get("/trucks", response_model=List[TruckType])
async def get_trucks():
    trucks = await db.trucks.find({}, {"_id": 0}).to_list(100)
    if not trucks:
        default_trucks = [
            {
                "id": "mini",
                "type": "mini",
                "name": "Mini Truck",
                "base_price": 500.0,
                "capacity": "500 kg",
                "description": "Perfect for small deliveries and local moves",
                "image_url": "https://images.unsplash.com/photo-1616620257724-efd171320273?crop=entropy&cs=srgb&fm=jpg&q=85",
                "dimensions": "6ft x 4ft x 4ft"
            },
            {
                "id": "normal",
                "type": "normal",
                "name": "Normal Truck",
                "base_price": 1000.0,
                "capacity": "1500 kg",
                "description": "Standard truck for medium-sized cargo",
                "image_url": "https://images.unsplash.com/photo-1668652164517-c760a97e6fc3?crop=entropy&cs=srgb&fm=jpg&q=85",
                "dimensions": "10ft x 6ft x 6ft"
            },
            {
                "id": "large",
                "type": "large",
                "name": "Large Truck",
                "base_price": 2000.0,
                "capacity": "3000 kg",
                "description": "For heavy loads and bulk deliveries",
                "image_url": "https://images.unsplash.com/photo-1601467995997-ac1ae9a8fff4?crop=entropy&cs=srgb&fm=jpg&q=85",
                "dimensions": "14ft x 7ft x 7ft"
            },
            {
                "id": "xl",
                "type": "xl",
                "name": "XL Truck",
                "base_price": 3500.0,
                "capacity": "5000 kg",
                "description": "Maximum capacity for large-scale transport",
                "image_url": "https://images.unsplash.com/photo-1734903251828-b8d4c0423e56?crop=entropy&cs=srgb&fm=jpg&q=85",
                "dimensions": "20ft x 8ft x 8ft"
            }
        ]
        await db.trucks.insert_many(default_trucks)
        return default_trucks
    return trucks

@api_router.post("/bookings/estimate", response_model=PriceEstimateResponse)
async def estimate_price(estimate_data: PriceEstimate):
    truck = await db.trucks.find_one({"type": estimate_data.truck_type}, {"_id": 0})
    if not truck:
        raise HTTPException(status_code=404, detail="Truck type not found")
    
    base_price = truck['base_price']
    distance_multiplier = len(estimate_data.pickup_location) + len(estimate_data.drop_location)
    distance_charge = distance_multiplier * 5.0
    
    estimated_price = base_price + distance_charge
    
    return PriceEstimateResponse(
        estimated_price=round(estimated_price, 2),
        base_price=base_price,
        distance_charge=round(distance_charge, 2),
        truck_type=estimate_data.truck_type
    )

@api_router.post("/bookings", response_model=Booking)
async def create_booking(booking_data: BookingCreate, current_user: dict = Depends(get_current_user)):
    estimate_data = PriceEstimate(
        truck_type=booking_data.truck_type,
        pickup_location=booking_data.pickup_location,
        drop_location=booking_data.drop_location
    )
    price_estimate = await estimate_price(estimate_data)
    
    booking = Booking(
        user_id=current_user['user_id'],
        truck_type=booking_data.truck_type,
        pickup_location=booking_data.pickup_location,
        drop_location=booking_data.drop_location,
        pickup_date=booking_data.pickup_date,
        pickup_time=booking_data.pickup_time,
        contact_phone=booking_data.contact_phone,
        notes=booking_data.notes or "",
        price=price_estimate.estimated_price,
        status="confirmed"
    )
    
    booking_dict = booking.model_dump()
    booking_dict['created_at'] = booking_dict['created_at'].isoformat()
    
    await db.bookings.insert_one(booking_dict)
    return booking

@api_router.get("/bookings", response_model=List[Booking])
async def get_bookings(current_user: dict = Depends(get_current_user)):
    bookings = await db.bookings.find({"user_id": current_user['user_id']}, {"_id": 0}).to_list(100)
    
    for booking in bookings:
        if isinstance(booking['created_at'], str):
            booking['created_at'] = datetime.fromisoformat(booking['created_at'])
    
    bookings.sort(key=lambda x: x['created_at'], reverse=True)
    return bookings

@api_router.get("/bookings/{booking_id}", response_model=Booking)
async def get_booking(booking_id: str, current_user: dict = Depends(get_current_user)):
    booking = await db.bookings.find_one(
        {"id": booking_id, "user_id": current_user['user_id']}, 
        {"_id": 0}
    )
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    
    if isinstance(booking['created_at'], str):
        booking['created_at'] = datetime.fromisoformat(booking['created_at'])
    
    return Booking(**booking)

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()