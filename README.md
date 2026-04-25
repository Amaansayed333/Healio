# Healio - AI-Powered PHC Triage System

A full-stack hackathon project scaffold for intelligent patient triage, outbreak surveillance, and doctor queue management in primary healthcare centers (PHC).

## 🎯 Features

### Frontend (Next.js 14)
- **Landing Page**: Premium healthcare branding with feature highlights
- **Patient Intake Form**: Digital symptom collection with vital signs
- **AI Triage Analysis**: Real-time risk assessment with agent progress tracking
- **Doctor Dashboard**: Live patient priority queue with outbreak alerts
- **Responsive UI**: Mobile-first design with Tailwind CSS
- **Modern Components**: shadcn/ui based reusable components

### Backend (FastAPI)
- **Modular Agent Architecture**: Intake, Triage, and Routing agents
- **RESTful API**: Complete endpoints for intake, analysis, and queue management
- **Risk Scoring**: Multi-factor risk assessment algorithm
- **Mock AI Pipeline**: Simulated agent-driven decision making
- **Outbreak Detection**: Disease cluster identification
- **Synthetic Data**: Pre-loaded test cases for development

## 📁 Project Structure

```
healio/
├── frontend/                    # Next.js 14 frontend
│   ├── app/
│   │   ├── page.tsx            # Landing page
│   │   ├── intake/page.tsx      # Patient intake form
│   │   ├── triage/page.tsx      # Triage analysis results
│   │   ├── dashboard/page.tsx   # Doctor dashboard
│   │   ├── layout.tsx           # Root layout
│   │   └── globals.css          # Global styles
│   ├── components/
│   │   ├── Navbar.tsx           # Navigation bar
│   │   ├── Hero.tsx             # Hero section
│   │   ├── PatientForm.tsx      # Intake form component
│   │   ├── TriageCard.tsx       # Triage results card
│   │   ├── QueueBoard.tsx       # Patient queue display
│   │   ├── ClusterAlert.tsx     # Outbreak alert banner
│   │   ├── VoiceInput.tsx       # Voice input placeholder
│   │   └── SymptomUpload.tsx    # Image upload placeholder
│   ├── lib/
│   │   └── api.ts               # API client library
│   ├── public/                  # Static assets
│   ├── package.json             # Dependencies
│   ├── tsconfig.json            # TypeScript config
│   ├── tailwind.config.ts       # Tailwind config
│   └── next.config.js           # Next.js config
│
└── backend/                     # FastAPI backend
    ├── main.py                  # Application entry point
    ├── requirements.txt         # Python dependencies
    ├── api/
    │   ├── intake.py            # Intake endpoints
    │   ├── triage.py            # Triage analysis endpoints
    │   └── routing.py           # Queue and routing endpoints
    ├── agents/
    │   ├── intake_agent.py      # Intake validation agent
    │   ├── triage_agent.py      # Risk assessment agent
    │   └── routing_agent.py     # Routing and assignment agent
    └── data/
        └── synthetic_cases.py   # Mock patient data
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Python 3.10+
- Git

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend will be available at `http://localhost:3000`

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn main:app --reload
```

Backend API will be available at `http://localhost:8000`
- API Docs: `http://localhost:8000/docs`
- Health Check: `http://localhost:8000/health`

## 📊 AI Agent Pipeline

The system uses a modular agent-based architecture:

1. **Intake Agent** (`intake_agent.py`)
   - Validates patient data
   - Normalizes vital signs
   - Generates unique patient ID
   - Status: "Agent 1 Intake Complete"

2. **Triage Agent** (`triage_agent.py`)
   - Analyzes symptoms and vitals
   - Calculates risk score (0-100)
   - Determines priority level (red/yellow/green)
   - Generates clinical summary and recommendations
   - Status: "Agent 2 Risk Evaluation Running"

3. **Routing Agent** (`routing_agent.py`)
   - Assigns doctors based on priority
   - Determines ward location
   - Detects outbreak patterns
   - Estimates queue position and wait time
   - Status: "Agent 3 Routing Assigned"

## 🔌 API Endpoints

### Intake
- `POST /api/intake/submit` - Submit patient intake form
- `POST /api/intake/validate` - Validate vital signs

### Triage
- `POST /api/triage/analyze` - Complete triage analysis (Intake + Risk + Routing)
- `GET /api/triage/cases` - Get all synthetic test cases
- `GET /api/triage/cases/{patient_id}` - Get specific case

### Queue & Routing
- `GET /api/queue/patients` - Get current patient queue
- `GET /api/queue/patients/{patient_id}` - Get patient status
- `PATCH /api/queue/patients/{patient_id}/status` - Update patient status
- `DELETE /api/queue/patients/{patient_id}` - Remove patient from queue

## 🎨 Component Features

### PatientForm.tsx
- Personal information collection
- Chief complaints textarea
- Vital signs input (temperature, BP, respiratory rate)
- Image upload placeholder
- Voice input placeholder
- Form validation and submission

### TriageCard.tsx
- Risk score display
- Priority level indicator (red/yellow/green)
- Clinical summary
- Doctor assignment
- Recommendations list
- Responsive layout

### QueueBoard.tsx
- Real-time patient queue
- Priority-based sorting
- Wait time estimation
- Doctor assignment display
- Quick action buttons

### ClusterAlert.tsx
- Outbreak detection alerts
- Animated alert banner
- Disease cluster information
- Review action button

## 🎯 Mock Scenarios

### Sample Patient: Rajesh Kumar (45y)
- **Symptoms**: Chest pain, difficulty breathing, sweating
- **Temperature**: 38.5°C
- **Risk Score**: ~89 (RED)
- **Priority**: Urgent
- **Doctor**: Dr. Rahul Verma
- **Ward**: ICU/Emergency

### Sample Patient: Priya Sharma (32y)
- **Symptoms**: Fever, cough, fatigue
- **Temperature**: 39.2°C
- **Risk Score**: ~72 (YELLOW)
- **Priority**: Moderate
- **Doctor**: Dr. Priya Sharma
- **Ward**: Observation Ward
- **Outbreak Alert**: Potential respiratory cluster

## 🔧 Technology Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Custom CSS
- **Components**: shadcn/ui patterns
- **HTTP Client**: Axios
- **Icons**: Lucide React

### Backend
- **Framework**: FastAPI
- **Server**: Uvicorn
- **Language**: Python 3.10+
- **Validation**: Pydantic
- **CORS**: Enabled for development

## 🧪 Testing

### Frontend Testing
```bash
cd frontend
npm run build  # Production build
npm run lint   # Linting
```

### Backend Testing
```bash
cd backend
python -m pytest  # (Add pytest to requirements.txt)
```

## 🚀 Deployment

### Frontend (Vercel)
```bash
cd frontend
npm run build
vercel deploy
```

### Backend (Heroku/Railway)
```bash
cd backend
# Update main.py host to 0.0.0.0
heroku create healio-api
git push heroku main
```

## 📋 Next Steps & Enhancements

- [ ] Connect to real medical AI models (GPT-4, Claude, etc.)
- [ ] Implement real voice input transcription
- [ ] Add medical image analysis (X-ray, ultrasound)
- [ ] Database integration (PostgreSQL + SQLAlchemy)
- [ ] Authentication & Authorization (JWT)
- [ ] Real-time WebSocket updates for queue
- [ ] Doctor availability scheduling
- [ ] Patient follow-up notifications
- [ ] Analytics dashboard
- [ ] Mobile app (React Native)
- [ ] Electronic health records (EHR) integration
- [ ] Multilingual support (Hindi, Tamil, Telugu, etc.)

## 📚 Documentation

- Frontend: See `frontend/README.md`
- Backend: See backend source code comments
- API: Available at `http://localhost:8000/docs` (Swagger UI)

## 🤝 Contributing

This is a hackathon scaffold. Feel free to:
1. Fork the repository
2. Create feature branches
3. Add new components or endpoints
4. Submit PRs with improvements

## 📄 License

MIT License - See LICENSE file for details

## 🎓 Learning Resources

- [Next.js 14 Docs](https://nextjs.org/docs)
- [FastAPI Tutorial](https://fastapi.tiangolo.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 👥 Support

For questions or issues:
1. Check the documentation
2. Review example code in components
3. Check FastAPI automatic docs at `/docs`

---

**Built with ❤️ for healthcare innovation**
