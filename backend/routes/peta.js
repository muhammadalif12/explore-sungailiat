const express = require('express');
const db = require('../config/database');
const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const { kategori } = req.query;
    let sql = `SELECT w.wisata_id,w.nama_wisata,w.alamat,w.latitude,w.longitude,
      w.harga_tiket,k.nama_kategori,k.kategori_id,
      ST_Y(w.lokasi) AS latitude_spatial,ST_X(w.lokasi) AS longitude_spatial,
      COALESCE(r.rating_rata,0) AS rating_rata
      FROM destinasi_wisata w JOIN kategori_wisata k ON k.kategori_id=w.kategori_id
      LEFT JOIN (SELECT wisata_id,AVG(rating) rating_rata FROM ulasan GROUP BY wisata_id) r ON r.wisata_id=w.wisata_id`;
    const params = [];
    if (kategori) { sql += ' WHERE w.kategori_id=?'; params.push(kategori); }
    sql += ' ORDER BY w.nama_wisata';
    const [rows] = await db.query(sql, params);
    res.json(rows.map(row => ({
      ...row,
      lokasi_tersedia: Boolean((row.latitude_spatial || row.latitude) && (row.longitude_spatial || row.longitude)),
      latitude: Number(row.latitude),
      longitude: Number(row.longitude)
    })));
  } catch (error) { next(error); }
});
router.get('/:id', async (req, res, next) => {
  try {
    const [rows] = await db.query(`SELECT w.wisata_id,w.nama_wisata,w.alamat,w.latitude,w.longitude,
      k.nama_kategori,ST_Y(w.lokasi) AS latitude_spatial,ST_X(w.lokasi) AS longitude_spatial
      FROM destinasi_wisata w JOIN kategori_wisata k ON k.kategori_id=w.kategori_id WHERE w.wisata_id=?`,
      [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: 'Lokasi tidak ditemukan' });
    res.json(rows[0]);
  } catch (error) { next(error); }
});
module.exports = router;
