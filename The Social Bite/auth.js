
/* ---------- LOGIN FORM ---------- */

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        alert("Login form submitted successfully!");

        loginForm.reset();

    });
}


/* ---------- SIGNUP FORM ---------- */

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const inputs = registerForm.querySelectorAll("input");

        const password = inputs[2].value;
        const confirmPassword = inputs[3].value;

        if (password !== confirmPassword) {

            alert("Passwords do not match!");

            return;
        }

        alert("Registration form submitted successfully!");

        registerForm.reset();

    });
}
