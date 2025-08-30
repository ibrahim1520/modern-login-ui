document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("login-form");
  const errorMessage = document.getElementById("error-message");

  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    // You can add your authentication logic here.
    // For a simple example, we'll check if both fields are non-empty.

    if (username.trim() === "" || password.trim() === "") {
      errorMessage.textContent = "Username and password are required.";
    } else {
      if (username === "ibrahim" && password === "project") {
        errorMessage.textContent = "Successfully logged in";
        window.location.href = "dashboard.html"; 
      } else {
        errorMessage.textContent = "Invalid Credentials";
      }

      // Simulate a successful login by redirecting to another page
      // Replace this with your actual login logic
      //   window.location.href = "dashboard.html";
    }
  });
});
