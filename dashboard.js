document.addEventListener("DOMContentLoaded", () => {
  const name = localStorage.getItem("username");
  document.getElementById("welcomeMsg").innerText =
    "Welcome, " + (name || "User");
});

function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}