# 🚀 Visual Product Matcher

> **Revolutionizing product discovery through intelligent visual search**

A cutting-edge full-stack web application that uses AI-powered image recognition to find visually similar products. Upload an image or provide a URL, and instantly discover products that match your visual preferences.

![Visual Product Matcher](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![Python](https://img.shields.io/badge/Python-3.8+-blue)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104.1-green)
![Computer Vision](https://img.shields.io/badge/AI-Computer%20Vision-blue)

## ✨ Features

- **🤖 AI-Powered Matching**: Advanced computer vision techniques extract intricate visual features for precise similarity matching
- **📱 Modern UI/UX**: Beautiful, responsive design with smooth animations and dark theme
- **🔍 Dual Input Methods**: Upload images directly or provide image URLs
- **⚡ Real-time Results**: Lightning-fast similarity computation with customizable thresholds
- **📊 Smart Filtering**: Category-based filtering and multiple sorting options
- **🎯 Similarity Scoring**: Visual similarity scores with color-coded indicators
- **📱 Mobile Responsive**: Optimized for all device sizes
- **🚀 Production Ready**: Comprehensive error handling and loading states

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend       │    │   AI Model      │
│   (React)       │◄──►│   (FastAPI)     │◄──►│   (CLIP)        │
│                 │    │                 │    │                 │
│ • Image Upload  │    │ • Image Proc    │    │ • Embeddings    │
│ • Results Grid  │    │ • Similarity    │    │ • Feature Ext.  │
│ • Animations    │    │ • Product DB    │    │ • Neural Net    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks and functional components
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **Lucide React** - Beautiful, consistent icons
- **Axios** - HTTP client for API communication

### Backend
- **FastAPI** - Modern, fast web framework for building APIs
- **Python 3.8+** - High-level programming language
- **OpenCV & scikit-image** - Advanced computer vision and image processing
- **scikit-learn** - Machine learning library for similarity computation
- **Pillow** - Python Imaging Library for image processing

### Infrastructure
- **Vercel** - Frontend deployment platform
- **Render** - Backend deployment platform
- **SQLite/JSON** - Lightweight data storage

## 🚀 Quick Start

### Prerequisites

- **Python 3.8+**
- **Node.js 16+**
- **npm or yarn**

### 🎯 **One-Command Setup (Recommended)**

```bash
# On macOS/Linux:
./start.sh

# On Windows:
start.bat
```

This will automatically:
- ✅ Install all dependencies
- ✅ Generate the product database
- ✅ Start both backend and frontend
- ✅ Open the application in your browser

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/visual-product-matcher.git
cd visual-product-matcher
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start the server
python run.py
```

The backend will be available at `http://localhost:8000`

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will be available at `http://localhost:5173`

### 4. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs
- **Interactive API**: http://localhost:8000/redoc

## 📊 Product Database

The system includes a comprehensive product database with **50+ products** across multiple categories:

- **Footwear** (10 products): Nike, Adidas, Converse, Vans, New Balance, etc.
- **Electronics** (10 products): iPhone, Samsung, MacBook, Sony, Nintendo, etc.
- **Clothing** (10 products): Levi's, Uniqlo, Patagonia, North Face, Lululemon, etc.
- **Home & Garden** (10 products): IKEA, Philips, Dyson, KitchenAid, Le Creuset, etc.
- **Sports & Outdoors** (10 products): Wilson, Nike, Under Armour, Columbia, Yeti, etc.

Each product includes:
- High-quality product images (via Picsum Photos)
- Realistic pricing and descriptions
- Brand information
- Pre-computed embeddings for fast similarity search

The database is automatically generated when you run the startup scripts.

## 📁 Project Structure

```
visual-product-matcher/
├── backend/                 # FastAPI backend
│   ├── main.py             # Main FastAPI application
│   ├── models/             # Pydantic models
│   │   └── product.py      # Product data models
│   ├── services/           # Business logic services
│   │   ├── embedding_service.py    # CLIP model service
│   │   ├── similarity_service.py   # Similarity computation
│   │   └── product_service.py      # Product management
│   ├── data/               # Data storage
│   │   └── products.json   # Product database
│   ├── requirements.txt     # Python dependencies
│   └── run.py              # Server startup script
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── Header.jsx          # Navigation header
│   │   │   ├── ImageUpload.jsx     # Image upload component
│   │   │   ├── SearchResults.jsx   # Results display
│   │   │   ├── LoadingSpinner.jsx  # Loading animation
│   │   │   └── ErrorMessage.jsx    # Error handling
│   │   ├── services/       # API services
│   │   │   └── api.js      # HTTP client and API calls
│   │   ├── App.jsx         # Main application component
│   │   └── main.jsx        # Application entry point
│   ├── package.json        # Node.js dependencies
│   └── tailwind.config.js  # Tailwind CSS configuration
├── README.md               # This file
└── .gitignore             # Git ignore rules
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the backend directory:

```bash
# Backend Configuration
HOST=0.0.0.0
PORT=8000
RELOAD=true

# AI Model Configuration
MODEL_NAME=openai/clip-vit-base-patch32
EMBEDDING_DIMENSION=512

# Database Configuration
DATA_FILE=data/products.json
```

### Frontend Configuration

Create a `.env` file in the frontend directory:

```bash
# API Configuration
VITE_API_URL=http://localhost:8000

# Application Configuration
VITE_APP_NAME=Visual Product Matcher
VITE_APP_VERSION=1.0.0
```

## 📊 API Endpoints

### Core Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | API information and available endpoints |
| `GET` | `/health` | Health check endpoint |
| `GET` | `/products` | Get all products |
| `GET` | `/products/{id}` | Get product by ID |
| `POST` | `/upload` | Upload image and find similar products |

### Upload Endpoint Parameters

```json
{
  "file": "image_file (optional)",
  "image_url": "string (optional)",
  "top_n": "integer (default: 10)",
  "similarity_threshold": "float (default: 0.5)"
}
```

### Response Format

```json
[
  {
    "id": 1,
    "name": "Product Name",
    "category": "Category",
    "image_url": "https://example.com/image.jpg",
    "price": 99.99,
    "description": "Product description",
    "brand": "Brand Name",
    "similarity_score": 0.85
  }
]
```

## 🎨 Customization

### Styling

The application uses Tailwind CSS with a custom color scheme. You can modify the theme in:

- `frontend/tailwind.config.js` - Tailwind configuration
- `frontend/src/index.css` - Global styles
- Component-specific classes in each component

### AI Model

To use a different CLIP model, update the `MODEL_NAME` in:

```python
# backend/services/embedding_service.py
self.model = CLIPModel.from_pretrained("your-model-name")
```

### Product Categories

Add new product categories in:

```python
# backend/services/product_service.py
categories = {
    "Your Category": [
        "Product 1",
        "Product 2"
    ]
}
```

## 🚀 Deployment

### Frontend (Vercel)

1. **Connect Repository**
   ```bash
   # Install Vercel CLI
   npm i -g vercel
   
   # Deploy
   vercel --prod
   ```

2. **Environment Variables**
   - Set `VITE_API_URL` to your backend URL

### Backend (Render)

1. **Create Render Service**
   - Connect your GitHub repository
   - Set build command: `pip install -r requirements.txt`
   - Set start command: `python run.py`

2. **Environment Variables**
   - Set `HOST=0.0.0.0`
   - Set `PORT=$PORT`
   - Set `RELOAD=false`

### Alternative Deployment Options

- **Frontend**: Netlify, GitHub Pages, AWS S3
- **Backend**: Heroku, DigitalOcean, AWS EC2, Google Cloud

## 🧪 Testing

### Backend Testing

```bash
cd backend

# Run with pytest
pip install pytest
pytest

# Run with coverage
pip install pytest-cov
pytest --cov=.
```

### Frontend Testing

```bash
cd frontend

# Run tests
npm test

# Run with coverage
npm test -- --coverage
```

## 🔍 Troubleshooting

### Common Issues

1. **CLIP Model Loading**
   - Ensure sufficient RAM (4GB+ recommended)
   - Check internet connection for model download
   - Verify PyTorch installation

2. **Image Processing Errors**
   - Check image format (JPG, PNG, GIF supported)
   - Ensure image file size < 10MB
   - Verify image URL accessibility

3. **CORS Issues**
   - Check backend CORS configuration
   - Verify frontend API URL
   - Check browser console for errors

### Performance Optimization

1. **Model Optimization**
   - Use smaller CLIP model variants
   - Enable model quantization
   - Implement model caching

2. **Database Optimization**
   - Use database indexing
   - Implement connection pooling
   - Add result caching

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow PEP 8 for Python code
- Use ESLint for JavaScript/React code
- Write comprehensive tests
- Update documentation as needed

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **OpenAI** for the CLIP model
- **FastAPI** team for the excellent web framework
- **React** team for the amazing frontend library
- **Tailwind CSS** for the utility-first CSS framework

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/visual-product-matcher/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/visual-product-matcher/discussions)
- **Email**: support@example.com

---

**Made with ❤️ by [Your Name]**

*Transform your product discovery experience with AI-powered visual search!*
