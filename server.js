const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static("public"));

// Save booking API
app.post("/api/book", (req, res) => {
    const filePath = path.join(__dirname, "db", "bookings.json");

    let bookings = [];

    if (fs.existsSync(filePath)) {
        const data = fs.readFileSync(filePath);
        bookings = JSON.parse(data);
    }

    bookings.push(req.body);

    fs.writeFileSync(filePath, JSON.stringify(bookings, null, 2));

    res.json({ message: "Booking saved successfully!" });
});

// Start server
app.listen(5000, () => {
    console.log("Server running at http://localhost:5000");
});
