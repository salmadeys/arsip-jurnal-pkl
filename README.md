# Arsip Jurnal PKL — XII TJKT 2

**Arsip Jurnal PKL** adalah aplikasi web yang dibuat khusus untuk membantu mencatat absensi harian, jurnal kegiatan, tautan bukti karya, dan pemetaan standar modul (Modul 1–5) serta titik pengumpulan (T1–T5) selama pelaksanaan Praktik Kerja Lapangan (PKL).

Aplikasi ini dikembangkan untuk kebutuhan pribadi sebagai **jejak digital (portofolio)** sekaligus alat bantu agar **laporan akhir PKL dapat dicicil dan dirakit otomatis** setiap hari—lengkap dengan pratinjau dokumen, ekspor ke PDF/Word, serta kode QR untuk setiap tautan bukti.

## Fitur Utama
- **Autentikasi & Cloud Storage:** Menggunakan Supabase sehingga data tersimpan aman online dan terpisah per anggota tim.
- **Jurnal & Absensi Harian:** Pencatatan jam masuk/pulang, kompetensi, uraian kegiatan, dan tautan bukti (otomatis mengecualikan hari Sabtu & Minggu).
- **Standar 5 Modul & Titik T1–T5:** Memantau progres kelulusan modul dan menghubungkan tiap titik pengumpulan dengan entri jurnal.
- **Generator Laporan & Backup:** Pratinjau laporan siap cetak, ekspor PDF/Word, lampiran kode QR, serta fitur *backup/restore* dalam format JSON/CSV.

  ## Tangkapan Layar (Screenshots) jika tidak ada, lihat folder assets

| Tampilan | Keterangan |
| :--- | :--- |
| ![Halaman Login](<img width="960" height="600" alt="Halaman Login" src="https://github.com/user-attachments/assets/feea9068-03e8-415e-9fe1-178f34c843d5" />) | **Halaman Masuk** — Autentikasi email anggota tim (`Masuk Arsip Jurnal PKL`) berbasis Supabase. |
| ![Beranda & Profil](<img width="960" height="600" alt="Beranda   Profil" src="https://github.com/user-attachments/assets/dcc0aaa9-e1be-4f8f-8156-f08d10206ad7" />) | **Beranda & Profil CV** — Ringkasan progres modul, kehadiran, titik T1–T5, tautan karya, serta identitas PKL. |
| ![Jurnal & Absensi](<img width="960" height="600" alt="Jurnal   Absensi" src="https://github.com/user-attachments/assets/2d2c18c6-8900-411c-b389-bf17b6a0779a" />) | **Form Jurnal & Absensi** — Pencatatan tanggal, jam masuk/pulang, kompetensi, uraian kegiatan, dan tautan bukti. |
| ![Riwayat Jurnal](<img width="960" height="600" alt="Riwayat Jurnal" src="https://github.com/user-attachments/assets/8c95b927-f7e4-4d49-9d41-31a2f55a3fd3" />) | **Daftar Entri Jurnal** — Filter pencarian harian beserta tautan artikel/dokumentasi yang tersimpan. |
| ![Karya & Bukti](<img width="960" height="600" alt="Karya   Bukti" src="https://github.com/user-attachments/assets/02b1e01f-80b0-41a1-be96-7b3f7ceca3db" />) | **Rekap Karya & Bukti** — Pengelompokan bukti misi harian dan tautan publik. |
| ![Standar 5 Modul](<img width="960" height="600" alt="Standar 5 Modul" src="https://github.com/user-attachments/assets/11a2b77b-7376-4ec1-b1f0-77037649da1c" />) | **Standar 5 Modul** — Checklist kelulusan modul (SEO/GEO/EEAT, GitHub & LinkedIn, dst.) dan tautan penyimpanan. |
| ![Titik T1–T5](<img width="960" height="600" alt="Titik T1-T5" src="https://github.com/user-attachments/assets/971497ee-368d-4053-8e6d-ee319f5dda58" />) | **Pemetaan Titik T1–T5** — Penghubung judul karya, tenggat, status, dan entri jurnal. |
| ![Laporan & Backup](<img width="960" height="600" alt="Laporan   Backup" src="https://github.com/user-attachments/assets/5345f57c-8512-47e5-b1e3-659292476339" />) | **Ekspor Laporan & Backup** — Pratinjau laporan, unduh PDF/Word, serta cadangan JSON/CSV. |
| ![Pratinjau Laporan](<img width="960" height="600" alt="Pratinjau Laporan" src="https://github.com/user-attachments/assets/24121042-468b-49c0-b194-b627704bcefc" />) | **Pratinjau Dokumen Laporan** — Susunan identitas, Bab I–II, dan tabel jurnal harian siap cetak. |
| ![Lampiran & QR](<img width="960" height="600" alt="Lampiran   QR" src="https://github.com/user-attachments/assets/476dfd3d-4a36-40de-a32d-5eca51bd3a95" />) | **Titik Pengumpulan & Lampiran QR** — Rekap status T1–T5 dan kode QR untuk tautan bukti. |
