const express = require('express');
const multer = require('multer');
const path = require('path');
const db = require('../config/database');
const fs = require('fs');
const { authenticate, requireAdmin } = require('../middleware/auth');
const router = express.Router();

const storage = multer.diskStorage({
  destination: path.join(__dirname, '../uploads'),
  filename: (req,file,cb) => {
    const safe = file.originalname.replace(/[^a-zA-Z0-9.-]/g,'-').toLowerCase();
    cb(null, `${Date.now()}-${safe}`);
  }
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 }, fileFilter: (req,file,cb) => {
  cb(null, ['image/jpeg','image/png','image/webp'].includes(file.mimetype));
}});

router.get('/:wisataId', async (req, res, next) => {
  try {
    const [rows] = await db.query('SELECT * FROM galeri_wisata WHERE wisata_id=?', [req.params.wisataId]);
    res.json(rows);
  } catch (error) { next(error); }
});
router.post('/', authenticate, requireAdmin, upload.single('foto'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'File foto JPG, PNG, atau WEBP diperlukan' });
    const [result] = await db.query('INSERT INTO galeri_wisata (wisata_id,nama_file,keterangan) VALUES (?,?,?)',
      [req.body.wisata_id,req.file.filename,req.body.keterangan || null]);
    res.status(201).json({ galeri_id: result.insertId, nama_file: req.file.filename });
  } catch (error) { next(error); }
});
router.delete('/:id', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const [rows] = await db.query('SELECT nama_file FROM galeri_wisata WHERE galeri_id=?', [req.params.id]);
    await db.query('DELETE FROM galeri_wisata WHERE galeri_id=?', [req.params.id]);
    if (rows[0]?.nama_file && !rows[0].nama_file.startsWith('http') &&
        !rows[0].nama_file.includes('/')) fs.unlink(path.join(__dirname,'../uploads',rows[0].nama_file),()=>{});
    res.json({ message: 'Foto berhasil dihapus' });
  } catch (error) { next(error); }
});
module.exports = router;
