const COST = { bus: 100, train: 50 };

// Update cost display
function calculateCost() {
    const type = document.getElementById("ticketType").value;
    const tickets = parseInt(document.getElementById("tickets").value) || 1;
    const total = COST[type] * tickets;

    document.getElementById("costDisplay").innerText =
        `Cost per ticket: ₹${COST[type]} | Total: ₹${total}`;
}

// Submit booking and show confirmation
async function submitBooking() {
    const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        journeyDate: document.getElementById("journeyDate").value,
        ticketType: document.getElementById("ticketType").value,
        tickets: document.getElementById("tickets").value,
        payment: document.getElementById("payment").value
    };

    data.totalCost = COST[data.ticketType] * data.tickets;

    try {
        // Send to backend
        await fetch("/api/book", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
    } catch (err) {
        console.error("Error saving booking:", err);
    }

    // Show confirmation on same page
    showConfirmation(data);
}

// Display confirmation box
function showConfirmation(data) {
    const box = document.getElementById("confirmationBox");

    box.innerHTML = `
        <h2>🎉 Ticket Confirmed!</h2>
        <p><b>Name:</b> ${data.name}</p>
        <p><b>Email:</b> ${data.email}</p>
        <p><b>Phone:</b> ${data.phone}</p>
        <p><b>Date:</b> ${data.journeyDate}</p>
        <p><b>Ticket Type:</b> ${data.ticketType.toUpperCase()}</p>
        <p><b>Tickets:</b> ${data.tickets}</p>
        <p><b>Payment:</b> ${data.payment}</p>
        <p><b>Total Cost:</b> ₹${data.totalCost}</p>
    `;

    box.classList.remove("hidden");
}
