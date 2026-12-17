
function getProperties() {
    return JSON.parse(localStorage.getItem("properties")) || [];
}

function getInspections() {
    return JSON.parse(localStorage.getItem("inspections")) || [];
}

// Dashboard
if (document.title === "DwellTrack | Dashboard") {
    let properties = getProperties();
    let inspections = getInspections();

    document.getElementById("totalProperties").textContent =
        properties.length;

    document.getElementById("totalInspections").textContent =
        inspections.length;

    document.getElementById("totalReports").textContent =
        inspections.length;
}

// Login
let loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let email = document.getElementById("email").value;
        let password = document.getElementById("password").value;

        if (email !== "" && password !== "") {
            localStorage.setItem("loggedIn", "true");
            window.location.href = "index.html";
        } else {
            document.getElementById("loginMessage").textContent =
                "Please enter your details.";
        }
    });
}
