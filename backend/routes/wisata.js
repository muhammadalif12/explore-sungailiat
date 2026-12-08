const express = require('express');
const db = require('../config/database');
const { authenticate, requireAdmin } = require('../middleware/auth');
const router = express.Router();


const listQuery = `SELECT w.*, k.nama_kategori,
  ST_Y(w.lokasi) AS latitude_spatial,
  ST_X(w.lokasi) AS longitude_spatial,
  COALESCE(r.rating_rata,0) AS rating_rata,
  COALESCE(r.jumlah_ulasan,0) AS jumlah_ulasan,
  COALESCE(g.galeri, JSON_ARRAY()) AS galeri
  FROM destinasi_wisata w
  JOIN kategori_wisata k ON k.kategori_id=w.kategori_id
  LEFT JOIN (
    SELECT wisata_id,
      JSON_ARRAYAGG(
        JSON_OBJECT('nama_file', nama_file)
      ) AS galeri
    FROM galeri_wisata
    GROUP BY wisata_id
  ) g ON g.wisata_id=w.wisata_id
  LEFT JOIN (
    SELECT wisata_id,
      AVG(rating) rating_rata,
      COUNT(*) jumlah_ulasan
    FROM ulasan
    GROUP BY wisata_id
  ) r ON r.wisata_id=w.wisata_id`;


router.get('/', async (req, res, next) => {
  try {
    const { q, kategori, sort } = req.query;
    const conditions = [];
    const params = [];
    if (q) { conditions.push('w.nama_wisata LIKE ?'); params.push(`%${q}%`); }
    if (kategori) { conditions.push('w.kategori_id=?'); params.push(kategori); }
    let order = 'w.nama_wisata ASC';
    if (sort === 'rating') order = 'rating_rata DESC';
    if (sort === 'terbaru') order = 'w.created_at DESC';
    if (sort === 'termurah') order = 'w.harga_tiket ASC';
    const where = conditions.length ? ` WHERE ${conditions.join(' AND ')}` : '';
    const [rows] = await db.query(`${listQuery}${where} ORDER BY ${order}`, params);
    res.json(rows);
  } catch (error) { next(error); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const [wisataRows] = await db.query(`${listQuery} WHERE w.wisata_id=?`, [req.params.id]);
    if (!wisataRows.length) return res.status(404).json({ message: 'Destinasi tidak ditemukan' });
    const id = req.params.id;
    const [[fasilitas], [galeri], [ulasan]] = await Promise.all([
      db.query(`SELECT f.* FROM fasilitas f JOIN wisata_fasilitas wf ON wf.fasilitas_id=f.fasilitas_id WHERE wf.wisata_id=? ORDER BY f.nama_fasilitas`, [id]),
      db.query('SELECT * FROM galeri_wisata WHERE wisata_id=? ORDER BY galeri_id', [id]),
      db.query('SELECT * FROM ulasan WHERE wisata_id=? ORDER BY tanggal_ulasan DESC', [id])
    ]);
    res.json({ ...wisataRows[0], fasilitas, galeri, ulasan });
  } catch (error) { next(error); }
});

router.post('/', authenticate, requireAdmin, async (req, res, next) => {
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();
    const { kategori_id, nama_wisata, deskripsi, alamat, latitude, longitude, harga_tiket, jam_operasional, fasilitas_ids } = req.body;
    const [result] = await connection.execute(
      `INSERT INTO destinasi_wisata
      (kategori_id,nama_wisata,deskripsi,alamat,latitude,longitude,lokasi,harga_tiket,jam_operasional)
      VALUES (?,?,?,?,?,?,ST_SRID(POINT(?,?),4326),?,?)`,
      [kategori_id,nama_wisata,deskripsi||null,alamat||null,latitude||null,longitude||null,longitude,latitude,harga_tiket||0,jam_operasional||null]
    );
    if (Array.isArray(fasilitas_ids)) {
      for (const fasilitasId of fasilitas_ids) await connection.execute(
        'INSERT IGNORE INTO wisata_fasilitas (wisata_id,fasilitas_id) VALUES (?,?)', [result.insertId,fasilitasId]);
    }
    await connection.commit();
    res.status(201).json({ wisata_id: result.insertId });
  } catch (error) { await connection.rollback(); next(error); } finally { connection.release(); }
});

router.put('/:id', authenticate, requireAdmin, async (req, res, next) => {
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();
    const { kategori_id, nama_wisata, deskripsi, alamat, latitude, longitude, harga_tiket, jam_operasional, fasilitas_ids } = req.body;
    await connection.execute(
      `UPDATE destinasi_wisata SET kategori_id=?,nama_wisata=?,deskripsi=?,alamat=?,latitude=?,longitude=?,
      lokasi=ST_SRID(POINT(?,?),4326),harga_tiket=?,jam_operasional=? WHERE wisata_id=?`,
      [kategori_id,nama_wisata,deskripsi||null,alamat||null,latitude||null,longitude||null,longitude,latitude,harga_tiket||0,jam_operasional||null,req.params.id]
    );
    if (Array.isArray(fasilitas_ids)) {
      await connection.execute('DELETE FROM wisata_fasilitas WHERE wisata_id=?', [req.params.id]);
      for (const fasilitasId of fasilitas_ids) await connection.execute(
        'INSERT INTO wisata_fasilitas (wisata_id,fasilitas_id) VALUES (?,?)', [req.params.id,fasilitasId]);
    }
    await connection.commit();
    res.json({ message: 'Destinasi berhasil diperbarui' });
  } catch (error) { await connection.rollback(); next(error); } finally { connection.release(); }
});

router.delete('/:id', authenticate, requireAdmin, async (req, res, next) => {
  try {
    await db.query('DELETE FROM destinasi_wisata WHERE wisata_id=?', [req.params.id]);
    res.json({ message: 'Destinasi berhasil dihapus' });
  } catch (error) { next(error); }
});

module.exports = router;
