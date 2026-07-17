const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const path = require('path');
const db = require('../db');

const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-thermocore-key';

// Multer setup for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '..', 'uploads'));
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage });

// Authentication Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Access denied' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid token' });
    req.user = user;
    next();
  });
};

// --- AUTH ---
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  db.get("SELECT * FROM users WHERE username = ?", [username], (err, user) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!user) return res.status(401).json({ error: 'Invalid username or password' });

    if (bcrypt.compareSync(password, user.password_hash)) {
      const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, JWT_SECRET, { expiresIn: '24h' });
      res.json({ token, user: { id: user.id, username: user.username, role: user.role } });
    } else {
      res.status(401).json({ error: 'Invalid username or password' });
    }
  });
});

// --- UPLOAD ---
router.post('/upload', authenticateToken, upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  res.json({ url: `/uploads/${req.file.filename}` });
});

// --- CATEGORIES ---
router.get('/categories', (req, res) => {
  const type = req.query.type;
  let sql = "SELECT * FROM categories";
  let params = [];
  if (type) {
    sql += " WHERE type = ?";
    params.push(type);
  }
  db.all(sql, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// --- ACTIVITIES ---
router.get('/activities', (req, res) => {
  const { limit = 10, offset = 0, category_id, year, search } = req.query;
  let sql = `SELECT a.*, c.name as category_name FROM activities a LEFT JOIN categories c ON a.category_id = c.id WHERE 1=1`;
  let params = [];
  if (category_id) { sql += ` AND a.category_id = ?`; params.push(category_id); }
  if (year) { sql += ` AND a.event_date LIKE ?`; params.push(`${year}-%`); }
  if (search) { sql += ` AND (a.title LIKE ? OR a.description LIKE ?)`; params.push(`%${search}%`, `%${search}%`); }
  sql += ` ORDER BY a.event_date DESC LIMIT ? OFFSET ?`;
  params.push(limit, offset);
  
  db.all(sql, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    db.get("SELECT count(*) as total FROM activities", (err, countRow) => {
      res.json({ data: rows, total: countRow ? countRow.total : 0 });
    });
  });
});

router.post('/activities', authenticateToken, (req, res) => {
  const { title, cover_image, description, content, event_date, event_location, category_id, organizer, status } = req.body;
  const sql = `INSERT INTO activities (title, cover_image, description, content, event_date, event_location, category_id, organizer, status) VALUES (?,?,?,?,?,?,?,?,?)`;
  db.run(sql, [title, cover_image, description, content, event_date, event_location, category_id, organizer, status], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID });
  });
});

// --- AWARDS ---
router.get('/awards', (req, res) => {
  db.all(`SELECT a.*, c.name as category_name FROM awards a LEFT JOIN categories c ON a.category_id = c.id ORDER BY a.year DESC`, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

router.post('/awards', authenticateToken, (req, res) => {
  const { award_name, recipient, organization, year, description, image, certificate, category_id } = req.body;
  const sql = `INSERT INTO awards (award_name, recipient, organization, year, description, image, certificate, category_id) VALUES (?,?,?,?,?,?,?,?)`;
  db.run(sql, [award_name, recipient, organization, year, description, image, certificate, category_id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID });
  });
});

// --- NEWS ---
router.get('/news', (req, res) => {
  db.all(`SELECT n.*, c.name as category_name FROM news n LEFT JOIN categories c ON n.category_id = c.id ORDER BY n.publish_date DESC`, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

router.post('/news', authenticateToken, (req, res) => {
  const { title, thumbnail, content, category_id, publish_date, author, tags } = req.body;
  const sql = `INSERT INTO news (title, thumbnail, content, category_id, publish_date, author, tags) VALUES (?,?,?,?,?,?,?)`;
  db.run(sql, [title, thumbnail, content, category_id, publish_date, author, tags], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID });
  });
});

// --- HALL OF FAME ---
router.get('/halloffame', (req, res) => {
  db.all(`SELECT * FROM honored_people ORDER BY created_at DESC`, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

router.post('/halloffame', authenticateToken, (req, res) => {
  const { full_name, position, avatar, biography, achievements } = req.body;
  const sql = `INSERT INTO honored_people (full_name, position, avatar, biography, achievements) VALUES (?,?,?,?,?)`;
  db.run(sql, [full_name, position, avatar, biography, achievements], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID });
  });
});

module.exports = router;
