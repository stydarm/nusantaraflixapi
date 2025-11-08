# 🎬 Nusantara Flix API

API sederhana untuk mengelola data media (film dan series) dari platform streaming lokal **Nusantara Flix**.

## ⚙️ Teknologi
- Node.js
- Express.js
- MySQL
- CORS

## 🗄️ Struktur Database
Database: `nusantara_flix`
Tabel: `media`

```sql
CREATE DATABASE IF NOT EXISTS nusantara_flix;
USE nusantara_flix;

CREATE TABLE IF NOT EXISTS media (
    id_media INT AUTO_INCREMENT PRIMARY KEY,
    judul VARCHAR(255) NOT NULL,
    tahun_rilis YEAR NOT NULL,
    genre VARCHAR(100) NOT NULL
);

INSERT INTO media (judul, tahun_rilis, genre) VALUES
('Langit Senja', 2020, 'Drama'),
('Petualangan Aruna', 2021, 'Petualangan'),
('Cyber Jakarta', 2023, 'Sci-Fi');
```

## 🚀 Jalankan Aplikasi
```bash
npm install
npm start
```

Server berjalan di:
👉 http://localhost:3000

## 🔧 Endpoint
### PUT /media/:id_media
**Fungsi:** Memperbarui data media berdasarkan ID

**Contoh Body (JSON):**
```json
{
  "judul": "Langit Senja Nusantara",
  "tahun_rilis": 2022,
  "genre": "Drama"
}
```

**Respons sukses:**
```json
{
  "message": "Data media berhasil diperbarui.",
  "data": {
    "id_media": "1",
    "judul": "Langit Senja Nusantara",
    "tahun_rilis": 2022,
    "genre": "Drama"
  }
}
```