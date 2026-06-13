// =================================
// HELPER FUNCTIONS
// =================================

function showError(inputId, errorId, message) {

    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);

    input.classList.remove("valid");
    input.classList.add("invalid");

    error.textContent = message;

    input.classList.add("shake");

    setTimeout(() => {
        input.classList.remove("shake");
    }, 400);

    return false;
}

function showSuccess(inputId, errorId) {

    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);

    input.classList.remove("invalid");
    input.classList.add("valid");

    error.textContent = "";

    return true;
}

// =================================
// NAME VALIDATION
// =================================

function validateName() {

    const name =
    document.getElementById("fullName")
    .value
    .trim();

    const regex =
    /^[A-Za-z ]{3,}$/;

    if (name === "") {

        return showError(
            "fullName",
            "nameError",
            "Name is required"
        );
    }

    if (!regex.test(name)) {

        return showError(
            "fullName",
            "nameError",
            "Enter a valid name"
        );
    }

    return showSuccess(
        "fullName",
        "nameError"
    );
}

// =================================
// EMAIL VALIDATION
// =================================

function validateEmail() {

    const email =
    document.getElementById("email")
    .value
    .trim();

    const regex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {

        return showError(
            "email",
            "emailError",
            "Email is required"
        );
    }

    if (!regex.test(email)) {

        return showError(
            "email",
            "emailError",
            "Invalid email format"
        );
    }

    return showSuccess(
        "email",
        "emailError"
    );
}

// =================================
// PHONE VALIDATION
// =================================

function validatePhone() {

    const phone =
    document.getElementById("phone")
    .value
    .trim();

    const regex =
    /^[6-9]\d{9}$/;

    if (phone === "") {

        return showError(
            "phone",
            "phoneError",
            "Phone number is required"
        );
    }

    if (!regex.test(phone)) {

        return showError(
            "phone",
            "phoneError",
            "Enter a valid 10-digit number"
        );
    }

    return showSuccess(
        "phone",
        "phoneError"
    );
}

// =================================
// ADDRESS VALIDATION
// =================================

function validateAddress() {

    const address =
    document.getElementById("address")
    .value
    .trim();

    if (address.length < 10) {

        return showError(
            "address",
            "addressError",
            "Address must be at least 10 characters"
        );
    }

    return showSuccess(
        "address",
        "addressError"
    );
}

// =================================
// CITY VALIDATION
// =================================

function validateCity() {

    const city =
    document.getElementById("city")
    .value
    .trim();

    const regex =
    /^[A-Za-z ]{2,}$/;

    if (city === "") {

        return showError(
            "city",
            "cityError",
            "City is required"
        );
    }

    if (!regex.test(city)) {

        return showError(
            "city",
            "cityError",
            "Enter a valid city"
        );
    }

    return showSuccess(
        "city",
        "cityError"
    );
}

// =================================
// ZIP CODE VALIDATION
// =================================

function validateZip() {

    const zip =
    document.getElementById("zip")
    .value
    .trim();

    const regex =
    /^\d{6}$/;

    if (zip === "") {

        return showError(
            "zip",
            "zipError",
            "ZIP code is required"
        );
    }

    if (!regex.test(zip)) {

        return showError(
            "zip",
            "zipError",
            "ZIP code must be 6 digits"
        );
    }

    return showSuccess(
        "zip",
        "zipError"
    );
}

// =================================
// CARD VALIDATION
// =================================

function validateCard() {

    const card =
    document.getElementById("card")
    .value
    .trim();

    const regex =
    /^\d{16}$/;

    if (card === "") {

        return showError(
            "card",
            "cardError",
            "Card number is required"
        );
    }

    if (!regex.test(card)) {

        return showError(
            "card",
            "cardError",
            "Card number must be 16 digits"
        );
    }

    return showSuccess(
        "card",
        "cardError"
    );
}

// =================================
// EXPIRY DATE VALIDATION
// =================================

function validateExpiry() {

    const expiry =
    document.getElementById("expiry")
    .value
    .trim();

    const regex =
    /^(0[1-9]|1[0-2])\/([0-9]{2})$/;

    if (expiry === "") {

        return showError(
            "expiry",
            "expiryError",
            "Expiry date is required"
        );
    }

    if (!regex.test(expiry)) {

        return showError(
            "expiry",
            "expiryError",
            "Format should be MM/YY"
        );
    }

    return showSuccess(
        "expiry",
        "expiryError"
    );
}

// =================================
// CVV VALIDATION
// =================================

function validateCVV() {

    const cvv =
    document.getElementById("cvv")
    .value
    .trim();

    const regex =
    /^\d{3}$/;

    if (cvv === "") {

        return showError(
            "cvv",
            "cvvError",
            "CVV is required"
        );
    }

    if (!regex.test(cvv)) {

        return showError(
            "cvv",
            "cvvError",
            "CVV must be 3 digits"
        );
    }

    return showSuccess(
        "cvv",
        "cvvError"
    );
}