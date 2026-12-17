
// RENTAL CONDITION LOG
// JavaScript functionality

// STORAGE
function getProperties() {
    return JSON.parse(localStorage.getItem("properties")) || [];
}

function getInspections() {
    return JSON.parse(localStorage.getItem("inspections")) || [];
}

function saveProperties(properties) {
    localStorage.setItem("properties", JSON.stringify(properties));
}

function saveInspections(inspections) {
    localStorage.setItem("inspections", JSON.stringify(inspections));
}


// ADD PROPERTY

const propertyForm = document.querySelector("form");

if (propertyForm && document.title === "Properties") {

    propertyForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const inputs = propertyForm.querySelectorAll("input, select");

        const property = {
            id: Date.now(),
            name: inputs[0].value,
            address: inputs[1].value,
            tenant: inputs[2].value,
            type: inputs[3].value
        };

        const properties = getProperties();

        properties.push(property);

        saveProperties(properties);

        alert("Property added successfully!");

        propertyForm.reset();

        displayProperties();
    });

    // CREATE PROPERTY LIST

    const propertyList = document.createElement("div");
    propertyList.className = "property-list";

    propertyForm.parentElement.appendChild(propertyList);

    function displayProperties() {

        const properties = getProperties();

        propertyList.innerHTML = "";

        if (properties.length === 0) {
            propertyList.innerHTML =
                "<p class='empty-message'>No properties added yet.</p>";
            return;
        }

        properties.forEach(function(property) {

            const item = document.createElement("div");

            item.className = "property-item";

            item.innerHTML = `
                <h3>${escapeHTML(property.name)}</h3>
                <p><b>Address:</b> ${escapeHTML(property.address)}</p>
                <p><b>Tenant:</b> ${escapeHTML(property.tenant || "Not specified")}</p>
                <p><b>Type:</b> ${escapeHTML(property.type)}</p>
                <button class="delete-property" data-id="${property.id}">
                    Delete Property
                </button>
            `;

            propertyList.appendChild(item);
        });
    }

    propertyList.addEventListener("click", function(event) {

        if (event.target.classList.contains("delete-property")) {

            const id = Number(event.target.dataset.id);

            const updatedProperties = getProperties().filter(
                property => property.id !== id
            );

            saveProperties(updatedProperties);

            displayProperties();
        }
    });

    displayProperties();
}


// RECORD INSPECTION

if (propertyForm && document.title === "Property Inspection") {

    propertyForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const inputs = propertyForm.querySelectorAll("input, select, textarea");

        const inspection = {
            property: inputs[0].value,
            date: inputs[1].value,
            area: inputs[2].value,
            condition: inputs[3].value,
            issues: inputs[4].value,
            photo: inputs[5].files[0] ?
                inputs[5].files[0].name : "No photo"
        };

        const inspections = getInspections();

        inspections.push(inspection);

        saveInspections(inspections);

        alert("Inspection saved successfully!");

        propertyForm.reset();
    });
}


// DISPLAY INSPECTION REPORTS

if (document.title === "Inspection Reports") {

    const table = document.querySelector("table");

    function displayReports() {

        const inspections = getInspections();

        table.innerHTML = `
            <tr>
                <th>Property</th>
                <th>Date</th>
                <th>Condition</th>
                <th>Issues</th>
            </tr>
        `;

        if (inspections.length === 0) {

            table.innerHTML += `
                <tr>
                    <td colspan="4">No inspection records available.</td>
                </tr>
            `;

            return;
        }

        inspections.forEach(function(item) {

            const row = table.insertRow();

            row.insertCell().textContent = item.property;
            row.insertCell().textContent = item.date;
            row.insertCell().textContent = item.condition;
            row.insertCell().textContent = item.issues || "None";
        });
    }

    displayReports();
}


// DASHBOARD STATISTICS

if (document.title === "Rental Condition Log") {

    const properties = getProperties();
    const inspections = getInspections();

    const cards = document.querySelectorAll(".card h2");

    if (cards.length >= 3) {

        cards[0].textContent = properties.length;

        cards[1].textContent = inspections.length;

        const issues = inspections.filter(function(item) {
            return item.condition === "Needs Repair";
        });

        cards[2].textContent = issues.length;
    }
}


// SECURITY: DISPLAY TEXT SAFELY

function escapeHTML(value) {

    const div = document.createElement("div");

    div.textContent = value;

    return div.innerHTML;
}
