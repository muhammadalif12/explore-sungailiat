const express = require('express');
const db = require('../config/database');
const { authenticate, requireAdmin } = require('../middleware/auth');
const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const [rows] = await db.query(`SELECT f.*, COUNT(wf.wisata_id) AS jumlah_wisata
      FROM fasilitas f LEFT JOIN wisata_fasilitas wf ON wf.fasilitas_id=f.fasilitas_id
      GROUP BY f.fasilitas_id ORDER BY f.nama_fasilitas`);
    res.json(rows);
  } catch (error) { next(error); }
});
router.post('/', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const [result] = await db.query('INSERT INTO fasilitas (nama_fasilitas,keterangan) VALUES (?,?)',
      [req.body.nama_fasilitas, req.body.keterangan || null]);
    res.status(201).json({ fasilitas_id: result.insertId });
  } catch (error) { next(error); }
});
router.put('/:id', authenticate, requireAdmin, async (req, res, next) => {
  try {
    await db.query('UPDATE fasilitas SET nama_fasilitas=?,keterangan=? WHERE fasilitas_id=?',
      [req.body.nama_fasilitas, req.body.keterangan || null, req.params.id]);
    res.json({ message: 'Fasilitas berhasil diperbarui' });
  } catch (error) { next(error); }
});
router.delete('/:id', authenticate, requireAdmin, async (req, res, next) => {
  try {
    await db.query('DELETE FROM fasilitas WHERE fasilitas_id=?', [req.params.id]);
    res.json({ message: 'Fasilitas berhasil dihapus' });
  } catch (error) { next(error); }
});
module.exports = router;
