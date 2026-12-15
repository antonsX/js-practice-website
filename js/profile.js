const user = {
    name: "John",
    surname: "Newman",
    email: localStorage.getItem("userEmail") || "john.newman@mail.com"
};

// Find HTML elements

const profileName = document.getElementById("profileName");
const profileSurname = document.getElementById("profileSurname");
const profileEmail = document.getElementById("profileEmail");

// Display user information

profileName.textContent = user.name;
profileSurname.textContent = user.surname;
profileEmail.textContent = user.email;

// Reset email button

const resetEmailButton = document.getElementById("resetEmail");

resetEmailButton.addEventListener("click", function() {

    const newEmail = prompt("Enter your new email:");

    if (newEmail === null) {
        return;
    }

    const email = newEmail.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        alert("Invalid email address!");
        return;
    }

    user.email = email;

    localStorage.setItem("userEmail", email);

    profileEmail.textContent = email;

    alert("Email updated successfully!");
});