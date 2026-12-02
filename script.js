document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let isValid = true;

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const inquiryType = document.getElementById("inquiryType").value;
    const details = document.getElementById("details").value.trim();

    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("serviceError").textContent = "";
    document.getElementById("inquiryError").textContent = "";
    document.getElementById("detailsError").textContent = "";
    document.getElementById("formSuccess").textContent = "";

    if (name.length < 2) {
        document.getElementById("nameError").textContent = "Please enter your name (at least 2 characters).";
        isValid = false;
    }

    if (!email.includes("@") || !email.includes(".")) {
    document.getElementById("emailError").textContent = "Please enter a valid email address.";
    isValid = false;
    }
    
    if (service === "") {
        document.getElementById("serviceError").textContent = "Please select a service.";
        isValid = false;
    }

    if (inquiryType === "") {
        document.getElementById("inquiryError").textContent = "Please select an inquiry type.";
        isValid = false;
    }

    if (details.length < 10) {
        document.getElementById("detailsError").textContent = "Please enter at least 10 characters in Additional Details.";
        isValid = false;
    }

    if (isValid) {
        document.getElementById("formSuccess").textContent = "Thank you, " + name + "! Your inquiry has been sent to Enchanted Locks.";
        document.getElementById("contactForm").reset();
    }
});