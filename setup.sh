#!/bin/bash
# Quick setup script for Linux/Mac

echo "🚀 Setting up Healio Project..."

# Frontend setup
echo "📦 Setting up Frontend..."
cd frontend
npm install
echo "✅ Frontend dependencies installed"

# Backend setup
echo "📦 Setting up Backend..."
cd ../backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
echo "✅ Backend dependencies installed"

echo ""
echo "🎉 Setup complete!"
echo ""
echo "📝 Next steps:"
echo ""
echo "Frontend:"
echo "  cd frontend"
echo "  npm run dev"
echo "  → Open http://localhost:3000"
echo ""
echo "Backend:"
echo "  cd backend"
echo "  source venv/bin/activate"
echo "  python -m uvicorn main:app --reload"
echo "  → Open http://localhost:8000/docs"
echo ""
