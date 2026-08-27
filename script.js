// =========================
// HELPER FUNCTIONS
// =========================

function generateReferenceId() {
    const number = Math.floor(1000 + Math.random() * 9000);
    return `CARE-${number}`;
}

function showResponse(elementId, message) {
    const element = document.getElementById(elementId);

    element.innerHTML = message;
    element.style.display = "block";
}


// =========================
// PATIENT SUPPORT FORM
// =========================

document.getElementById("supportForm").addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("patientName").value;
    const supportType = document.getElementById("supportType").value;

    const referenceId = generateReferenceId();

    showResponse(
        "supportResponse",
        `✓ Thank you, ${name}! Your ${supportType.toLowerCase()} request has been received.<br>
        Reference ID: <strong>${referenceId}</strong><br>
        Our support team will review your request and contact you soon.`
    );

    this.reset();
});


// =========================
// VOLUNTEER FORM
// =========================

document.getElementById("volunteerForm").addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("volunteerName").value;

    const referenceId = generateReferenceId();

    showResponse(
        "volunteerResponse",
        `✓ Thank you, ${name}! Your volunteer registration has been received.<br>
        Registration ID: <strong>${referenceId}</strong><br>
        We appreciate your interest in supporting the community.`
    );

    this.reset();
});


// =========================
// CONTACT FORM
// =========================

document.getElementById("contactForm").addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("contactName").value;

    showResponse(
        "contactResponse",
        `✓ Thanks, ${name}! Your message has been received.<br>
        Our team will get back to you soon.`
    );

    this.reset();
});


// =========================
// CHATBOT
// =========================

function openChat() {
    document.getElementById("chatbot").style.display = "block";
    document.getElementById("chatButton").style.display = "none";
}

function closeChat() {
    document.getElementById("chatbot").style.display = "none";
    document.getElementById("chatButton").style.display = "block";
}


// =========================
// CHATBOT RESPONSE LOGIC
// =========================

function getBotResponse(message) {

    const text = message.toLowerCase();

    if (
        text.includes("volunteer") ||
        text.includes("register")
    ) {
        return "You can become a volunteer by completing the Volunteer Registration form. Select your skills, availability, and preferred support area.";
    }

    if (
        text.includes("support") ||
        text.includes("help")
    ) {
        return "You can request assistance through the Patient Support form. Choose the type of support you need and describe your request.";
    }

    if (
        text.includes("appointment") ||
        text.includes("doctor")
    ) {
        return "For appointment assistance, select 'Appointment Assistance' in the Patient Support form and submit your request.";
    }

    if (
        text.includes("contact") ||
        text.includes("email")
    ) {
        return "You can contact the CareConnect team using the Contact form available at the bottom of the page.";
    }

    if (
        text.includes("emergency") ||
        text.includes("urgent")
    ) {
        return "If you are experiencing a medical emergency, please contact your local emergency services or seek immediate professional medical care.";
    }

    if (
        text.includes("hello") ||
        text.includes("hi") ||
        text.includes("hey")
    ) {
        return "Hello! 👋 I can help you with patient support, volunteer registration, appointments, and general CareConnect questions.";
    }

    return "I'm currently able to answer questions about patient support, volunteer registration, appointments, and contacting our team. Try asking about one of these topics.";
}


// =========================
// SEND CHAT MESSAGE
// =========================

function sendMessage() {

    const input = document.getElementById("chatInput");
    const message = input.value.trim();

    if (message === "") {
        return;
    }

    const chatMessages = document.getElementById("chatMessages");

    // User message
    const userMessage = document.createElement("div");

    userMessage.className = "user-message";
    userMessage.textContent = message;

    chatMessages.appendChild(userMessage);

    // Bot response
    const botMessage = document.createElement("div");

    botMessage.className = "bot-message";
    botMessage.textContent = getBotResponse(message);

    chatMessages.appendChild(botMessage);

    input.value = "";

    // Scroll to latest message
    chatMessages.scrollTop = chatMessages.scrollHeight;
}


// =========================
// ENTER KEY FOR CHAT
// =========================

function handleChatKey(event) {

    if (event.key === "Enter") {
        sendMessage();
    }
}