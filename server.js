const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const app = express();
const db = new sqlite3.Database('./database.db');

app.use(express.json());

// This tells the server where to find your CSS and JS files
app.use(express.static(__dirname));

// CREATE the table
db.run("CREATE TABLE IF NOT EXISTS items (id INTEGER PRIMARY KEY, text TEXT)");

// --- THE FIX IS HERE ---
// This explicitly tells the server: "When someone visits the root (/), send them index.html"
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// READ items
app.get('/items', (req, res) => {
    db.all("SELECT * FROM items", [], (err, rows) => {
        res.json(rows);
    });
});

// CREATE item
app.post('/items', (req, res) => {
    db.run("INSERT INTO items (text) VALUES (?)", [req.body.text], function(err) {
        res.json({ id: this.lastID });
    });
});

app.listen(3000, () => {
    console.log('Server is running! View it at http://localhost:3000');
});