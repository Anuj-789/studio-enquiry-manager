
/* =========================================
   FORMA - FORM VALIDATION
========================================= */

const validationRules = {

    name(value) {
        if (!value) {
            return "Please enter your full name.";
        }

        if (value.length < 2 || value.length > 100) {
            return "Name must be between 2 and 100 characters.";
        }

        if (!/^[\p{L}\p{M} .'-]+$/u.test(value)) {
            return "Please enter a valid name.";
        }

        return "";
    },


    phone(value) {
        if (!value) {
            return "Please enter your phone number.";
        }

        if (!/^[0-9]{10}$/.test(value)) {
            return "Enter a valid 10-digit phone number.";
        }

        return "";
    },


    email(value) {
        if (!value) {
            return "Please enter your email address.";
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            return "Please enter a valid email address.";
        }

        return "";
    },


    service(value) {
        if (!value) {
            return "Please select a service.";
        }

        const allowedServices = [
            "Home Interior Design",
            "Office Interior Design",
            "Kitchen Design",
            "Bedroom Design",
            "Living Room Design",
            "Full Home Renovation",
            "Other"
        ];

        if (!allowedServices.includes(value)) {
            return "Please select a valid service.";
        }

        return "";
    },


    message(value) {
        if (!value) {
            return "Please describe your project.";
        }

        if (value.length < 10 || value.length > 1000) {
            return "Message must be between 10 and 1000 characters.";
        }

        return "";
    }

};


// Validate one field
function validateField(fieldName, value) {

    const rule = validationRules[fieldName];

    if (!rule) {
        return "";
    }

    return rule(value.trim());
}


// Display field error
function showFieldError(fieldName, message) {

    const input = document.getElementById(fieldName);
    const errorElement = document.getElementById(
        `${fieldName}Error`
    );

    if (!input || !errorElement) {
        return;
    }

    input.classList.remove("valid", "invalid");

    if (message) {
        input.classList.add("invalid");
        errorElement.textContent = message;
    } else {
        input.classList.add("valid");
        errorElement.textContent = "";
    }

}


// Validate complete form
function validateEnquiryForm() {

    const fields = [
        "name",
        "phone",
        "email",
        "service",
        "message"
    ];

    let isValid = true;

    fields.forEach(fieldName => {

        const input = document.getElementById(fieldName);

        const error = validateField(
            fieldName,
            input.value
        );

        showFieldError(fieldName, error);

        if (error) {
            isValid = false;
        }

    });

    return isValid;
}


// Attach live validation
function initializeFieldValidation() {

    const fields = [
        "name",
        "phone",
        "email",
        "service",
        "message"
    ];

    fields.forEach(fieldName => {

        const input = document.getElementById(fieldName);

        if (!input) return;

        const eventName =
            input.tagName === "SELECT" ? "change" : "input";

        input.addEventListener(eventName, () => {

            const error = validateField(
                fieldName,
                input.value
            );

            showFieldError(fieldName, error);

        });

    });

}


// Initialize validation
document.addEventListener("DOMContentLoaded", () => {

    initializeFieldValidation();

});
