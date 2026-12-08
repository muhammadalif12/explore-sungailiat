# Explore Sungailiat

Aplikasi Sistem Informasi Geografis untuk destinasi wisata Kecamatan Sungailiat, Kabupaten Bangka.

## Struktur

- `frontend/`: React, Vite, Tailwind CSS, React Router, Leaflet
- `backend/`: Express.js, MySQL2, JWT, bcrypt, Multer
- Database: `db_wisata_sungailiat`

## Menjalankan

Terminal 1:

```powershell
cd C:\laragon\www\wisatasungailiat\backend
npm run dev
```

Terminal 2:

```powershell
cd C:\laragon\www\wisatasungailiat\frontend
npm run dev
```

Buka `http://localhost:5173`.

## Akun demo

- Admin: `admin@wisatasungailiat.com`
- Password: `password`
- Pengunjung: `pengunjung@gmail.com`
- Password: `password`

## Laporan kesesuaian database

Database yang digunakan adalah `db_wisata_sungailiat` dan sudah memiliki:

| Tabel | Dukungan fitur |
|---|---|
| `kategori_wisata` | Kategori, filter, statistik, CRUD kategori |
| `destinasi_wisata` | Data wisata, koordinat desimal dan POINT, CRUD destinasi |
| `fasilitas` | Daftar fasilitas, CRUD fasilitas |
| `wisata_fasilitas` | Relasi many-to-many fasilitas dengan destinasi |
| `galeri_wisata` | Galeri foto dan upload/hapus |
| `ulasan` | Ulasan, rating, rata-rata, pengelolaan admin |
| `users` | Registrasi, login, JWT, role ADMIN/PENGUNJUNG |

Semua 23 destinasi memiliki nilai latitude dan longitude, tetapi 19 titik berasal dari koordinat yang sama atau berulang pada SQL awal. Aplikasi menampilkan data tersebut apa adanya dan tidak membuat koordinat palsu. Koordinat POINT juga telah dikoreksi menggunakan urutan longitude/latitude untuk `SRID 4326`.

Relasi tambahan yang direkomendasikan namun belum dibuat agar tidak mengarang data adalah:

- `tour_guides`
- `paket_wisata`
- `pemesanan`
- `detail_pemesanan`
- `event_budaya`
- `informasi_pengelola`

Tabel-tabel tersebut memerlukan rancangan migrasi dan persetujuan sebelum implementasi pemesanan.
