"""
Intake API endpoints
"""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from agents.intake_agent import IntakeAgent
from typing import Optional

router = APIRouter(prefix="/intake", tags=["intake"])

# Data models
class PatientIntakeRequest(BaseModel):
    name: str
    age: int
    gender: str
    phone: str
    symptoms: str
    temperature: float
    blood_pressure: str
    respiratory_rate: int

class PatientIntakeResponse(BaseModel):
    patient_id: str
    validation_status: str
    name: str
    age: int
    intake_timestamp: str

# Initialize agent
intake_agent = IntakeAgent()

@router.post("/submit", response_model=PatientIntakeResponse)
async def submit_intake(data: PatientIntakeRequest):
    """
    Submit patient intake form
    
    Returns validated intake with patient ID
    """
    try:
        patient_dict = data.dict()
        result = intake_agent.validate_intake(patient_dict)
        
        return PatientIntakeResponse(
            patient_id=result["patient_id"],
            validation_status=result["validation_status"],
            name=result["name"],
            age=result["age"],
            intake_timestamp=result["intake_timestamp"],
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.post("/validate")
async def validate_vitals(data: PatientIntakeRequest):
    """Validate vital signs"""
    try:
        vitals = {
            "temperature": data.temperature,
            "blood_pressure": data.blood_pressure,
            "respiratory_rate": data.respiratory_rate,
        }
        result = intake_agent.process_vital_signs(vitals)
        return result
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
