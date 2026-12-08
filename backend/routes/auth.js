const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/database');
const { authenticate, requireAdmin } = require('../middleware/auth');
const router = express.Router();

router.post('/register', async (req, res, next) => {
  try {
    const { nama, email, password } = req.body;
    if (!nama || !email || !password || password.length < 6) return res.status(400).json({ message: 'Nama, email, dan password minimal 6 karakter diperlukan' });
    const [existing] = await db.query('SELECT user_id FROM users WHERE email=?', [email]);
    if (existing.length) return res.status(409).json({ message: 'Email sudah terdaftar' });
    const hash = await bcrypt.hash(password, 10);
    const [result] = await db.query('INSERT INTO users (nama,email,password,role) VALUES (?,?,?,?)',
      [nama,email,hash,'PENGUNJUNG']);
    res.status(201).json({ user_id: result.insertId, nama, email, role: 'PENGUNJUNG' });
  } catch (error) { next(error); }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const [rows] = await db.query('SELECT * FROM users WHERE email=?', [email]);
    if (!rows.length) return res.status(401).json({ message: 'Email atau password salah' });
    const valid = await bcrypt.compare(password, rows[0].password);
    if (!valid) return res.status(401).json({ message: 'Email atau password salah' });
    const user = { user_id: rows[0].user_id, nama: rows[0].nama, email: rows[0].email, role: rows[0].role };
    const token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: '12h' });
    res.json({ token, user });
  } catch (error) { next(error); }
});

router.get('/profile', authenticate, (req, res) => res.json({ user: req.user }));
router.get('/users', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const [rows] = await db.query('SELECT user_id,nama,email,role,created_at FROM users ORDER BY created_at DESC');
    res.json(rows);
  } catch (error) { next(error); }
});
router.put('/users/:id', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const { nama, email, role, password } = req.body;
    let query = 'UPDATE users SET nama=?,email=?,role=?';
    const params = [nama,email,role];
    if (password) { query += ',password=?'; params.push(await bcrypt.hash(password,10)); }
    query += ' WHERE user_id=?'; params.push(req.params.id);
    await db.query(query, params);
    res.json({ message: 'Pengguna berhasil diperbarui' });
  } catch (error) { next(error); }
});
router.delete('/users/:id', authenticate, requireAdmin, async (req, res, next) => {
  try {
    await db.query('DELETE FROM users WHERE user_id=?', [req.params.id]);
    res.json({ message: 'Pengguna berhasil dihapus' });
  } catch (error) { next(error); }
});

module.exports = router;
