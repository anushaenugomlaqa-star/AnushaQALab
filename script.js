
// 1. LOGIN FUNCTION
function login() {
    const username = document.getElementById("username");
    const password = document.getElementById("password");

    const message = validateLogin(
        username.value.trim(),
        password.value
    );

    showPopup(message);

    // Clear fields only after successful login
    if (message === "Login Successful!") {
        username.value = "";
        password.value = "";
    }
}

// 2. LOGIN VALIDATION FUNCTION
function validateLogin(username, password) {

    if (username === "" && password === "") {
        return "Please enter username and password";
    }
    else if (username === "") {
        return "Please enter username";
    }
    else if (password === "") {
        return "Please enter password";
    }
    else if (
        username === "Admin" &&
        password === "Admin@123"
    ) {
        return "Login Successful!";
    }
    else {
        return "Invalid username or password";
    }
}

// 3. SHOW / HIDE PASSWORD FUNCTION
function togglePassword() {
    const password = document.getElementById("password");
    const button = document.querySelector(".toggle-btn");

    if (password.type === "password") {
        password.type = "text";
        button.textContent = "Hide";
    }
    else {
        password.type = "password";
        button.textContent = "Show";
    }
}

// 4. FORGOT PASSWORD FUNCTION
function forgotPassword(event) {
    event.preventDefault();

    showPopup(
        "Password reset feature is not available.",
        "forgot"
    );
}

// 5. SHOW CUSTOM POPUP
function showPopup(message, type = "error") {
    document.getElementById("popupMessage").textContent = message;

    const title = document.getElementById("popupTitle");

    if (type === "forgot") {
        title.textContent = "Forgot Password";
        title.style.color = "#2196f3";
    }
    else if (message === "Login Successful!") {
        title.textContent = "Success!";
        title.style.color = "#4CAF50";
    }
    else {
        title.textContent = "Login Error";
        title.style.color = "#f44336";
    }

    document.getElementById("customPopup").style.display = "flex";
}

// 6. CLOSE CUSTOM POPUP
function closePopup() {
    document.getElementById("customPopup").style.display = "none";
}

