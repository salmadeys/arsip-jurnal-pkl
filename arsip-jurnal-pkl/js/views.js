const V = [
  () => {
    let u = U(),
      lulus = u.m.filter((m) => m.s === "Lulus").length,
      siap = u.t.filter((t) => /Siap|Terkirim/.test(t.s)).length,
      rev = u.m
        .map((m, i) =>
          m.s === "Perlu Revisi"
            ? `<details><summary>Modul ${i + 1} perlu revisi</summary><p>${esc(m.note)}</p></details>`
            : "",
        )
        .join("");
    return `<h2>Halo, ${u.nama}</h2><div class="grid">${[
      ["Perjalanan kompetensiku", lulus + "/5 modul", 3, "Lihat"],
      ["Kehadiran", u.j.filter((e) => e.status === "Hadir").length + " hari", 1, "Lihat"],
      ["Titik pengumpulan", siap + "/5 siap", 4, "Tinjau"],
      ["Karya & bukti", u.j.filter((e) => e.url).length + " tautan", 2, "Lihat"],
      ["Artikel pribadi", u.j.filter((e) => e.jalur === JAL[2]).length + " bonus", 2, "Lihat"],
    ]
      .map(
        (c) =>
          `<div class="card"><small>${c[0]}</small><div class="big">${c[1]}</div><button onclick="go(${c[2]})">${c[3]} →</button></div>`,
      )
      .join("")}</div>
${rev ? `<div class="card bad">${rev}<button onclick="go(3)">Tinjau →</button></div>` : ""}<form class="card" id="prof"><h3>Profil & CV-ku</h3><div class="grid">${[
      ["Peran", "peran"],
      ["Tempat PKL", "tempat"],
      ["Pembimbing", "pembimbing"],
      ["Periode", "periode"],
      ["GitHub", "github"],
      ["LinkedIn", "linkedin"],
    ]
      .map((x) => fld(x[0], x[1], u.p[x[1]]))
      .join(
        "",
      )}</div>${area("Bab I Pendahuluan", "bab1", u.p.bab1)}${area("Bab II Profil tempat PKL", "bab2", u.p.bab2)}${area("Kesimpulan", "tutup", u.p.tutup)}<button class="pri">Simpan profil</button></form>`;
  },
  () => {
    let u = U(),
      e = edit
        ? u.j.find((x) => x.id === edit)
        : { tgl: workday(), status: "Hadir", in: "08:00", out: "16:00", ...u.draft };
    return `<form class="card" id="jf"><h3>${edit ? "Ubah entri" : "Entri hari ini"}</h3><div class="grid">${fld("Tanggal", "tgl", e.tgl, "date")}${sel("Status", "status", ST, e.status)}${fld("Jam masuk", "in", e.in, "time")}${fld("Jam pulang", "out", e.out, "time")}${sel("Jalur", "jalur", JAL, e.jalur)}${sel("Kategori bukti", "cat", CAT, e.cat)}${fld("Kompetensi", "komp", e.komp)}${fld("Judul karya / kegiatan", "judul", e.judul)}</div>${area("Uraian kegiatan", "uraian", e.uraian)}${fld("Tautan bukti", "url", e.url, "url")}
<label><input type="checkbox" name="tim"${e.tim ? " checked" : ""}>Tugas tim</label>${fld("Pembagian peran (contoh: Salma konfigurasi, Zahra dokumentasi)", "peran", e.peran)}<label><input type="checkbox" name="libur">Izinkan Sabtu/Minggu (piket atau kasus khusus)</label><label><input type="checkbox" name="dup">Tetap simpan walau judul mirip</label><p id="msg" role="alert"></p><button class="pri">Simpan entri</button> <button type="button" onclick="batal()">Kosongkan</button></form>
<div class="card"><div class="grid">${[
      ["Cari", "q", "search"],
      ["Tanggal", "tgl", "date"],
      ["Minggu", "mg", "week"],
    ]
      .map(
        (x) =>
          `<label>${x[0]}<input type="${x[2]}" value="${esc(F[x[1]])}" onchange="filt('${x[1]}',this.value)"></label>`,
      )
      .join(
        "",
      )}<label>Jalur / status<select onchange="filt('tipe',this.value)">${opt(["Semua", ...JAL, ...ST], F.tipe)}</select></label></div>${table(
      u.j
        .filter(
          (x) =>
            (!F.q || JSON.stringify(x).toLowerCase().includes(F.q.toLowerCase())) &&
            (!F.tgl || x.tgl === F.tgl) &&
            (!F.mg || week(x.tgl) === F.mg) &&
            (!F.tipe || F.tipe === "Semua" || x.jalur === F.tipe || x.status === F.tipe),
        )
        .sort((a, b) => b.tgl.localeCompare(a.tgl)),
      true,
    )}</div>`;
  },
  () =>
    JAL.map(
      (j) =>
        `<div class="card"><h3>${j}</h3>${table(U().j.filter((e) => e.jalur === j && e.judul))}</div>`,
    ).join("") +
    `<div class="card"><h3>Kolaborasi tim</h3>${
      Object.values(DB.users)
        .flatMap((u) =>
          u.j
            .filter((e) => e.tim)
            .map(
              (e) =>
                `<p><b>${esc(e.judul)}</b> (dicatat ${u.nama}, ${e.tgl})<br>${esc(e.peran)}</p>`,
            ),
        )
        .join("") || "Belum ada tugas tim. Centang “Tugas tim” saat mengisi jurnal."
    }</div>`,
  () =>
    U()
      .m.map(
        (m, i) =>
          `<form class="card mf" data-i="${i}"><h3>Modul ${i + 1}: ${MOD[i][0]} ${badge(m.s)}</h3>${MOD[i][1].map((c, n) => `<label><input type="checkbox" name="c${n}"${m.c[n] ? " checked" : ""}>${c}</label>`).join("")}${sel("Status", "s", ["Belum Lulus", "Perlu Revisi", "Lulus"], m.s)}${fld("Tautan penyimpanan publik", "url", m.url, "url")}${area("Catatan reviewer / revisi", "note", m.note)}${i === 4 ? fld("Alat AI yang dipakai", "ai", m.ai) + area("Bagian yang dibantu AI", "bagian", m.bagian) + area("Verifikasi / uji coba mandiri", "uji", m.uji) : ""}<button class="pri">Simpan modul</button><details><summary>Riwayat (${m.log.length})</summary>${m.log.map((l) => `<p><small>${esc(l)}</small></p>`).join("")}</details></form>`,
      )
      .join(""),
  () =>
    U()
      .t.map(
        (t, i) =>
          `<form class="card tf" data-i="${i}"><h3>T${i + 1}: ${TT[i]} ${badge(t.s)}</h3><div class="grid">${fld("Judul karya", "judul", t.judul)}${fld("Tenggat lunak", "due", t.due, "date")}${sel("Status", "s", ["Belum ada karya", "Siap", "Terkirim", "Revisi"], t.s)}<label>Entri jurnal<select name="j"><option value="">Belum dihubungkan</option>${U()
            .j.map(
              (e) =>
                `<option value="${e.id}"${t.j === e.id ? " selected" : ""}>${e.tgl} ${esc(e.judul)}</option>`,
            )
            .join(
              "",
            )}</select></label></div>${fld("Tautan bukti", "url", t.url, "url")}<button class="pri">Simpan T${i + 1}</button></form>`,
      )
      .join(""),
  () => `<div class="card np"><h3>Laporan PKL</h3><label>Cakupan<select onchange="R.mode=this.value;draw()">${["aktif", "salma", "zahra", "tim"].map((v, i) => `<option value="${v}"${R.mode === v ? " selected" : ""}>${["Akun aktif", "Salma", "Zahra", "Gabungan tim"][i]}</option>`).join("")}</select></label><label><input type="checkbox"${R.pribadi ? " checked" : ""} onchange="R.pribadi=this.checked;draw()">Sertakan artikel pribadi</label><div class="row"><button class="pri" onclick="view=!view;draw()">Tinjau Laporan</button><button onclick="unduh('pdf')">Unduh PDF (cetak)</button><button onclick="unduh('doc')">Unduh Word</button></div></div>
<div class="card np"><h3>Backup & pulihkan</h3><div class="row"><button onclick="backup()">Backup JSON</button><button onclick="csv()">Ekspor CSV</button></div><label>Pulihkan akun aktif saja dari JSON<input type="file" accept=".json" onchange="restore(this,false)"></label><label>Pulihkan SEMUA akun (menimpa data di perangkat ini)<input type="file" accept=".json" onchange="restore(this,true)"></label></div><div id="doc" class="card"${view ? "" : " hidden"}>${report()}</div>`,
];
