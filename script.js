
// 1. COUNTER
let count = 0;

function updateCounter() {
    const countDisplay = document.getElementById("count");
    countDisplay.textContent = count;

    if (count === 0) {
        countDisplay.style.color = "red";
    } else {
        countDisplay.style.color = "green";
    }
}

function increase() {
    count++;
    updateCounter();
}

function decrease() {
    if (count > 0) {
        count--;
    }
    updateCounter();
}

function resetCounter() {
    count = 0;
    updateCounter();
}


// 2. UNIT CONVERTER
function convertUnit() {
    const value = document.getElementById("convertValue").value;
    const type = document.getElementById("conversionType").value;
    const result = document.getElementById("convertResult");

    if (value.trim() === "" || isNaN(Number(value))) {
        result.textContent = "Please enter a valid number.";
        return;
    }

    let answer;

    if (type === "km") {
        answer = Number(value) * 0.621371;
        result.textContent = answer.toFixed(2) + " miles";
    } else if (type === "celsius") {
        answer = (Number(value) * 9 / 5) + 32;
        result.textContent = answer.toFixed(2) + " °F";
    } else if (type === "kg") {
        answer = Number(value) * 2.20462;
        result.textContent = answer.toFixed(2) + " pounds";
    }
}


// 3. CALCULATOR
function calculate(operation) {
    const first = document.getElementById("num1").value;
    const second = document.getElementById("num2").value;
    const result = document.getElementById("calcResult");

    if (first.trim() === "" || second.trim() === "") {
        result.textContent = "Please enter both numbers.";
        return;
    }

    const a = Number(first);
    const b = Number(second);
    let answer;

    if (operation === "add") {
        answer = a + b;
    } else if (operation === "subtract") {
        answer = a - b;
    } else if (operation === "multiply") {
        answer = a * b;
    } else if (operation === "divide") {
        if (b === 0) {
            result.textContent = "Cannot divide by zero.";
            return;
        }
        answer = a / b;
    }

    result.textContent = "Result: " + answer;
}


// 4. DIGITAL CLOCK
function updateClock() {
    const now = new Date();
    document.getElementById("clock").textContent =
        now.toLocaleTimeString();
}

updateClock();
setInterval(updateClock, 1000);


// 5. REGISTRATION FORM VALIDATION
const form = document.getElementById("registrationForm");

function validateField(id, condition, message) {
    const field = document.getElementById(id);
    const feedback = field.parentElement.querySelector(".invalid-feedback");

    if (condition) {
        field.classList.remove("is-invalid");
        field.classList.add("is-valid");

        if (feedback) {
            feedback.classList.remove("d-block");
        }
        return true;
    } else {
        field.classList.remove("is-valid");
        field.classList.add("is-invalid");

        if (feedback) {
            feedback.textContent = message;
            feedback.classList.add("d-block");
        }
        return false;
    }
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const age = Number(document.getElementById("age").value);
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const gender = document.getElementById("gender").value;
    const terms = document.getElementById("terms").checked;

    const nameValid = /^[A-Za-z ]+$/.test(name) && name.length >= 3;
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const phoneValid = /^\d{11}$/.test(phone);
    const ageValid = age >= 16 && age <= 60;
    const passwordValid =
        password.length >= 8 &&
        /[A-Z]/.test(password) &&
        /[a-z]/.test(password) &&
        /[0-9]/.test(password);

    const nameOK = validateField("fullName", nameValid,
        "Enter at least 3 letters. Only letters and spaces are allowed.");

    const emailOK = validateField("email", emailValid,
        "Enter a valid email address.");

    const phoneOK = validateField("phone", phoneValid,
        "Phone number must contain exactly 11 digits.");

    const ageOK = validateField("age", ageValid,
        "Age must be between 16 and 60.");

    const passwordOK = validateField("password", passwordValid,
        "Password needs 8 characters, uppercase, lowercase and a number.");

    const confirmOK = validateField("confirmPassword",
        confirmPassword !== "" && confirmPassword === password,
        "Passwords do not match.");

    const genderOK = validateField("gender", gender !== "",
        "Please select your gender.");

    const termsField = document.getElementById("terms");
    const termsFeedback = termsField.parentElement.querySelector(".invalid-feedback");

    if (terms) {
        termsField.classList.remove("is-invalid");
        termsField.classList.add("is-valid");
        if (termsFeedback) {
            termsFeedback.classList.remove("d-block");
        }
    } else {
        termsField.classList.remove("is-valid");
        termsField.classList.add("is-invalid");
        if (termsFeedback) {
            termsFeedback.classList.add("d-block");
        }
    }

    const allValid = nameOK && emailOK && phoneOK &&
        ageOK && passwordOK && confirmOK && genderOK && terms;

    const formMessage = document.getElementById("formMessage");

    if (allValid) {
        formMessage.style.color = "green";
        formMessage.textContent =
            "Registration successful! Welcome, " + name + ".";

    } else {
        formMessage.style.color = "red";
        formMessage.textContent =
            "Please correct the errors in the form.";
    }
});


// RESET FORM
form.addEventListener("reset", function() {
    setTimeout(function() {
        document.querySelectorAll("#registrationForm .is-valid, #registrationForm .is-invalid")
            .forEach(function(field) {
                field.classList.remove("is-valid", "is-invalid");
            });

        document.querySelectorAll("#registrationForm .invalid-feedback")
            .forEach(function(message) {
                message.classList.remove("d-block");
            });

        document.getElementById("formMessage").textContent = "";
    }, 0);
});
