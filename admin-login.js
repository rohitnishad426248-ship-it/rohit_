
document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");
    const loginMessage = document.getElementById("loginMessage");

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        // DEMO LOGIN CREDENTIALS

        const adminEmail = "admin@nexora.edu";
        const adminPassword = "Nexora@2026";

        if (
            email === adminEmail &&
            password === adminPassword
        ) {

            loginMessage.style.color = "#0b8b55";
            loginMessage.textContent = "Login successful! Opening dashboard...";

            sessionStorage.setItem("nexoraAdminLoggedIn", "true");

            setTimeout(function () {
                window.location.href = "admin.html";
            }, 1000);

        } else {

            loginMessage.style.color = "#d33b3b";
            loginMessage.textContent = "Invalid email or password.";

        }

    });

});
