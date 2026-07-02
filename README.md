# Aplikasi Data Mahasiswa - UAS Teknologi Web

Aplikasi pengolahan data mahasiswa berbasis Full-Stack menggunakan arsitektur REST API.

## Alur Kerja Sistem
1. **Frontend**: Menggunakan HTML, CSS, dan JavaScript vanilla untuk berinteraksi dengan pengguna. Berkomunikasi dengan backend menggunakan API `fetch`.
2. **Backend**: Menggunakan Node.js dengan framework Express.js untuk menangani routing REST API (GET, POST, PUT, DELETE).
3. **Database**: Menggunakan SQLite yang terintegrasi secara lokal di backend untuk menyimpan data mahasiswa secara permanen.
4. **Integrasi API Publik**: Menggunakan API eksternal `https://api.quotable.io/random` di sisi backend untuk mengambil quote motivasi secara otomatis ketika mahasiswa baru mendaftar via tombol khusus.

## Daftar Endpoint REST API
- `GET /api/mahasiswa` - Mengambil seluruh data mahasiswa.
- `POST /api/mahasiswa` - Menambahkan data mahasiswa secara manual.
- `POST /api/mahasiswa/random-quote` - Menambahkan data mahasiswa dengan integrasi API publik.
- `PUT /api/mahasiswa/:id` - Memperbarui data mahasiswa berdasarkan ID.
- `DELETE /api/mahasiswa/:id` - Menghapus data mahasiswa berdasarkan ID.

## Struktur Tabel Database (SQLite)
Tabel: `mahasiswa`
- `id` : INTEGER (Primary Key, Autoincrement)
- `nim` : TEXT (Unique)
- `nama` : TEXT
- `jurusan` : TEXT
- `quote` : TEXT

## Tautan Demonstrasi
- Link Youtube: [MASUKKAN_LINK_YOUTUBE_ANDA_DISINI]
