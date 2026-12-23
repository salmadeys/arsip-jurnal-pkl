function report() {
  let ks = R.mode === "tim" ? ["salma", "zahra"] : [R.mode === "aktif" ? DB.u : R.mode];
  return (
    `<h1 style="text-align:center">LAPORAN PRAKTIK KERJA LAPANGAN<br>XII TJKT 2</h1>` +
    ks
      .map((k) => {
        let u = DB.users[k],
          p = u.p,
          j = [...u.j].sort((a, b) => a.tgl.localeCompare(b.tgl)),
          main = j.filter((e) => e.jalur !== JAL[2]),
          priv = j.filter((e) => e.jalur === JAL[2]);
        let links = [...main, ...(R.pribadi ? priv : []), ...u.t, ...u.m]
          .map((x) => x.url)
          .filter((x) => /^https?:/i.test(x));
        return `<h2>${u.nama} (Absen ${u.absen})</h2><p>Tempat: ${esc(p.tempat || "-")}<br>Pembimbing: ${esc(p.pembimbing || "-")}<br>Periode: ${esc(p.periode || "-")}</p><h2>Bab I Pendahuluan</h2><p>${esc(p.bab1)}</p><h2>Bab II Profil Tempat PKL</h2><p>${esc(p.bab2)}</p><h2>Jurnal Harian</h2>${table(main)}${R.pribadi ? `<h2>Artikel Pribadi (bonus)</h2>${table(priv)}` : ""}<h2>Titik Pengumpulan</h2><table border="1">${u.t.map((t, i) => `<tr><td>T${i + 1} ${TT[i]}</td><td>${esc(t.judul)}</td><td>${t.s}</td><td>${link(t.url)}</td></tr>`).join("")}</table><h2>Lampiran Tautan</h2>${links.length ? [...new Set(links)].map((l) => `<p>${link(l)}</p><div class="qr" data-u="${esc(l)}"></div>`).join("") : "<p>Belum ada tautan.</p>"}<h2>Kesimpulan</h2><p>${esc(p.tutup)}</p>`;
      })
      .join('<hr style="page-break-after:always">')
  );
}
function week(s) {
  let d = new Date(s + "T00:00Z");
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  let y = d.getUTCFullYear();
  return y + "-W" + String(Math.ceil(((d - Date.UTC(y, 0, 1)) / 864e5 + 1) / 7)).padStart(2, "0");
}
