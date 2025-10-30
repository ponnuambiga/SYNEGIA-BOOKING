const express = require('express');
const app = express();
app.use(express.json());

// Sample in-memory data
let bookings = [
    { id: 1, name: "vanaja", event: "Node.js Workshop", email: "alice@example.com" },
    { id: 2, name: "chandra", event: "React Bootcamp", email: "bob@example.com" },
    { id: 3, name: "kavya", event: "arphana", email: "kavya@example.com" },
    { id: 4, name: "sneha", event: "back end", email: "sneha@example.com" }
    
];

// TEST route to confirm server is working
app.get('/', (req, res) => {
    res.send("✅ Server is running correctly!");
});

// GET all bookings
app.get('/api/bookings', (req, res) => {
    res.json(bookings);
});

// POST create booking
app.post('/api/bookings', (req, res) => {
    const newBooking = { id: bookings.length + 1, ...req.body };
    bookings.push(newBooking);
    res.status(201).json({ message: "Booking created", booking: newBooking });
});

// GET booking by ID
app.get('/api/bookings/:id', (req, res) => {
    const booking = bookings.find(b => b.id == req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.json(booking);
});

// PUT update booking
app.put('/api/bookings/:id', (req, res) => {
    const index = bookings.findIndex(b => b.id == req.params.id);
    if (index === -1) return res.status(404).json({ message: "Booking not found" });

    bookings[index] = { id: bookings[index].id, ...req.body };
    res.json({ message: "Booking updated", booking: bookings[index] });
});

// DELETE booking
app.delete('/api/bookings/:id', (req, res) => {
    const index = bookings.findIndex(b => b.id == req.params.id);
    if (index === -1) return res.status(404).json({ message: "Booking not found" });

    const deleted = bookings.splice(index, 1);
    res.json({ message: "Booking deleted", booking: deleted[0] });
});

// Run server
app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));
