from typing import Optional
import random

# -------------------------
# Department Symptom Bank
# -------------------------

DATA = {

    "symptoms": {

        "General Medicine": [
            "fatigue","fever","headache","generalized pain","cold",
            "injuries","muscle pain","body ache","chills",
            "weakness","loss of appetite","sore throat"
        ],

        "Cardiology": [
            "chest pain","chest pressure","heart palpitations",
            "shortness of breath","dizziness","fainting",
            "irregular heartbeat","sweating with chest discomfort",
            "pain in left arm","jaw pain","cardiac fatigue"
        ],

        "Paediatrics":[
            "fever in children","cough","vomiting","diarrhea",
            "ear pain","rash","poor feeding","irritability",
            "runny nose","growth concerns","developmental delays"
        ],

        "Respiratory Medicine":[
            "cough","wheezing","shortness of breath",
            "chest tightness","phlegm","night sweats",
            "chronic cough","difficulty breathing",
            "coughing up blood"
        ],

        "OB&G":[
            "pelvic pain","irregular menstruation",
            "vaginal discharge","breast tenderness",
            "cramps","heavy bleeding",
            "pregnancy concerns","postpartum issues"
        ],

        "Ophthalmology":[
            "eye pain","blurred vision",
            "redness in eyes","dry eyes","vision loss"
        ],

        "Dermatology":[
            "itching","rashes","redness",
            "swelling","eczema","acne","blisters"
        ],

        "General Surgery":[
            "abdominal pain","hernia",
            "appendicitis symptoms","lumps",
            "abscess","cysts"
        ],

        "Psychiatry":[
            "anxiety","depression",
            "sleep disturbances","hallucinations","stress"
        ],

        "ENT":[
            "ear pain","sore throat",
            "nasal congestion","hearing loss",
            "sinus pressure"
        ],

        "Orthopaedics":[
            "joint pain","fractures",
            "back pain","arthritis","muscle weakness"
        ],

        "Dentistry":[
            "toothache","gum swelling",
            "bleeding gums","jaw pain","mouth sores"
        ]
    }
}

# -------------------------
# Doctors mapped to dept
# -------------------------

DOCTOR_MAP = {
"General Medicine":"Dr Rahul Verma",
"Cardiology":"Dr Priya Sharma",
"Paediatrics":"Dr Meera Gupta",
"Respiratory Medicine":"Dr Arjun Singh",
"OB&G":"Dr Deepika Reddy",
"Ophthalmology":"Dr Neha Patel",
"Dermatology":"Dr Karan Shah",
"General Surgery":"Dr Vikram Chopra",
"Psychiatry":"Dr Ananya Rao",
"ENT":"Dr Amit Nair",
"Orthopaedics":"Dr Rohan Iyer",
"Dentistry":"Dr Sneha Kulkarni"
}

WARD_MAP = {
"Red":"Emergency Ward",
"Yellow":"Observation Ward",
"Green":"General OPD"
}


# -------------------------
# Sample Synthetic Patients
# -------------------------

SYNTHETIC_CASES = [

{
"id":"P001",
"name":"Ravi Kumar",
"department":"Cardiology",
"symptoms":["chest pain","shortness of breath"],
"triage":"Red",
"risk_score":0.97
},

{
"id":"P002",
"name":"Lakshmi Devi",
"department":"Dermatology",
"symptoms":["rash","itching"],
"triage":"Yellow",
"risk_score":0.76
},

{
"id":"P003",
"name":"Aman",
"department":"Respiratory Medicine",
"symptoms":["chronic cough","wheezing"],
"triage":"Yellow",
"risk_score":0.71
},

{
"id":"P004",
"name":"Sunita",
"department":"OB&G",
"symptoms":["pelvic pain","heavy bleeding"],
"triage":"Yellow",
"risk_score":0.78
},

{
"id":"P005",
"name":"Raj",
"department":"General Medicine",
"symptoms":["fever","body ache"],
"triage":"Green",
"risk_score":0.42
}

]


# -------------------------
# Helper functions
# -------------------------

def get_all_departments():
    return list(DATA["symptoms"].keys())


def get_symptoms_for_department(department):
    return DATA["symptoms"].get(department, [])


def get_random_department():
    return random.choice(
       list(DATA["symptoms"].keys())
    )


def get_random_symptoms(department=None,n=2):

    if not department:
        department=get_random_department()

    symptoms=DATA["symptoms"][department]

    return random.sample(
       symptoms,
       min(n,len(symptoms))
    )


def get_doctor(department):
    return DOCTOR_MAP.get(
       department,
       "Duty Doctor"
    )


def get_ward(priority):
    return WARD_MAP.get(
       priority,
       "General OPD"
    )


def get_random_case():
    return random.choice(
       SYNTHETIC_CASES
    )


def get_all_cases():
    return SYNTHETIC_CASES


def is_red_flag(symptom_list):

    red_keywords=[
      "chest pain",
      "shortness of breath",
      "fainting",
      "coughing up blood"
    ]

    return any(
      s in red_keywords
      for s in symptom_list
    )


def outbreak_cluster_flag(symptom_list):

    outbreak_terms=[
      "fever",
      "cough",
      "rash",
      "night sweats"
    ]

    hits=sum(
      1 for s in symptom_list
      if s in outbreak_terms
    )

    return hits>=2