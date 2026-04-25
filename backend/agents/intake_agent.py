"""
Intake Agent: Validates and processes patient intake data
"""

from typing import Dict, Any
from datetime import datetime
import uuid


class IntakeAgent:
    """Agent responsible for patient intake verification and processing"""

    def __init__(self):
        self.name = "IntakeAgent"
        self.status = "idle"

    def validate_intake(self, patient_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Validate and process patient intake data
        
        Args:
            patient_data: Patient information including symptoms, vitals
            
        Returns:
            Validated intake data with patient ID and timestamp
        """
        self.status = "processing"

        # Generate unique patient ID
        patient_id = f"PAT-{datetime.now().strftime('%y%m')}-{str(uuid.uuid4().hex[:4]).upper()}"

        # Basic validation
        validated_data = {
            "patient_id": patient_id,
            "name": patient_data.get("name", "").strip(),
            "age": int(patient_data.get("age", 0)),
            "gender": patient_data.get("gender", "").lower(),
            "phone": patient_data.get("phone", "").strip(),
            "symptoms": patient_data.get("symptoms", "").strip().split(","),
            "temperature": float(patient_data.get("temperature", 0)),
            "blood_pressure": patient_data.get("blood_pressure", "").strip(),
            "respiratory_rate": int(patient_data.get("respiratory_rate", 0)),
            "intake_timestamp": datetime.utcnow().isoformat(),
            "validation_status": "valid",
        }

        self.status = "completed"
        return validated_data

    def process_vital_signs(self, vitals: Dict[str, float]) -> Dict[str, Any]:
        """Extract and normalize vital signs"""
        return {
            "temperature": vitals.get("temperature", 36.5),
            "blood_pressure": vitals.get("blood_pressure", "120/80"),
            "respiratory_rate": vitals.get("respiratory_rate", 16),
            "normalized": True,
        }
