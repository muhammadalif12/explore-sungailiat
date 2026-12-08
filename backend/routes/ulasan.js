const express = require('express');
const db = require('../config/database');
const { authenticate, requireAdmin } = require('../middleware/auth');
const router = express.Router();

router.get('/:wisataId', async (req, res, next) => {
  try {
    const [rows] = await db.query('SELECT * FROM ulasan WHERE wisata_id=? ORDER BY tanggal_ulasan DESC', [req.params.wisataId]);
    res.json(rows);
  } catch (error) { next(error); }
});
router.post('/', async (req, res, next) => {
  try {
    const { wisata_id, nama_pengunjung, rating, komentar } = req.body;
    if (!wisata_id || !nama_pengunjung || !Number.isInteger(Number(rating)) || Number(rating) < 1 || Number(rating) > 5) {
      return res.status(400).json({ message: 'Data ulasan atau rating 1-5 tidak valid' });
    }
    const [result] = await db.query('INSERT INTO ulasan (wisata_id,nama_pengunjung,rating,komentar) VALUES (?,?,?,?)',
      [wisata_id,nama_pengunjung.trim(),Number(rating),komentar?.trim() || null]);
    res.status(201).json({ ulasan_id: result.insertId });
  } catch (error) { next(error); }
});
router.delete('/:id', authenticate, requireAdmin, async (req, res, next) => {
  try {
    await db.query('DELETE FROM ulasan WHERE ulasan_id=?', [req.params.id]);
    res.json({ message: 'Ulasan berhasil dihapus' });
  } catch (error) { next(error); }
});
router.get('/', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const [rows] = await db.query(`SELECT u.*,w.nama_wisata FROM ulasan u
      JOIN destinasi_wisata w ON w.wisata_id=u.wisata_id ORDER BY u.tanggal_ulasan DESC`);
    res.json(rows);
  } catch (error) { next(error); }
});
module.exports = router;
