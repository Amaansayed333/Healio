# QUICKSTART - Healio Hackathon Project

Get Healio up and running in minutes!

## ⚡ Prerequisites Check

```bash
# Check Node.js (needed for frontend)
node --version  # Should be 18+

# Check Python (needed for backend)
python --version  # Should be 3.10+

# Check npm (for frontend packages)
npm --version  # Should be 8+
```

If any are missing, install from:
- Node.js: https://nodejs.org/ (includes npm)
- Python: https://www.python.org/

## 🚀 5-Minute Setup

### Option 1: Automated Setup (Recommended)

**On Windows:**
```bash
setup.bat
```

**On Mac/Linux:**
```bash
chmod +x setup.sh
./setup.sh
```

### Option 2: Manual Setup

#### Step 1: Frontend Installation
```bash
cd frontend
npm install
```

#### Step 2: Backend Installation
```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

## ▶️ Running the Application

### Terminal 1: Start Frontend
```bash
cd frontend
npm run dev
```
✅ Frontend ready at: **http://localhost:3000**

### Terminal 2: Start Backend
```bash
cd backend

# Activate venv if not already
# On Windows: venv\Scripts\activate
# On Mac/Linux: source venv/bin/activate

python -m uvicorn main:app --reload
```
✅ Backend ready at: **http://localhost:8000**
✅ API Documentation at: **http://localhost:8000/docs**

## 🧪 Testing the System

### 1. Open Frontend
Navigate to: http://localhost:3000

You'll see the **Healio Landing Page** with:
- Hero section
- Feature highlights
- CTA buttons

### 2. Create Patient Intake
Click **"New Patient Intake"** button

Fill in the form:
```
Name: Rajesh Kumar
Age: 45
Gender: Male
Phone: +919876543210
Symptoms: chest pain, difficulty breathing, sweating
Temperature: 38.5°C
Blood Pressure: 150/95
Respiratory Rate: 24
```

Click **"Submit for Triage"**

### 3. Watch AI Agent Pipeline
You'll see real-time progress:
```
✓ Agent 1: Intake Verification - COMPLETE
⚡ Agent 2: Risk Evaluation - RUNNING
⏳ Agent 3: Routing Assignment - PENDING
```

After ~4 seconds:
```
Patient ID: PAT-2626-XXXX
Risk Score: 89%
Priority: 🔴 URGENT
Doctor: Dr. Rahul Verma
Summary: Patient presents with severe symptoms...
Recommendations: 
  • Immediate doctor consultation required
  • Chest X-ray recommended
  • Blood culture within 2 hours
  • Oxygen saturation monitoring

⚠️ Outbreak Alert: 5 cases with similar symptoms in Ward-3
```

### 4. View Doctor Dashboard
Click **"View Doctor Queue"** or navigate to http://localhost:3000/dashboard

See:
- Patient priority queue
- Real-time status
- Doctor assignments
- Outbreak alerts
- Queue statistics

## 🔌 Testing API Directly

### Using FastAPI Swagger UI
1. Open: http://localhost:8000/docs
2. Try out the interactive API

### Health Check
```bash
curl http://localhost:8000/health
```
Response:
```json
{
  "status": "healthy",
  "service": "Healio API"
}
```

### Submit Triage Analysis
```bash
curl -X POST "http://localhost:8000/api/triage/analyze" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Priya Sharma",
    "age": 32,
    "gender": "female",
    "phone": "9876543210",
    "symptoms": "fever, cough, fatigue",
    "temperature": 39.2,
    "blood_pressure": "120/80",
    "respiratory_rate": 20
  }'
```

### Get Patient Queue
```bash
curl http://localhost:8000/api/queue/patients
```

### Get Triage Cases (Mock Data)
```bash
curl http://localhost:8000/api/triage/cases
```

## 📁 Project Structure Overview

```
healio/
├── frontend/              # Next.js React app
│   ├── app/              # Pages & layouts
│   ├── components/       # Reusable components
│   ├── lib/              # API client
│   └── package.json
│
└── backend/              # FastAPI app
    ├── api/              # Route endpoints
    ├── agents/           # AI agents
    ├── data/             # Mock data
    └── main.py
```

## 🎯 Key Files to Explore

### Frontend
- [app/page.tsx](frontend/app/page.tsx) - Landing page
- [components/PatientForm.tsx](frontend/components/PatientForm.tsx) - Intake form
- [app/triage/page.tsx](frontend/app/triage/page.tsx) - Triage results with agent progress
- [app/dashboard/page.tsx](frontend/app/dashboard/page.tsx) - Doctor queue

### Backend
- [main.py](backend/main.py) - FastAPI app setup
- [agents/intake_agent.py](backend/agents/intake_agent.py) - Patient validation
- [agents/triage_agent.py](backend/agents/triage_agent.py) - Risk assessment
- [agents/routing_agent.py](backend/agents/routing_agent.py) - Doctor assignment
- [api/triage.py](backend/api/triage.py) - Triage endpoints

## 🧩 System Flow

```
Patient Intake Form (Frontend)
    ↓
Submit Data
    ↓
POST /api/triage/analyze (Backend)
    ↓
Intake Agent: Validate & Process Data
    ↓
Triage Agent: Calculate Risk Score
    ↓
Routing Agent: Assign Doctor
    ↓
Return Results to Frontend
    ↓
Display Results with Progress Animation
    ↓
Show in Doctor Dashboard
```

## 🐛 Troubleshooting

### Frontend won't start
```bash
# Clear cache and reinstall
rm -rf frontend/node_modules
rm frontend/package-lock.json
cd frontend
npm install
npm run dev
```

### Backend won't start
```bash
# Check Python version
python --version

# Reinstall dependencies
rm -rf backend/venv
python -m venv backend/venv
source backend/venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r backend/requirements.txt
```

### Port already in use
```bash
# Change ports if needed
# Frontend: Edit next.config.js
# Backend: python -m uvicorn main:app --port 8001
```

### API Connection Error
- Check NEXT_PUBLIC_API_URL in frontend/.env.local
- Verify backend is running: http://localhost:8000/health
- Check browser console for errors

## 📊 Mock Patient Examples

The system comes with 5 pre-loaded test patients:

1. **Rajesh Kumar (45)** - RED/URGENT
   - Symptoms: Chest pain, difficulty breathing
   - Risk: 89%
   - Action: ICU/Emergency

2. **Priya Sharma (32)** - YELLOW/MODERATE
   - Symptoms: Fever, cough, fatigue
   - Risk: 72%
   - Action: Observation Ward
   - Alert: Respiratory cluster detected

3. **Amit Patel (28)** - YELLOW/MODERATE
   - Symptoms: Headache, body aches
   - Risk: 65%
   - Action: Routine care

4. **Neha Singh (55)** - GREEN/LOW RISK
   - Symptoms: Mild congestion
   - Risk: 42%
   - Action: Outpatient

5. **Vikram Desai (38)** - GREEN/LOW RISK
   - Symptoms: Routine checkup
   - Risk: 38%
   - Action: Standard care

## 🚀 Next: Customize & Extend

### Add New Symptoms
Edit [backend/agents/triage_agent.py](backend/agents/triage_agent.py)
Add keywords to RED_KEYWORDS, YELLOW_KEYWORDS, GREEN_KEYWORDS

### Change Risk Calculation
Modify `_calculate_risk_score()` in TriageAgent

### Add New Doctor
Edit [backend/data/synthetic_cases.py](backend/data/synthetic_cases.py)
Add to DOCTORS list

### Style Changes
Edit [frontend/tailwind.config.ts](frontend/tailwind.config.ts)
Add custom colors and theme

### Create New Page
```bash
# Frontend
mkdir -p frontend/app/mynewpage
touch frontend/app/mynewpage/page.tsx

# Add component
```

## 📚 Documentation

- [Full README](README.md) - Complete overview
- [Frontend Dev Guide](frontend/DEVELOPMENT.md) - Component architecture
- [Backend Dev Guide](backend/DEVELOPMENT.md) - Agent guide
- [API Docs](http://localhost:8000/docs) - Interactive Swagger UI

## 🎓 Learning Tips

1. **Understand the Pipeline**: Start by running through the intake → triage → queue flow
2. **Explore Components**: Check how PatientForm and TriageCard work
3. **Study Agents**: Read intake_agent.py, triage_agent.py, routing_agent.py
4. **Modify Mock Data**: Change synthetic_cases.py to test different scenarios
5. **Try the API**: Use the /docs endpoint to test endpoints

## 🆘 Get Help

### Check Logs
```bash
# Frontend errors in browser console
# Backend errors in terminal

# Increase log verbosity
python -m uvicorn main:app --log-level debug
```

### Common Issues
- Port conflicts: Change port numbers in startup commands
- CORS errors: Check backend CORS settings in main.py
- Import errors: Ensure virtual environment is activated

### Reset Everything
```bash
# Remove all dependencies
rm -rf frontend/node_modules
rm -rf backend/venv

# Reinstall
npm install  # in frontend
pip install -r requirements.txt  # in backend (with venv activated)
```

## ✅ Checklist Before Deploying

- [ ] Frontend builds without errors: `npm run build`
- [ ] Backend tests pass (if tests added)
- [ ] All endpoints respond correctly
- [ ] CORS configured for production domain
- [ ] Environment variables set correctly
- [ ] Database configured (when added)
- [ ] Error handling tested
- [ ] Performance optimized

## 🎉 You're All Set!

You now have a fully functional **AI-powered healthcare triage system**!

Next steps:
1. Explore the codebase
2. Customize for your hackathon requirements
3. Add real AI/ML models
4. Implement database
5. Deploy and share!

---

**Happy Hacking! 🚀**
