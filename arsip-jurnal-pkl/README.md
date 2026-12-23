# Arsip Jurnal PKL

## Jalankan di VS Code

1. File > Open Folder > `arsip-jurnal-pkl`
2. Pasang ekstensi Live Server, lalu klik kanan `index.html` > Open with Live Server
   (atau, jika ada Node.js: `npm run dev`)

## Struktur

- `index.html` kerangka halaman
- `css/` warna (tokens), tampilan (style), cetak (print)
- `js/data.js` modul, titik T1–T5, data contoh
- `js/storage.js` simpan di browser (localStorage)
- `js/views.js` isi tiap tab
- `js/report.js` laporan PKL
- `js/export.js` Word, CSV, backup, pulihkan
- `js/app.js` navigasi dan form

## Hosting gratis

**Netlify (termudah):** buka app.netlify.com/drop, seret folder `arsip-jurnal-pkl`.

**GitHub Pages:** buat repo, lalu

```
git init
git add .
git commit -m "Aplikasi PKL"
git branch -M main
git remote add origin https://github.com/USERNAME/bukti-karya-pkl.git
git push -u origin main
```

Di repo: Settings > Pages > Deploy from a branch > main / (root).

## Aktifkan login dan database (sekali saja)
1. Buat akun di supabase.com, lalu **New project**.
2. Buka `supabase/schema.sql`, ganti dua email, salin semua, tempel di **SQL Editor**, klik **Run**.
3. **Authentication > Users > Add user > Create new user**: buat dua akun dengan email yang sama persis (huruf kecil), isi kata sandi, centang **Auto Confirm User**.
4. **Authentication > Sign In / Providers**: matikan **Allow new users to sign up**.
5. **Project Settings > API Keys**: salin **Publishable key**. Salin juga **Project URL** (tombol **Connect**).
6. Tempel keduanya di `js/config.js`, simpan, lalu jalankan atau unggah ulang.

## Uji sebelum dipakai
- [ ] Salma masuk, tambah entri, muncul tulisan "Tersimpan online".
- [ ] Zahra masuk di perangkat lain, buka Laporan > Gabungan tim, entri Salma terlihat.
- [ ] Email di luar daftar tidak bisa masuk.

## Catatan
- Teman setim bisa membaca datamu, tetapi tidak bisa mengubahnya.
- Jangan memakai satu akun di dua perangkat bersamaan.
- Data lama di perangkat: buat Backup JSON dulu, lalu setelah login pilih "Pulihkan akun aktif saja".
- Paket gratis Supabase bisa dijeda jika lama tidak dipakai; aktifkan lagi dari dashboard.
- Situs bisa dibuka siapa saja yang tahu alamatnya, dan nama di `js/data.js` ikut terlihat.
- Jangan commit file backup.
