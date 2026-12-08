const express = require('express');
const db = require('../config/database');
const { authenticate, requireAdmin } = require('../middleware/auth');
const router = express.Router();

router.get('/stats', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const [[stat]] = await db.query(`SELECT
      (SELECT COUNT(*) FROM destinasi_wisata) AS total_wisata,
      (SELECT COUNT(*) FROM kategori_wisata) AS total_kategori,
      (SELECT COUNT(*) FROM fasilitas) AS total_fasilitas,
      (SELECT COUNT(*) FROM users) AS total_pengguna,
      (SELECT COUNT(*) FROM ulasan) AS total_ulasan,
      (SELECT COUNT(*) FROM galeri_wisata) AS total_galeri`);
    const [kategori] = await db.query(`SELECT k.nama_kategori,COUNT(w.wisata_id) jumlah
      FROM kategori_wisata k LEFT JOIN destinasi_wisata w ON w.kategori_id=k.kategori_id GROUP BY k.kategori_id`);
    const [rating] = await db.query(`SELECT w.nama_wisata,ROUND(AVG(u.rating),1) rating
      FROM destinasi_wisata w LEFT JOIN ulasan u ON u.wisata_id=w.wisata_id
      GROUP BY w.wisata_id ORDER BY rating DESC LIMIT 8`);
    res.json({ ...stat, kategori, rating });
  } catch (error) { next(error); }
});
module.exports = router;
