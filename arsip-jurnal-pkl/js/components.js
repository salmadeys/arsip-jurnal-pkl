const words = (s) =>
  new Set(
    String(s)
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 1 && !["di", "ke", "dan", "pada", "dengan", "untuk"].includes(w)),
  );
function similar(judul) {
  let a = words(judul),
    out = [];
  if (!a.size) return out;
  for (let k in DB.users)
    for (let e of DB.users[k].j) {
      if (e.id === edit || !e.judul) continue;
      let b = words(e.judul),
        n = [...a].filter((w) => b.has(w)).length,
        s = n / (a.size + b.size - n);
      if (s >= 0.5) out.push(`${DB.users[k].nama}: “${e.judul}” (${Math.round(s * 100)}%)`);
    }
  return out;
}
function table(list, act) {
  return list.length
    ? `<table><tr><th>Tanggal</th><th>Kehadiran</th><th>Kegiatan</th><th>Jalur</th><th>Bukti</th>${act ? "<th>Aksi</th>" : ""}</tr>${list.map((e) => `<tr><td>${e.tgl}</td><td>${e.status}<br>${e.in || ""}–${e.out || ""}</td><td><b>${esc(e.judul)}</b><br>${esc(e.komp)}<br>${esc(e.uraian)}${e.tim ? `<br><i>Tim: ${esc(e.peran)}</i>` : ""}</td><td>${e.jalur}</td><td>${e.cat}<br>${link(e.url)}</td>${act ? `<td><button onclick="ubah('${e.id}')">Ubah</button> <button onclick="hapus(this,'${e.id}')">Hapus</button></td>` : ""}</tr>`).join("")}</table>`
    : "<p>Belum ada entri. Tambahkan lewat tab Jurnal & Absensi.</p>";
}
const fld = (l, n, v, t = "text") =>
  `<label>${l}<input name="${n}" type="${t}" value="${esc(v)}"></label>`;
const area = (l, n, v) => `<label>${l}<textarea name="${n}">${esc(v)}</textarea></label>`;
const sel = (l, n, a, v) => `<label>${l}<select name="${n}">${opt(a, v)}</select></label>`;
