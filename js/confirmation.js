// Get booking details from local storage

document.getElementById("name").innerHTML = localStorage.getItem("name");

document.getElementById("event").innerHTML = localStorage.getItem("event");

document.getElementById("tickets").innerHTML = localStorage.getItem("tickets");

document.getElementById("total").innerHTML = localStorage.getItem("total");

// Go back to home page

function goHome() {
window.location.href = "index.html";
}
