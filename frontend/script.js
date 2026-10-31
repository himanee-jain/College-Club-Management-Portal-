const API = "http://127.0.0.1:8080/api";

document.addEventListener("DOMContentLoaded", () => {
    const loggedIn = sessionStorage.getItem("loggedIn") === "true";
    const role = sessionStorage.getItem("userRole");

    document.getElementById("addContent").style.display =
        loggedIn && role === "ADMIN" ? "block" : "none";
    document.getElementById("register").style.display =
        loggedIn && role === "STUDENT" ? "block" : "none";
    document.getElementById("loginLink").style.display =
        loggedIn ? "none" : "inline";
    document.getElementById("logoutButton").style.display =
        loggedIn ? "inline-block" : "none";

    document.getElementById("logoutButton").onclick = logout;
    document.getElementById("addClubForm").onsubmit = addClub;
    document.getElementById("addEventForm").onsubmit = addEvent;
    document.getElementById("registrationForm").onsubmit = registerEvent;

    loadClubs();
    loadEvents();
    loadMyRegistrations();
});

async function loadClubs() {
    const res = await fetch(API + "/clubs");
    const clubs = await res.json();
    document.getElementById("clubList").innerHTML = "";
    const select = document.getElementById("eventClub");
    select.innerHTML = '<option value="">Select club</option>';

    clubs.forEach(c => {
        document.getElementById("clubList").innerHTML +=
            `<div class="card"><h3>${c.name}</h3><p>${c.description || ""}</p></div>`;
        select.innerHTML += `<option value="${c.id}">${c.name}</option>`;
    });
}

async function loadEvents() {
    const res = await fetch(API + "/events");
    const events = await res.json();
    document.getElementById("eventList").innerHTML = "";
    const select = document.getElementById("eventSelect");
    select.innerHTML = '<option value="">Select event</option>';

    events.forEach(e => {
        document.getElementById("eventList").innerHTML +=
            `<div class="card"><h3>${e.title}</h3><p>${e.eventDate || ""} | ${e.location || ""}</p></div>`;
        select.innerHTML += `<option value="${e.id}">${e.title}</option>`;
    });
}

async function addClub(e) {
    e.preventDefault();
    const res = await fetch(API + "/clubs", {
        method: "POST", credentials: "include",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            name: document.getElementById("clubName").value,
            description: document.getElementById("clubDescription").value
        })
    });
    document.getElementById("clubMessage").textContent =
        res.ok ? "Club added!" : "Could not add club.";
    if (res.ok) { e.target.reset(); loadClubs(); }
}

async function addEvent(e) {
    e.preventDefault();
    const res = await fetch(API + "/events", {
        method: "POST", credentials: "include",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            title: document.getElementById("eventTitle").value,
            eventDate: document.getElementById("eventDate").value,
            location: document.getElementById("eventLocation").value,
            description: document.getElementById("eventDescription").value,
            clubId: Number(document.getElementById("eventClub").value)
        })
    });
    document.getElementById("eventMessage").textContent =
        res.ok ? "Event added!" : "Could not add event.";
    if (res.ok) { e.target.reset(); loadEvents(); }
}

async function registerEvent(e) {
    e.preventDefault();
    if (sessionStorage.getItem("userRole") !== "STUDENT") return;

    const res = await fetch(API + "/registrations", {
        method: "POST", credentials: "include",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            eventId: Number(document.getElementById("eventSelect").value),
            studentName: document.getElementById("studentName").value,
            email: sessionStorage.getItem("userEmail"),
            course: document.getElementById("course").value
        })
    });
    document.getElementById("registrationMessage").textContent =
        res.ok ? "Registration successful!" : "Registration failed.";
    if (res.ok) loadMyRegistrations();
}

async function loadMyRegistrations() {
    const section = document.getElementById("myRegistrations");
    if (!section) return;

    const list = document.getElementById("myRegistrationList");
    const msg = document.getElementById("myRegistrationMessage");
    const student = sessionStorage.getItem("userRole") === "STUDENT" &&
        sessionStorage.getItem("loggedIn") === "true";

    section.style.display = student ? "block" : "none";
    if (!student) return;

    try {
        const res = await fetch(API + "/registrations/my", {credentials: "include"});
        if (!res.ok) throw new Error();
        const data = await res.json();
        list.innerHTML = "";
        msg.textContent = data.length ? "" : "No registrations yet.";

        data.forEach(r => {
            list.innerHTML += `<div class="card">
                <h3>${r.event?.title || "Event"}</h3>
                <p>${r.event?.eventDate || ""} | ${r.event?.location || ""}</p>
                <button onclick="cancelRegistration(${r.id})">Cancel Registration</button>
            </div>`;
        });
    } catch {
        msg.textContent = "Could not load registrations.";
    }
}

async function cancelRegistration(id) {
    if (!confirm("Cancel this registration?")) return;
    const res = await fetch(API + "/registrations/" + id, {
        method: "DELETE", credentials: "include"
    });
    if (res.ok) loadMyRegistrations();
    else alert("Could not cancel registration.");
}

async function logout() {
    try {
        await fetch(API + "/auth/logout", {
            method: "POST", credentials: "include"
        });
    } finally {
        sessionStorage.clear();
        location.href = "index.html";
    }
}