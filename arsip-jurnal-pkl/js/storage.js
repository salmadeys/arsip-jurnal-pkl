let DB,
  tab = 0,
  edit = null,
  view = false,
  F = {},
  R = { mode: "aktif", pribadi: true };
try {
  DB = JSON.parse(localStorage.getItem(KEY));
} catch (e) {}
DB = DB || seed();
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(DB));
  } catch (e) {
    $("#who").title = "Penyimpanan browser tidak tersedia";
  }
}
const U = () => DB.users[DB.u];
