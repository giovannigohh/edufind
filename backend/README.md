# EduFind Backend (XAMPP: Apache + PHP + MySQL)

Hanya PHP, SQL, HTML, CSS, dan JavaScript murni. Tanpa framework atau library luar.

## Struktur
```
edufind/
├── frontend/            index.html, style.css, script.js, images/
└── backend/
    ├── api/             schools.php (publik), auth.php, admin_schools.php
    ├── admin/           panel admin (index.html, css/, js/)
    ├── config/          config.php (kredensial DB)
    ├── includes/        bootstrap.php (helper bersama)
    ├── database/        edufind.sql (skema + 22 sekolah)
    └── setup.php        membuat akun admin awal
```

## Cara menjalankan
1. Salin folder `edufind` ke `C:\xampp\htdocs\`.
2. Jalankan **Apache** dan **MySQL** di XAMPP Control Panel.
3. Buka `http://localhost/phpmyadmin` > Import > pilih `backend/database/edufind.sql`.
4. Buka `http://localhost/edufind/backend/setup.php` sekali untuk membuat admin (`admin` / `admin123`), lalu hapus `setup.php`.
5. Frontend: `http://localhost/edufind/frontend/`
6. Panel admin: `http://localhost/edufind/backend/admin/`

Jika kredensial MySQL berbeda dari default XAMPP, ubah `backend/config/config.php`.

## API
| Metode | URL | Keterangan |
|---|---|---|
| GET | `api/schools.php` | Semua sekolah `{"data":[...]}` |
| GET | `api/schools.php?id=MDN-SD-001` | Satu sekolah |
| POST | `api/auth.php?action=login` | `{username, password}` |
| POST | `api/auth.php?action=logout` | Keluar |
| POST / PUT / DELETE | `api/admin_schools.php[?id=]` | CRUD sekolah (wajib login, body JSON) |

Frontend (`frontend/script.js`) memakai `USE_BACKEND_API = true`. Jika API tidak bisa dijangkau
(misalnya halaman dibuka lewat `file://`), frontend otomatis memakai data bawaan di script.js.
Favorit tetap disimpan di localStorage browser, seperti sebelumnya.

## Keamanan
Query memakai prepared statement, password di-hash (`password_hash`), sesi httponly + SameSite,
request tulis wajib `Content-Type: application/json`, dan folder `config/`, `includes/`, `database/`
diblokir lewat `.htaccess`. Ganti password admin default sebelum dipakai publik.
