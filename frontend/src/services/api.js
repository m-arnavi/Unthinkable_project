import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  timeout: 30000, // 30 seconds timeout for image processing
  headers: {
    'Content-Type': 'multipart/form-data',
  },
});

// Get API key from environment or use default for development
const API_KEY = import.meta.env.VITE_API_KEY || 'demo_key_for_development';

// Add API key to all requests
api.interceptors.request.use(
  (config) => {
    config.headers['X-API-Key'] = API_KEY;
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ API Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('❌ API Response Error:', error);
    
    // Enhanced error handling
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;
      
      switch (status) {
        case 400:
          throw new Error(data.detail || 'Invalid request. Please check your input.');
        case 404:
          throw new Error('Resource not found. Please try again.');
        case 413:
          throw new Error('Image file is too large. Please use a smaller image.');
        case 422:
          throw new Error('Invalid image format. Please use JPG, PNG, or GIF.');
        case 500:
          throw new Error('Server error. Please try again later.');
        case 503:
          throw new Error('Service temporarily unavailable. Please try again later.');
        default:
          throw new Error(data.detail || `Request failed with status ${status}`);
      }
    } else if (error.request) {
      // Request was made but no response received
      throw new Error('No response from server. Please check your internet connection.');
    } else {
      // Something else happened
      throw new Error('An unexpected error occurred. Please try again.');
    }
  }
);

/**
 * Search for similar products using an uploaded image file
 * @param {File} imageFile - The image file to search with
 * @param {number} similarityThreshold - Minimum similarity score (0.0 to 1.0)
 * @returns {Promise<Array>} Array of similar products
 */
export const searchByImage = async (imageFile, similarityThreshold = 0.7) => {
  try {
    const formData = new FormData();
    formData.append('file', imageFile);
    formData.append('similarity_threshold', similarityThreshold);
    formData.append('top_n', 20); // Get top 20 results

    const response = await api.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  } catch (error) {
    console.error('❌ Image search failed:', error);
    throw error;
  }
};

/**
 * Search for similar products using an image URL
 * @param {string} imageUrl - The URL of the image to search with
 * @param {number} similarityThreshold - Minimum similarity score (0.0 to 1.0)
 * @returns {Promise<Array>} Array of similar products
 */
export const searchByUrl = async (imageUrl, similarityThreshold = 0.7) => {
  try {
    const formData = new FormData();
    formData.append('image_url', imageUrl);
    formData.append('similarity_threshold', similarityThreshold);
    formData.append('top_n', 20); // Get top 20 results

    const response = await api.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  } catch (error) {
    console.error('❌ URL search failed:', error);
    throw error;
  }
};

/**
 * Get all products from the database
 * @returns {Promise<Array>} Array of all products
 */
export const getAllProducts = async () => {
  try {
    const response = await api.get('/products');
    return response.data;
  } catch (error) {
    console.error('❌ Failed to fetch products:', error);
    throw error;
  }
};

/**
 * Get a specific product by ID
 * @param {number} productId - The product ID
 * @returns {Promise<Object>} Product object
 */
export const getProductById = async (productId) => {
  try {
    const response = await api.get(`/products/${productId}`);
    return response.data;
  } catch (error) {
    console.error(`❌ Failed to fetch product ${productId}:`, error);
    throw error;
  }
};

/**
 * Get products by category
 * @param {string} category - The category to filter by
 * @returns {Promise<Array>} Array of products in the category
 */
export const getProductsByCategory = async (category) => {
  try {
    const allProducts = await getAllProducts();
    return allProducts.filter(product => product.category === category);
  } catch (error) {
    console.error(`❌ Failed to fetch products by category ${category}:`, error);
    throw error;
  }
};

/**
 * Search products by name or description
 * @param {string} query - The search query
 * @returns {Promise<Array>} Array of matching products
 */
export const searchProducts = async (query) => {
  try {
    const allProducts = await getAllProducts();
    const queryLower = query.toLowerCase();
    
    return allProducts.filter(product => 
      product.name.toLowerCase().includes(queryLower) ||
      (product.description && product.description.toLowerCase().includes(queryLower)) ||
      product.category.toLowerCase().includes(queryLower)
    );
  } catch (error) {
    console.error(`❌ Failed to search products with query "${query}":`, error);
    throw error;
  }
};

/**
 * Check if the API is healthy and responsive
 * @returns {Promise<boolean>} True if API is healthy
 */
export const checkApiHealth = async () => {
  try {
    const response = await api.get('/health');
    return response.data.status === 'healthy';
  } catch (error) {
    console.error('❌ API health check failed:', error);
    return false;
  }
};

/**
 * Get API statistics and information
 * @returns {Promise<Object>} API information
 */
export const getApiInfo = async () => {
  try {
    const response = await api.get('/');
    return response.data;
  } catch (error) {
    console.error('❌ Failed to fetch API info:', error);
    throw error;
  }
};

export default api;
