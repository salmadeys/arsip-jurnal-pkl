function draw() {
  $("#nav").innerHTML = TABS.map(
    (t, i) => `<button class="${i === tab ? "on" : ""}" onclick="go(${i})">${t}</button>`,
  ).join("");
  $("#who").innerHTML =
    `<select style="width:auto;margin:0" aria-label="Ganti akun" onchange="ganti(this.value)">${Object.entries(
      DB.users,
    )
      .map(([k, u]) => `<option value="${k}"${k === DB.u ? " selected" : ""}>${u.nama}</option>`)
      .join(
        "",
      )}</select><span class="tag">${esc(U().p.peran)}</span><button onclick="keluar()">Keluar</button>`;
  $("#app").innerHTML = V[tab]();
  if (window.QRCode)
    document
      .querySelectorAll(".qr")
      .forEach((e) => new QRCode(e, { text: e.dataset.u, width: 90, height: 90 }));
}
const go = (i) => {
    tab = i;
    edit = null;
    draw();
  },
  ganti = (k) => {
    DB.u = k;
    edit = null;
    F = {};
    save();
    draw();
  },
  filt = (k, v) => {
    F[k] = v;
    draw();
  };
function keluar() {
  $("#who").innerHTML = "";
  $("#nav").innerHTML = "";
  $("#app").innerHTML =
    '<div class="card"><h2>Masuk sebagai</h2>' +
    Object.entries(DB.users)
      .map(([k, u]) => `<button onclick="tab=0;ganti('${k}')">${u.nama}</button> `)
      .join("") +
    "</div>";
}
const ubah = (id) => {
    edit = id;
    draw();
    scrollTo(0, 0);
  },
  batal = () => {
    edit = null;
    U().draft = {};
    save();
    draw();
  };
function hapus(b, id) {
  if (b.textContent !== "Yakin?") {
    b.textContent = "Yakin?";
    return;
  }
  U().j = U().j.filter((e) => e.id !== id);
  U().t.forEach((t) => {
    if (t.j === id) t.j = "";
  });
  edit = null;
  save();
  draw();
}
const read = (f) => {
  let o = {};
  for (let el of f.elements)
    if (el.name) o[el.name] = el.type === "checkbox" ? el.checked : el.value;
  return o;
};
$("#app").addEventListener("input", (ev) => {
  let f = ev.target.form;
  if (f && f.id === "jf") {
    if (!edit) {
      U().draft = read(f);
      delete U().draft.libur;
      delete U().draft.dup;
      save();
    }
    let s = similar(f.judul.value);
    $("#msg").textContent = s.length ? "Judul mirip: " + s.join("; ") : "";
  }
});
$("#app").addEventListener("submit", (ev) => {
  ev.preventDefault();
  let f = ev.target,
    o = read(f),
    u = U();
  if (f.id === "prof") Object.assign(u.p, o);
  else if (f.id === "jf") {
    let m = (t) => ($("#msg").textContent = t);
    if (!o.tgl) return m("Isi tanggal.");
    if (weekend(o.tgl) && !o.libur)
      return m("Tanggal ini Sabtu/Minggu. Centang izin bila memang masuk.");
    if (o.status === "Hadir" && (!o.judul.trim() || !o.uraian.trim()))
      return m("Isi judul dan uraian kegiatan.");
    if (u.j.some((e) => e.tgl === o.tgl && e.id !== edit && e.status !== o.status))
      return m("Status berbeda dengan entri lain di tanggal ini.");
    let s = similar(o.judul);
    if (s.length && !o.dup)
      return m("Judul mirip: " + s.join("; ") + ". Ubah judul atau centang tetap simpan.");
    delete o.libur;
    delete o.dup;
    if (o.status !== "Hadir") o.in = o.out = "";
    if (edit) {
      let e = u.j.find((x) => x.id === edit);
      Object.assign(e, o, { contoh: false });
    } else {
      u.j.push({ ...o, id: "j" + Date.now() });
      u.draft = {};
    }
    edit = null;
  } else if (f.classList.contains("mf")) {
    let i = +f.dataset.i,
      m = u.m[i];
    m.c = MOD[i][1].map((_, n) => o["c" + n]);
    if (o.s === "Lulus" && !m.c.every(Boolean)) o.s = "Belum Lulus";
    for (let k of ["s", "url", "note", "ai", "bagian", "uji"]) if (k in o) m[k] = o[k];
    m.log.unshift(`${new Date().toLocaleString("id-ID")} — ${m.s}. ${m.note}`);
  } else {
    let t = u.t[+f.dataset.i];
    Object.assign(t, o);
    let e = u.j.find((x) => x.id === t.j);
    if (e && !t.url) t.url = e.url;
  }
  save();
  draw();
});

draw();
