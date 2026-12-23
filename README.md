
# Arsip Jurnal PKL — XII TJKT 2

**Arsip Jurnal PKL** adalah aplikasi web yang dibuat khusus untuk membantu mencatat absensi harian, jurnal kegiatan, tautan bukti karya, dan pemetaan standar modul (Modul 1–5) serta titik pengumpulan (T1–T5) selama pelaksanaan Praktik Kerja Lapangan (PKL).

Aplikasi ini dibuat sebagai **jejak digital (portofolio)** sekaligus alat bantu penyusunan laporan akhir PKL secara bertahap. Aplikasi menyediakan pratinjau dokumen, ekspor laporan ke PDF/Word, serta kode QR untuk tautan bukti kegiatan.

## Fitur Utama

- **Autentikasi & Cloud Storage:** Menggunakan Supabase untuk autentikasi akun dan penyimpanan data secara daring.
- **Jurnal & Absensi Harian:** Pencatatan tanggal, jam masuk/pulang, kompetensi, uraian kegiatan, dan tautan bukti. Hari Sabtu dan Minggu dikecualikan.
- **Standar 5 Modul & Titik T1–T5:** Memantau progres penyelesaian modul dan menghubungkan setiap titik pengumpulan dengan entri jurnal.
- **Generator Laporan:** Menyediakan pratinjau laporan, ekspor PDF/Word, dan lampiran kode QR.
- **Backup & Restore:** Mendukung pencadangan dan pemulihan data dalam format JSON/CSV.

## Teknologi yang Digunakan

- **HTML:** Membangun struktur halaman aplikasi.
- **CSS:** Mengatur tampilan dan tata letak antarmuka.
- **JavaScript:** Mengembangkan fitur dan interaksi aplikasi.
- **Supabase:** Menangani autentikasi akun dan penyimpanan data daring.
- **Git & GitHub:** Mengelola versi kode serta menyimpan source code dan dokumentasi proyek.
- **Visual Studio Code:** Digunakan sebagai editor kode dan lingkungan pengembangan.
- **PDF, Word, JSON, dan CSV:** Mendukung ekspor laporan serta backup dan restore data.
- **QR Code:** Mempermudah akses ke tautan bukti kegiatan PKL.

## Struktur Folder

```text
arsip-jurnal-pkl/
├── .vscode/
│   └── launch.json
│
├── arsip-jurnal-pkl/
│   ├── .vscode/
│   │   └── extensions.json
│   │
│   ├── assets/
│   │   └── favicon.svg
│   │
│   ├── css/
│   │   ├── print.css
│   │   ├── style.css
│   │   └── tokens.css
│   │
│   ├── js/
│   │   ├── app.js
│   │   ├── cloud.js
│   │   ├── components.js
│   │   ├── config.js
│   │   ├── data.js
│   │   ├── export.js
│   │   ├── report.js
│   │   ├── storage.js
│   │   ├── utils.js
│   │   └── views.js
│   │
│   ├── supabase/
│   │   └── schema.sql
│   │
│   ├── .gitignore
│   ├── index.html
│   ├── launch.json
│   ├── package.json
│   └── README.md
│
└── assets/
    ├── Beranda & Profil.png
    ├── Halaman Login.png
    ├── Jurnal & Absensi.png
    ├── Karya & Bukti.png
    ├── Lampiran & QR.png
    ├── Laporan & Backup.png
    ├── Pratinjau Laporan.png
    ├── Riwayat Jurnal.png
    ├── Standar 5 Modul.png
    └── Titik T1-T5.png
```

## Cara Menjalankan Aplikasi

1. Clone repository atau unduh proyek dalam bentuk ZIP dari GitHub.
2. Ekstrak ZIP jika mengunduh dalam bentuk arsip.
3. Buka folder proyek melalui Visual Studio Code.
4. Buka folder `arsip-jurnal-pkl` yang berisi file `index.html`.
5. Jalankan file `index.html` menggunakan ekstensi Live Server.
6. Aplikasi akan terbuka melalui browser.
7. Masuk menggunakan akun yang telah terdaftar untuk mengakses fitur aplikasi.

**Catatan:** Aplikasi membutuhkan koneksi internet untuk menggunakan layanan Supabase. Pastikan konfigurasi Supabase sudah tersedia agar autentikasi dan penyimpanan data dapat berjalan.

## Demo

Aplikasi saat ini dijalankan secara lokal melalui browser menggunakan Visual Studio Code dan ekstensi Live Server.

Belum tersedia tautan demo online.

## Tangkapan Layar (Screenshots)

| Tampilan | Keterangan |
| :--- | :--- |
| ![Halaman Login](assets/Halaman%20Login.png) | **Halaman Masuk** — Autentikasi email anggota tim berbasis Supabase. |
| ![Beranda & Profil](assets/Beranda%20%26%20Profil.png) | **Beranda & Profil CV** — Ringkasan progres modul, kehadiran, titik T1–T5, tautan karya, dan identitas PKL. |
| ![Jurnal & Absensi](assets/Jurnal%20%26%20Absensi.png) | **Form Jurnal & Absensi** — Pencatatan tanggal, jam masuk/pulang, kompetensi, uraian kegiatan, dan tautan bukti. |
| ![Riwayat Jurnal](assets/Riwayat%20Jurnal.png) | **Daftar Entri Jurnal** — Riwayat jurnal harian dan tautan artikel/dokumentasi yang tersimpan. |
| ![Karya & Bukti](assets/Karya%20%26%20Bukti.png) | **Rekap Karya & Bukti** — Pengelompokan bukti misi harian dan tautan publik. |
| ![Standar 5 Modul](assets/Standar%205%20Modul.png) | **Standar 5 Modul** — Checklist penyelesaian modul, termasuk SEO/GEO/EEAT, GitHub, LinkedIn, dan tautan penyimpanan. |
| ![Titik T1-T5](assets/Titik%20T1-T5.png) | **Pemetaan Titik T1–T5** — Penghubung judul karya, tenggat, status, dan entri jurnal. |
| ![Laporan & Backup](assets/Laporan%20%26%20Backup.png) | **Ekspor Laporan & Backup** — Pratinjau laporan, unduh PDF/Word, serta cadangan JSON/CSV. |
| ![Pratinjau Laporan](assets/Pratinjau%20Laporan.png) | **Pratinjau Dokumen Laporan** — Susunan identitas, Bab I–II, dan tabel jurnal harian siap cetak. |
| ![Lampiran & QR](assets/Lampiran%20%26%20QR.png) | **Titik Pengumpulan & Lampiran QR** — Rekap status T1–T5 dan kode QR untuk tautan bukti. |

## Pembuat

**Salma Desya Gita**  


## Repository

Source code dan dokumentasi proyek:

[GitHub — Arsip Jurnal PKL](https://github.com/salmadeys/arsip-jurnal-pkl)
