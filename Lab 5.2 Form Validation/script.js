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
    if (!value.trim()) return "Please confirm your password.";
    if (value !== passwordInput.value) return "Passwords do not match.";
    return "";
  }

  if (validity.valueMissing) {
    switch (id) {
      case "username": return "Please enter a username.";
      case "email": return "Please enter an email address.";
      case "password": return "Please enter a password.";
      default: return "This field is required.";
    }
  }

  if (id === "email" && validity.typeMismatch) {
    return "Please enter a valid email address.";
  }

  if (id === "password") {
    if (validity.tooShort) return "Password must be at least 8 characters long.";
    if (!/[A-Z]/.test(value)) return "Password must include at least one uppercase letter.";
    if (!/[a-z]/.test(value)) return "Password must include at least one lowercase letter.";
    if (!/\d/.test(value)) return "Password must include at least one number.";
  }

  return "";
}

function validateField(input, errorElement) {
  const message = getValidationMessage(input);
  setErrorMessage(errorElement, message);
  if (message) {
    input.classList.add("is-invalid");
    return false;
  } else {
    input.classList.remove("is-invalid");
    return true;
  }
}

function validateConfirmPassword() {
  return validateField(confirmPasswordInput, confirmPasswordError);
}

[usernameInput, emailInput, passwordInput].forEach(input => {
  input.addEventListener("input", () => {
    const errorSpan = document.getElementById(`${input.id}Error`);
    validateField(input, errorSpan);
    if (input.id === "password") validateConfirmPassword();
  });
});

confirmPasswordInput.addEventListener("input", validateConfirmPassword);

form.addEventListener("submit", (event) => {
  const isUsernameValid = validateField(usernameInput, usernameError);
  const isEmailValid = validateField(emailInput, emailError);
  const isPasswordValid = validateField(passwordInput, passwordError);
  const isConfirmPasswordValid = validateConfirmPassword();

  if (!isUsernameValid || !isEmailValid || !isPasswordValid || !isConfirmPasswordValid) {
    event.preventDefault();
    const firstInvalid = document.querySelector(".is-invalid");
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  localStorage.setItem("username", usernameInput.value);
});
