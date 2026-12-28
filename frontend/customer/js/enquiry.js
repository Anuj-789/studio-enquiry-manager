
/* =========================================
   FORMA - CUSTOMER WEBSITE JAVASCRIPT
========================================= */


/* =========================================
   1. CONFIGURATION
========================================= */

const API_BASE_URL = "https://studio-enquiry-manager-wx83.vercel.app/api";


/* =========================================
   2. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.classList.toggle("open", isOpen);

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });


    // Close menu after clicking navigation link
    document.querySelectorAll(".nav-link").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");
            menuToggle.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


/* =========================================
   3. FORM ELEMENTS
========================================= */

const enquiryForm = document.getElementById("enquiryForm");

const submitButton = document.getElementById("submitButton");

const formMessage = document.getElementById("formMessage");


/* =========================================
   4. SHOW FORM MESSAGE
========================================= */

function showFormMessage(message, type) {

    formMessage.textContent = message;

    formMessage.className = `form-message ${type}`;

    formMessage.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

}


/* =========================================
   5. RESET FORM MESSAGE
========================================= */

function clearFormMessage() {

    formMessage.textContent = "";

    formMessage.className = "form-message";

}


/* =========================================
   6. GET FORM DATA
========================================= */

function getEnquiryFormData() {

    return {

        name: document.getElementById("name").value.trim(),

        phone: document.getElementById("phone").value.trim(),

        email: document.getElementById("email").value.trim(),

        service: document.getElementById("service").value.trim(),

        message: document.getElementById("message").value.trim()

    };

}


/* =========================================
   7. SUBMIT ENQUIRY
========================================= */

async function submitEnquiry(data) {

    const response = await fetch(
        `${API_BASE_URL}/enquiries`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(data)
        }
    );

    const result = await response.json();

    if (!response.ok) {

        const error = new Error(
            result.message || "Unable to submit enquiry."
        );

        error.details = result.errors || {};

        throw error;

    }

    return result;

}


/* =========================================
   8. HANDLE FORM SUBMISSION
========================================= */

if (enquiryForm) {

    enquiryForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        clearFormMessage();


        // Validate form before API request
        const isValid = validateEnquiryForm();

        if (!isValid) {

            const firstInvalidField =
                enquiryForm.querySelector(".invalid");

            if (firstInvalidField) {
                firstInvalidField.focus();
            }

            return;

        }


        // Get form data
        const formData = getEnquiryFormData();


        // Prevent duplicate submissions
        submitButton.disabled = true;

        submitButton.innerHTML = `
            <span>Submitting your enquiry...</span>
        `;


        try {

            // Send data to Flask backend
            const result = await submitEnquiry(formData);


            // Reset form
            enquiryForm.reset();


            // Clear validation styles
            enquiryForm.querySelectorAll(
                "input, textarea, select"
            ).forEach(field => {

                field.classList.remove("valid", "invalid");

            });


            enquiryForm.querySelectorAll(
                ".error-message"
            ).forEach(error => {

                error.textContent = "";

            });


            // Show success message
            showFormMessage(
                "Thank you! Your enquiry has been submitted successfully. Our team will contact you soon.",
                "success"
            );

            console.log(
                "Enquiry submitted successfully:",
                result.data
            );


        } catch (error) {

            console.error("Enquiry Submission Error:", error);


            // Handle backend validation errors
            if (error.details) {

                Object.entries(error.details).forEach(
                    ([field, message]) => {

                        showFieldError(field, message);

                    }
                );

            }


            // Show error message
            showFormMessage(
                error.message || "Something went wrong. Please try again.",
                "error"
            );

        } finally {

            // Restore submit button
            submitButton.disabled = false;

            submitButton.innerHTML = `
                <span>Send Your Enquiry</span>
                <span>↗</span>
            `;

        }

    });

}
