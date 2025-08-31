import numpy as np
from sklearn.metrics.pairwise import cosine_similarity
from typing import List, Tuple
import logging
from models.product import Product, ProductResponse
import asyncio

logger = logging.getLogger(__name__)

class SimilarityService:
    """Service for computing similarity between image embeddings"""
    
    def __init__(self):
        self.products = []
        self.embeddings_matrix = None
        
    def update_products(self, products: List[Product]):
        """Update the products and embeddings matrix"""
        self.products = products
        
        if products:
            # Convert embeddings to numpy array for efficient computation
            embeddings = [product.embedding for product in products]
            self.embeddings_matrix = np.array(embeddings)
            logger.info(f"✅ Updated similarity service with {len(products)} products")
        else:
            self.embeddings_matrix = None
            logger.warning("⚠️ No products available for similarity computation")
    
    async def find_similar_products(
        self, 
        query_embedding: List[float], 
        top_n: int = 10, 
        similarity_threshold: float = 0.5
    ) -> List[ProductResponse]:
        """
        Find the most similar products to the query embedding
        
        Args:
            query_embedding: Query image embedding
            top_n: Number of top similar products to return
            similarity_threshold: Minimum similarity score threshold
            
        Returns:
            List of similar products with similarity scores
        """
        try:
            if not self.products or self.embeddings_matrix is None:
                logger.warning("⚠️ No products available for similarity search")
                return []
            
            # Convert query embedding to numpy array
            query_embedding_array = np.array(query_embedding).reshape(1, -1)
            
            # Compute cosine similarity
            similarities = cosine_similarity(query_embedding_array, self.embeddings_matrix).flatten()
            
            # Create list of (product, similarity_score) tuples
            product_similarities = list(zip(self.products, similarities))
            
            # Filter by similarity threshold
            filtered_products = [
                (product, score) for product, score in product_similarities 
                if score >= similarity_threshold
            ]
            
            # Sort by similarity score (descending)
            filtered_products.sort(key=lambda x: x[1], reverse=True)
            
            # Take top N results
            top_products = filtered_products[:top_n]
            
            # Convert to ProductResponse objects
            results = []
            for product, similarity_score in top_products:
                product_response = ProductResponse(
                    id=product.id,
                    name=product.name,
                    category=product.category,
                    image_url=product.image_url,
                    price=product.price,
                    description=product.description,
                    brand=product.brand,
                    similarity_score=float(similarity_score)
                )
                results.append(product_response)
            
            logger.info(f"✅ Found {len(results)} similar products (threshold: {similarity_threshold})")
            return results
            
        except Exception as e:
            logger.error(f"❌ Error in similarity computation: {e}")
            raise
    
    async def find_most_similar_product(self, query_embedding: List[float]) -> Tuple[Product, float]:
        """Find the single most similar product"""
        try:
            similar_products = await self.find_similar_products(query_embedding, top_n=1)
            if similar_products:
                # Convert back to Product and get similarity score
                product = next(p for p in self.products if p.id == similar_products[0].id)
                return product, similar_products[0].similarity_score
            return None, 0.0
            
        except Exception as e:
            logger.error(f"❌ Error finding most similar product: {e}")
            raise
    
    def get_similarity_stats(self) -> dict:
        """Get statistics about the similarity service"""
        if not self.products:
            return {
                "total_products": 0,
                "embedding_dimension": 0,
                "status": "no_products"
            }
        
        return {
            "total_products": len(self.products),
            "embedding_dimension": len(self.products[0].embedding) if self.products else 0,
            "status": "ready"
        }
    
    async def batch_similarity_search(
        self, 
        query_embeddings: List[List[float]], 
        top_n: int = 5
    ) -> List[List[ProductResponse]]:
        """Perform batch similarity search for multiple query embeddings"""
        try:
            results = []
            for query_embedding in query_embeddings:
                similar_products = await self.find_similar_products(query_embedding, top_n)
                results.append(similar_products)
            
            logger.info(f"✅ Completed batch similarity search for {len(query_embeddings)} queries")
            return results
            
        except Exception as e:
            logger.error(f"❌ Error in batch similarity search: {e}")
            raise
