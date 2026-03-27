require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Database = require('better-sqlite3');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'happilee_secret_2024_change_in_prod';

// DB setup
const db = new Database(path.join(__dirname, 'happilee.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS admin (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS contact_submissions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    event_type TEXT,
    message TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS booking_submissions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    event_type TEXT NOT NULL,
    event_date TEXT NOT NULL,
    package TEXT NOT NULL,
    guests TEXT,
    message TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Seed default admin if not exists
const existingAdmin = db.prepare('SELECT * FROM admin WHERE email = ?').get('admin@happileeevents.com');
if (!existingAdmin) {
  const hashed = bcrypt.hashSync('Happilee@2024', 10);
  db.prepare('INSERT INTO admin (email, password) VALUES (?, ?)').run('admin@happileeevents.com', hashed);
  console.log('Default admin created: admin@happileeevents.com / Happilee@2024');
}

app.use(cors({ origin: '*' }));
app.use(express.json());

// Auth middleware
function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    req.admin = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}

// ===== AUTH =====
app.post('/api/admin/login', (req, res) => {
  const { email, password } = req.body;
  const admin = db.prepare('SELECT * FROM admin WHERE email = ?').get(email);
  if (!admin || !bcrypt.compareSync(password, admin.password)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const token = jwt.sign({ id: admin.id, email: admin.email }, JWT_SECRET, { expiresIn: '24h' });
  res.json({ token, email: admin.email });
});

app.get('/api/admin/verify', authMiddleware, (req, res) => {
  res.json({ valid: true, email: req.admin.email });
});

// ===== CONTACT FORM =====
app.post('/api/contact', (req, res) => {
  const { name, email, phone, event_type, message } = req.body;
  if (!name || !email || !phone) return res.status(400).json({ error: 'Required fields missing' });
  db.prepare('INSERT INTO contact_submissions (name, email, phone, event_type, message) VALUES (?, ?, ?, ?, ?)')
    .run(name, email, phone, event_type || '', message || '');
  res.json({ success: true, message: 'Thank you! We will contact you soon.' });
});

// ===== BOOKING FORM =====
app.post('/api/booking', (req, res) => {
  const { name, email, phone, event_type, event_date, package: pkg, guests, message } = req.body;
  if (!name || !email || !phone || !event_type || !event_date || !pkg) {
    return res.status(400).json({ error: 'Required fields missing' });
  }
  db.prepare('INSERT INTO booking_submissions (name, email, phone, event_type, event_date, package, guests, message) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
    .run(name, email, phone, event_type, event_date, pkg, guests || '', message || '');
  res.json({ success: true, message: 'Booking request received! We will confirm shortly.' });
});

// ===== ADMIN DATA =====
app.get('/api/admin/contacts', authMiddleware, (req, res) => {
  const rows = db.prepare('SELECT * FROM contact_submissions ORDER BY created_at DESC').all();
  res.json(rows);
});

app.get('/api/admin/bookings', authMiddleware, (req, res) => {
  const rows = db.prepare('SELECT * FROM booking_submissions ORDER BY created_at DESC').all();
  res.json(rows);
});

app.delete('/api/admin/contacts/:id', authMiddleware, (req, res) => {
  db.prepare('DELETE FROM contact_submissions WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

app.delete('/api/admin/bookings/:id', authMiddleware, (req, res) => {
  db.prepare('DELETE FROM booking_submissions WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

app.get('/api/admin/stats', authMiddleware, (req, res) => {
  const contacts = db.prepare('SELECT COUNT(*) as count FROM contact_submissions').get();
  const bookings = db.prepare('SELECT COUNT(*) as count FROM booking_submissions').get();
  const recent = db.prepare(`
    SELECT 'contact' as type, name, email, created_at FROM contact_submissions
    UNION ALL
    SELECT 'booking' as type, name, email, created_at FROM booking_submissions
    ORDER BY created_at DESC LIMIT 5
  `).all();
  res.json({ contacts: contacts.count, bookings: bookings.count, recent });
});

app.get('/', (req, res) => res.json({ status: 'Happilee Events API running' }));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
