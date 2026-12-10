
console.log("NEXORA JavaScript Loaded");

document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // 1. CAMPUS IMAGE SLIDER
    // =================================

    let currentSlide = 0;

    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");

    function showSlide(index) {

        if (slides.length === 0) return;

        slides[currentSlide].classList.remove("active");

        if (dots[currentSlide]) {
            dots[currentSlide].classList.remove("active");
        }

        currentSlide = (index + slides.length) % slides.length;

        slides[currentSlide].classList.add("active");

        if (dots[currentSlide]) {
            dots[currentSlide].classList.add("active");
        }
    }

    window.changeSlide = function (direction) {
        showSlide(currentSlide + direction);
    };

    window.goToSlide = function (index) {
        showSlide(index);
    };

    if (slides.length > 1) {
        setInterval(function () {
            showSlide(currentSlide + 1);
        }, 4000);
    }


    // =================================
    // 2. UNIVERSITY STATISTICS COUNTER
    // =================================

    const counters = document.querySelectorAll(".counter");

    counters.forEach(function (counter) {

        const target = Number(counter.getAttribute("data-target"));
        let count = 0;

        if (!Number.isFinite(target) || target <= 0) {
            counter.textContent = "0";
            return;
        }

        const increment = Math.max(1, Math.ceil(target / 100));

        const timer = setInterval(function () {

            count += increment;

            if (count >= target) {
                count = target;
                clearInterval(timer);
            }

            counter.textContent = count.toLocaleString("en-IN");

        }, 20);

    });


    // =================================
    // 3. ADMISSION FORM
    // =================================

    const admissionForm = document.getElementById("admissionForm");

    if (admissionForm) {

        admissionForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = admissionForm
                .querySelector('input[type="text"]')
                .value.trim();

            const email = admissionForm
                .querySelector('input[type="email"]')
                .value.trim();

            const course = admissionForm
                .querySelector("select")
                .value;

            const dob = admissionForm
                .querySelector('input[type="date"]')
                .value;


            // CHECK FORM FIELDS

            if (
                !name ||
                !email ||
                course === "Select your course" ||
                !course ||
                !dob
            ) {
                alert("Please fill in all the fields.");
                return;
            }


            // SAVE APPLICATION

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

            const application = {
                name: name,
                email: email,
                course: course,
                dob: dob,
                submittedAt: new Date().toISOString()
            };

            try {

                applications.push(application);

                localStorage.setItem(
                    "nexoraApplications",
                    JSON.stringify(applications)
                );

            } catch (error) {

                alert("Application could not be saved in this browser.");
                return;

            }


            // RESET FORM

            admissionForm.reset();


            // SUCCESS MESSAGE

            const successMessage = document.createElement("div");

            successMessage.textContent =
                "Application saved successfully"

            successMessage.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                max-width: 90%;
                background: #0b6b45;
                color: white;
                padding: 18px 25px;
                border-radius: 8px;
                z-index: 99999;
                font-size: 16px;
                box-shadow: 0 5px 20px rgba(0,0,0,0.25);
            `;

            document.body.appendChild(successMessage);


            // GO TO HOME AFTER 4 SECONDS

            setTimeout(function () {

                successMessage.remove();

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

            }, 4000);

        });

    }

});
