@echo off
echo 🚀 Starting Visual Product Matcher...
echo ======================================

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python is not installed. Please install Python 3.8+ first.
    pause
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install Node.js 16+ first.
    pause
    exit /b 1
)

REM Check if npm is installed
npm --version >nul 2>&1
if errorlevel 1 (
    echo ❌ npm is not installed. Please install npm first.
    pause
    exit /b 1
)

echo ✅ Prerequisites check passed!

REM Start backend
echo 🔧 Starting backend server...
cd backend

REM Create virtual environment if it doesn't exist
if not exist "venv" (
    echo 📦 Creating Python virtual environment...
    python -m venv venv
)

REM Activate virtual environment
echo 🔌 Activating virtual environment...
call venv\Scripts\activate.bat

REM Install Python dependencies
echo 📥 Installing Python dependencies...
pip install -r requirements.txt

REM Generate product database
echo 📊 Generating product database...
python generate_products.py

echo ✅ Product database ready!

REM Start backend in background
echo 🚀 Starting FastAPI backend...
start "Backend Server" python main.py

REM Wait a moment for backend to start
timeout /t 3 /nobreak >nul

REM Check if backend is running
curl -s http://localhost:8000/health >nul 2>&1
if errorlevel 1 (
    echo ❌ Backend failed to start
    pause
    exit /b 1
) else (
    echo ✅ Backend is running on http://localhost:8000
)

REM Start frontend
echo 🎨 Starting frontend...
cd ..\frontend

REM Install Node.js dependencies
echo 📥 Installing Node.js dependencies...
npm install

REM Start frontend
echo 🚀 Starting React frontend...
start "Frontend Server" npm run dev

REM Wait a moment for frontend to start
timeout /t 5 /nobreak >nul

echo.
echo 🎉 Visual Product Matcher is starting up!
echo ======================================
echo 📍 Backend API: http://localhost:8000
echo 📚 API Docs: http://localhost:8000/docs
echo 🎨 Frontend: http://localhost:5173
echo.
echo Both services are now running in separate windows.
echo Close the windows to stop the services.
echo.
pause
