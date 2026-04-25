"""
Routing Agent: Assigns patients to appropriate doctors and wards
"""

from typing import Dict, Any, List
import random
from data.synthetic_cases import DOCTORS, OUTBREAK_KEYWORDS


class RoutingAgent:
    """Agent responsible for patient routing and doctor assignment"""

    def __init__(self):
        self.name = "RoutingAgent"
        self.status = "idle"
        self.doctors = DOCTORS
        self.doctor_queue = {doctor: [] for doctor in self.doctors}

    def assign_routing(self, analysis_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Assign patient to appropriate doctor and ward
        
        Args:
            analysis_data: Risk assessment results
            
        Returns:
            Doctor assignment and routing information
        """
        self.status = "processing"

        priority = analysis_data.get("priority", "green")
        patient_id = analysis_data.get("patient_id")

        # Assign doctor based on priority
        assigned_doctor = self._assign_doctor(priority)

        # Detect outbreak
        outbreak_detected = self._detect_outbreak(
            analysis_data.get("clinical_summary", "")
        )

        routing = {
            "patient_id": patient_id,
            "assigned_doctor": assigned_doctor,
            "priority": priority,
            "ward": self._determine_ward(priority),
            "queue_position": self._get_queue_position(priority),
            "estimated_wait_time": self._estimate_wait_time(priority),
            "outbreak_detected": outbreak_detected,
            "routing_timestamp": analysis_data.get("analysis_timestamp"),
        }

        self.status = "completed"
        return routing

    def _assign_doctor(self, priority: str) -> str:
        """Assign doctor based on priority and availability"""
        if priority == "red":
            # Assign to specialized doctors
            return random.choice(self.doctors[:2])
        elif priority == "yellow":
            return random.choice(self.doctors)
        else:
            return random.choice(self.doctors)

    def _determine_ward(self, priority: str) -> str:
        """Determine ward based on priority"""
        wards = {
            "red": "ICU/Emergency Ward",
            "yellow": "Observation Ward",
            "green": "General Outpatient",
        }
        return wards.get(priority, "General Ward")

    def _get_queue_position(self, priority: str) -> int:
        """Get position in the doctor queue"""
        positions = {"red": random.randint(1, 3), "yellow": random.randint(4, 8), "green": random.randint(9, 15)}
        return positions.get(priority, 10)

    def _estimate_wait_time(self, priority: str) -> int:
        """Estimate wait time in minutes"""
        wait_times = {"red": random.randint(2, 5), "yellow": random.randint(8, 15), "green": random.randint(20, 40)}
        return wait_times.get(priority, 15)

    def _detect_outbreak(self, clinical_summary: str) -> bool:
        """Detect potential outbreak patterns"""
        summary_lower = clinical_summary.lower()
        for keyword in OUTBREAK_KEYWORDS:
            if keyword in summary_lower:
                # Simulate outbreak detection with 30% probability for certain keywords
                return random.random() < 0.3
        return False
