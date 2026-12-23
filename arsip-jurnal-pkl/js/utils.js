const $ = (s) => document.querySelector(s),
  esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
const iso = (d) => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const weekend = (s) => [0, 6].includes(new Date(s + "T12:00").getDay());
const workday = () => {
  let d = new Date();
  while ([0, 6].includes(d.getDay())) d.setDate(d.getDate() - 1);
  return iso(d);
};
const link = (u) =>
  /^https?:\/\//i.test(u || "")
    ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(u)}</a>`
    : esc(u || "-");
const opt = (a, v) =>
  a.map((x) => `<option${x === v ? " selected" : ""}>${esc(x)}</option>`).join("");
const badge = (s) =>
  `<span class="tag ${/Lulus$|Siap|Terkirim|Hadir/.test(s) && !/Belum/.test(s) ? "ok" : /Revisi/.test(s) ? "bad" : "warn"}">${s}</span>`;
