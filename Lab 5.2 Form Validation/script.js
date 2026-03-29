const form = document.getElementById("registrationForm");
const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

const usernameError = document.getElementById("usernameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");


usernameInput.required = true;
passwordInput.required = true;
passwordInput.minLength = 8;
confirmPasswordInput.required = true;

const savedUsername = localStorage.getItem("username");

if (savedUsername) {
  usernameInput.value = savedUsername;
}

function setErrorMessage(errorElement, message) {
  errorElement.textContent = message;
}

function getValidationMessage(input) {
  const { validity, id, value } = input;

  if (id === "confirmPassword") {
    if (!value.trim()) {
      return "Please confirm your password.";
    }

    if (value !== passwordInput.value) {
      return "Passwords do not match.";
    }

    return "";
  }}

  