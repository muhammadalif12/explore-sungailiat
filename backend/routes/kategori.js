const express = require('express');
const db = require('../config/database');
const { authenticate, requireAdmin } = require('../middleware/auth');
const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const [rows] = await db.query(`SELECT k.*, COUNT(w.wisata_id) AS jumlah_wisata
      FROM kategori_wisata k LEFT JOIN destinasi_wisata w ON w.kategori_id=k.kategori_id
      GROUP BY k.kategori_id ORDER BY k.nama_kategori`);
    res.json(rows);
  } catch (error) { next(error); }
});
router.get('/:id', async (req, res, next) => {
  try {
    const [rows] = await db.query('SELECT * FROM kategori_wisata WHERE kategori_id=?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: 'Kategori tidak ditemukan' });
    res.json(rows[0]);
  } catch (error) { next(error); }
});
router.post('/', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const [result] = await db.query('INSERT INTO kategori_wisata (nama_kategori, deskripsi) VALUES (?,?)',
      [req.body.nama_kategori, req.body.deskripsi || null]);
    res.status(201).json({ kategori_id: result.insertId });
  } catch (error) { next(error); }
});
router.put('/:id', authenticate, requireAdmin, async (req, res, next) => {
  try {
    await db.query('UPDATE kategori_wisata SET nama_kategori=?, deskripsi=? WHERE kategori_id=?',
      [req.body.nama_kategori, req.body.deskripsi || null, req.params.id]);
    res.json({ message: 'Kategori berhasil diperbarui' });
  } catch (error) { next(error); }
});
router.delete('/:id', authenticate, requireAdmin, async (req, res, next) => {
  try {
    await db.query('DELETE FROM kategori_wisata WHERE kategori_id=?', [req.params.id]);
    res.json({ message: 'Kategori berhasil dihapus' });
  } catch (error) { next(error); }
});

module.exports = router;
