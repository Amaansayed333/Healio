"""
Triage Agent: Performs medical risk assessment and scoring
"""

from typing import Dict, Any, List
import random


class TriageAgent:
    """Agent responsible for patient risk assessment and triage"""

    def __init__(self):
        self.name = "TriageAgent"
        self.status = "idle"
        
        # Risk factors and weights
        self.RED_KEYWORDS = [
            "chest pain",
            "difficulty breathing",
            "severe",
            "emergency",
            "critical",
        ]
        self.YELLOW_KEYWORDS = [
            "fever",
            "moderate",
            "persistent",
            "concerning",
        ]
        self.GREEN_KEYWORDS = [
            "mild",
            "routine",
            "checkup",
            "minor",
        ]

    def analyze_risk(self, intake_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Perform risk assessment based on symptoms and vitals
        
        Args:
            intake_data: Validated patient intake data
            
        Returns:
            Risk score, priority level, and recommendations
        """
        self.status = "processing"

        # Extract symptoms and vitals
        symptoms = intake_data.get("symptoms", [])
        temperature = intake_data.get("temperature", 36.5)
        respiratory_rate = intake_data.get("respiratory_rate", 16)
        age = intake_data.get("age", 0)

        # Calculate risk score
        risk_score = self._calculate_risk_score(
            symptoms, temperature, respiratory_rate, age
        )

        # Determine priority
        if risk_score >= 80:
            priority = "red"
        elif risk_score >= 60:
            priority = "yellow"
        else:
            priority = "green"

        # Generate recommendations
        recommendations = self._generate_recommendations(priority, symptoms)

        analysis = {
            "patient_id": intake_data.get("patient_id"),
            "risk_score": risk_score,
            "priority": priority,
            "clinical_summary": self._generate_summary(
                symptoms, risk_score, age
            ),
            "recommendations": recommendations,
            "analysis_timestamp": intake_data.get("intake_timestamp"),
        }

        self.status = "completed"
        return analysis

    def _calculate_risk_score(
        self,
        symptoms: List[str],
        temperature: float,
        respiratory_rate: int,
        age: int,
    ) -> int:
        """Calculate composite risk score (0-100)"""
        score = 40  # baseline

        # Symptom analysis
        symptom_str = " ".join(symptoms).lower()
        
        for keyword in self.RED_KEYWORDS:
            if keyword in symptom_str:
                score += 25
        
        for keyword in self.YELLOW_KEYWORDS:
            if keyword in symptom_str:
                score += 15
        
        for keyword in self.GREEN_KEYWORDS:
            if keyword in symptom_str:
                score = min(score, 30)

        # Vital signs analysis
        if temperature > 39:
            score += 15
        elif temperature > 38:
            score += 10
        elif temperature < 36:
            score += 5

        if respiratory_rate > 25:
            score += 15
        elif respiratory_rate < 12:
            score += 10

        # Age factor
        if age > 65:
            score += 10
        elif age < 5:
            score += 5

        # Cap score at 100
        return min(int(score + random.randint(-5, 5)), 100)

    def _generate_summary(
        self, symptoms: List[str], risk_score: int, age: int
    ) -> str:
        """Generate clinical summary"""
        if risk_score >= 80:
            return f"Patient ({age}y) presents with concerning symptoms: {', '.join(symptoms)}. Requires immediate evaluation and urgent care pathway."
        elif risk_score >= 60:
            return f"Patient ({age}y) presents with moderate symptoms including {', '.join(symptoms[:2])}. Priority evaluation recommended within 1 hour."
        else:
            return f"Patient ({age}y) with {', '.join(symptoms)}. Routine assessment appropriate."

    def _generate_recommendations(
        self, priority: str, symptoms: List[str]
    ) -> List[str]:
        """Generate clinical recommendations based on priority"""
        recommendations = []

        if priority == "red":
            recommendations = [
                "Immediate doctor consultation required",
                "Consider emergency department escalation",
                "Continuous monitoring of vital signs",
                "Prepare for potential admission",
            ]
        elif priority == "yellow":
            recommendations = [
                "Urgent doctor consultation within 1 hour",
                "Repeat vital signs in 30 minutes",
                "Consider diagnostic testing",
                "Follow-up evaluation required",
            ]
        else:
            recommendations = [
                "Routine outpatient assessment",
                "Symptomatic management",
                "Follow-up as needed",
            ]

        return recommendations
