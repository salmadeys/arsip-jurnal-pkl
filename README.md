# Arsip Jurnal PKL — XII TJKT 2

**Arsip Jurnal PKL** adalah aplikasi web yang dibuat khusus untuk membantu mencatat absensi harian, jurnal kegiatan, tautan bukti karya, dan pemetaan standar modul (Modul 1–5) serta titik pengumpulan (T1–T5) selama pelaksanaan Praktik Kerja Lapangan (PKL).

Aplikasi ini dikembangkan untuk kebutuhan pribadi sebagai **jejak digital (portofolio)** sekaligus alat bantu agar **laporan akhir PKL dapat dicicil dan dirakit otomatis** setiap hari—lengkap dengan pratinjau dokumen, ekspor ke PDF/Word, serta kode QR untuk setiap tautan bukti.

## Fitur Utama
- **Autentikasi & Cloud Storage:** Menggunakan Supabase sehingga data tersimpan aman online dan terpisah per anggota tim.
- **Jurnal & Absensi Harian:** Pencatatan jam masuk/pulang, kompetensi, uraian kegiatan, dan tautan bukti (otomatis mengecualikan hari Sabtu & Minggu).
- **Standar 5 Modul & Titik T1–T5:** Memantau progres kelulusan modul dan menghubungkan tiap titik pengumpulan dengan entri jurnal.
- **Generator Laporan & Backup:** Pratinjau laporan siap cetak, ekspor PDF/Word, lampiran kode QR, serta fitur *backup/restore* dalam format JSON/CSV.

  ## Tangkapan Layar (Screenshots)

| Tampilan | Keterangan |
| :--- | :--- |
| ![Halaman Login](<img width="960" height="600" alt="Screenshot 2026-12-23 095707" src="https://github.com/user-attachments/assets/de9ba090-ab89-4287-8dab-fae2a5455795" />
) | **Halaman Masuk** — Autentikasi email anggota tim (`Masuk Arsip Jurnal PKL`) berbasis Supabase. |
| ![Beranda & Profil](<img width="960" height="600" alt="Screenshot 2026-12-23 095806" src="https://github.com/user-attachments/assets/73e2bc30-c6e0-4840-96e2-f0cbaf8aeaa9" />) | **Beranda & Profil CV** — Ringkasan progres modul, kehadiran, titik T1–T5, tautan karya, serta identitas PKL. |
| ![Jurnal & Absensi](<img width="960" height="600" alt="Screenshot 2026-12-23 102823" src="https://github.com/user-attachments/assets/c04e170a-af41-4354-b967-85430f934c41" />) | **Form Jurnal & Absensi** — Pencatatan tanggal, jam masuk/pulang, kompetensi, uraian kegiatan, dan tautan bukti. |
| ![Riwayat Jurnal](<img width="960" height="600" alt="Screenshot 2026-12-23 102831" src="https://github.com/user-attachments/assets/244aaaac-5267-448e-a9bc-cbdb6440973e" />) | **Daftar Entri Jurnal** — Filter pencarian harian beserta tautan artikel/dokumentasi yang tersimpan. |
| ![Karya & Bukti](<img width="960" height="600" alt="Screenshot 2026-12-23 102847" src="https://github.com/user-attachments/assets/4284c744-287f-4eda-89c8-a54b710c028a" />) | **Rekap Karya & Bukti** — Pengelompokan bukti misi harian dan tautan publik. |
| ![Standar 5 Modul](<img width="960" height="600" alt="Screenshot 2026-12-23 102901" src="https://github.com/user-attachments/assets/92e42bb1-5074-4230-ae80-1bd91bc14ee7" />) | **Standar 5 Modul** — Checklist kelulusan modul (SEO/GEO/EEAT, GitHub & LinkedIn, dst.) dan tautan penyimpanan. |
| ![Titik T1–T5](<img width="960" height="600" alt="Screenshot 2026-12-23 102912" src="https://github.com/user-attachments/assets/b26653d1-ef7e-496b-8484-19a9f86531b7" />) | **Pemetaan Titik T1–T5** — Penghubung judul karya, tenggat, status, dan entri jurnal. |
| ![Laporan & Backup](<img width="960" height="600" alt="Screenshot 2026-12-23 102923" src="https://github.com/user-attachments/assets/23d45cc8-6bf3-419a-bfd8-e2129cffaa8e" />) | **Ekspor Laporan & Backup** — Pratinjau laporan, unduh PDF/Word, serta cadangan JSON/CSV. |
| ![Pratinjau Laporan](<img width="960" height="600" alt="Screenshot 2026-12-23 102937" src="https://github.com/user-attachments/assets/b14f8969-b9a8-41ef-8b21-986da3a777e6" />) | **Pratinjau Dokumen Laporan** — Susunan identitas, Bab I–II, dan tabel jurnal harian siap cetak. |
| ![Lampiran & QR](<img width="960" height="600" alt="Screenshot 2026-12-23 102945" src="https://github.com/user-attachments/assets/de5cdb16-a99e-490d-8ec5-b66c9a607e57" />) | **Titik Pengumpulan & Lampiran QR** — Rekap status T1–T5 dan kode QR untuk tautan bukti. |
