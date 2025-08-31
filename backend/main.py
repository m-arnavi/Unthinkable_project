from fastapi import FastAPI, File, UploadFile, HTTPException, Form, Depends, Header
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
import uvicorn
import os
from typing import List, Optional
import json
from pathlib import Path
from dotenv import load_dotenv

from models.product import Product, ProductResponse
from services.embedding_service import EmbeddingService
from services.similarity_service import SimilarityService
from services.product_service import ProductService

# Load environment variables
load_dotenv()

# Initialize FastAPI app
app = FastAPI(
    title="Visual Product Matcher API",
    description="AI-powered visual product matching using Google Cloud Vision API",
    version="1.0.0"
)

# Get CORS configuration from environment
allowed_origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:5173,http://localhost:3000").split(",")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)

# Mount static files for uploaded images
os.makedirs("uploads", exist_ok=True)
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

# Initialize services
embedding_service = EmbeddingService()
similarity_service = SimilarityService()
product_service = ProductService(similarity_service)

# Security configuration (optional for development)
API_KEY = os.getenv("API_KEY", "demo_key_for_development")
API_KEY_HEADER = os.getenv("API_KEY_HEADER", "X-API-Key")

def verify_api_key(api_key: str = Header(None)):
    """Verify API key for protected endpoints (optional in development)"""
    if not api_key:
        # Allow requests without API key in development
        return "demo_key_for_development"
    if api_key != API_KEY:
        # Allow demo key in development
        if api_key == "demo_key_for_development":
            return api_key
        raise HTTPException(
            status_code=403, 
            detail="Invalid API key"
        )
    return api_key

@app.on_event("startup")
async def startup_event():
    """Initialize services on startup"""
    await product_service.load_products()
    print("🚀 Visual Product Matcher API started successfully!")

@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "Visual Product Matcher API",
        "version": "1.0.0",
        "endpoints": {
            "upload": "/upload",
            "products": "/products",
            "search": "/search"
        }
    }

@app.post("/upload", response_model=List[ProductResponse])
async def upload_image(
    file: Optional[UploadFile] = File(None),
    image_url: Optional[str] = Form(None),
    top_n: int = Form(10),
    similarity_threshold: float = Form(0.5),
    api_key: str = Depends(verify_api_key)
):
    """
    Upload an image (file or URL) and find similar products
    
    Args:
        file: Image file upload
        image_url: URL of the image
        top_n: Number of top similar products to return
        similarity_threshold: Minimum similarity score threshold
    
    Returns:
        List of similar products with similarity scores
    """
    try:
        if not file and not image_url:
            raise HTTPException(
                status_code=400, 
                detail="Either file or image_url must be provided"
            )
        
        # Get image embedding
        if file:
            embedding = await embedding_service.get_embedding_from_file(file)
        else:
            embedding = await embedding_service.get_embedding_from_url(image_url)
        
        # Find similar products
        similar_products = await similarity_service.find_similar_products(
            embedding, 
            top_n, 
            similarity_threshold
        )
        
        return similar_products
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/products", response_model=List[ProductResponse])
async def get_products():
    """Get all products"""
    try:
        return await product_service.get_all_products()
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/products/{product_id}", response_model=ProductResponse)
async def get_product(product_id: int):
    """Get a specific product by ID"""
    try:
        product = await product_service.get_product_by_id(product_id)
        if not product:
            raise HTTPException(status_code=404, detail="Product not found")
        return product
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "Visual Product Matcher API"}

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )
