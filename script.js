
const express = require("express");
const Database = require("better-sqlite3");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Frontend folder
app.use(express.static(path.join(__dirname, "public")));

// Database connection
const db = new Database(
    path.join(__dirname, "beanora.db")
);

// Create tables
db.exec(`
    CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        product TEXT NOT NULL,
        quantity INTEGER NOT NULL,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS contacts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS reservations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        reservation_date TEXT NOT NULL,
        guests INTEGER NOT NULL,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
`);


// HOME ROUTE
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});


// ORDER ROUTE
app.post("/api/orders", (req, res) => {

    const { name, email, product, quantity } = req.body;

    if (!name || !email || !product ||
        !Number.isInteger(Number(quantity)) ||
        Number(quantity) < 1 || Number(quantity) > 50) {
        return res.status(400).json({
            success: false,
            message: "Please provide valid order details."
        });
    }

    const result = db.prepare(`
        INSERT INTO orders (name, email, product, quantity)
        VALUES (?, ?, ?, ?)
    `).run(
        name.trim(),
        email.trim(),
        product,
        Number(quantity)
    );

    res.status(201).json({
        success: true,
        message: "Your coffee order has been received!",
        orderId: result.lastInsertRowid
    });
});


// CONTACT ROUTE
app.post("/api/contact", (req, res) => {

    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({
            success: false,
            message: "All fields are required."
        });
    }

    const result = db.prepare(`
        INSERT INTO contacts (name, email, message)
        VALUES (?, ?, ?)
    `).run(
        name.trim(),
        email.trim(),
        message.trim()
    );

    res.status(201).json({
        success: true,
        message: "Your message has been received!",
        messageId: result.lastInsertRowid
    });
});


// RESERVATION ROUTE
app.post("/api/reservations", (req, res) => {

    const { name, email, reservation_date, guests } = req.body;

    if (
        !name || !email || !reservation_date ||
        !Number.isInteger(Number(guests)) ||
        Number(guests) < 1 || Number(guests) > 20 ||
        !/^\d{4}-\d{2}-\d{2}$/.test(reservation_date)
    ) {
        return res.status(400).json({
            success: false,
            message: "Please provide valid reservation details."
        });
    }

    const result = db.prepare(`
        INSERT INTO reservations
        (name, email, reservation_date, guests)
        VALUES (?, ?, ?, ?)
    `).run(
        name.trim(),
        email.trim(),
        reservation_date,
        Number(guests)
    );

    res.status(201).json({
        success: true,
        message: "Your reservation request has been received!",
        reservationId: result.lastInsertRowid
    });
});


// ADMIN AUTHENTICATION
function adminAuth(req, res, next) {

    const adminKey = req.headers["x-admin-key"];

    if (
        !process.env.ADMIN_KEY ||
        adminKey !== process.env.ADMIN_KEY
    ) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized access."
        });
    }

    next();
}


// ADMIN DASHBOARD DATA
app.get("/api/admin/dashboard", adminAuth, (req, res) => {

    const orders = db.prepare(
        "SELECT * FROM orders ORDER BY id DESC"
    ).all();

    const contacts = db.prepare(
        "SELECT * FROM contacts ORDER BY id DESC"
    ).all();

    const reservations = db.prepare(
        "SELECT * FROM reservations ORDER BY id DESC"
    ).all();

    res.json({
        success: true,
        orders,
        contacts,
        reservations
    });
});


// START SERVER
app.listen(PORT, () => {
    console.log(`Beanora server running at http://localhost:${PORT}`);
});
