
document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("studentLoginForm");
    const loginMessage = document.getElementById("loginMessage");

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("studentEmail").value.trim();
        const password = document.getElementById("studentPassword").value;

        let applications = [];

        try {
            applications = JSON.parse(
                localStorage.getItem("nexoraApplications") || "[]"
            );

            if (!Array.isArray(applications)) {
                applications = [];
            }

        } catch (error) {
            applications = [];
        }

        const student = applications.find(function (app) {
            return app.email &&
                app.email.toLowerCase() === email.toLowerCase();
        });

        if (student && password.length >= 4) {

            sessionStorage.setItem(
                "nexoraStudentEmail",
                student.email
            );

            loginMessage.style.color = "#0b8b55";
            loginMessage.textContent =
                "Application found! Opening student portal...";

            setTimeout(function () {
                window.location.href = "student-dashboard.html";
            }, 1000);

        } else {

            loginMessage.style.color = "#d33b3b";
            loginMessage.textContent =
                "No matching application found. Please check your email.";

        }

    });

});
