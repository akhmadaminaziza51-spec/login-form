
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if (username === "admin" && password === "12345") {
        message.style.color = "green";
        message.textContent = "Login berhasil! Selamat datang.";
    } else {
        message.style.color = "red";
        message.textContent = "Username atau password salah!";
    }
});
