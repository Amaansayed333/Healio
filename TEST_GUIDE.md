# Test Mock Data and API Integration

Simple tests to verify mock data and API integration work correctly.

## Run Backend Tests

```bash
cd backend
python -m pytest tests/ -v
```

Or test manually with curl:

### 1. Test Triage Analysis
```bash
curl -X POST "http://localhost:8000/api/triage/analyze" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Rajesh Kumar",
    "age": 45,
    "gender": "male",
    "phone": "+919876543210",
    "symptoms": "chest pain, difficulty breathing, sweating",
    "temperature": 38.5,
    "blood_pressure": "150/95",
    "respiratory_rate": 24
  }'
```

Expected Response:
```json
{
  "patient_id": "PAT-2626-XXXX",
  "risk_score": 85,
  "priority": "red",
  "summary": "Patient presents with severe symptoms...",
  "recommendations": ["Immediate doctor consultation...", ...],
  "doctor_assignment": "Dr. Rahul Verma",
  "outbreak_detected": true
}
```

### 2. Get Mock Cases
```bash
curl "http://localhost:8000/api/triage/cases"
```

### 3. Get Available Doctors
```bash
curl "http://localhost:8000/api/triage/doctors"
```

### 4. Get Patient Queue
```bash
curl "http://localhost:8000/api/queue/patients"
```

## Frontend Integration Test

1. Open http://localhost:3000
2. Click "New Patient Intake"
3. Fill form with:
   - Name: Test Patient
   - Age: 45
   - Gender: Male
   - Phone: 9876543210
   - Symptoms: fever, cough, difficulty breathing
   - Temperature: 39.2
   - BP: 120/80
   - RR: 20
4. Click "Submit for Triage"
5. Watch agent progress (should take ~4 seconds)
6. Verify triage results display with:
   - Patient ID
   - Risk Score
   - Priority (red/yellow/green)
   - Doctor Assignment
   - Recommendations
   - Outbreak Alert (if detected)

## Test Scenarios

### Scenario 1: High-Risk Patient (RED)
- Symptoms: chest pain, difficulty breathing
- Temperature: 39.5°C
- Expected: Risk > 80%, Priority RED, Outbreak Alert

### Scenario 2: Moderate Patient (YELLOW)  
- Symptoms: fever, cough, fatigue
- Temperature: 39.0°C
- Expected: Risk 60-79%, Priority YELLOW

### Scenario 3: Low-Risk Patient (GREEN)
- Symptoms: mild congestion, runny nose
- Temperature: 37.2°C
- Expected: Risk < 60%, Priority GREEN

## Mock Data Overview

10 synthetic patients pre-loaded:
1. Rajesh Kumar - Chest pain (RED)
2. Priya Sharma - Fever/Cough (YELLOW)
3. Amit Patel - Headache (YELLOW)
4. Neha Singh - Congestion (GREEN)
5. Vikram Desai - Routine checkup (GREEN)
6. Sneha Kapoor - Persistent cough (YELLOW)
7. Arun Nair - Shortness of breath (RED)
8. Kavya Reddy - Severe headache/fever (RED)
9. Rajiv Malhotra - Abdominal pain (YELLOW)
10. Anjali Verma - Rashes/itching (GREEN)

## Agent Pipeline Verification

Each submission should show:
1. ✓ Agent 1: Intake Verification (complete)
2. ✓ Agent 2: Risk Evaluation (complete)
3. ✓ Agent 3: Routing Assignment (complete)

Total time: ~4 seconds

## Outbreak Detection

Outbreak alerts trigger when:
- Keywords detected: fever, cough, difficulty breathing, respiratory, shortness of breath, night sweats
- 35% probability for matching symptoms

For testing, use symptoms from Scenario 1 or 2 to likely trigger alerts.
