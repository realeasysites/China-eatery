const path = require('path');
const express = require('express');
const db = require('../db');
const auth = require('../lib/auth');

const router = express.Router();
const views = path.join(__dirname, '..', 'views');

const ORDER_STATUSES = ['new', 'confirmed', 'ready', 'picked-up', 'cancelled'];
const MESSAGE_STATUSES = ['new', 'replied', 'closed'];

// Login attempt throttle
const attempts = new Map();
function tooMany(ip) {
  const now = Date.now();
  const list = (attempts.get(ip) || []).filter((t) => now - t < 15 * 60 * 1000);
  attempts.set(ip, list);
  return list.length >= 10;
}

router.get('/login', (req, res) => {
  if (auth.isAuthed(req)) return res.redirect('/admin');
  res.sendFile(path.join(views, 'login.html'));
});

router.post('/login', (req, res) => {
  if (!auth.loginEnabled()) return res.status(503).json({ error: 'Admin login is disabled until ADMIN_PASSWORD is set.' });
  if (tooMany(req.ip)) return res.status(429).json({ error: 'Too many attempts. Try again in a few minutes.' });
  const password = req.body && req.body.password;
  if (!auth.checkPassword(password)) {
    attempts.get(req.ip).push(Date.now());
    return res.status(401).json({ error: 'Wrong password.' });
  }
  auth.setSession(res, req);
  res.json({ ok: true });
});

router.post('/logout', (req, res) => {
  auth.clearSession(res);
  res.json({ ok: true });
});

router.use(auth.requireAdmin);

router.get('/', (req, res) => res.sendFile(path.join(views, 'admin.html')));
router.get('/admin.js', (req, res) => res.sendFile(path.join(views, 'admin.js')));

router.get('/api/orders', (req, res) => {
  const rows = db.prepare('SELECT * FROM orders ORDER BY id DESC LIMIT 500').all();
  res.json(rows.map((r) => ({ ...r, items: JSON.parse(r.items_json) })));
});

router.patch('/api/orders/:id', (req, res) => {
  const status = req.body && req.body.status;
  if (!ORDER_STATUSES.includes(status)) return res.status(400).json({ error: 'Bad status' });
  const r = db.prepare('UPDATE orders SET status = ? WHERE id = ?').run(status, Number(req.params.id));
  if (!r.changes) return res.status(404).json({ error: 'Not found' });
  res.json({ ok: true });
});

router.delete('/api/orders/:id', (req, res) => {
  const r = db.prepare('DELETE FROM orders WHERE id = ?').run(Number(req.params.id));
  if (!r.changes) return res.status(404).json({ error: 'Not found' });
  res.json({ ok: true });
});

router.get('/api/messages', (req, res) => {
  res.json(db.prepare('SELECT * FROM messages ORDER BY id DESC LIMIT 500').all());
});

router.patch('/api/messages/:id', (req, res) => {
  const status = req.body && req.body.status;
  if (!MESSAGE_STATUSES.includes(status)) return res.status(400).json({ error: 'Bad status' });
  const r = db.prepare('UPDATE messages SET status = ? WHERE id = ?').run(status, Number(req.params.id));
  if (!r.changes) return res.status(404).json({ error: 'Not found' });
  res.json({ ok: true });
});

router.delete('/api/messages/:id', (req, res) => {
  const r = db.prepare('DELETE FROM messages WHERE id = ?').run(Number(req.params.id));
  if (!r.changes) return res.status(404).json({ error: 'Not found' });
  res.json({ ok: true });
});

module.exports = router;
