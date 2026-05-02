const express = require('express');
const path = require('path');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/brand_assets', express.static(path.join(__dirname, 'brand_assets')));

// GET all entries
app.get('/api/entries', (req, res) => {
  const entries = db.getAllEntries.all();
  res.json(entries);
});

// GET single entry
app.get('/api/entries/:id', (req, res) => {
  const entry = db.getEntryById.get(req.params.id);
  if (!entry) return res.status(404).json({ error: 'Entry not found' });
  res.json(entry);
});

// POST create entry
app.post('/api/entries', (req, res) => {
  const { title, body, date } = req.body;
  if (!date) return res.status(400).json({ error: 'Date is required' });
  const result = db.createEntry.run(title || '', body || '', date);
  const entry = db.getEntryById.get(result.lastInsertRowid);
  res.status(201).json(entry);
});

// PUT update entry
app.put('/api/entries/:id', (req, res) => {
  const existing = db.getEntryById.get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Entry not found' });
  const { title, body } = req.body;
  db.updateEntry.run(
    title !== undefined ? title : existing.title,
    body !== undefined ? body : existing.body,
    req.params.id
  );
  const entry = db.getEntryById.get(req.params.id);
  res.json(entry);
});

// DELETE entry
app.delete('/api/entries/:id', (req, res) => {
  const existing = db.getEntryById.get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Entry not found' });
  db.deleteEntry.run(req.params.id);
  res.json({ success: true });
});

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Journal server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
