require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./config/database');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/api/health', async (req, res) => {
  try {
    await db.query('SELECT 1');
    res.json({ status: 'ok', database: 'connected' });
  } catch (error) {
    res.status(500).json({ message: 'Database tidak dapat dihubungkan', error: error.message });
  }
});

app.use('/api/kategori', require('./routes/kategori'));
app.use('/api/wisata', require('./routes/wisata'));
app.use('/api/fasilitas', require('./routes/fasilitas'));
app.use('/api/galeri', require('./routes/galeri'));
app.use('/api/ulasan', require('./routes/ulasan'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/peta', require('./routes/peta'));
app.use('/api/dashboard', require('./routes/dashboard'));

app.use((error, req, res, next) => {
  console.error(error);
  res.status(error.status || 500).json({ message: error.message || 'Terjadi kesalahan pada server' });
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Explore Sungailiat API berjalan di http://localhost:${port}`));
