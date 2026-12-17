document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();
    var userName = document.getElementById("name").value.trim();
    var password = document.getElementById("password").value;
    var messageEl = document.getElementById("message");
    if (password.length < 6) {
        messageEl.className = "error";
        messageEl.textContent = "Password must be at least 6 characters long.";
        return;
    }
    messageEl.className = "";
    messageEl.textContent = "Welcome, " + userName + "! Your form has been submitted.";
});