# Tes Ozzy - Task Manager System

Sistem manajemen tugas (Task Manager) sederhana yang dibangun dengan stack modern: Laravel sebagai API backend dan React (Vite) untuk frontend. Project ini mencakup fitur CRUD dasar, bulk management, dan filtering status.

## Fitur Utama
- Tambah, Edit, dan Hapus tugas.
- Status tugas: Pending dan Done.
- **Bulk Action**: Hapus banyak tugas sekaligus atau ubah status sekaligus.
- Real-time updates tanpa reload halaman (menggunakan React state & Axios).
- Notifikasi interaktif dengan SweetAlert2.

## Teknologi yang Digunakan
- **Backend**: Laravel 11 (API Only)
- **Frontend**: React + Vite
- **Styling**: Bootstrap 5
- **Database**: MySQL / SQLite (sesuai config .env)

---

## Cara Instalasi

### 1. Setup Backend
Masuk ke direktori backend dan jalankan perintah berikut:

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
```

Sesuaikan pengaturan database di file `.env`. Setelah itu jalankan migrasi:
```bash
php artisan migrate
```

Jalankan server backend:
```bash
php artisan serve
```
Backend akan berjalan di: `http://127.0.0.1:8000`

### 2. Setup Frontend
Buka terminal baru, masuk ke direktori frontend:

```bash
cd frontend
npm install
```

Jalankan development server:
```bash
npm run dev
```
Frontend akan berjalan di: `http://localhost:5173`

---

## Struktur API
- `GET /api/tasks` - Mengambil semua daftar tugas.
- `POST /api/tasks` - Membuat tugas baru.
- `PUT /api/tasks/{id}` - Memperbarui data atau status tugas.
- `DELETE /api/tasks/{id}` - Menghapus satu tugas.
- `POST /api/tasks/bulk-delete` - Menghapus banyak tugas sekaligus.
- `POST /api/tasks/bulk-status` - Update status banyak tugas sekaligus.

## Catatan
Konfigurasi proxy sudah diatur di `vite.config.js` sehingga request frontend ke `/api/*` otomatis diteruskan ke backend Laravel.
