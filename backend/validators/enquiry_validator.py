import re

ALLOWED_SERVICES = [
    "Home Interior Design",
    "Office Interior Design",
    "Kitchen Design",
    "Bedroom Design",
    "Living Room Design",
    "Full Home Renovation",
    "Other"
]


def validate_enquiry(data):

    errors = {}

    required_fields = [
        "name",
        "phone",
        "email",
        "service",
        "message"
    ]

    for field in required_fields:
        if not data.get(field) or not str(data[field]).strip():
            errors[field] = f"{field} is required"

    if errors:
        return errors

    name = data["name"].strip()
    phone = data["phone"].strip()
    email = data["email"].strip()
    service = data["service"].strip()
    message = data["message"].strip()

    if len(name) < 2 or len(name) > 100:
        errors["name"] = "Name must be between 2 and 100 characters"

    if not re.fullmatch(r"[0-9]{10}", phone):
        errors["phone"] = "Enter a valid 10-digit phone number"

    if not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", email):
        errors["email"] = "Enter a valid email address"

    if service not in ALLOWED_SERVICES:
        errors["service"] = "Please select a valid service"

    if len(message) < 10 or len(message) > 1000:
        errors["message"] = "Message must be between 10 and 1000 characters"

    return errors