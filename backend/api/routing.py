"""
Queue and routing API endpoints
"""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

router = APIRouter(prefix="/queue", tags=["queue"])

# Data models
class QueueItem(BaseModel):
    id: str
    name: str
    age: int
    priority: str
    risk_score: int
    symptoms: str
    assigned_doctor: str
    intake_time: str
    estimated_wait: int

class QueueResponse(BaseModel):
    total_patients: int
    urgent_count: int
    items: List[QueueItem]

# Mock queue data
mock_queue = [
    QueueItem(
        id="PAT-2626-0451",
        name="Rajesh Kumar",
        age=45,
        priority="red",
        risk_score=89,
        symptoms="Severe chest pain, difficulty breathing",
        assigned_doctor="Dr. Rahul Verma",
        intake_time="09:15 AM",
        estimated_wait=2,
    ),
    QueueItem(
        id="PAT-2626-0450",
        name="Priya Sharma",
        age=32,
        priority="yellow",
        risk_score=72,
        symptoms="Moderate fever, cough",
        assigned_doctor="Dr. Priya Sharma",
        intake_time="09:22 AM",
        estimated_wait=8,
    ),
    QueueItem(
        id="PAT-2626-0449",
        name="Amit Patel",
        age=28,
        priority="yellow",
        risk_score=65,
        symptoms="Headache, body aches",
        assigned_doctor="Dr. Meera Gupta",
        intake_time="09:30 AM",
        estimated_wait=15,
    ),
]

@router.get("/patients", response_model=QueueResponse)
async def get_queue():
    """Get current patient queue"""
    urgent_count = len([p for p in mock_queue if p.priority == "red"])
    return QueueResponse(
        total_patients=len(mock_queue),
        urgent_count=urgent_count,
        items=mock_queue,
    )

@router.get("/patients/{patient_id}")
async def get_patient_queue_status(patient_id: str):
    """Get specific patient queue status"""
    for patient in mock_queue:
        if patient.id == patient_id:
            return patient
    raise HTTPException(status_code=404, detail="Patient not found in queue")

@router.patch("/patients/{patient_id}/status")
async def update_patient_status(patient_id: str, status: str):
    """Update patient status in queue"""
    for patient in mock_queue:
        if patient.id == patient_id:
            return {"patient_id": patient_id, "new_status": status, "timestamp": datetime.utcnow().isoformat()}
    raise HTTPException(status_code=404, detail="Patient not found")

@router.delete("/patients/{patient_id}")
async def remove_from_queue(patient_id: str):
    """Remove patient from queue (e.g., after consultation)"""
    global mock_queue
    mock_queue = [p for p in mock_queue if p.id != patient_id]
    return {"message": "Patient removed from queue", "patient_id": patient_id}
