const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const showRegister = document.getElementById("showRegister");
const showLogin = document.getElementById("showLogin");

// Switch to register form

showRegister.addEventListener("click", function() {
    loginForm.hidden = true;
    registerForm.hidden = false;
});

// Switch to login form

showLogin.addEventListener("click", function() {
    registerForm.hidden = true;
    loginForm.hidden = false;
});

// Validate email

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// LOGIN

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;

    const error = document.getElementById("loginError");

    error.textContent = "";

    if (email === "" || password === "") {
        error.textContent = "Please fill in all fields";
        return;
    }

    if (!isValidEmail(email)) {
        error.textContent = "Please enter a valid email";
        return;
    }

    window.location.href = "home.html";
});

// REGISTER

registerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const surname = document.getElementById("surname").value.trim();

    const email = document.getElementById("email").value.trim();
    const emailAgain = document.getElementById("email-again").value.trim();

    const password = document.getElementById("password").value;
    const passwordAgain = document.getElementById("password-again").value;

    const error = document.getElementById("registerError");

    error.textContent = "";

    if (!/^\p{L}{2,}$/u.test(name)) {
        error.textContent = "Name must contain at least 2 letters";
        return;
    }

    if (surname !== "" && !/^\p{L}{2,}$/u.test(surname)) {
        error.textContent = "Surname must contain at least 2 letters";
        return;
    }

    if (!isValidEmail(email)) {
        error.textContent = "Invalid email address";
        return;
    }

    if (emailAgain === "" || email !== emailAgain) {
        error.textContent = "Emails do not match";
        return;
    }

    if (password.length < 8) {
        error.textContent = "Password must contain at least 8 characters";
        return;
    }

    if (passwordAgain === "" || password !== passwordAgain) {
        error.textContent = "Passwords do not match";
        return;
    }

    window.location.href = "home.html";
});