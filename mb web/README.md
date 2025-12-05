# MB Snack – Jajanan 5K setiap hari beda!

Website statis responsif bertema pastel colorful cute aesthetic untuk brand MB Snack.

## Fitur
- Home: banner + daftar "Menu Hari Ini" dari `data/menu.json` + tambahan dari Admin (localStorage)
- Pre-Order: form validasi + tombol Checkout via WhatsApp otomatis
- Admin: tambah menu (nama, deskripsi, harga, gambar) tersimpan di localStorage, langsung muncul di Home dan dropdown Pre-Order
- Polling: vote 1x per perangkat (localStorage), tampilkan total & persentase
- SEO + PWA (installable) + offline cache via Service Worker

## Struktur Folder
- `index.html`, `preorder.html`, `poll.html`, `admin.html`
- `assets/css/style.css`
- `assets/js/main.js`, `preorder.js`, `admin.js`, `poll.js`
- `assets/img/` (logo.svg, placeholder.svg, tambahkan ikon 192/512 untuk PWA jika tersedia)
- `data/menu.json`
- `manifest.json`, `sw.js`

## Jalankan Lokally
1. Buka folder ini dengan live server (VS Code Extension: Live Server) atau host statis apa pun.
2. Akses `http://localhost:5500/` (atau port server Anda).
3. PWA: Buka dari origin yang sama untuk mengaktifkan service worker (https atau localhost).

## Edit Menu
- Seed awal: edit `data/menu.json` (list objek `{ name, description, price, image }`).
- Tambahan harian: buka `admin.html`, isi form, submit. Tersimpan di `localStorage` (key `mb_menu_additions`).
- Reset tambahan: hapus data situs di pengaturan browser (Clear storage) untuk menghapus `localStorage`.

## Pre-Order WhatsApp
- Nomor default di `assets/js/preorder.js` (ganti `6281234567890` dengan nomor admin MB Snack).
- Format pesan: "Halo MB Snack, saya mau pesan *[menu]*. Nama: [nama]. Asal: [asal]. Serlok: [link]".

## Polling
- Pilihan mengikuti daftar menu (seed + tambahan admin).
- Hitung vote disimpan di `localStorage` (`mb_poll_counts`), dan penanda satu kali vote di `mb_poll_voted`.

## Deploy
- GitHub Pages / Netlify / Vercel: upload seluruh folder.
- Pastikan `start_url` dan `scope` di `manifest.json` sesuai root hosting Anda. Jika deploy di subfolder, ubah `start_url` menjadi `./index.html` dan `scope` menjadi `./`.

## SEO
- Title, description, OpenGraph dasar sudah di-setup di halaman.
- Tambahkan `og:image` nyata di `assets/img/og-cover.png` jika tersedia.

## Catatan
- Tambahkan `assets/img/icon-192.png` dan `assets/img/icon-512.png` untuk ikon PWA yang optimal.
- Gambar pada `data/menu.json` adalah contoh; ganti dengan gambar asli.
