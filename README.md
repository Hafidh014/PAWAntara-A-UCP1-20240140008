# Toko Sembako Ariesta — Website & REST API

Proyek UCP1 Pemrograman Aplikasi Web (PAW) — website toko sembako dengan fitur
Tanya AI (dummy). Dibangun dengan Node.js + Express.js + EJS.

> **Nama:** _(isi nama kamu)_
> **NIM:** _(isi NIM kamu)_
> **Kelas:** _(isi kelas kamu)_

## Deskripsi Singkat

Toko Sembako Ariesta butuh website supaya pelanggan bisa cek stok & harga
produk sembako kapan saja, dan bisa langsung tanya hal-hal umum (jam buka,
ongkir, cara bayar) lewat fitur **Tanya AI** — tanpa harus menunggu balasan
WhatsApp manual. Pemilik toko juga akan punya dashboard admin (Sprint 2)
untuk mengubah stok/harga sendiri tanpa bantuan programmer.

Status saat ini: **Sprint 1 selesai** (fondasi halaman, styling responsif,
server Express dasar, data produk dummy, dan endpoint baca `GET /api/products`).
Sprint 2 (REST API CRUD penuh, login/auth, dan logika Tanya AI) menyusul.

## Cara Menjalankan Secara Lokal

```bash
npm install
npm run dev     # menjalankan server via nodemon (auto-restart saat kode berubah)
# atau
npm start        # menjalankan server biasa
```

Server berjalan di **http://localhost:3000**.

## Struktur Folder

```
├── app.js                  # entry point Express
├── middleware/
│   └── requestLogger.js    # middleware custom: log method + endpoint + waktu
├── routes/
│   ├── pages.js            # route halaman (server-rendered EJS)
│   └── api.js               # route REST API
├── data/
│   └── products.js         # data produk dummy (array of object)
├── views/
│   ├── beranda.ejs
│   ├── produk.ejs
│   ├── produk-detail.ejs
│   ├── tanya-ai.ejs
│   ├── 404.ejs
│   └── partials/
│       ├── head.ejs
│       ├── navbar.ejs
│       └── footer.ejs
└── public/
    ├── css/style.css
    └── js/main.js
```

## Halaman

| Route | Deskripsi |
|---|---|
| `GET /` | Beranda — hero section + 3 produk pilihan |
| `GET /produk` | Daftar semua produk (grid), bisa disaring lewat query string |
| `GET /produk?kategori=beras` | Filter produk berdasarkan kategori |
| `GET /produk?search=gula` | Cari produk berdasarkan nama |
| `GET /produk/:id` | Detail 1 produk berdasarkan ID; menampilkan pesan wajar kalau ID tidak ditemukan |
| `GET /tanya-ai` | Tampilan chat Tanya AI (logika balasan aktif di Sprint 2) |

## Endpoint REST API

| Method | Endpoint | Deskripsi | Akses | Contoh Response |
|---|---|---|---|---|
| GET | `/api/products` | Ambil seluruh data produk | Publik | `{ "status": "success", "message": "...", "data": [...] }` |
| GET | `/api/products/:id` | Ambil satu produk berdasarkan ID | Publik | `{ "status": "success", "data": {...} }` atau `404` kalau tidak ada |

Endpoint mutasi (`POST` / `PUT` / `DELETE` produk), `POST /api/login`,
`POST /api/logout`, dan `POST /api/chat` akan ditambahkan di **Sprint 2**
sesuai kontrak API di PRD Bagian 7.

## Penjelasan Tampilan (UI)

Desain mengangkat suasana **warung/pasar tradisional**: latar warna kraft
hangat, aksen merah cabai untuk harga/CTA, hijau daun untuk status stok, dan
kuning kunyit untuk badge. Kartu produk didesain menyerupai **price tag
gantung** (ada "lubang" di atas dan garis potong putus-putus) sebagai elemen
visual khas halaman ini. Font display **Fraunces** dipakai untuk judul agar
terasa seperti tulisan papan nama toko, dipadukan dengan **Plus Jakarta
Sans** untuk teks isi. Layout dibangun dengan Tailwind CDN (Flexbox &
CSS Grid) dan responsif ke 2 breakpoint (mobile & desktop), termasuk menu
hamburger fungsional di layar mobile.

## Teknologi

- Node.js + Express.js
- EJS (view engine) + partials
- Tailwind CDN (styling)
- Vanilla JavaScript (hamburger menu, interaksi form)

## Catatan

Fitur Tanya AI **tidak** memanggil API AI pihak ketiga (OpenAI/Anthropic/
Gemini/dsb) — sesuai ketentuan tugas, balasannya akan berupa logika dummy
(keyword matching) yang berjalan di backend Express, dikerjakan di Sprint 2.
