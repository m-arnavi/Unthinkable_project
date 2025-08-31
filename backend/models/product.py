from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

class Product(BaseModel):
    """Product model with embedding"""
    id: int
    name: str
    category: str
    image_url: str
    embedding: List[float]
    price: Optional[float] = None
    description: Optional[str] = None
    brand: Optional[str] = None
    created_at: Optional[datetime] = None

class ProductResponse(BaseModel):
    """Product response model for API responses"""
    id: int
    name: str
    category: str
    image_url: str
    price: Optional[float] = None
    description: Optional[str] = None
    brand: Optional[str] = None
    similarity_score: Optional[float] = None
    
    class Config:
        from_attributes = True

class UploadRequest(BaseModel):
    """Upload request model"""
    image_url: Optional[str] = None
    top_n: int = Field(default=10, ge=1, le=50)
    similarity_threshold: float = Field(default=0.5, ge=0.0, le=1.0)

class SearchResponse(BaseModel):
    """Search response model"""
    query_image: str
    results: List[ProductResponse]
    total_results: int
    search_time: float
    similarity_threshold: float
