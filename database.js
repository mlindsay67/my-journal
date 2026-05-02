const Database = require('better-sqlite3');
const path = require('path');

const dbPath = process.env.VERCEL
  ? path.join('/tmp', 'journal.db')
  : path.join(__dirname, 'journal.db');

const db = new Database(dbPath);

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS entries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL DEFAULT '',
    body TEXT NOT NULL DEFAULT '',
    date TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  )
`);

const getAllEntries = db.prepare(`
  SELECT * FROM entries ORDER BY date DESC, created_at DESC
`);

const getEntryById = db.prepare(`
  SELECT * FROM entries WHERE id = ?
`);

const createEntry = db.prepare(`
  INSERT INTO entries (title, body, date) VALUES (?, ?, ?)
`);

const updateEntry = db.prepare(`
  UPDATE entries SET title = ?, body = ?, updated_at = datetime('now') WHERE id = ?
`);

const deleteEntry = db.prepare(`
  DELETE FROM entries WHERE id = ?
`);

module.exports = {
  getAllEntries,
  getEntryById,
  createEntry,
  updateEntry,
  deleteEntry,
};
