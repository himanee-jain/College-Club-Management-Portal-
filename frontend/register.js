document.getElementById("registerForm").addEventListener("submit", async function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const studentId = document.getElementById("studentId").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const message = document.getElementById("message");

    const user = {
        name: name,
        studentId: studentId,
        email: email,
        password: password
    };

    try {

        const response = await fetch("http://localhost:8080/api/auth/register", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(user)
        });

        const data = await response.json();

        message.textContent = data.message;

        if (response.ok) {

            message.style.color = "green";

            document.getElementById("registerForm").reset();

            setTimeout(() => {
                window.location.href = "login.html";
            }, 2000);

        } else {

            message.style.color = "red";
        }

    } catch (error) {

        console.error(error);

        message.textContent = "Unable to connect to the server.";
        message.style.color = "red";
    }

});