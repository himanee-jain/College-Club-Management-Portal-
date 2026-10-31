const API = "http://127.0.0.1:8080/api";

let clubs = [];
let events = [];


// USER APPROVAL
async function loadPendingUsers() {
    const message = document.getElementById("message");
    const usersList = document.getElementById("usersList");

    try {
        const response = await fetch(`${API}/admin/pending-users`, {
            credentials: "include"
        });

        if (!response.ok) {
            message.textContent = `Server error: ${response.status}`;
            message.style.color = "red";
            return;
        }

        const users = await response.json();

        usersList.innerHTML = "";

        if (users.length === 0) {
            message.textContent = "";
            usersList.innerHTML =
                `<p class="empty-message">No pending registrations.</p>`;
            return;
        }

        message.textContent = "";

        users.forEach(user => {
            usersList.innerHTML += `
                <div class="user-card">
                    <div class="user-info">
                        <h3>${safe(user.name)}</h3>
                        <p>Email: ${safe(user.email)}</p>
                        <p>Student ID: ${safe(user.studentId)}</p>
                        <p>Role: ${safe(user.role)}</p>
                    </div>
                    <button class="approve-btn"
                        onclick="approveUser(${user.id})">
                        Approve
                    </button>
                </div>
            `;
        });

    } catch (error) {
        message.textContent = "Unable to connect to server.";
        message.style.color = "red";
    }
}


async function approveUser(id) {
    const response = await fetch(`${API}/admin/approve/${id}`, {
        method: "PUT",
        credentials: "include"
    });

    if (response.ok) {
        alert("User approved successfully!");
        loadPendingUsers();
    } else {
        alert(`Approval failed: ${response.status}`);
    }
}


// CLUBS
async function loadClubs() {
    const response = await fetch(`${API}/clubs`);
    clubs = await response.json();

    document.getElementById("clubSelect").innerHTML =
        `<option value="">Select club</option>` +
        clubs.map(c =>
            `<option value="${c.id}">${safe(c.name)}</option>`
        ).join("");

    document.getElementById("manageClubs").innerHTML =
        clubs.map(c => `
            <div class="manage-item">
                <span>${safe(c.name)}</span>
                <button class="approve-btn"
                    onclick="deleteClub(${c.id})">
                    Delete
                </button>
            </div>
        `).join("");
}


document.getElementById("clubForm").addEventListener("submit", async e => {
    e.preventDefault();

    const club = {
        name: document.getElementById("clubName").value,
        description: document.getElementById("clubDescription").value,
        coordinator: document.getElementById("coordinator").value
    };

    const response = await fetch(`${API}/clubs`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(club)
    });

    if (response.ok) {
        alert("Club added successfully!");
        e.target.reset();
        loadClubs();
    } else {
        alert("Unable to add club.");
    }
});


async function deleteClub(id) {
    if (!confirm("Delete this club?")) return;

    await fetch(`${API}/clubs/${id}`, {
        method: "DELETE",
        credentials: "include"
    });

    loadClubs();
    loadEvents();
}


// EVENTS
async function loadEvents() {
    const response = await fetch(`${API}/events`);
    events = await response.json();

    document.getElementById("manageEvents").innerHTML =
        events.map(e => `
            <div class="manage-item">
                <span>${safe(e.title)}</span>
                <button class="approve-btn"
                    onclick="deleteEvent(${e.id})">
                    Delete
                </button>
            </div>
        `).join("");
}


document.getElementById("eventForm").addEventListener("submit", async e => {
    e.preventDefault();

    const newEvent = {
        clubId: Number(document.getElementById("clubSelect").value),
        title: document.getElementById("eventTitle").value,
        eventDate: document.getElementById("eventDate").value,
        location: document.getElementById("location").value,
        description: document.getElementById("eventDescription").value
    };

    const response = await fetch(`${API}/events`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(newEvent)
    });

    if (response.ok) {
        alert("Event added successfully!");
        e.target.reset();
        loadEvents();
    } else {
        alert("Unable to add event.");
    }
});


async function deleteEvent(id) {
    if (!confirm("Delete this event?")) return;

    await fetch(`${API}/events/${id}`, {
        method: "DELETE",
        credentials: "include"
    });

    loadEvents();
}


// REGISTRATIONS



async function loadRegistrations() {
    const list = document.getElementById("registrationList");

    try {
        const response = await fetch(`${API}/registrations`, {
            credentials: "include"
        });

        if (!response.ok) {
            list.textContent = "Unable to load registrations.";
            return;
        }

        const registrations = await response.json();

        if (registrations.length === 0) {
            list.textContent = "No registrations yet.";
            return;
        }

        list.innerHTML = `
            <div class="table-container">
                <table class="registration-table">
                    <thead>
                        <tr>
                            <th>Student</th>
                            <th>Email</th>
                            <th>Course</th>
                            <th>Event</th>
                            <th>Date</th>
                            <th>Location</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${registrations.map(r => `
                            <tr>
                                <td>${safe(r.studentName)}</td>
                                <td>${safe(r.email)}</td>
                                <td>${safe(r.course)}</td>
                                <td>${safe(r.event?.title || "")}</td>
                                <td>${safe(r.event?.eventDate || "")}</td>
                                <td>${safe(r.event?.location || "")}</td>
                                <td>
                                    <button onclick="deleteRegistration(${r.id})">
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        `;
    } catch (error) {
        list.textContent = "Unable to connect to the server.";
        console.error(error);
    }
}

async function deleteRegistration(id) {
    if (!confirm("Delete this registration?")) return;

    try {
        const response = await fetch(`${API}/registrations/${id}`, {
            method: "DELETE",
            credentials: "include"
        });

        if (!response.ok) {
            alert("Could not delete registration.");
            return;
        }

        await loadRegistrations();
        alert("Registration deleted successfully.");
    } catch (error) {
        alert("Server connection failed.");
        console.error(error);
    }
}


// SAFETY
function safe(value) {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}


// START
loadPendingUsers();
loadClubs();
loadEvents();
loadRegistrations();