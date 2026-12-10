
document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // 1. ADMIN LOGIN PROTECTION
    // =================================

    if (sessionStorage.getItem("nexoraAdminLoggedIn") !== "true") {
        window.location.href = "admin-login.html";
        return;
    }


    // =================================
    // 2. HTML ELEMENTS
    // =================================

    const table = document.getElementById("applicationTable");
    const searchInput = document.getElementById("searchInput");
    const courseFilter = document.getElementById("courseFilter");
    const emptyMessage = document.getElementById("emptyMessage");
    const refreshBtn = document.getElementById("refreshBtn");
    const logoutBtn = document.getElementById("logoutBtn");

    const totalApplications = document.getElementById("totalApplications");
    const computerCount = document.getElementById("computerCount");
    const businessCount = document.getElementById("businessCount");
    const aiCount = document.getElementById("aiCount");

    let applications = [];


    // =================================
    // 3. LOAD APPLICATIONS
    // =================================

    function loadApplications() {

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

        updateStatistics();
        displayApplications();
    }


    // =================================
    // 4. UPDATE STATISTICS
    // =================================

    function updateStatistics() {

        totalApplications.textContent = applications.length;

        computerCount.textContent = applications.filter(
            app => app.course === "Computer Science"
        ).length;

        businessCount.textContent = applications.filter(
            app => app.course === "Business Administration"
        ).length;

        aiCount.textContent = applications.filter(
            app => app.course === "Artificial Intelligence"
        ).length;

    }


    // =================================
    // 5. DISPLAY APPLICATIONS
    // =================================

    function displayApplications() {

        table.innerHTML = "";

        const search = searchInput.value.toLowerCase().trim();
        const selectedCourse = courseFilter.value;

        const filteredApplications = applications
            .map((app, index) => ({
                ...app,
                originalIndex: index
            }))
            .filter(app => {

                const matchesSearch =
                    String(app.name || "").toLowerCase().includes(search) ||
                    String(app.email || "").toLowerCase().includes(search);

                const matchesCourse =
                    selectedCourse === "all" ||
                    app.course === selectedCourse;

                return matchesSearch && matchesCourse;

            });


        // EMPTY MESSAGE

        emptyMessage.style.display =
            filteredApplications.length === 0 ? "block" : "none";


        // CREATE TABLE ROWS

        filteredApplications.forEach(function (app) {

            const row = document.createElement("tr");

            const values = [
                app.name,
                app.email,
                app.course,
                app.dob,
                app.submittedAt
                    ? new Date(app.submittedAt).toLocaleDateString("en-IN")
                    : "Not available"
            ];

            values.forEach(function (value) {

                const cell = document.createElement("td");

                cell.textContent = value || "Not available";

                row.appendChild(cell);

            });


            // DELETE BUTTON

            const actionCell = document.createElement("td");

            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";

            deleteButton.addEventListener("click", function () {

                const confirmDelete = confirm(
                    "Are you sure you want to delete this application?"
                );

                if (!confirmDelete) return;

                applications.splice(app.originalIndex, 1);

                localStorage.setItem(
                    "nexoraApplications",
                    JSON.stringify(applications)
                );

                updateStatistics();
                displayApplications();

            });

            actionCell.appendChild(deleteButton);

            row.appendChild(actionCell);

            table.appendChild(row);

        });

    }


    // =================================
    // 6. SEARCH APPLICATIONS
    // =================================

    searchInput.addEventListener("input", function () {

        displayApplications();

    });


    // =================================
    // 7. FILTER BY COURSE
    // =================================

    courseFilter.addEventListener("change", function () {

        displayApplications();

    });


    // =================================
    // 8. REFRESH DASHBOARD
    // =================================

    refreshBtn.addEventListener("click", function () {

        loadApplications();

    });


    // =================================
    // 9. ADMIN LOGOUT
    // =================================

    logoutBtn.addEventListener("click", function () {

        sessionStorage.removeItem("nexoraAdminLoggedIn");

        window.location.href = "admin-login.html";

    });


    // =================================
    // 10. START DASHBOARD
    // =================================

    loadApplications();

});
