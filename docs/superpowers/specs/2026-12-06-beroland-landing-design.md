# BeroLand — Landing Page Design Specification

**Date:** 2026-12-06  
**Project:** BeroLand (Dynamic Island for Windows 10 & 11)  
**Target Directory:** `d:\project berlin\dynamic island`

---

## 1. Intent & Why

BeroLand adalah aplikasi *Dynamic Island* untuk Windows 10 dan Windows 11 milik pengguna sendiri. Situs landing page ini bertujuan memperkenalkan BeroLand secara rapi, modern, dan meyakinkan—sehingga pengunjung bisa langsung merasakan interaksi kapsul Dynamic Island di browser, memahami 13 fitur utamanya, memeriksa kecocokan perangkat, lalu mengunduh versi **Installer** atau **Portable** dengan tenang (termasuk memahami peringatan Windows SmartScreen dan mekanisme pembaruan otomatis).

## 2. Goals, Non-Goals, & Anti-Goals

### Goals
- **Demo Interaktif Langsung di Browser:** Pengunjung dapat berinteraksi dengan kapsul BeroLand di atas mockup layar desktop Windows—beralih mode (Robot Idle, Musik & Lirik Sinkron, Mode Rapat, Jadwal Sholat & Adzan, Istirahat Mata, Kirim File ke HP, Timer/Pomodoro, Shelf File, Riwayat Clipboard, Tangkap & Rekam Layar, Agenda, Notifikasi Ringkas), mencoba kontrol langsung (play/pause & lirik berjalan, start/pause Pomodoro, toggle mute rapat, klik item clipboard untuk salin, drop/tambah file simulasi ke shelf, kirim reaksi ke robot kecil).
- **Katalog 13 Fitur Lengkap:** Menjelaskan semua 13 fitur utama secara terstruktur, jelas, dan tidak bertele-tele dalam bahasa Indonesia yang natural.
- **Bagian Unduh yang Jelas:** Pilihan eksplisit antara **Installer (`.exe`)** (direkomendasikan untuk mayoritas pengguna, mendukung auto-update) dan **Portable (`.zip`)** (tanpa instalasi, cocok untuk USB / coba cepat), lengkap dengan metadata versi & ukuran yang terpusat di konfigurasi.
- **Persyaratan Sistem & Kepercayaan:** Bagian persyaratan **Windows 10 & Windows 11**, panduan singkat menangani **Windows SmartScreen** (*More info -> Run anyway*), serta penjelasan singkat cara kerja **pembaruan otomatis**.
- **Tautan Terpusat:** Tautan ke **Releases**, **Issues**, dan **Dukungan Donasi** disimpan di satu file konfigurasi (`src/config/siteConfig.js`) agar pemilik bisa langsung mengganti URL sendiri tanpa mengubek-ubek banyak komponen.

### Non-Goals
- Backend, database, autentikasi, atau analitik pihak ketiga.
- Halaman dokumentasi multi-rute atau blog (cukup *single-page landing* yang fokus).
- Mengakses OS Windows sungguhan dari browser (demo di browser sepenuhnya simulasi interaktif).

### Anti-Goals
- Tampilan generik ala "AI slop" (gradien neon ungu-biru berlebihan, kartu-kartu kosong yang seragam, teks klise pemasaran).
- Demo palsu yang hanya berupa gambar statis atau video tanpa kontrol nyata.
- Kontras teks buruk atau layout pecah di layar ponsel/tablet.

## 3. Approaches Considered

1. **Opsi A — HTML, CSS, & Vanilla JS Statis:** Nol dependensi, langsung buka/deploy, namun komponen demo yang punya banyak mode interaktif akan lebih sulit dirawat bila suatu hari diperluas.
2. **Opsi B — Vite + React + Tailwind CSS (Dipilih):** Struktur komponen modular per fitur/mode demo, mudah dikembangkan lebih lanjut (misalnya menambah changelog atau halaman docs di masa depan), tetap menghasilkan output statis (`dist/`) yang siap *deploy* ke GitHub Pages, Vercel, atau Netlify.

## 4. Visual Direction & Information Architecture

### Estetika & Tema (Keputusan Builder)
- **Tema Utama:** *Refined Dark Obsidian* (`#0A0B0F` background dasar, `#12141C` permukaan kartu, `#1B1F2B` border halus) agar kapsul Dynamic Island hitam pekat (`#000000` dengan rim tipis `rgba(255,255,255,0.12)`) terasa autentik seperti di desktop Windows 11 modern dengan *Mica/Acrylic feel*.
- **Aksen:** Biru dingin elegan (`#38BDF8` / `#0EA5E9`) untuk CTA & fokus utama, plus aksen warna kontekstual kecil di dalam kapsul Island (hijau zamrud untuk jadwal sholat/rekam, amber untuk istirahat mata/Pomodoro, merah lembut untuk status rekam/rapat).
- **Tipografi:** `Plus Jakarta Sans` (heading & UI utama yang modern dan cocok untuk bahasa Indonesia) + `JetBrains Mono` (timer, kode versi, shortcut, waktu sholat).
- **Gerakan:** Transisi *spring-like* (`cubic-bezier(0.22, 1, 0.36, 1)`) pada lebar, tinggi, dan border-radius kapsul Island. Menghormati `prefers-reduced-motion`.

### Struktur Halaman (Urutan Bagian)
1. **Navbar Sticky Minimalis:** Logo BeroLand, tautan jangkar (`Demo`, `Fitur`, `Unduh`, `Persyaratan`), dan tombol CTA `Unduh Gratis`.
2. **Hero + Interactive Desktop Preview:**
   - Headline tegas & subjudul singkat dalam bahasa Indonesia.
   - Tombol aksi utama (`Unduh untuk Windows`) & sekunder (`Coba Demo di Bawah` / `Lihat Releases`).
   - **Showcase Demo Interaktif BeroLand:** Bingkai desktop Windows 11 minimalis yang berisi **Kapsul BeroLand aktif** di tepi atas layar.
   - **Dock Pemilih Mode Demo** di bawah bingkai (dan juga bisa di-hover/klik langsung pada kapsulnya):
     1. **Robot Lucu (Idle)** — sepasang mata robot ekspresif yang mengikuti kursor, berkedip, dan bereaksi saat diklik.
     2. **Musik & Lirik** — pemutar musik dengan tombol play/pause, progress bar, dan lirik sinkron yang bergulir otomatis.
     3. **Mode Rapat** — indikator mikrofon/kamera aktif, tombol cepat *Mute/Unmute*, dan status *Do Not Disturb*.
     4. **Jadwal Sholat & Adzan** — hitung mundur waktu sholat berikutnya, simulasi notifikasi adzan, dan daftar 5 waktu sholat.
     5. **Istirahat Mata (20-20-20)** — pengingat lembut istirahat mata dengan timer 20 detik interaktif.
     6. **Timer & Pomodoro** — timer fokus 25:00 yang benar-benar bisa dijalankan, dijeda, dan direset.
     7. **Shelf File & Kirim ke HP** — area *quick drop* file contoh + simulasi QR / tautan instan kirim file ke HP via jaringan lokal.
     8. **Riwayat Clipboard** — daftar salinan teks terbaru dengan tombol sekali klik untuk menyalin kembali.
     9. **Tangkap & Rekam Layar** — kontrol cepat screenshot area/jendela dan timer rekaman layar aktif dengan tombol stop.
     10. **Agenda & Notifikasi Ringkas** — jadwal rapat/kegiatan hari ini + simulasi toast notifikasi pesan ringkas (seperti WhatsApp) yang bisa diperluas.
3. **Bento Grid 13 Fitur Utama:**
   - Dikelompokkan rapi agar tidak terasa monoton, menampilkan seluruh 13 fitur secara eksplisit:
     1. Musik & Lirik Sinkron
     2. Mode Rapat
     3. Jadwal Sholat & Adzan
     4. Pengingat Istirahat Mata
     5. Kirim File ke HP
     6. Timer & Pomodoro
     7. Shelf File
     8. Riwayat Clipboard
     9. Tangkap Layar
     10. Rekam Layar
     11. Agenda
     12. Notifikasi Ringkas
     13. Robot Kecil yang Lucu
   - Tiap kartu punya tombol mikro "Coba di Demo" yang otomatis menggulir ke demo dan mengaktifkan mode terkait.
4. **Bagian Unduh (Installer vs Portable):**
   - Dua kartu perbandingan yang jelas:
     - **Installer (`.exe`)** — Direkomendasikan, pasang otomatis ke Start Menu, mendukung pembaruan otomatis, mudah dicopot lewat Settings Windows.
     - **Portable (`.zip`)** — Ekstrak & langsung jalankan tanpa instalasi, cocok untuk flashdisk atau uji coba cepat.
   - Info versi, tanggal rilis, ukuran berkas, dan checksum/arsitektur (`x64`) dibaca dari `src/config/siteConfig.js`.
   - Tautan langsung ke **Halaman Releases** untuk versi lama & changelog.
5. **Persyaratan Sistem + Catatan SmartScreen & Pembaruan Otomatis:**
   - **Persyaratan Windows 10 & Windows 11:** OS (Windows 10 versi 1903+ atau Windows 11, 64-bit), RAM minimal, ruang penyimpanan, dukungan layar/DPI.
   - **Catatan Windows SmartScreen:** Penjelasan jujur dan tenang mengapa peringatan *"Windows protected your PC"* bisa muncul pada aplikasi independen tanpa sertifikat berbayar, plus 2 langkah singkat (*Klik "More info" -> klik "Run anyway"*).
   - **Pembaruan Otomatis:** Penjelasan cara BeroLand memeriksa versi baru secara berkala di latar belakang, memberi notifikasi rilis baru, dan memperbarui tanpa menghapus pengaturan pengguna (khusus versi Installer; versi Portable bisa diperbarui manual lewat Releases).
6. **Komunitas, Dukungan Donasi, & Footer:**
   - Blok dukungan yang hangat dan ringkas: tautan ke **Releases**, **Issues** (lapor bug / usul fitur), dan **Dukungan Donasi** (placeholder siap ganti, misalnya Saweria/Trakteer/Ko-fi).
   - Footer rapi dengan hak cipta **BeroLand** dan daftar tautan penting.

## 5. Technical Architecture & File Layout

```text
d:\project berlin\dynamic island\
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── index.css                 # Tailwind v4 + custom theme tokens & spring animations
│   ├── config/
│   │   └── siteConfig.js         # Single source of truth: versi, URL Installer/Portable, Releases, Issues, Donasi
│   ├── data/
│   │   └── features.js           # Data 13 fitur utama & pemetaan ke mode demo
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── IslandDemo/
│   │   │   ├── IslandDemoSection.jsx
│   │   │   ├── DynamicIsland.jsx # Kapsul interaktif + state ekspansi
│   │   │   └── modes/            # Komponen kecil per mode (Robot, Music, Meeting, Prayer, EyeRest, Pomodoro, ShelfShare, Clipboard, Capture, AgendaNotif)
│   │   ├── FeaturesSection.jsx
│   │   ├── DownloadSection.jsx
│   │   ├── RequirementsSection.jsx # Syarat Windows 10/11 + SmartScreen + Auto-Update
│   │   ├── SupportSection.jsx      # Releases, Issues, Donasi
│   │   └── Footer.jsx
│   └── App.jsx
```

## 6. Decisions Made by Builder (For Owner Review)

- **Tailwind CSS v4** dengan `@tailwindcss/vite` + **Lucide React** (`lucide-react`) untuk ikon yang tajam dan konsisten.
- **Konfigurasi URL terpusat** di `src/config/siteConfig.js` menggunakan placeholder jelas (`https://github.com/beroland/beroland/releases`, `.../issues`, dan tautan donasi) agar kamu tinggal ganti sekali.
- **Responsif Penuh:** Di layar mobile, bingkai desktop demo tetap rapi dan bisa dioperasikan dengan tap/klik (tidak bergantung pada hover saja).
- **Verifikasi:** Setelah build selesai, akan diverifikasi dengan `npm run build` tanpa error dan pengecekan tampilan langsung di browser.
