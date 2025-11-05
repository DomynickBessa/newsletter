const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./newsletter.db');

db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS subscribers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT NOT NULL UNIQUE,
        subscribed_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
});

module.exports = db;