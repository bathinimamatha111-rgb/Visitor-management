// =======================
// Get HTML Elements
// =======================

const visitorForm = document.getElementById("visitorForm");
const tableBody = document.getElementById("visitorTableBody");
const searchVisitor = document.getElementById("searchVisitor");
const searchButton = document.getElementById("searchButton");

// =======================
// Register Visitor
// =======================

visitorForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const visitorName = document.getElementById("visitorName").value;
    const mobileNumber = document.getElementById("mobileNumber").value;
    const personToMeet = document.getElementById("personToMeet").value;
    const purpose = document.getElementById("purpose").value;

    try {

        const response = await fetch("/api/visitors", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                visitorName,
                mobileNumber,
                personToMeet,
                purpose

            })

        });

        const result = await response.json();

        alert(result.message);

        visitorForm.reset();

        getAllVisitors();

    } catch (error) {

        console.log(error);

        alert("Something went wrong");

    }

});

// =======================
// Get All Visitors
// =======================

async function getAllVisitors() {

    try {

        const response = await fetch("/api/visitors");

        const result = await response.json();

        const visitors = result.data;

        tableBody.innerHTML = "";

        visitors.forEach((visitor) => {

            tableBody.innerHTML += `

                <tr>

                    <td>${visitor.visitorName}</td>

                    <td>${visitor.mobileNumber}</td>

                    <td>${visitor.personToMeet}</td>

                    <td>${visitor.purpose}</td>

                    <td>${visitor.checkInTime || "-"}</td>

                    <td>${visitor.checkOutTime || "-"}</td>

                    <td>${visitor.status}</td>

                    <td>

                        <button onclick="checkoutVisitor('${visitor._id}')">

                            Checkout

                        </button>

                    </td>

                </tr>

            `;

        });

    }

    catch (error) {

        console.log(error);

    }

}

// =======================
// Search Visitor
// =======================

async function searchVisitors() {

    try {

        const searchValue = searchVisitor.value.trim();

        if (searchValue === "") {

            getAllVisitors();

            return;

        }

        const response = await fetch(`/api/visitors/search?searchVisitor=${searchValue}`);

        const result = await response.json();

        const visitors = result.data;

        tableBody.innerHTML = "";

        visitors.forEach((visitor) => {

            tableBody.innerHTML += `

                <tr>

                    <td>${visitor.visitorName}</td>

                    <td>${visitor.mobileNumber}</td>

                    <td>${visitor.personToMeet}</td>

                    <td>${visitor.purpose}</td>

                    <td>${visitor.checkInTime || "-"}</td>

                    <td>${visitor.checkOutTime || "-"}</td>

                    <td>${visitor.status}</td>

                    <td>

                        <button onclick="checkoutVisitor('${visitor._id}')">

                            Checkout

                        </button>

                    </td>

                </tr>

            `;

        });

    }

    catch (error) {

        console.log(error);

    }

}

// =======================
// Search Button
// =======================

searchButton.addEventListener("click", () => {

    searchVisitors();

});

// =======================
// Checkout Visitor
// =======================

async function checkoutVisitor(id) {

    try {

        const response = await fetch(`/api/visitors/${id}/checkout`, {

            method: "PUT"

        });

        const result = await response.json();

        alert(result.message);

        getAllVisitors();

    }

    catch (error) {

        console.log(error);

    }

}

// =======================
// Page Load
// =======================

getAllVisitors();