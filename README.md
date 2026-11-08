# Codewars Streak Calendar

Sebuah aplikasi web statis untuk menampilkan visualisasi grafik kontribusi (*streak calendar*) aktivitas penyelesaian soal di **Codewars** selama 12 bulan terakhir. 

Aplikasi ini dibangun menggunakan **Vanilla JavaScript** (tanpa *framework*) untuk melatih dan memperdalam pemahaman fundamental *web development*, pemisahan modul (*clean code*), serta penanganan data berbasis API.

---

## 🚀 Fitur Utama (MVP)

*   **Pencarian Username**: Mendukung pengambilkan data riwayat kata berdasarkan username Codewars.
*   **Heatmap Kalender 12 Bulan**: Visualisasi tingkat keaktifan harian berbasis intensitas warna hijau (semakin tua warna, semakin banyak soal yang diselesaikan).
*   **Ringkasan Indikator**: Menampilkan total *kata* selesai, *current streak* (hari berturut-turut aktif), dan *longest streak* (streak terpanjang).
*   **Detail Soal Harian**: Klik atau *hover* pada kotak tanggal untuk melihat daftar *kata* dan bahasa pemrograman yang digunakan pada hari tersebut.
*   **Local Caching & Rate Limiting**: Meminimalisir pemanggilan API berulang dengan menyimpan hasil *fetch* di `localStorage` selama 1 jam.
*   **Handling Status UI**: Menyediakan tampilan *loading state* dan pesan *error* yang informatif jika akun tidak ditemukan atau data kosong.

---

## 🛠️ Tech Stack

*   **HTML5**: Struktur halaman semantik.
*   **CSS3**: Layouting dan styling UI tanpa *framework* CSS.
*   **JavaScript (ES6+)**: Fetch API (`async/await`), `localStorage`, Manipulasi DOM.

---

## 📁 Struktur Proyek

Struktur folder dibuat secara modular menerapkan prinsip *Single Responsibility* (satu file satu tugas):[cite: 3]

```text
├── css/
│   └── style.css      # Styling tampilan dasar, layout, dan tema warna heatmap
├── js/
│   ├── api.js         # Fetching data dan penanganan pagination API Codewars
│   ├── data.js        # Pengolahan data (grouping per tanggal & kalkulasi streak)
│   ├── calendar.js    # Render grid kalender dan pewarnaan kotak
│   ├── ui.js          # Manajemen interaksi UI (loading, error, tooltip, detail kata)
│   └── main.js        # Entry point yang menghubungkan alur API, data, dan UI
├── index.html         # Struktur dokumen utama HTML
└── README.md          # Dokumentasi proyek
```[cite: 3]

---

## ⚙️ Keputusan & Tantangan Teknis

Dalam proses pengembangannya, terdapat beberapa keputusan arsitektur dan penanganan *edge cases*:

1. **Konversi Zona Waktu (UTC ke WIB)**
   Properti `completedAt` dari API Codewars menggunakan standar UTC. Untuk memastikan hitungan *streak* akurat dengan waktu lokal pengguna (WIB / UTC+7), timestamp dikonversi terlebih dahulu ke tanggal lokal. Hal ini mencegah soal yang diselesaikan jam 05:00 WIB terbaca sebagai aktivitas hari sebelumnya.

2. **Handling Pagination API**
   Endpoint API Codewars mengembalikan data riwayat soal secara bertahap (*paginated*). Modul `api.js` melakukan *looping fetch* sampai halaman terakhir sebelum seluruh data digabungkan untuk diolah.

3. **Manajemen Rate Limit (`localStorage`)**
   Untuk menghindari *rate limit* dari server Codewars akibat *refresh* halaman yang berulang, data hasil *fetch* disimpan ke dalam `localStorage` beserta *timestamp*. Data baru akan di-fetch ulang hanya jika batas waktu simpan (1 jam) sudah kedaluwarsa.

4. **Ketersediaan CORS & Fallback Plan**
   Panggilan API dilakukan secara langsung via `fetch`. Jika terjadi kendala CORS dari sisi browser/server, disiapkan opsi *fallback* menggunakan mekanisme sinkronisasi file JSON statis via GitHub Actions.

5. **Penanganan Hari Tanpa Aktivitas**
   Tanggal yang tidak memiliki penyelesaian soal tetap dirender sebagai elemen kotak kosong (level 0) untuk mempertahankan struktur grid kalender 12 bulan yang presisi.

---