var eventType = document.getElementById("eventType");
var tickets = document.getElementById("tickets");
var totalCost = document.getElementById("totalCost");

var prices = {
    Concert: 500,
    Movie: 200,
    Theatre: 300
};

// Function to calculate ticket cost

function calculateCost() {

    var event = eventType.value;
    var count = Number(tickets.value);

    if (event != "" && count > 0) {

        var total = prices[event] * count;

        totalCost.innerHTML = "Total Cost: Rs." + total;

    }
    else {

        totalCost.innerHTML = "Total Cost: Rs.0";

    }
}

// Update cost when selection changes

eventType.addEventListener("change", calculateCost);

tickets.addEventListener("input", calculateCost);


// Handle booking form submission

document.getElementById("bookingForm").addEventListener("submit", function(event) {

    event.preventDefault();

    var name = document.getElementById("name").value;
    var selectedEvent = eventType.value;
    var ticketCount = Number(tickets.value);

    var total = prices[selectedEvent] * ticketCount;

    var booking = {
        name: name,
        event: selectedEvent,
        tickets: ticketCount,
        total: total
    };

    sessionStorage.setItem("bookingDetails", JSON.stringify(booking));

    window.location.href = "confirmation.html";

});