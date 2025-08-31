import os
import logging
from typing import List, Optional
import asyncio
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image
import requests
from io import BytesIO
import hashlib
import cv2
from skimage.feature import local_binary_pattern, graycomatrix, graycoprops

logger = logging.getLogger(__name__)

class EmbeddingService:
    """Service for extracting image features using local computer vision techniques"""
    
    def __init__(self):
        self.executor = ThreadPoolExecutor(max_workers=4)
        self.feature_dimension = 512
        
        logger.info("✅ Local embedding service initialized successfully!")
    
    async def get_embedding_from_file(self, file) -> List[float]:
        """Extract embedding from uploaded file"""
        try:
            # Read and process image
            image_data = await file.read()
            image = Image.open(BytesIO(image_data)).convert('RGB')
            
            # Extract embedding
            embedding = await self._extract_embedding(image)
            
            logger.info(f"✅ Extracted embedding from file: {file.filename}")
            return embedding
            
        except Exception as e:
            logger.error(f"❌ Failed to extract embedding from file: {e}")
            raise
    
    async def get_embedding_from_url(self, image_url: str) -> List[float]:
        """Extract embedding from image URL"""
        try:
            # Download and process image
            response = requests.get(image_url, timeout=10)
            response.raise_for_status()
            
            image = Image.open(BytesIO(response.content)).convert('RGB')
            
            # Extract embedding
            embedding = await self._extract_embedding(image)
            
            logger.info(f"✅ Extracted embedding from URL: {image_url}")
            return embedding
            
        except Exception as e:
            logger.error(f"❌ Failed to extract embedding from URL: {e}")
            raise
    
    async def _extract_embedding(self, image: Image.Image) -> List[float]:
        """Extract embedding from PIL Image using local computer vision techniques"""
        try:
            # Convert PIL image to numpy array
            img_array = np.array(image)
            
            # Extract multiple types of features
            features = []
            
            # 1. Color features (histograms)
            color_features = self._extract_color_features(img_array)
            features.extend(color_features)
            
            # 2. Texture features (LBP, GLCM)
            texture_features = self._extract_texture_features(img_array)
            features.extend(texture_features)
            
            # 3. Edge and shape features
            edge_features = self._extract_edge_features(img_array)
            features.extend(edge_features)
            
            # 4. Statistical features
            stat_features = self._extract_statistical_features(img_array)
            features.extend(stat_features)
            
            # 5. Hash-based features for uniqueness
            hash_features = self._extract_hash_features(img_array)
            features.extend(hash_features)
            
            # Pad or truncate to target dimension
            while len(features) < self.feature_dimension:
                features.append(0.0)
            
            # Normalize the embedding
            embedding = features[:self.feature_dimension]
            normalized_embedding = self._normalize_embedding(embedding)
            
            return normalized_embedding
            
        except Exception as e:
            logger.error(f"❌ Feature extraction failed: {e}")
            # Fallback to simple hash-based embedding
            return self._generate_fallback_embedding(image)
    
    def _extract_color_features(self, img_array: np.ndarray) -> List[float]:
        """Extract color-based features"""
        features = []
        
        try:
            # RGB histograms
            for channel in range(3):
                hist = np.histogram(img_array[:, :, channel], bins=32, range=(0, 255))[0]
                hist = hist / np.sum(hist)  # Normalize
                features.extend(hist)
            
            # Grayscale histogram
            gray = np.mean(img_array, axis=2)
            gray_hist = np.histogram(gray, bins=32, range=(0, 255))[0]
            gray_hist = gray_hist / np.sum(gray_hist)
            features.extend(gray_hist)
            
            # Color moments (mean, std, skewness)
            for channel in range(3):
                channel_data = img_array[:, :, channel]
                features.extend([
                    np.mean(channel_data) / 255,
                    np.std(channel_data) / 255,
                    self._skewness(channel_data) / 255
                ])
            
        except Exception as e:
            logger.warning(f"Color feature extraction failed: {e}")
            features.extend([0.0] * 128)  # Default values
        
        return features
    
    def _extract_texture_features(self, img_array: np.ndarray) -> List[float]:
        """Extract texture-based features"""
        features = []
        
        try:
            # Convert to grayscale for texture analysis
            gray = cv2.cvtColor(img_array, cv2.COLOR_RGB2GRAY)
            
            # Local Binary Pattern (LBP)
            lbp = local_binary_pattern(gray, P=8, R=1, method='uniform')
            lbp_hist, _ = np.histogram(lbp, bins=10, range=(0, 10))
            lbp_hist = lbp_hist / np.sum(lbp_hist)
            features.extend(lbp_hist)
            
            # Gray Level Co-occurrence Matrix (GLCM)
            glcm = graycomatrix(gray, [1], [0, 45, 90, 135], levels=256, symmetric=True, normed=True)
            
            # GLCM properties
            for angle in range(4):
                contrast = graycoprops(glcm, 'contrast')[0, angle]
                dissimilarity = graycoprops(glcm, 'dissimilarity')[0, angle]
                homogeneity = graycoprops(glcm, 'homogeneity')[0, angle]
                energy = graycoprops(glcm, 'energy')[0, angle]
                correlation = graycoprops(glcm, 'correlation')[0, angle]
                
                features.extend([contrast, dissimilarity, homogeneity, energy, correlation])
            
        except Exception as e:
            logger.warning(f"Texture feature extraction failed: {e}")
            features.extend([0.0] * 30)  # Default values
        
        return features
    
    def _extract_edge_features(self, img_array: np.ndarray) -> List[float]:
        """Extract edge and shape features"""
        features = []
        
        try:
            # Convert to grayscale
            gray = cv2.cvtColor(img_array, cv2.COLOR_RGB2GRAY)
            
            # Edge detection
            edges = cv2.Canny(gray, 50, 150)
            
            # Edge density
            edge_density = np.sum(edges > 0) / (edges.shape[0] * edges.shape[1])
            features.append(edge_density)
            
            # Contour analysis
            contours, _ = cv2.findContours(edges, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
            
            if contours:
                # Number of contours
                features.append(len(contours))
                
                # Total contour area
                total_area = sum(cv2.contourArea(c) for c in contours)
                features.append(total_area / (gray.shape[0] * gray.shape[1]))
                
                # Average contour perimeter
                perimeters = [cv2.arcLength(c, True) for c in contours]
                features.append(np.mean(perimeters) if perimeters else 0)
            else:
                features.extend([0, 0, 0])
            
            # Gradient magnitude
            grad_x = cv2.Sobel(gray, cv2.CV_64F, 1, 0, ksize=3)
            grad_y = cv2.Sobel(gray, cv2.CV_64F, 0, 1, ksize=3)
            gradient_magnitude = np.sqrt(grad_x**2 + grad_y**2)
            
            features.extend([
                np.mean(gradient_magnitude),
                np.std(gradient_magnitude),
                np.max(gradient_magnitude)
            ])
            
        except Exception as e:
            logger.warning(f"Edge feature extraction failed: {e}")
            features.extend([0.0] * 7)  # Default values
        
        return features
    
    def _extract_statistical_features(self, img_array: np.ndarray) -> List[float]:
        """Extract statistical features"""
        features = []
        
        try:
            # Basic statistics
            features.extend([
                np.mean(img_array),
                np.std(img_array),
                np.median(img_array),
                np.max(img_array),
                np.min(img_array)
            ])
            
            # Percentiles
            percentiles = [10, 25, 50, 75, 90]
            for p in percentiles:
                features.append(np.percentile(img_array, p))
            
            # Skewness and kurtosis for each channel
            for channel in range(3):
                channel_data = img_array[:, :, channel]
                features.extend([
                    self._skewness(channel_data),
                    self._kurtosis(channel_data)
                ])
            
        except Exception as e:
            logger.warning(f"Statistical feature extraction failed: {e}")
            features.extend([0.0] * 20)  # Default values
        
        return features
    
    def _extract_hash_features(self, img_array: np.ndarray) -> List[float]:
        """Extract hash-based features for uniqueness"""
        features = []
        
        try:
            # Image hash
            img_hash = hashlib.md5(img_array.tobytes()).hexdigest()
            
            # Convert hash to numerical values
            for i in range(0, min(32, len(img_hash)), 2):
                hex_val = img_hash[i:i+2]
                features.append(int(hex_val, 16) / 255.0)
            
            # DCT-based hash (simplified)
            gray = cv2.cvtColor(img_array, cv2.COLOR_RGB2GRAY)
            gray_resized = cv2.resize(gray, (8, 8))
            dct = cv2.dct(np.float32(gray_resized))
            
            # Use DCT coefficients as features
            dct_features = dct[:4, :4].flatten()  # Top-left 4x4 coefficients
            dct_features = (dct_features - np.min(dct_features)) / (np.max(dct_features) - np.min(dct_features))
            features.extend(dct_features)
            
        except Exception as e:
            logger.warning(f"Hash feature extraction failed: {e}")
            features.extend([0.0] * 48)  # Default values
        
        return features
    
    def _skewness(self, data: np.ndarray) -> float:
        """Calculate skewness of data"""
        try:
            mean = np.mean(data)
            std = np.std(data)
            if std == 0:
                return 0.0
            skew = np.mean(((data - mean) / std) ** 3)
            return skew
        except:
            return 0.0
    
    def _kurtosis(self, data: np.ndarray) -> float:
        """Calculate kurtosis of data"""
        try:
            mean = np.mean(data)
            std = np.std(data)
            if std == 0:
                return 0.0
            kurt = np.mean(((data - mean) / std) ** 4) - 3
            return kurt
        except:
            return 0.0
    
    def _generate_fallback_embedding(self, image: Image.Image) -> List[float]:
        """Generate a simple hash-based embedding as final fallback"""
        try:
            # Create a simple hash-based embedding
            img_array = np.array(image)
            
            # Use image dimensions and simple statistics
            height, width = img_array.shape[:2]
            
            # Create a deterministic embedding based on image properties
            features = []
            
            # Image dimensions (normalized)
            features.extend([height / 1000, width / 1000])
            
            # Average RGB values
            features.extend([
                np.mean(img_array[:, :, 0]) / 255,
                np.mean(img_array[:, :, 1]) / 255,
                np.mean(img_array[:, :, 2]) / 255
            ])
            
            # Simple hash from image data
            img_hash = hash(str(img_array.tobytes())) % 10000
            features.append(img_hash / 10000)
            
            # Fill remaining with zeros
            while len(features) < self.feature_dimension:
                features.append(0.0)
            
            logger.info("🔄 Using fallback embedding generation")
            return features[:self.feature_dimension]
            
        except Exception as e:
            logger.error(f"❌ Fallback embedding generation failed: {e}")
            # Return zero vector as last resort
            return [0.0] * self.feature_dimension
    
    def _normalize_embedding(self, embedding: List[float]) -> List[float]:
        """Normalize embedding vector"""
        try:
            embedding_array = np.array(embedding)
            norm = np.linalg.norm(embedding_array)
            if norm > 0:
                normalized = embedding_array / norm
            else:
                normalized = embedding_array
            
            return normalized.tolist()
            
        except Exception as e:
            logger.error(f"❌ Embedding normalization failed: {e}")
            return embedding
    
    def get_embedding_dimension(self) -> int:
        """Get the dimension of embeddings"""
        return self.feature_dimension
    
    async def close(self):
        """Clean up resources"""
        if self.executor:
            self.executor.shutdown(wait=True)
