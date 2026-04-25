"""
Triage API endpoints
"""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from agents.intake_agent import IntakeAgent
from agents.triage_agent import TriageAgent
from agents.routing_agent import RoutingAgent
from typing import List, Optional

router = APIRouter(prefix="/triage", tags=["triage"])

# Data models
class TriageRequest(BaseModel):
    name: str
    age: int
    gender: str
    phone: str
    symptoms: str
    temperature: float
    blood_pressure: str
    respiratory_rate: int

class TriageResponse(BaseModel):
    patient_id: str
    risk_score: int
    priority: str
    summary: str
    recommendations: List[str]
    doctor_assignment: Optional[str] = None
    outbreak_detected: bool = False

# Initialize agents once
intake_agent = IntakeAgent()
triage_agent = TriageAgent()
routing_agent = RoutingAgent()

@router.post("/analyze", response_model=TriageResponse)
async def analyze_triage(data: TriageRequest):
    """
    Complete triage analysis pipeline:
    1. Intake validation
    2. Risk assessment
    3. Doctor assignment
    
    Returns comprehensive triage result
    """
    try:
        # Step 1: Intake validation
        patient_dict = {
            "name": data.name,
            "age": data.age,
            "gender": data.gender,
            "phone": data.phone,
            "symptoms": data.symptoms,
            "temperature": data.temperature,
            "blood_pressure": data.blood_pressure,
            "respiratory_rate": data.respiratory_rate,
        }
        
        intake_result = intake_agent.validate_intake(patient_dict)
        
        # Step 2: Risk assessment
        analysis_result = triage_agent.analyze_risk(intake_result)
        
        # Step 3: Routing assignment
        routing_result = routing_agent.assign_routing(analysis_result)
        
        return TriageResponse(
            patient_id=analysis_result["patient_id"],
            risk_score=analysis_result["risk_score"],
            priority=analysis_result["priority"],
            summary=analysis_result["clinical_summary"],
            recommendations=analysis_result["recommendations"],
            doctor_assignment=routing_result.get("assigned_doctor"),
            outbreak_detected=routing_result.get("outbreak_detected", False),
        )
    except Exception as e:
        print(f"Triage analysis error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Triage analysis failed: {str(e)}")

@router.get("/cases")
async def get_triage_cases():
    """Get all triage cases (synthetic data)"""
    from data.synthetic_cases import get_all_cases
    return {"cases": get_all_cases()}

@router.get("/cases/{patient_id}")
async def get_triage_case(patient_id: str):
    """Get specific triage case by ID"""
    from data.synthetic_cases import get_synthetic_case
    case = get_synthetic_case(patient_id)
    if not case:
        raise HTTPException(status_code=404, detail="Case not found")
    return case

@router.get("/doctors")
async def get_available_doctors():
    """Get list of available doctors"""
    from data.synthetic_cases import DOCTORS, WARDS
    return {
        "doctors": DOCTORS,
        "wards": WARDS,
    }

@router.get("/health")
async def health_check():
    """Health check for triage service"""
    return {"status": "healthy", "service": "triage"}
