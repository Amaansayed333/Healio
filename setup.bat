@echo off
REM Quick setup script for Windows

echo 🚀 Setting up Healio Project...

REM Frontend setup
echo 📦 Setting up Frontend...
cd frontend
call npm install
echo ✅ Frontend dependencies installed

REM Backend setup
echo 📦 Setting up Backend...
cd ..\backend
python -m venv venv
call venv\Scripts\activate.bat
pip install -r requirements.txt
echo ✅ Backend dependencies installed

echo.
echo 🎉 Setup complete!
echo.
echo 📝 Next steps:
echo.
echo Frontend:
echo   cd frontend
echo   npm run dev
echo   Open http://localhost:3000
echo.
echo Backend:
echo   cd backend
echo   venv\Scripts\activate.bat
echo   python -m uvicorn main:app --reload
echo   Open http://localhost:8000/docs
echo.
