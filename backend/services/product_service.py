import json
import logging
from typing import List, Optional
from pathlib import Path
from models.product import Product, ProductResponse
from services.similarity_service import SimilarityService

logger = logging.getLogger(__name__)

class ProductService:
    """Service for managing product data"""
    
    def __init__(self, similarity_service: SimilarityService):
        self.products: List[Product] = []
        self.similarity_service = similarity_service
        self.data_file = Path("data/products.json")
        
    async def load_products(self):
        """Load products from JSON file and update similarity service"""
        try:
            # Ensure data directory exists
            self.data_file.parent.mkdir(exist_ok=True)
            
            if not self.data_file.exists():
                logger.warning("⚠️ No products.json found. Creating sample dataset...")
                await self._create_sample_dataset()
            
            # Load products from file
            with open(self.data_file, 'r', encoding='utf-8') as f:
                products_data = json.load(f)
            
            # Convert to Product objects
            self.products = []
            for product_data in products_data:
                product = Product(**product_data)
                self.products.append(product)
            
            # Update similarity service
            self.similarity_service.update_products(self.products)
            
            logger.info(f"✅ Loaded {len(self.products)} products successfully")
            
        except Exception as e:
            logger.error(f"❌ Failed to load products: {e}")
            raise
    
    async def _create_sample_dataset(self):
        """Create a sample dataset with 50 products"""
        try:
            # Try to run the product generator script
            import subprocess
            import sys
            
            try:
                # Run the product generator
                result = subprocess.run([
                    sys.executable, "generate_products.py"
                ], capture_output=True, text=True, cwd=self.data_file.parent.parent)
                
                if result.returncode == 0:
                    logger.info("✅ Product database generated successfully!")
                    # Reload the products
                    await self.load_products()
                    return
                else:
                    logger.warning(f"⚠️ Product generator failed: {result.stderr}")
            except Exception as e:
                logger.warning(f"⚠️ Could not run product generator: {e}")
            
            # Fallback to basic products if generator fails
            logger.info("🔄 Creating basic fallback dataset...")
            sample_products = []
            
            # Basic product structure
            basic_products = [
                {"name": "Sample Product 1", "category": "Electronics", "price": 99.99},
                {"name": "Sample Product 2", "category": "Clothing", "price": 49.99},
                {"name": "Sample Product 3", "category": "Footwear", "price": 79.99}
            ]
            
            for i, product_data in enumerate(basic_products, 1):
                embedding = [0.0] * 512
                embedding[i % 10] = 0.1  # Simple variation
                
                product = Product(
                    id=i,
                    name=product_data["name"],
                    category=product_data["category"],
                    image_url=f"https://picsum.photos/seed/product{i}/300/300",
                    embedding=embedding,
                    price=product_data["price"],
                    description=f"Sample product {i} for testing.",
                    brand="Sample Brand"
                )
                sample_products.append(product)
            
            # Save to file
            with open(self.data_file, 'w', encoding='utf-8') as f:
                json.dump([product.dict() for product in sample_products], f, indent=2)
            
            logger.info(f"✅ Created fallback dataset with {len(sample_products)} products")
            
        except Exception as e:
            logger.error(f"❌ Failed to create sample dataset: {e}")
            raise
    
    async def get_all_products(self) -> List[ProductResponse]:
        """Get all products without similarity scores"""
        try:
            return [
                ProductResponse(
                    id=product.id,
                    name=product.name,
                    category=product.category,
                    image_url=product.image_url,
                    price=product.price,
                    description=product.description,
                    brand=product.brand
                )
                for product in self.products
            ]
        except Exception as e:
            logger.error(f"❌ Failed to get all products: {e}")
            raise
    
    async def get_product_by_id(self, product_id: int) -> Optional[ProductResponse]:
        """Get a specific product by ID"""
        try:
            product = next((p for p in self.products if p.id == product_id), None)
            if product:
                return ProductResponse(
                    id=product.id,
                    name=product.name,
                    category=product.category,
                    image_url=product.image_url,
                    price=product.price,
                    description=product.description,
                    brand=product.brand
                )
            return None
        except Exception as e:
            logger.error(f"❌ Failed to get product by ID: {e}")
            raise
    
    async def get_products_by_category(self, category: str) -> List[ProductResponse]:
        """Get products by category"""
        try:
            category_products = [p for p in self.products if p.category.lower() == category.lower()]
            return [
                ProductResponse(
                    id=product.id,
                    name=product.name,
                    category=product.category,
                    image_url=product.image_url,
                    price=product.price,
                    description=product.description,
                    brand=product.brand
                )
                for product in category_products
            ]
        except Exception as e:
            logger.error(f"❌ Failed to get products by category: {e}")
            raise
    
    async def search_products(self, query: str) -> List[ProductResponse]:
        """Search products by name or description"""
        try:
            query_lower = query.lower()
            matching_products = [
                p for p in self.products 
                if query_lower in p.name.lower() or query_lower in p.description.lower()
            ]
            
            return [
                ProductResponse(
                    id=product.id,
                    name=product.name,
                    category=product.category,
                    image_url=product.image_url,
                    price=product.price,
                    description=product.description,
                    brand=product.brand
                )
                for product in matching_products
            ]
        except Exception as e:
            logger.error(f"❌ Failed to search products: {e}")
            raise
    
    def get_product_stats(self) -> dict:
        """Get statistics about the product database"""
        if not self.products:
            return {
                "total_products": 0,
                "categories": [],
                "status": "empty"
            }
        
        categories = list(set(p.category for p in self.products))
        return {
            "total_products": len(self.products),
            "categories": categories,
            "status": "loaded"
        }
