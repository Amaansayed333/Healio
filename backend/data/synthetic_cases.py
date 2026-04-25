from datetime import datetime
from typing import Optional, List
import json
from pathlib import Path
import uuid
import random

# Generate pseudo-unique queue positions for demo
def _generate_queue_position():
    return random.randint(1, 12)

# Sample synthetic patient cases for testing
SYNTHETIC_CASES = [
    {
        "id": "PAT-2626-0451",
        "name": "Rajesh Kumar",
        "age": 45,
        "gender": "male",
        "phone": "+919876543210",
        "symptoms": "chest pain, difficulty breathing, sweating",
        "temperature": 38.5,
        "blood_pressure": "150/95",
        "respiratory_rate": 24,
        "comorbidities": ["hypertension", "diabetes"],
        "intake_time": "09:15 AM",
    },
    {
        "id": "PAT-2626-0450",
        "name": "Priya Sharma",
        "age": 32,
        "gender": "female",
        "phone": "+919876543211",
        "symptoms": "fever, cough, fatigue, body aches",
        "temperature": 39.2,
        "blood_pressure": "120/80",
        "respiratory_rate": 20,
        "comorbidities": [],
        "intake_time": "09:22 AM",
    },
    {
        "id": "PAT-2626-0449",
        "name": "Amit Patel",
        "age": 28,
        "gender": "male",
        "phone": "+919876543212",
        "symptoms": "headache, body aches, runny nose, sneezing",
        "temperature": 37.8,
        "blood_pressure": "118/76",
        "respiratory_rate": 16,
        "comorbidities": [],
        "intake_time": "09:30 AM",
    },
    {
        "id": "PAT-2626-0448",
        "name": "Neha Singh",
        "age": 55,
        "gender": "female",
        "phone": "+919876543213",
        "symptoms": "mild congestion, sore throat, mild fever",
        "temperature": 37.1,
        "blood_pressure": "130/85",
        "respiratory_rate": 16,
        "comorbidities": ["asthma"],
        "intake_time": "09:35 AM",
    },
    {
        "id": "PAT-2626-0447",
        "name": "Vikram Desai",
        "age": 38,
        "gender": "male",
        "phone": "+919876543214",
        "symptoms": "routine checkup, no acute complaints",
        "temperature": 36.8,
        "blood_pressure": "122/78",
        "respiratory_rate": 14,
        "comorbidities": [],
        "intake_time": "09:42 AM",
    },
    {
        "id": "PAT-2626-0446",
        "name": "Sneha Kapoor",
        "age": 41,
        "gender": "female",
        "phone": "+919876543215",
        "symptoms": "persistent cough, night sweats, weight loss",
        "temperature": 37.4,
        "blood_pressure": "125/80",
        "respiratory_rate": 18,
        "comorbidities": [],
        "intake_time": "10:05 AM",
    },
    {
        "id": "PAT-2626-0445",
        "name": "Arun Nair",
        "age": 58,
        "gender": "male",
        "phone": "+919876543216",
        "symptoms": "shortness of breath, chest heaviness, fatigue",
        "temperature": 36.9,
        "blood_pressure": "160/100",
        "respiratory_rate": 22,
        "comorbidities": ["hypertension", "high cholesterol"],
        "intake_time": "10:12 AM",
    },
    {
        "id": "PAT-2626-0444",
        "name": "Kavya Reddy",
        "age": 26,
        "gender": "female",
        "phone": "+919876543217",
        "symptoms": "severe headache, fever, neck stiffness",
        "temperature": 39.8,
        "blood_pressure": "130/88",
        "respiratory_rate": 20,
        "comorbidities": [],
        "intake_time": "10:20 AM",
    },
    {
        "id": "PAT-2626-0443",
        "name": "Rajiv Malhotra",
        "age": 52,
        "gender": "male",
        "phone": "+919876543218",
        "symptoms": "abdominal pain, nausea, diarrhea",
        "temperature": 38.8,
        "blood_pressure": "128/82",
        "respiratory_rate": 16,
        "comorbidities": ["diabetes"],
        "intake_time": "10:28 AM",
    },
    {
        "id": "PAT-2626-0442",
        "name": "Anjali Verma",
        "age": 34,
        "gender": "female",
        "phone": "+919876543219",
        "symptoms": "rashes, itching, facial swelling",
        "temperature": 37.3,
        "blood_pressure": "118/74",
        "respiratory_rate": 15,
        "comorbidities": ["eczema"],
        "intake_time": "10:35 AM",
    },
]

DOCTORS = [
    "Dr. Rahul Verma",
    "Dr. Priya Sharma",
    "Dr. Meera Gupta",
    "Dr. Arjun Singh",
    "Dr. Deepika Reddy",
    "Dr. Vikram Chopra",
]

WARDS = [
    "ICU/Emergency Ward",
    "Observation Ward",
    "General Outpatient",
    "Respiratory Ward",
    "Admission Ward",
]

OUTBREAK_KEYWORDS = [
    "fever", 
    "cough", 
    "difficulty breathing",
    "respiratory",
    "shortness of breath",
    "night sweats",
]

def get_synthetic_case(patient_id: str) -> Optional[dict]:
    """Retrieve a synthetic case by ID"""
    for case in SYNTHETIC_CASES:
        if case["id"] == patient_id:
            return case
    return None

def get_all_cases() -> list:
    """Get all synthetic cases"""
    return SYNTHETIC_CASES

def get_random_doctor() -> str:
    """Get a random doctor for assignment"""
    return random.choice(DOCTORS)

def get_random_ward() -> str:
    """Get a random ward"""
    return random.choice(WARDS)

def is_outbreak_symptom(symptoms: str) -> bool:
    """Check if symptoms match outbreak keywords"""
    symptoms_lower = symptoms.lower()
    for keyword in OUTBREAK_KEYWORDS:
        if keyword in symptoms_lower:
            return random.random() < 0.35  # 35% chance of outbreak flag for matching symptoms
    return False
