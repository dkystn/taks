# Backend API - Tes Ozzy

Bagian backend dari sistem Task Manager, dikembangkan menggunakan framework Laravel 11. Fokus utama dari repository ini adalah menyediakan endpoint API yang efisien untuk manajemen data tugas.

## Persyaratan Sistem
- PHP >= 8.2
- Composer
- Database (MySQL/PostgreSQL/SQLite)

## Langkah Instalasi

1. **Install Dependencies**
   ```bash
   composer install
   ```

2. **Environment Setup**
   Salin file environment dan atur koneksi database:
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

3. **Database Migration**
   ```bash
   php artisan migrate
   ```

4. **Running Server**
   ```bash
   php artisan serve
   ```

## Endpoint Dokumentasi
API ini menyediakan beberapa endpoint utama:

| Method | Endpoint | Deskripsi |
| --- | --- | --- |
| GET | `/api/tasks` | List semua tasks |
| POST | `/api/tasks` | Simpan task baru |
| PUT | `/api/tasks/{task}` | Update data task |
| DELETE | `/api/tasks/{task}` | Hapus task |
| POST | `/api/tasks/bulk-delete` | Hapus banyak task |
| POST | `/api/tasks/bulk-status` | Update status banyak task |

## Arsitektur
- **Model**: Menggunakan `Task.php` dengan fillable fields `title`, `description`, dan `status`.
- **Controller**: Logika bisnis dipusatkan di `TaskController.php`.
- **Validation**: Menggunakan validasi bawaan Laravel untuk memastikan data input sesuai standar.
