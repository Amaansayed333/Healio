# API Integration Guide

## Data Flow: Intake Form → Backend API → Triage Results

### High-Level Flow

```
User fills Intake Form
    ↓
Click "Submit for Triage"
    ↓
PatientForm validates & passes data to parent
    ↓
IntakePage stores formData in sessionStorage
    ↓
Navigate to /triage
    ↓
TriagePage reads formData from sessionStorage
    ↓
POST to /api/triage/analyze with patient data
    ↓
Backend Agents Process:
  - IntakeAgent: validates & normalizes
  - TriageAgent: calculates risk score
  - RoutingAgent: assigns doctor & detects outbreak
    ↓
Return TriageResponse
    ↓
TriagePage displays results with agent progress
    ↓
User can view queue or start new intake
```

---

## Component Integration Points

### Frontend: PatientForm.tsx

**Responsibility**: Collect and validate patient data

```typescript
interface PatientFormData {
  name: string                  // Patient name
  age: number                   // Age in years
  gender: string                // male/female/other
  phone: string                 // Phone number
  symptoms: string              // Chief complaints
  temperature: number           // Degrees celsius
  bloodPressure: string         // Format: 120/80
  respiratoryRate: number       // Breaths per minute
}
```

**Validation**:
- Age: 1-150
- Temperature: 35-45°C
- Respiratory Rate: 8-60
- All fields required

**On Submit**: Calls `onSubmit(formData)` with validated data

---

### Frontend: app/intake/page.tsx

**Responsibility**: Handle form submission and data storage

```typescript
const handleSubmit = async (formData: PatientFormData) => {
  // Store in sessionStorage for triage page
  sessionStorage.setItem('patientFormData', JSON.stringify(formData))
  
  // Redirect to triage after 2 seconds
  setTimeout(() => router.push('/triage'), 2000)
}
```

**Data Journey**:
1. Receives formData from PatientForm
2. Stores in browser's sessionStorage
3. Navigates to /triage page

---

### Frontend: app/triage/page.tsx

**Responsibility**: Retrieve data, call API, display results

```typescript
useEffect(() => {
  // 1. Read patient data from sessionStorage
  const formDataStr = sessionStorage.getItem('patientFormData')
  const formData = JSON.parse(formDataStr)
  
  // 2. Show agent progress animation (4 seconds)
  // Agent 1: 0.8s
  // Agent 2: 2.2s  
  // Agent 3: 3.6s
  
  // 3. After 4 seconds, call backend API
  const response = await fetch(`${apiUrl}/triage/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: formData.name,
      age: formData.age,
      gender: formData.gender,
      phone: formData.phone,
      symptoms: formData.symptoms,
      temperature: formData.temperature,
      blood_pressure: formData.bloodPressure,
      respiratory_rate: formData.respiratoryRate,
    })
  })
  
  // 4. Display results
  setTriageResult(response.json())
}, [])
```

**Data Transformation**:
```
Frontend Form       →    Backend Request
bloodPressure      →    blood_pressure
respiratoryRate    →    respiratory_rate
```

---

### Backend: api/triage.py

**Endpoint**: `POST /api/triage/analyze`

**Request Model** (TriageRequest):
```python
{
  "name": "Rajesh Kumar",
  "age": 45,
  "gender": "male",
  "phone": "+919876543210",
  "symptoms": "chest pain, difficulty breathing",
  "temperature": 38.5,
  "blood_pressure": "150/95",
  "respiratory_rate": 24
}
```

**Processing Pipeline**:
```python
# 1. Create dict from request
patient_dict = {
  "name": data.name,
  "age": data.age,
  ...
}

# 2. Intake Agent: Validate & normalize
intake_result = intake_agent.validate_intake(patient_dict)
# Returns:
# {
#   "patient_id": "PAT-2626-XXXX",
#   "name": str,
#   "age": int,
#   "symptoms": [list],
#   "temperature": float,
#   "validation_status": "valid",
#   "intake_timestamp": datetime
# }

# 3. Triage Agent: Calculate risk
analysis_result = triage_agent.analyze_risk(intake_result)
# Returns:
# {
#   "patient_id": str,
#   "risk_score": int (0-100),
#   "priority": str (red/yellow/green),
#   "clinical_summary": str,
#   "recommendations": [list],
#   "analysis_timestamp": str
# }

# 4. Routing Agent: Assign doctor & route
routing_result = routing_agent.assign_routing(analysis_result)
# Returns:
# {
#   "patient_id": str,
#   "assigned_doctor": str,
#   "priority": str,
#   "ward": str,
#   "queue_position": int,
#   "estimated_wait_time": int,
#   "outbreak_detected": bool,
#   "routing_timestamp": str
# }

# 5. Return combined response
return TriageResponse(
  patient_id=analysis_result["patient_id"],
  risk_score=analysis_result["risk_score"],
  priority=analysis_result["priority"],
  summary=analysis_result["clinical_summary"],
  recommendations=analysis_result["recommendations"],
  doctor_assignment=routing_result.get("assigned_doctor"),
  outbreak_detected=routing_result.get("outbreak_detected"),
)
```

**Response Model** (TriageResponse):
```python
{
  "patient_id": "PAT-2626-0451",
  "risk_score": 85,
  "priority": "red",
  "summary": "Patient presents with severe chest pain...",
  "recommendations": [
    "Immediate doctor consultation required",
    "Chest X-ray recommended",
    "Blood culture within 2 hours",
    "Oxygen saturation monitoring"
  ],
  "doctor_assignment": "Dr. Rahul Verma",
  "outbreak_detected": true
}
```

---

## Agent Details

### 1. IntakeAgent (agents/intake_agent.py)

**Input**: Raw patient data from form

**Processing**:
- Validate required fields
- Normalize data types
- Generate unique patient ID: `PAT-YYMM-XXXX`
- Add timestamps

**Output**: Validated, structured patient record

---

### 2. TriageAgent (agents/triage_agent.py)

**Input**: Validated patient data

**Risk Calculation** (0-100):
- Base: 40 points
- Symptoms:
  - RED keywords (+25): chest pain, difficulty breathing, severe, emergency
  - YELLOW keywords (+15): fever, moderate, persistent, concerning
  - GREEN keywords (-10): mild, routine, checkup, minor
- Vital Signs:
  - Temperature: +5 to +15 if abnormal
  - Respiratory Rate: +5 to +15 if abnormal
  - Age: +10 if >65, +5 if <5
- Random variance: ±5

**Priority Assignment**:
- RED: score >= 80 → Urgent
- YELLOW: score 60-79 → Moderate
- GREEN: score < 60 → Low Risk

**Output**: Risk score, priority, clinical summary, recommendations

---

### 3. RoutingAgent (agents/routing_agent.py)

**Input**: Risk assessment from TriageAgent

**Doctor Assignment**:
- RED → Specialized doctors (Dr. Rahul Verma, Dr. Priya Sharma)
- YELLOW/GREEN → Any available doctor

**Outbreak Detection**:
- Keywords: fever, cough, difficulty breathing, respiratory, shortness of breath, night sweats
- 35% probability if keywords match
- Flags in response for frontend alert

**Queue Assignment**:
- RED: Position 1-3, Wait 2-5 minutes
- YELLOW: Position 4-8, Wait 8-15 minutes
- GREEN: Position 9-15, Wait 20-40 minutes

**Output**: Doctor assignment, ward, queue position, outbreak flag

---

## Data Models

### PatientFormData (Frontend)
```typescript
{
  name: string
  age: number
  gender: "male" | "female" | "other"
  phone: string
  symptoms: string
  temperature: number
  bloodPressure: string   // "120/80"
  respiratoryRate: number
}
```

### TriageRequest (Backend API)
```python
{
  name: str
  age: int
  gender: str
  phone: str
  symptoms: str
  temperature: float
  blood_pressure: str
  respiratory_rate: int
}
```

### TriageResponse (Backend API)
```python
{
  patient_id: str
  risk_score: int
  priority: str           # red/yellow/green
  summary: str
  recommendations: List[str]
  doctor_assignment: Optional[str]
  outbreak_detected: bool
}
```

---

## Environment Variables

**.env.local** (Frontend):
```
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

**.env** (Backend):
```
PYTHONUNBUFFERED=1
DEBUG=True
```

---

## Error Handling

### Frontend Error Handling

```typescript
try {
  const response = await fetch(`${apiUrl}/triage/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  
  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`)
  }
  
  const data = await response.json()
  setTriageResult(data)
} catch (err) {
  setError(`Triage analysis failed: ${err.message}`)
  // Show mock result for demo
  setTriageResult(mockData)
}
```

### Backend Error Handling

```python
@router.post("/analyze", response_model=TriageResponse)
async def analyze_triage(data: TriageRequest):
  try:
    # Process pipeline
    return result
  except Exception as e:
    print(f"Triage analysis error: {str(e)}")
    raise HTTPException(
      status_code=500,
      detail=f"Triage analysis failed: {str(e)}"
    )
```

---

## Testing Without Backend

If backend is not running, the frontend shows a graceful error and falls back to mock data:

```typescript
// In TriagePage
catch (err) {
  setError(`Triage analysis failed: ${err.message}`)
  // Still show results with mock data
  setTriageResult(mockTriageData)
}
```

---

## Verification Checklist

- [ ] Form validation works (all fields required)
- [ ] FormData stored in sessionStorage
- [ ] Triage page retrieves data from sessionStorage
- [ ] API is called with correct payload
- [ ] Response maps to TriageResponse model
- [ ] Results display with risk score, priority, doctor
- [ ] Outbreak alert shows when detected
- [ ] Can navigate back to intake for new patient
- [ ] Can view doctor queue from triage results

---

## Next Steps for Enhancement

1. **Database Storage**
   - Replace sessionStorage with database
   - API returns patient history

2. **Real AI**
   - Replace mock risk scoring with ML model
   - Use medical knowledge base for recommendations

3. **Authentication**
   - Secure endpoints with JWT
   - Role-based access (doctor/admin/patient)

4. **WebSocket Updates**
   - Real-time queue updates
   - Live doctor availability

5. **Mobile App**
   - React Native client
   - Same backend API
