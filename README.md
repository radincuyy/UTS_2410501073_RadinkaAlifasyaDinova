## Resep Makanan Nusantara

Aplikasi web fullstack untuk mengelola koleksi resep masakan tradisional Indonesia.  
Dibangun dengan **Vue.js 3** (frontend) dan **Express.js** (backend) dengan database **MySQL**.

## Tech Stack

| Layer    | Teknologi                       |
| -------- | ------------------------------- |
| Frontend | Vue.js 3, Tailwind CSS v4, Vite |
| Backend  | Express.js, Node.js             |
| Database | MySQL                           |
| Font     | Space Grotesk (Google Fonts)    |

## Struktur Proyek

```
UTS_WEB/
├── frontend/               # Vue.js 3 SPA
│   └── src/
│       ├── assets/styles/  # Design system
│       ├── components/     # UI components (9 komponen)
│       ├── views/          # Page views (3 halaman)
│       ├── stores/         # State management (reactive composables)
│       ├── services/       # API layer (fetch wrapper)
│       └── router/         # Client-side routing
├── backend/                # Express.js REST API
│   ├── config/             # Database connection pool
│   ├── controllers/        # Business logic
│   ├── routes/             # API route definitions
│   ├── middlewares/        # Validation & error handling
│   └── seed/               # Database seeding script
```

## Cara Menjalankan

### 1. Setup Database

Pastikan MySQL sudah berjalan, lalu buat database:

```sql
CREATE DATABASE resep_nusantara;
```

### 2. Konfigurasi Environment

Buat file `.env` di folder `backend/`:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=resep_nusantara
DB_PORT=3306
PORT=3000
```

### 3. Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 4. Seed Database

```bash
cd backend
node seed/seedData.js
```

### 5. Jalankan Aplikasi

```bash
# Terminal 1 — Backend (port 3000)
cd backend
node server.js

# Terminal 2 — Frontend (port 5173)
cd frontend
npm run dev
```

Buka browser di `http://localhost:5173`

## API Endpoints

| Method   | Endpoint                       | Deskripsi                          |
| -------- | ------------------------------ | ---------------------------------- |
| `GET`    | `/api/resepUMKM`               | Daftar resep (pagination & filter) |
| `GET`    | `/api/resepUMKM/:id`           | Detail resep + bahan + langkah     |
| `POST`   | `/api/resepUMKM`               | Tambah resep baru                  |
| `PUT`    | `/api/resepUMKM/:id`           | Update resep                       |
| `DELETE` | `/api/resepUMKM/:id`           | Hapus resep                        |
| `GET`    | `/api/resepUMKM/kategori/list` | Daftar kategori                    |

## Screenshot

### Homepage

![Homepage](screenshots/homepage.png)

Menampilkan daftar resep dengan thumbnail, filter kategori/kesulitan, dan pagination.

### Detail Resep

![Detail Resep](screenshots/detail.png)

Hero image full-width, informasi resep, accordion bahan & langkah.

### Tambah Resep

![Tambah Resep](screenshots/tambah.png)

Form modal dengan validasi real-time, image preview, dan dynamic fields.
