window.onload = function () {
    const form = document.getElementById("loginForm");

    form.onsubmit = async function (e) {
        e.preventDefault();

        const message = document.getElementById("message");

        try {
            const res = await fetch("http://127.0.0.1:8080/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                    email: document.getElementById("email").value.trim(),
                    password: document.getElementById("password").value
                })
            });

            const data = await res.json();

            if (!res.ok) {
                message.textContent = data.message || "Login failed.";
                return;
            }

            sessionStorage.setItem("loggedIn", "true");
            sessionStorage.setItem("userEmail", data.email);
            sessionStorage.setItem("userRole", data.role);

            location.href = data.role === "ADMIN"
                ? "admin.html"
                : "index.html";

        } catch (error) {
            message.textContent = "Server connection failed.";
            console.error(error);
        }
    };
};