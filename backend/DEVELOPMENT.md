# Backend Development Guide

## Agent Architecture

### 1. IntakeAgent (`agents/intake_agent.py`)
**Purpose**: Patient data validation and normalization

**Key Methods**:
- `validate_intake()`: Main entry point, returns validated patient data
- `process_vital_signs()`: Extract and normalize vital data

**Output**:
```python
{
    "patient_id": "PAT-2626-XXXX",
    "name": "Patient Name",
    "age": 45,
    "symptoms": ["symptom1", "symptom2"],
    "temperature": 38.5,
    "validation_status": "valid",
    "intake_timestamp": "2026-04-25T10:30:00"
}
```

### 2. TriageAgent (`agents/triage_agent.py`)
**Purpose**: Risk assessment and clinical analysis

**Risk Scoring Algorithm**:
- Baseline: 40 points
- Symptoms: +25 (red keywords), +15 (yellow keywords)
- Temperature: +5 to +15 based on deviation
- Respiratory Rate: +5 to +15 if abnormal
- Age: +10 if > 65, +5 if < 5
- Random variance: ±5

**Priority Levels**:
- RED: >= 80 (Urgent)
- YELLOW: 60-79 (Moderate)
- GREEN: < 60 (Low Risk)

**Output**:
```python
{
    "patient_id": "PAT-2626-XXXX",
    "risk_score": 72,
    "priority": "yellow",
    "clinical_summary": "Patient presents with...",
    "recommendations": ["Immediate doctor...", "..."],
}
```

### 3. RoutingAgent (`agents/routing_agent.py`)
**Purpose**: Doctor assignment and queue routing

**Assignment Logic**:
- Red priority → Specialized doctors (first 2)
- Yellow/Green → Random from available doctors

**Ward Assignment**:
- Red → ICU/Emergency Ward
- Yellow → Observation Ward
- Green → General Outpatient

**Output**:
```python
{
    "patient_id": "PAT-2626-XXXX",
    "assigned_doctor": "Dr. Rahul Verma",
    "ward": "ICU/Emergency Ward",
    "queue_position": 2,
    "estimated_wait_time": 3,
    "outbreak_detected": False
}
```

## API Endpoints

### Intake API
- **POST /api/intake/submit**: Validate and submit intake
- **POST /api/intake/validate**: Validate vital signs

### Triage API
- **POST /api/triage/analyze**: Run full pipeline (Intake → Triage → Routing)
- **GET /api/triage/cases**: Get all synthetic cases
- **GET /api/triage/cases/{id}**: Get specific case

### Queue API
- **GET /api/queue/patients**: Get all patients in queue
- **GET /api/queue/patients/{id}**: Get patient status
- **PATCH /api/queue/patients/{id}/status**: Update status
- **DELETE /api/queue/patients/{id}**: Remove from queue

## Data Flow

```
Patient Intake Form
    ↓
POST /api/triage/analyze
    ↓
IntakeAgent.validate_intake()
    ↓
TriageAgent.analyze_risk()
    ↓
RoutingAgent.assign_routing()
    ↓
TriageResponse
    ↓
Frontend: Display results with agent progress
```

## Mock Data

See `data/synthetic_cases.py`:
- 5 pre-loaded test patients
- Available doctors: Dr. Rahul Verma, Dr. Priya Sharma, etc.
- Outbreak keywords for detection

## Adding New Endpoints

1. Create new route file in `api/`
2. Create APIRouter with prefix
3. Define Pydantic models for request/response
4. Include router in `main.py`

Example:
```python
from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/new", tags=["new"])

class MyRequest(BaseModel):
    field1: str
    field2: int

@router.post("/endpoint")
async def my_endpoint(data: MyRequest):
    return {"result": "success"}
```

Then in main.py:
```python
from api import new_module
app.include_router(new_module.router, prefix="/api")
```

## Common Tasks

### Testing an Endpoint
```bash
# Using FastAPI docs
http://localhost:8000/docs

# Using curl
curl -X POST "http://localhost:8000/api/triage/analyze" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test",
    "age": 30,
    "gender": "male",
    "phone": "9876543210",
    "symptoms": "fever, cough",
    "temperature": 39.2,
    "blood_pressure": "120/80",
    "respiratory_rate": 20
  }'
```

### Adding a New Agent

1. Create file in `agents/agent_name.py`
2. Create class inheriting pattern from existing agents
3. Implement main analysis method
4. Import and use in relevant API endpoint

### Database Integration (Future)

```python
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

DATABASE_URL = "postgresql://user:password@localhost/healio"
engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Use in endpoints
@router.get("/patients/{id}")
async def get_patient(id: int, db: Session = Depends(get_db)):
    patient = db.query(Patient).filter(Patient.id == id).first()
    return patient
```

## Performance Optimization

- Add caching for synthetic cases
- Batch process multiple patients
- Implement async/await for concurrent requests
- Add database indexes for queries
- Cache agent models

## Error Handling

```python
from fastapi import HTTPException

@router.post("/endpoint")
async def my_endpoint(data: MyRequest):
    try:
        result = process_data(data)
        return result
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail="Internal error")
```

## Debugging

```bash
# Run with debug prints
python -m uvicorn main:app --log-level debug

# See request/response
import logging
logging.basicConfig(level=logging.DEBUG)
```
