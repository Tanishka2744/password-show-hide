const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const showPassword = document.getElementById("showPassword");
const strengthText = document.getElementById("strengthText");
const strengthBar = document.querySelector(".strength-bar span");


// Show / Hide Password
togglePassword.addEventListener("click", function () {

  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    togglePassword.textContent = "🙈";
    showPassword.textContent = "Hide Password";
  } else {
    passwordInput.type = "password";
    togglePassword.textContent = "👁";
    showPassword.textContent = "Show Password";
  }
});

// Show Password Button
showPassword.addEventListener("click", function () {

  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    togglePassword.textContent = "🙈";
    showPassword.textContent = "Hide Password";
  } else {
    passwordInput.type = "password";
    togglePassword.textContent = "👁";
    showPassword.textContent = "Show Password";
  }
});


// ⌨️ Input Event
passwordInput.addEventListener("input", function () {

  const password = passwordInput.value;
  const length = password.length;

  console.log(password);

  if (length === 0) {
    strengthText.textContent = "Enter Password";
    strengthBar.style.width = "0%";
  }

  else if (length < 5) {
    strengthText.textContent = "Weak";
    strengthBar.style.width = "30%";
  }

  else if (length < 8) {
    strengthText.textContent = "Medium";
    strengthBar.style.width = "60%";
  }

  else {
    strengthText.textContent = "Strong";
    strengthBar.style.width = "100%";
  }
});