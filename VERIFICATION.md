# ✅ Verification Checklist

Use this to verify that mock data and API integration are working correctly.

## Pre-Flight Checks

### Backend Ready
- [ ] Python 3.10+ installed
- [ ] Backend dependencies installed: `pip install -r requirements.txt`
- [ ] No import errors

### Frontend Ready  
- [ ] Node.js 18+ installed
- [ ] Frontend dependencies installed: `npm install`
- [ ] No build errors: `npm run build`

---

## Component Verification

### 1. Synthetic Data (`backend/data/synthetic_cases.py`)
- [ ] 10 patients defined with full profiles
- [ ] Each patient has: id, name, age, gender, phone, symptoms, vitals, comorbidities
- [ ] 6 doctors available
- [ ] 5 wards defined
- [ ] Outbreak keywords configured
- [ ] Helper functions work:
  - [ ] `get_synthetic_case(id)` returns patient
  - [ ] `get_all_cases()` returns list
  - [ ] `get_random_doctor()` returns doctor
  - [ ] `is_outbreak_symptom(symptoms)` detects keywords

### 2. PatientForm Component
- [ ] TypeScript interface `PatientFormData` defined
- [ ] Form has all 8 required fields
- [ ] Validation logic for:
  - [ ] Name (required)
  - [ ] Age (1-150)
  - [ ] Gender (required)
  - [ ] Phone (required)
  - [ ] Symptoms (required)
  - [ ] Temperature (35-45°C)
  - [ ] Blood Pressure (required)
  - [ ] Respiratory Rate (8-60)
- [ ] Error messages display
- [ ] onSubmit callback receives formData object

### 3. Intake Page Integration
- [ ] handleSubmit receives PatientFormData
- [ ] Data stored in sessionStorage as JSON
- [ ] Navigation to /triage after 2 second delay
- [ ] Success animation shows
- [ ] Error handling implemented

### 4. Triage Page API Integration
- [ ] useEffect retrieves data from sessionStorage
- [ ] API URL from NEXT_PUBLIC_API_URL env var
- [ ] Fetch POST to /api/triage/analyze
- [ ] Request body properly formatted:
  - [ ] bloodPressure → blood_pressure
  - [ ] respiratoryRate → respiratory_rate
- [ ] Response parsed correctly
- [ ] Data mapped to TriageResult interface
- [ ] Agent progress animations work
- [ ] Results display with all fields
- [ ] Outbreak alert shows when detected
- [ ] Error fallback to mock data works

### 5. Backend API Endpoints
- [ ] `POST /api/triage/analyze` accepts request
- [ ] Request validation works
- [ ] IntakeAgent called and returns result
- [ ] TriageAgent called and returns risk score
- [ ] RoutingAgent called and returns assignment
- [ ] Response matches TriageResponse model
- [ ] `GET /api/triage/cases` works
- [ ] `GET /api/triage/doctors` works
- [ ] Error handling returns HTTP 500

### 6. Agent Pipeline
- [ ] IntakeAgent:
  - [ ] Validates patient data
  - [ ] Generates unique patient_id
  - [ ] Normalizes symptoms as list
  - [ ] Returns validation_status = "valid"

- [ ] TriageAgent:
  - [ ] Calculates risk_score (0-100)
  - [ ] Assigns priority (red/yellow/green)
  - [ ] Generates clinical_summary
  - [ ] Returns recommendations list

- [ ] RoutingAgent:
  - [ ] Assigns doctor from DOCTORS list
  - [ ] Determines ward
  - [ ] Detects outbreak
  - [ ] Calculates queue position

---

## Integration Test Flow

### Test Scenario: High-Risk Patient
```
1. Frontend: Fill form with:
   - Name: Rajesh Kumar
   - Age: 45
   - Gender: Male
   - Phone: +919876543210
   - Symptoms: chest pain, difficulty breathing, sweating
   - Temperature: 38.5
   - BP: 150/95
   - RR: 24

2. Click "Submit for Triage"
   - Should see success message
   - Should see redirect countdown

3. On Triage page:
   - Should see agent progress animation
   - Should complete in ~4 seconds

4. Results should show:
   - ✓ Patient ID generated (PAT-2626-XXXX)
   - ✓ Risk score: HIGH (>80)
   - ✓ Priority: RED
   - ✓ Doctor: Assigned
   - ✓ Recommendations: Multiple items
   - ✓ Outbreak: Likely true (respiratory keywords)
   - ✓ Alert: Shows outbreak message

5. Can click:
   - "View Doctor Queue" → Goes to /dashboard
   - "New Patient" → Goes to /intake
```

---

## API Response Verification

### Expected Response for High-Risk Patient
```json
{
  "patient_id": "PAT-2626-XXXX",
  "risk_score": 85,
  "priority": "red",
  "summary": "Patient presents with severe symptoms including chest pain...",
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

### Test with curl (if running backend)
```bash
curl -X POST "http://localhost:8000/api/triage/analyze" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Patient",
    "age": 45,
    "gender": "male",
    "phone": "9876543210",
    "symptoms": "chest pain, difficulty breathing",
    "temperature": 38.5,
    "blood_pressure": "150/95",
    "respiratory_rate": 24
  }'
```

Expected: HTTP 200 with JSON response (no error)

---

## Mock Data Scenarios

### Scenario 1: RED (High-Risk)
- Patient: Rajesh Kumar or Arun Nair or Kavya Reddy
- Symptoms: Include "difficulty breathing", "chest pain", "severe"
- Temperature: > 39°C or < 36°C
- RR: > 22
- Expected Risk Score: > 80
- Expected Priority: RED
- Expected Action: Urgent doctor queue

### Scenario 2: YELLOW (Moderate)
- Patient: Priya Sharma, Amit Patel, or Rajiv Malhotra
- Symptoms: "fever", "cough", "moderate symptoms"
- Temperature: 38-39°C
- RR: 18-20
- Expected Risk Score: 60-79
- Expected Priority: YELLOW
- Expected Action: Observation ward

### Scenario 3: GREEN (Low-Risk)
- Patient: Neha Singh, Vikram Desai, or Anjali Verma
- Symptoms: "mild", "routine checkup"
- Temperature: 36.5-37.5°C
- RR: 14-16
- Expected Risk Score: < 60
- Expected Priority: GREEN
- Expected Action: General outpatient

---

## Browser Console Checks

Open DevTools (F12) and check:

### Network Tab
- [ ] POST request to `/api/triage/analyze`
- [ ] Status: 200 (or 500 if backend offline)
- [ ] Response: Valid JSON with patient_id
- [ ] Headers: Content-Type: application/json

### Console Tab
- [ ] No errors printed
- [ ] FormData logged (if console.log present)
- [ ] Error message if API fails gracefully

### Application Tab (Storage)
- [ ] sessionStorage contains "patientFormData"
- [ ] Can see JSON structure of form data

---

## Environment & Configuration

### Frontend (.env.local needed for non-localhost backend)
```
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

### Backend (running with default settings)
```
- Host: 0.0.0.0
- Port: 8000
- CORS: Enabled
- Debug: Enabled in development
```

### Check Backend Running
```bash
curl http://localhost:8000/health
# Expected: {"status": "healthy", "service": "Healio API"}
```

---

## Common Issues & Fixes

### Issue: 404 on API call
**Fix**: Backend not running or wrong URL
```bash
cd backend
python -m uvicorn main:app --reload
```

### Issue: CORS error in browser
**Fix**: Check CORS configuration in backend/main.py
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Should be "*" for dev
)
```

### Issue: Form won't submit
**Fix**: Validation error - check all required fields
- All 8 fields must be filled
- Temperature: 35-45
- Age: 1-150
- Respiratory Rate: 8-60

### Issue: Triage page loads but no results
**Fix**: sessionStorage might be empty
- Make sure you submitted form from intake page
- Don't navigate directly to /triage

### Issue: Mock data not loading
**Fix**: Check synthetic_cases.py import
```python
from data.synthetic_cases import get_all_cases, DOCTORS, WARDS
```

---

## Success Indicators

✅ **Form Submission Works**: Can fill and submit patient data
✅ **Data Stored**: Can see in browser storage
✅ **API Called**: Network tab shows POST request
✅ **Results Display**: Triage page shows patient ID and risk score
✅ **Agent Animation**: See 3-step progress over 4 seconds
✅ **Doctor Assigned**: Results show doctor name
✅ **Outbreak Detected**: Alert shows when applicable
✅ **Can Navigate**: Can go to queue or new intake from results

---

## Final Verification Command

### All-in-one check (with running backend)
```bash
# Test 1: Backend health
curl http://localhost:8000/health

# Test 2: Get mock cases
curl http://localhost:8000/api/triage/cases | head -20

# Test 3: Submit triage analysis
curl -X POST "http://localhost:8000/api/triage/analyze" \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","age":45,"gender":"male","phone":"9876543210","symptoms":"fever","temperature":39.2,"blood_pressure":"120/80","respiratory_rate":20}'

# Result: Should get JSON with patient_id, risk_score, priority, doctor_assignment
```

---

## Notes for Developers

- Mock data includes 10 realistic patients for testing different scenarios
- API fully implements 3-agent pipeline
- Frontend properly validates before sending
- Error handling allows testing without backend
- sessionStorage allows testing without database
- All components properly typed with TypeScript/Python type hints

---

**Ready to verify? Start with the steps above! ✅**
