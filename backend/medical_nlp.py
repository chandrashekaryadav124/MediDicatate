import re

def extract_prescription(text):
    prescription = {
        "medicine": [],
        "dosage": [],
        "frequency": [],
        "duration": []
    }

    medicines = re.findall(r"(paracetamol|ibuprofen|amoxicillin)", text.lower())
    dosage = re.findall(r"(\d+\s?mg)", text.lower())
    frequency = re.findall(r"(once daily|twice daily|thrice daily)", text.lower())
    duration = re.findall(r"(\d+\s?days)", text.lower())

    prescription["medicine"] = medicines
    prescription["dosage"] = dosage
    prescription["frequency"] = frequency
    prescription["duration"] = duration

    return prescription
