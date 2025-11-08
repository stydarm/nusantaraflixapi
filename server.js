/**
 * FILE: server.js
 * PROJECT: Nusantara Flix API
 * DESC: Endpoint PUT untuk memperbarui data media (film/series) di database MySQL
 */

const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const port = 3000;

// ===============================
// Middleware
// ===============================
app.use(cors());
app.use(express.json());

// ===============================
// Koneksi ke Database MySQL
// ===============================
const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '', // ubah jika MySQL kamu pakai password
    database: 'nusantara_flix'
}).promise();

// ===============================
// Tes koneksi
// ===============================
app.get('/', (req, res) => {
    res.send('✅ Nusantara Flix API berjalan dengan baik 🚀');
});

// ===============================
// ENDPOINT: UPDATE DATA MEDIA
// ===============================
app.put('/media/:id_media', async (req, res) => {
    const id_media = req.params.id_media;
    const { judul, tahun_rilis, genre } = req.body;

    // Validasi input
    if (!judul || !tahun_rilis || !genre) {
        return res.status(400).json({
            message: 'Data tidak lengkap. Pastikan judul, tahun_rilis, dan genre diisi.'
        });
    }

    try {
        const sql = 'UPDATE media SET judul = ?, tahun_rilis = ?, genre = ? WHERE id_media = ?';
        const [result] = await db.query(sql, [judul, tahun_rilis, genre, id_media]);

        if (result.affectedRows > 0) {
            res.status(200).json({
                message: 'Data media berhasil diperbarui.',
                data: { id_media, judul, tahun_rilis, genre }
            });
        } else {
            res.status(404).json({ message: 'Media tidak ditemukan.' });
        }
    } catch (error) {
        console.error('Kesalahan server:', error);
        res.status(500).json({ message: 'Terjadi kesalahan pada server.' });
    }
});

// ===============================
// Jalankan Server
// ===============================
app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});
