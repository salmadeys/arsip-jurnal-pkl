function file(n, data, type) {
  let a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([data], { type }));
  a.download = n;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function unduh(t) {
  view = true;
  draw();
  setTimeout(() => {
    if (t === "pdf") return print();
    let c = $("#doc").cloneNode(true);
    c.querySelectorAll(".qr").forEach((q) => {
      let cv = q.querySelector("canvas");
      q.innerHTML = cv ? `<img width="90" height="90" src="${cv.toDataURL()}">` : "";
    });
    file(
      "laporan-pkl.doc",
      '\ufeff<html><head><meta charset="utf-8"><style>table{border-collapse:collapse}td,th{border:1px solid #888;padding:4px}</style></head><body>' +
        c.innerHTML +
        "</body></html>",
      "application/msword",
    );
  }, 300);
}
const backup = () =>
  file("backup-pkl-" + iso(new Date()) + ".json", JSON.stringify(DB), "application/json");
function csv() {
  let h = [
      "nama",
      "tgl",
      "status",
      "in",
      "out",
      "jalur",
      "cat",
      "komp",
      "judul",
      "uraian",
      "url",
      "peran",
    ],
    q = (v) => {
      v = String(v ?? "");
      if (/^[=+\-@]/.test(v)) v = "'" + v;
      return '"' + v.replace(/"/g, '""') + '"';
    };
  file(
    "jurnal-pkl.csv",
    "\ufeff" +
      [
        h.join(","),
        ...Object.values(DB.users).flatMap((u) =>
          u.j.map((e) => h.map((k) => q(k === "nama" ? u.nama : e[k])).join(",")),
        ),
      ].join("\n"),
    "text/csv",
  );
}
async function restore(el, all) {
  try {
    let d = JSON.parse(await el.files[0].text());
    if (
      !["salma", "zahra"].every(
        (k) => d.users?.[k]?.j && d.users[k].m && d.users[k].t && d.users[k].p,
      )
    )
      throw 0;
    if (d.users.salma.j.concat(d.users.zahra.j).some((e) => !/^[\w-]+$/.test(e.id))) throw 0;
    if (all) DB.users = d.users;
    else DB.users[DB.u] = d.users[DB.u];
    save();
    draw();
    alert("Data dipulihkan.");
  } catch (e) {
    alert("File backup tidak valid.");
  }
}
