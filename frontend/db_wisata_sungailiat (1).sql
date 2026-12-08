-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Dec 08, 2026 at 05:16 AM
-- Server version: 8.4.3
-- PHP Version: 8.3.33

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `db_wisata_sungailiat`
--

-- --------------------------------------------------------

--
-- Table structure for table `daftar_wisata_import`
--

CREATE TABLE `daftar_wisata_import` (
  `id` int NOT NULL,
  `nama_wisata` varchar(150) NOT NULL,
  `nama_kategori` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `daftar_wisata_import`
--

INSERT INTO `daftar_wisata_import` (`id`, `nama_wisata`, `nama_kategori`) VALUES
(1, 'Pantai Parai Tenggiri', 'Wisata Pantai'),
(2, 'Pantai Matras', 'Wisata Pantai'),
(3, 'Pantai Tongaci', 'Wisata Pantai'),
(4, 'Pantai Tikus Emas', 'Wisata Pantai'),
(5, 'Pantai Rambak', 'Wisata Pantai'),
(6, 'Pantai Teluk Uber', 'Wisata Pantai'),
(7, 'Pantai Rebo', 'Wisata Pantai'),
(8, 'Pantai Batu Bedaun', 'Wisata Pantai'),
(9, 'Pantai Mang Kalok', 'Wisata Pantai'),
(10, 'Pantai Takari', 'Wisata Pantai'),
(11, 'Pantai Tanjung Pesona', 'Wisata Pantai'),
(12, 'Puri Tri Agung', 'Wisata Religi'),
(13, 'Bukit Mahayana', 'Wisata Alam'),
(14, 'BN Zoo Sungailiat', 'Wisata Edukasi'),
(15, 'Hutan Kota Sungailiat', 'Wisata Alam'),
(16, 'Taman Kota Sungailiat', 'Wisata Buatan'),
(17, 'Taman Bunga Celosia', 'Wisata Buatan'),
(18, 'Telaga Emas Bersinar', 'Wisata Buatan'),
(19, 'Pantai Batu Ketak', 'Wisata Pantai'),
(20, 'Natak Kampong', 'Wisata Buatan'),
(21, 'Gedung Juang Sungailiat', 'Wisata Sejarah'),
(22, 'Taman Bintang Samudra', 'Wisata Religi'),
(23, 'Pantai Tikus', 'Wisata Pantai');

-- --------------------------------------------------------

--
-- Table structure for table `destinasi_wisata`
--

CREATE TABLE `destinasi_wisata` (
  `wisata_id` int NOT NULL,
  `kategori_id` int NOT NULL,
  `nama_wisata` varchar(150) NOT NULL,
  `deskripsi` text,
  `alamat` text,
  `latitude` decimal(10,7) DEFAULT NULL,
  `longitude` decimal(10,7) DEFAULT NULL,
  `lokasi` point NOT NULL SRID 4326,
  `harga_tiket` decimal(12,2) DEFAULT '0.00',
  `jam_operasional` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `destinasi_wisata`
--

INSERT INTO `destinasi_wisata` (`wisata_id`, `kategori_id`, `nama_wisata`, `deskripsi`, `alamat`, `latitude`, `longitude`, `lokasi`, `harga_tiket`, `jam_operasional`, `created_at`) VALUES
(1, 1, 'Pantai Parai Tenggiri', 'Destinasi wisata Pantai Parai Tenggiri di wilayah Sungailiat, Kabupaten Bangka.', 'Kecamatan Sungailiat, Kabupaten Bangka, Kepulauan Bangka Belitung', -1.8043500, 106.1284200, 0xe61000000101000000c009850838885a40029a081b9edefcbf, 25000.00, 'Setiap hari, 24 jam', '2026-12-07 06:49:24'),
(2, 1, 'Pantai Matras', 'Destinasi wisata Pantai Matras di wilayah Sungailiat, Kabupaten Bangka.', 'Kecamatan Sungailiat, Kabupaten Bangka, Kepulauan Bangka Belitung', -1.8557500, 106.1176110, 0xe6100000010100000097a949f086875a40fed478e926b1fdbf, 5000.00, 'Setiap hari, 06.00-18.00 WIB', '2026-12-07 06:49:24'),
(3, 1, 'Pantai Tongaci', 'Destinasi wisata Pantai Tongaci di wilayah Sungailiat, Kabupaten Bangka.', 'Kecamatan Sungailiat, Kabupaten Bangka, Kepulauan Bangka Belitung', -1.8557500, 106.1176110, 0xe6100000010100000097a949f086875a40fed478e926b1fdbf, 10000.00, 'Senin-Jumat 10.00-18.00 WIB; Sabtu-Minggu 08.00-17.00 WIB', '2026-12-07 06:49:24'),
(4, 1, 'Pantai Tikus Emas', 'Destinasi wisata Pantai Tikus Emas di wilayah Sungailiat, Kabupaten Bangka.', 'Kecamatan Sungailiat, Kabupaten Bangka, Kepulauan Bangka Belitung', -1.8867200, 106.1756600, 0xe61000000101000000c8cd70033e8b5a408e588b4f0130febf, 5000.00, 'Setiap hari, 08.00-17.00 WIB', '2026-12-07 06:49:24'),
(5, 1, 'Pantai Rambak', 'Destinasi wisata Pantai Rambak di wilayah Sungailiat, Kabupaten Bangka.', 'Kecamatan Sungailiat, Kabupaten Bangka, Kepulauan Bangka Belitung', -1.8557500, 106.1176110, 0xe6100000010100000097a949f086875a40fed478e926b1fdbf, 10000.00, 'Setiap hari, 24 jam', '2026-12-07 06:49:24'),
(6, 1, 'Pantai Teluk Uber', 'Destinasi wisata Pantai Teluk Uber di wilayah Sungailiat, Kabupaten Bangka.', 'Kecamatan Sungailiat, Kabupaten Bangka, Kepulauan Bangka Belitung', -1.8557500, 106.1176110, 0xe6100000010100000097a949f086875a40fed478e926b1fdbf, 10000.00, 'Setiap hari, 06.00-20.00 WIB', '2026-12-07 06:49:24'),
(7, 1, 'Pantai Rebo', 'Destinasi wisata Pantai Rebo di wilayah Sungailiat, Kabupaten Bangka.', 'Kecamatan Sungailiat, Kabupaten Bangka, Kepulauan Bangka Belitung', -1.8557500, 106.1176110, 0xe6100000010100000097a949f086875a40fed478e926b1fdbf, 10000.00, 'Belum terverifikasi', '2026-12-07 06:49:24'),
(8, 1, 'Pantai Batu Bedaun', 'Destinasi wisata Pantai Batu Bedaun di wilayah Sungailiat, Kabupaten Bangka.', 'Kecamatan Sungailiat, Kabupaten Bangka, Kepulauan Bangka Belitung', -1.8557500, 106.1176110, 0xe6100000010100000097a949f086875a40fed478e926b1fdbf, 10000.00, 'Setiap hari, 10.00-22.00 WIB', '2026-12-07 06:49:24'),
(9, 1, 'Pantai Mang Kalok', 'Destinasi wisata Pantai Mang Kalok di wilayah Sungailiat, Kabupaten Bangka.', 'Kecamatan Sungailiat, Kabupaten Bangka, Kepulauan Bangka Belitung', -1.8557500, 106.1176110, 0xe6100000010100000097a949f086875a40fed478e926b1fdbf, 10000.00, 'Setiap hari, 06.00-18.00 WIB', '2026-12-07 06:49:24'),
(10, 1, 'Pantai Takari', 'Destinasi wisata Pantai Takari di wilayah Sungailiat, Kabupaten Bangka.', 'Kecamatan Sungailiat, Kabupaten Bangka, Kepulauan Bangka Belitung', -1.8557500, 106.1176110, 0xe6100000010100000097a949f086875a40fed478e926b1fdbf, 10000.00, 'Setiap hari, 07.00-18.00 WIB', '2026-12-07 06:49:24'),
(11, 1, 'Pantai Tanjung Pesona', 'Destinasi wisata Pantai Tanjung Pesona di wilayah Sungailiat, Kabupaten Bangka.', 'Kecamatan Sungailiat, Kabupaten Bangka, Kepulauan Bangka Belitung', -1.8761000, 106.1718000, 0xe61000000101000000fb5c6dc5fe8a5a40dc68006f8104febf, 10000.00, 'Belum terverifikasi', '2026-12-07 06:49:24'),
(12, 3, 'Puri Tri Agung', 'Destinasi wisata Puri Tri Agung di wilayah Sungailiat, Kabupaten Bangka.', 'Kecamatan Sungailiat, Kabupaten Bangka, Kepulauan Bangka Belitung', -1.8557500, 106.1176110, 0xe6100000010100000097a949f086875a40fed478e926b1fdbf, 10000.00, 'Belum terverifikasi', '2026-12-07 06:49:24'),
(13, 2, 'Bukit Mahayana', 'Destinasi wisata Bukit Mahayana di wilayah Sungailiat, Kabupaten Bangka.', 'Kecamatan Sungailiat, Kabupaten Bangka, Kepulauan Bangka Belitung', -1.8557500, 106.1176110, 0xe6100000010100000097a949f086875a40fed478e926b1fdbf, 10000.00, 'Belum terverifikasi', '2026-12-07 06:49:24'),
(14, 5, 'BN Zoo Sungailiat', 'Destinasi wisata BN Zoo Sungailiat di wilayah Sungailiat, Kabupaten Bangka.', 'Kecamatan Sungailiat, Kabupaten Bangka, Kepulauan Bangka Belitung', -1.8557500, 106.1176110, 0xe6100000010100000097a949f086875a40fed478e926b1fdbf, 50000.00, 'Setiap hari, 09.00-17.00 WIB', '2026-12-07 06:49:24'),
(15, 2, 'Hutan Kota Sungailiat', 'Destinasi wisata Hutan Kota Sungailiat di wilayah Sungailiat, Kabupaten Bangka.', 'Kecamatan Sungailiat, Kabupaten Bangka, Kepulauan Bangka Belitung', -1.8557500, 106.1176110, 0xe6100000010100000097a949f086875a40fed478e926b1fdbf, 10000.00, 'Belum terverifikasi', '2026-12-07 06:49:24'),
(16, 6, 'Taman Kota Sungailiat', 'Destinasi wisata Taman Kota Sungailiat di wilayah Sungailiat, Kabupaten Bangka.', 'Kecamatan Sungailiat, Kabupaten Bangka, Kepulauan Bangka Belitung', -1.8557500, 106.1176110, 0xe6100000010100000097a949f086875a40fed478e926b1fdbf, 10000.00, 'Belum terverifikasi', '2026-12-07 06:49:24'),
(17, 6, 'Taman Bunga Celosia', 'Destinasi wisata Taman Bunga Celosia di wilayah Sungailiat, Kabupaten Bangka.', 'Kecamatan Sungailiat, Kabupaten Bangka, Kepulauan Bangka Belitung', -1.8557500, 106.1176110, 0xe6100000010100000097a949f086875a40fed478e926b1fdbf, 10000.00, 'Setiap hari, 08.00-18.00 WIB', '2026-12-07 06:49:24'),
(18, 6, 'Telaga Emas Bersinar', 'Destinasi wisata Telaga Emas Bersinar di wilayah Sungailiat, Kabupaten Bangka.', 'Kecamatan Sungailiat, Kabupaten Bangka, Kepulauan Bangka Belitung', -1.8557500, 106.1176110, 0xe6100000010100000097a949f086875a40fed478e926b1fdbf, 10000.00, 'Setiap hari, 06.00-23.00 WIB', '2026-12-07 06:49:24'),
(19, 1, 'Pantai Batu Ketak', 'Destinasi wisata Pantai Batu Ketak di wilayah Sungailiat, Kabupaten Bangka.', 'Kecamatan Sungailiat, Kabupaten Bangka, Kepulauan Bangka Belitung', -1.8557500, 106.1176110, 0xe6100000010100000097a949f086875a40fed478e926b1fdbf, 5000.00, 'Setiap hari, 24 jam', '2026-12-07 06:49:24'),
(20, 6, 'Natak Kampong', 'Destinasi wisata Natak Kampong di wilayah Sungailiat, Kabupaten Bangka.', 'Kecamatan Sungailiat, Kabupaten Bangka, Kepulauan Bangka Belitung', -1.8557500, 106.1176110, 0xe6100000010100000097a949f086875a40fed478e926b1fdbf, 10000.00, 'Belum terverifikasi', '2026-12-07 06:49:24'),
(21, 4, 'Gedung Juang Sungailiat', 'Destinasi wisata Gedung Juang Sungailiat di wilayah Sungailiat, Kabupaten Bangka.', 'Kecamatan Sungailiat, Kabupaten Bangka, Kepulauan Bangka Belitung', -1.8557500, 106.1176110, 0xe6100000010100000097a949f086875a40fed478e926b1fdbf, 10000.00, 'Belum terverifikasi', '2026-12-07 06:49:24'),
(22, 3, 'Taman Bintang Samudra', 'Destinasi wisata Taman Bintang Samudra di wilayah Sungailiat, Kabupaten Bangka.', 'Kecamatan Sungailiat, Kabupaten Bangka, Kepulauan Bangka Belitung', -1.8557500, 106.1176110, 0xe6100000010100000097a949f086875a40fed478e926b1fdbf, 10000.00, 'Belum terverifikasi', '2026-12-07 06:49:24'),
(23, 1, 'Pantai Tikus', 'Destinasi wisata Pantai Tikus di wilayah Sungailiat, Kabupaten Bangka.', 'Kecamatan Sungailiat, Kabupaten Bangka, Kepulauan Bangka Belitung', -1.8557500, 106.1176110, 0xe6100000010100000097a949f086875a40fed478e926b1fdbf, 10000.00, 'Setiap hari, 24 jam', '2026-12-07 06:49:24');

-- --------------------------------------------------------

--
-- Table structure for table `fasilitas`
--

CREATE TABLE `fasilitas` (
  `fasilitas_id` int NOT NULL,
  `nama_fasilitas` varchar(100) NOT NULL,
  `keterangan` text
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `fasilitas`
--

INSERT INTO `fasilitas` (`fasilitas_id`, `nama_fasilitas`, `keterangan`) VALUES
(1, 'Area Parkir', NULL),
(2, 'Toilet Umum', NULL),
(3, 'Mushola', NULL),
(4, 'Warung Makan', NULL),
(5, 'Gazebo', NULL),
(6, 'Tempat Sampah', NULL),
(7, 'Penginapan', NULL),
(8, 'Pengelola Wisata', NULL),
(9, 'Spot Foto', NULL),
(10, 'Tempat Bilas', NULL),
(11, 'Ruang Ganti', NULL),
(12, 'Gazebo Pantai', NULL),
(13, 'Pusat Informasi', NULL),
(14, 'Area Bermain Anak', NULL),
(15, 'Pos Keamanan', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `galeri_wisata`
--

CREATE TABLE `galeri_wisata` (
  `galeri_id` int NOT NULL,
  `wisata_id` int NOT NULL,
  `nama_file` varchar(255) NOT NULL,
  `keterangan` text
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `galeri_wisata`
--

INSERT INTO `galeri_wisata` (`galeri_id`, `wisata_id`, `nama_file`, `keterangan`) VALUES
(1, 1, 'pantai-parai-tenggiri.jpg', 'Foto kawasan wisata Pantai Parai Tenggiri'),
(2, 2, 'pantai-matras.jpg', 'Foto kawasan wisata Pantai Matras'),
(3, 3, 'pantai-tongaci.jpg', 'Foto kawasan wisata Pantai Tongaci'),
(4, 4, 'pantai-tikus-emas.jpg', 'Foto kawasan wisata Pantai Tikus Emas'),
(5, 5, 'pantai-rambak.jpg', 'Foto kawasan wisata Pantai Rambak'),
(6, 6, 'pantai-teluk-uber.jpg', 'Foto kawasan wisata Pantai Teluk Uber'),
(7, 7, 'pantai-rebo.jpg', 'Foto kawasan wisata Pantai Rebo'),
(8, 8, 'pantai-batu-bedaun.jpg', 'Foto kawasan wisata Pantai Batu Bedaun'),
(9, 9, 'pantai-mang-kalok.jpg', 'Foto kawasan wisata Pantai Mang Kalok'),
(10, 10, 'pantai-takari.jpg', 'Foto kawasan wisata Pantai Takari'),
(11, 11, 'pantai-tanjung-pesona.jpg', 'Foto kawasan wisata Pantai Tanjung Pesona'),
(12, 12, 'puri-tri-agung.jpg', 'Foto kawasan wisata Puri Tri Agung'),
(13, 13, 'bukit-mahayana.jpg', 'Foto kawasan wisata Bukit Mahayana'),
(14, 14, 'bn-zoo-sungailiat.jpg', 'Foto kawasan wisata BN Zoo Sungailiat'),
(15, 15, 'hutan-kota-sungailiat.jpg', 'Foto kawasan Hutan Kota Sungailiat'),
(16, 16, 'taman-kota-sungailiat.jpg', 'Foto Taman Kota Sungailiat'),
(17, 17, 'taman-bunga-celosia.jpg', 'Foto Taman Bunga Celosia'),
(18, 18, 'telaga-emas-bersinar.jpg', 'Foto Telaga Emas Bersinar'),
(19, 19, 'pantai-batu-ketak.jpg', 'Foto Pantai Batu Ketak'),
(20, 20, 'natak-kampong.jpg', 'Foto Natak Kampong'),
(21, 21, 'gedung-juang-sungailiat.jpg', 'Foto Gedung Juang Sungailiat'),
(22, 22, 'taman-bintang-samudra.jpg', 'Foto Taman Bintang Samudra'),
(23, 23, 'pantai-tikus.jpg', 'Foto Pantai Tikus');

-- --------------------------------------------------------

--
-- Table structure for table `kategori_wisata`
--

CREATE TABLE `kategori_wisata` (
  `kategori_id` int NOT NULL,
  `nama_kategori` varchar(100) NOT NULL,
  `deskripsi` text
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `kategori_wisata`
--

INSERT INTO `kategori_wisata` (`kategori_id`, `nama_kategori`, `deskripsi`) VALUES
(1, 'Wisata Pantai', 'Destinasi wisata berupa pantai dan pesisir'),
(2, 'Wisata Alam', 'Destinasi wisata yang memiliki daya tarik alam'),
(3, 'Wisata Religi', 'Destinasi wisata yang memiliki nilai religi'),
(4, 'Wisata Sejarah', 'Destinasi wisata yang memiliki nilai sejarah'),
(5, 'Wisata Edukasi', 'Destinasi wisata untuk kegiatan edukasi'),
(6, 'Wisata Buatan', 'Destinasi wisata yang dibangun atau dikembangkan manusia'),
(7, 'Wisata Kuliner', 'Destinasi wisata kuliner');

-- --------------------------------------------------------

--
-- Table structure for table `ulasan`
--

CREATE TABLE `ulasan` (
  `ulasan_id` int NOT NULL,
  `wisata_id` int NOT NULL,
  `nama_pengunjung` varchar(100) NOT NULL,
  `rating` int NOT NULL,
  `komentar` text,
  `tanggal_ulasan` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ;

--
-- Dumping data for table `ulasan`
--

INSERT INTO `ulasan` (`ulasan_id`, `wisata_id`, `nama_pengunjung`, `rating`, `komentar`, `tanggal_ulasan`) VALUES
(1, 1, 'Pengunjung 01', 5, 'Pemandangan pantai sangat indah dan menarik untuk dikunjungi.', '2026-12-07 06:59:42'),
(2, 2, 'Pengunjung 02', 5, 'Pantai memiliki pasir putih dan suasana yang nyaman.', '2026-12-07 06:59:42'),
(3, 3, 'Pengunjung 03', 4, 'Tempat wisata menarik untuk berlibur bersama keluarga.', '2026-12-07 06:59:42'),
(4, 4, 'Pengunjung 04', 5, 'Pemandangan laut dan spot foto sangat menarik.', '2026-12-07 06:59:42'),
(5, 5, 'Pengunjung 05', 4, 'Pantainya indah dan cocok untuk bersantai.', '2026-12-07 06:59:42'),
(6, 6, 'Pengunjung 06', 4, 'Suasana pantai cukup nyaman untuk dikunjungi.', '2026-12-07 06:59:42'),
(7, 7, 'Pengunjung 07', 4, 'Pemandangan alam pesisir cukup menarik.', '2026-12-07 06:59:42'),
(8, 8, 'Pengunjung 08', 5, 'Batu granit di sekitar pantai menjadi daya tarik tersendiri.', '2026-12-07 06:59:42'),
(9, 9, 'Pengunjung 09', 4, 'Tempat menarik untuk menikmati suasana pantai.', '2026-12-07 06:59:42'),
(10, 10, 'Pengunjung 10', 4, 'Pantai memiliki pemandangan laut yang menarik.', '2026-12-07 06:59:42'),
(11, 11, 'Pengunjung 11', 5, 'Pemandangan laut sangat bagus dan cocok untuk berlibur.', '2026-12-07 06:59:42'),
(12, 12, 'Pengunjung 12', 5, 'Bangunan memiliki arsitektur yang menarik dan indah.', '2026-12-07 06:59:42'),
(13, 13, 'Pengunjung 13', 4, 'Tempat menarik untuk menikmati suasana alam.', '2026-12-07 06:59:42'),
(14, 14, 'Pengunjung 14', 4, 'Tempat wisata edukasi yang menarik untuk keluarga.', '2026-12-07 06:59:42'),
(15, 15, 'Pengunjung 15', 4, 'Suasana lingkungan terasa asri dan nyaman.', '2026-12-07 06:59:42'),
(16, 16, 'Pengunjung 16', 4, 'Tempat yang cocok untuk bersantai.', '2026-12-07 06:59:42'),
(17, 17, 'Pengunjung 17', 5, 'Pemandangan bunga menarik untuk berfoto.', '2026-12-07 06:59:42'),
(18, 18, 'Pengunjung 18', 4, 'Tempat wisata yang menarik untuk dikunjungi.', '2026-12-07 06:59:42'),
(19, 19, 'Pengunjung 19', 4, 'Suasana pantai cukup menarik untuk rekreasi.', '2026-12-07 06:59:42'),
(20, 20, 'Pengunjung 20', 4, 'Tempat menarik untuk mengenal suasana lokal.', '2026-12-07 06:59:42'),
(21, 21, 'Pengunjung 21', 5, 'Tempat yang memiliki nilai sejarah dan edukasi.', '2026-12-07 06:59:42'),
(22, 22, 'Pengunjung 22', 4, 'Tempat menarik untuk dikunjungi.', '2026-12-07 06:59:42'),
(23, 23, 'Pengunjung 23', 5, 'Pemandangan pantai sangat indah.', '2026-12-07 06:59:42');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `user_id` int NOT NULL,
  `nama` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('ADMIN','PENGUNJUNG') DEFAULT 'PENGUNJUNG',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`user_id`, `nama`, `email`, `password`, `role`, `created_at`) VALUES
(1, 'Administrator', 'admin@wisatasungailiat.com', '$2b$10$HRDYKf7xcKmu/Ecg3s4h9uIt5af0ZITklk.juOcfaOUplmlBJYN1q', 'ADMIN', '2026-12-07 07:01:42'),
(2, 'Pengunjung Demo', 'pengunjung@gmail.com', '$2b$10$HRDYKf7xcKmu/Ecg3s4h9uIt5af0ZITklk.juOcfaOUplmlBJYN1q', 'PENGUNJUNG', '2026-12-07 07:01:42'),
(3, 'Alif', 'alif123@gmail.com', '$2b$10$Ip5uOoQlVDV37aqGdXujZus1Cc5XrtbMzXTEJcN7lGC.VQU.UB.u2', 'PENGUNJUNG', '2026-12-07 08:29:10');

-- --------------------------------------------------------

--
-- Table structure for table `wisata_fasilitas`
--

CREATE TABLE `wisata_fasilitas` (
  `id` int NOT NULL,
  `wisata_id` int NOT NULL,
  `fasilitas_id` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `wisata_fasilitas`
--

INSERT INTO `wisata_fasilitas` (`id`, `wisata_id`, `fasilitas_id`) VALUES
(2, 1, 1),
(1, 1, 7),
(5, 2, 1),
(4, 2, 2),
(3, 2, 4),
(7, 3, 1),
(6, 3, 9),
(9, 4, 1),
(8, 4, 9),
(11, 5, 1),
(10, 5, 2);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `daftar_wisata_import`
--
ALTER TABLE `daftar_wisata_import`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `destinasi_wisata`
--
ALTER TABLE `destinasi_wisata`
  ADD PRIMARY KEY (`wisata_id`),
  ADD KEY `fk_destinasi_kategori` (`kategori_id`),
  ADD SPATIAL KEY `idx_lokasi` (`lokasi`);

--
-- Indexes for table `fasilitas`
--
ALTER TABLE `fasilitas`
  ADD PRIMARY KEY (`fasilitas_id`);

--
-- Indexes for table `galeri_wisata`
--
ALTER TABLE `galeri_wisata`
  ADD PRIMARY KEY (`galeri_id`),
  ADD KEY `fk_galeri_wisata` (`wisata_id`);

--
-- Indexes for table `kategori_wisata`
--
ALTER TABLE `kategori_wisata`
  ADD PRIMARY KEY (`kategori_id`);

--
-- Indexes for table `ulasan`
--
ALTER TABLE `ulasan`
  ADD PRIMARY KEY (`ulasan_id`),
  ADD KEY `fk_ulasan_wisata` (`wisata_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`user_id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `wisata_fasilitas`
--
ALTER TABLE `wisata_fasilitas`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_wisata_fasilitas` (`wisata_id`,`fasilitas_id`),
  ADD KEY `fk_wf_fasilitas` (`fasilitas_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `daftar_wisata_import`
--
ALTER TABLE `daftar_wisata_import`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=24;

--
-- AUTO_INCREMENT for table `destinasi_wisata`
--
ALTER TABLE `destinasi_wisata`
  MODIFY `wisata_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=32;

--
-- AUTO_INCREMENT for table `fasilitas`
--
ALTER TABLE `fasilitas`
  MODIFY `fasilitas_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `galeri_wisata`
--
ALTER TABLE `galeri_wisata`
  MODIFY `galeri_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=32;

--
-- AUTO_INCREMENT for table `kategori_wisata`
--
ALTER TABLE `kategori_wisata`
  MODIFY `kategori_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `ulasan`
--
ALTER TABLE `ulasan`
  MODIFY `ulasan_id` int NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `user_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `wisata_fasilitas`
--
ALTER TABLE `wisata_fasilitas`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `destinasi_wisata`
--
ALTER TABLE `destinasi_wisata`
  ADD CONSTRAINT `fk_destinasi_kategori` FOREIGN KEY (`kategori_id`) REFERENCES `kategori_wisata` (`kategori_id`) ON DELETE RESTRICT ON UPDATE CASCADE;

--
-- Constraints for table `galeri_wisata`
--
ALTER TABLE `galeri_wisata`
  ADD CONSTRAINT `fk_galeri_wisata` FOREIGN KEY (`wisata_id`) REFERENCES `destinasi_wisata` (`wisata_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `ulasan`
--
ALTER TABLE `ulasan`
  ADD CONSTRAINT `fk_ulasan_wisata` FOREIGN KEY (`wisata_id`) REFERENCES `destinasi_wisata` (`wisata_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `wisata_fasilitas`
--
ALTER TABLE `wisata_fasilitas`
  ADD CONSTRAINT `fk_wf_fasilitas` FOREIGN KEY (`fasilitas_id`) REFERENCES `fasilitas` (`fasilitas_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_wf_wisata` FOREIGN KEY (`wisata_id`) REFERENCES `destinasi_wisata` (`wisata_id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
