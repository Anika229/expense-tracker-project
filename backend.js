const express = require("express");
const mysql = require("mysql");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MySQL Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root123",
    database: "expense_tracker"
});

db.connect(err => {
    if (err) {
        console.log("DB Error:", err);
    } else {
        console.log("MySQL Connected");
    }
});

// Register User
app.post("/register", (req, res) => {
    const { name, email, password } = req.body;
    const sql = "INSERT INTO users VALUES (NULL, ?, ?, ?)";

    db.query(sql, [name, email, password], (err) => {
        if (err) return res.send(err);
        res.send({ message: "User Registered" });
    });
});

// Login User
app.post("/login", (req, res) => {
    const { email, password } = req.body;
    const sql = "SELECT * FROM users WHERE email=? AND password=?";

    db.query(sql, [email, password], (err, result) => {
        if (err) return res.send(err);
        if (result.length > 0) {
            res.send(result[0]);
        } else {
            res.send(null);
        }
    });
});

// Add Expense
app.post("/addExpense", (req, res) => {
    const { email, amount, category, date, note } = req.body;
    const sql = "INSERT INTO expenses VALUES (NULL, ?, ?, ?, ?, ?)";

    db.query(sql, [email, amount, category, date, note], (err) => {
        if (err) return res.send(err);
        res.send({ message: "Expense Added" });
    });
});

// Get Expenses
app.get("/expenses/:email", (req, res) => {
    const sql = "SELECT * FROM expenses WHERE user_email=?";
    db.query(sql, [req.params.email], (err, result) => {
        if (err) return res.send(err);
        res.send(result);
    });
});

// Start Server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
app.get("/", (req, res) => {
    res.send("Expense Tracker Backend is Running");
});
