# Penyimpanan Data di MB Snack (Tanpa Database)

Website MB Snack menggunakan **localStorage browser** untuk menyimpan data tambahan dan voting. Ini artinya data tersimpan di perangkat pengguna (browser) dan tidak hilang saat refresh halaman, tapi tidak otomatis sinkron antar perangkat atau server.

---

## 1. Data Menu Tambahan (Admin)

- **Key:** `mb_menu_additions`
- **Tipe:** Array of Objects
- **Struktur tiap objek:**
  ```json
  {
    "name": "Nama Menu",
    "description": "Deskripsi singkat",
    "price": 5000,
    "image": "data:image/... (base64)"
  }
  ```

- **Cara kerja:**
  - Admin menambah menu via `admin.html` → gambar dibaca sebagai DataURL (base64) → disimpan di localStorage.
  - Saat load Home/Pre-Order/Polling, script gabungkan:
    - Seed dari `data/menu.json` (statik, sama untuk semua pengguna)
    - Tambahan dari localStorage (hanya di browser ini)
  - **Reset:** Hapus storage browser → semua tambahan hilang.

---

## 2. Polling (Vote Menu)

- **Key Count:** `mb_poll_counts`
- **Tipe:** Object `{ "Nama Menu": jumlah_vote, ... }`
- **Key Flag:** `mb_poll_voted` (menyimpan nama menu yang sudah dipilih di browser ini)

- **Cara kerja:**
  - Saat user vote, script tambah count di `mb_poll_counts`.
  - Simpan nama menu yang dipilih di `mb_poll_voted`.
  - Saat load, script cek `mb_poll_voted` → jika ada, tombol vote dinonaktifkan.
  - Hasil polling ditampilkan dari `mb_poll_counts`.

---

## 3. Kapan Data Hilang?

- **Clear browser data / Clear storage** → semua key localStorage hilang.
- **Private/Incognito mode** → data hilang saat sesi ditutup.
- **Berbeda browser/device** → tidak saling sinkron.

---

## 4. Kelebihan & Keterbatasan

### Kelebihan
- Tidak perlu setup database/backend.
- Sangat cepat, offline-first.
- Cocok untuk prototipe atau toko kecil.

### Keterbatasan
- Data hanya di satu perangkat/browser.
- Tidak ada backup otomatis.
- Jika banyak admin atau perangkat, tidak sinkron.

---

## 5. Opsi Migrasi (Jika Perlu)

Jika nanti mau multi-device atau backup, Anda bisa:
- Export/import JSON dari localStorage ke file (manual).
- Tambah backend sederhana (Firebase, Supabase, atau API POST ke server).
- Gunakan IndexedDB untuk kapasitas lebih besar.

---

## 6. Debug/Inspect

- Buka DevTools → Application → Local Storage → `file://` atau domain Anda.
- Lihat key `mb_menu_additions`, `mb_poll_counts`, `mb_poll_voted`.
- Bisa hapus manual dari sana untuk reset.

---

**Kesimpulan:** Saat ini, semua data tambahan dan voting hidup di browser pengguna. Untuk penggunaan harian oleh admin di satu laptop, ini sudah cukup. Jika perlu multi-device atau backup, bisa ditambahkan backend nanti.