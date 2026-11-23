const express = require('express');
const db = require('../db');
const { MENU, priceCart } = require('../lib/menu');
const { notify } = require('../lib/mailer');

const router = express.Router();

// Simple per-IP throttle for form posts.
const hits = new Map();
function throttle(req, res, next) {
  const now = Date.now();
  const key = req.ip;
  const recent = (hits.get(key) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (recent.length >= 8) return res.status(429).json({ error: 'Too many requests. Please call us instead.' });
  recent.push(now);
  hits.set(key, recent);
  next();
}

const clean = (v, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const validPhone = (p) => p.replace(/\D/g, '').length >= 10;

router.get('/menu', (req, res) => res.json(MENU));

router.post('/orders', throttle, (req, res) => {
  const b = req.body || {};
  if (clean(b.website)) return res.json({ ok: true }); // honeypot
  const name = clean(b.name, 80);
  const phone = clean(b.phone, 30);
  const email = clean(b.email, 120);
  const pickup = clean(b.pickup, 40) || 'ASAP';
  const notes = clean(b.notes, 600);
  if (!name || !validPhone(phone)) return res.status(400).json({ error: 'Please add your name and a phone number we can call.' });
  const cart = priceCart(b.items);
  if (!cart) return res.status(400).json({ error: 'Your order looks empty. Add something from the menu first.' });

  const info = db
    .prepare('INSERT INTO orders (name, phone, email, pickup, notes, items_json, subtotal, unpriced) VALUES (?,?,?,?,?,?,?,?)')
    .run(name, phone, email, pickup, notes, JSON.stringify(cart.lines), cart.subtotal, cart.unpriced);

  const list = cart.lines.map((l) => `  ${l.qty} x ${l.name}${l.lineTotal == null ? ' (price at pickup)' : ` — $${l.lineTotal.toFixed(2)}`}`).join('\n');
  notify(
    `New pickup order #${info.lastInsertRowid} — ${name}`,
    `Pickup: ${pickup}\nName: ${name}\nPhone: ${phone}\n${email ? `Email: ${email}\n` : ''}\n${list}\n\nSubtotal (listed items): $${cart.subtotal.toFixed(2)}${notes ? `\n\nNotes: ${notes}` : ''}`
  );

  res.json({ ok: true, id: info.lastInsertRowid, subtotal: cart.subtotal, unpriced: cart.unpriced });
});

router.post('/messages', throttle, (req, res) => {
  const b = req.body || {};
  if (clean(b.website)) return res.json({ ok: true });
  const name = clean(b.name, 80);
  const phone = clean(b.phone, 30);
  const email = clean(b.email, 120);
  const topic = clean(b.topic, 40) || 'General';
  const message = clean(b.message, 2000);
  if (!name || !message || (!phone && !email)) return res.status(400).json({ error: 'Please add your name, a message, and a phone or email.' });
  const info = db.prepare('INSERT INTO messages (name, phone, email, topic, message) VALUES (?,?,?,?,?)').run(name, phone, email, topic, message);
  notify(`New message (${topic}) — ${name}`, `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\n\n${message}`);
  res.json({ ok: true, id: info.lastInsertRowid });
});

module.exports = router;
