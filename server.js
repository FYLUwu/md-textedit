const express = require('express');
const { DatabaseSync } = require('node:sqlite');
const path = require('path');

const app = express();
const db = new DatabaseSync('expenses.db');

// Init table
db.exec(`
  CREATE TABLE IF NOT EXISTS expenses (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    amount    REAL    NOT NULL,
    category  TEXT    NOT NULL,
    desc      TEXT    NOT NULL,
    date      TEXT    NOT NULL,
    created_at TEXT   NOT NULL DEFAULT (datetime('now'))
  )
`);

const stmts = {
  getAll:  db.prepare('SELECT * FROM expenses ORDER BY date DESC, id DESC'),
  insert:  db.prepare('INSERT INTO expenses (amount, category, desc, date) VALUES (?, ?, ?, ?)'),
  getById: db.prepare('SELECT * FROM expenses WHERE id = ?'),
  delete:  db.prepare('DELETE FROM expenses WHERE id = ?'),
};

app.use(express.json());
app.use(express.static(path.join(__dirname)));

// GET all expenses (newest first)
app.get('/api/expenses', (req, res) => {
  res.json(stmts.getAll.all());
});

// POST new expense
app.post('/api/expenses', (req, res) => {
  const { amount, category, desc, date } = req.body;
  if (!amount || !category || !date) {
    return res.status(400).json({ error: 'amount, category, and date are required' });
  }
  const result = stmts.insert.run(amount, category, desc || category, date);
  const row = stmts.getById.get(result.lastInsertRowid);
  res.status(201).json(row);
});

// DELETE expense
app.delete('/api/expenses/:id', (req, res) => {
  const result = stmts.delete.run(req.params.id);
  if (result.changes === 0) return res.status(404).json({ error: 'Not found' });
  res.json({ ok: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => console.log(`Ledger running at http://0.0.0.0:${PORT}`));
