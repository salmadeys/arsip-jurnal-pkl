// Login dan sinkronisasi. Tiap akun hanya bisa menulis datanya sendiri.
if (SUPABASE_URL && SUPABASE_KEY) startCloud();

function startCloud() {
  const layar = document.createElement('div');
  layar.className = 'login np';
  layar.innerHTML = `<form class="card"><h2>Masuk Arsip Jurnal PKL</h2>
    <label>Email<input name="email" type="email" required autocomplete="username"></label>
    <label>Kata sandi<input name="sandi" type="password" required autocomplete="current-password"></label>
    <button class="pri">Masuk</button><p role="alert"></p></form>`;
  document.body.appendChild(layar);
  const pesan = (t) => (layar.querySelector('p').textContent = t);
  if (!window.supabase) return pesan('Gagal memuat Supabase. Periksa internet lalu muat ulang.');

  const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
  let saya = null, status = '', timer, antre = Promise.resolve();
  const META = 'pkl-sync';
  const meta = () => JSON.parse(localStorage.getItem(META) || '{}');
  const setMeta = (m) => localStorage.setItem(META, JSON.stringify(m));
  const simpanLokal = save;
  const gambar = draw;
  const tampil = (t) => {
    status = t;
    const el = document.querySelector('#sync');
    if (el) el.textContent = t;
  };

  async function kirim() {
    const m = meta();
    if (!saya || !m.dirty) return;
    const versi = m.n;
    const baris = { slug: saya, data: DB.users[saya], updated_at: new Date().toISOString() };
    const q = m.at
      ? sb.from('pkl_data').update(baris).eq('slug', saya).eq('updated_at', m.at)
      : sb.from('pkl_data').insert(baris);
    const { data, error } = await q.select('updated_at');
    if (error || !data.length) return tampil('Belum tersinkron. Klik "Sinkronkan".');
    setMeta({ slug: saya, at: data[0].updated_at, n: meta().n, dirty: meta().n !== versi });
    tampil('Tersimpan online');
  }
  const antrekan = () => (antre = antre.then(kirim).catch(() => tampil('Sedang offline')));

  async function tarik() {
    const { data, error } = await sb.from('pkl_data').select('*');
    if (error) return tampil('Gagal mengambil data');
    const m = meta();
    const punya = data.find((r) => r.slug === saya);
    for (const r of data) if (r.slug !== saya) DB.users[r.slug] = r.data;

    if (punya && m.slug === saya && m.dirty && m.at === punya.updated_at) {
      // perubahan offline lebih baru: dikirim di bawah
    } else if (punya) {
      if (m.slug === saya && m.dirty) {
        backup();
        alert('Data online lebih baru. Salinan data perangkat ini sudah diunduh.');
      }
      DB.users[saya] = punya.data;
      setMeta({ slug: saya, at: punya.updated_at, n: 0, dirty: false });
    } else {
      // pemakaian pertama: buang data contoh
      const u = DB.users[saya];
      u.j = u.j.filter((e) => !e.contoh);
      u.m.forEach((x) => {
        if (x.note.startsWith('[Contoh')) Object.assign(x, { s: 'Belum Lulus', note: '' });
      });
      setMeta({ slug: saya, at: null, n: 0, dirty: true });
    }
    simpanLokal();
    draw();
    tampil('Tersimpan online');
    antrekan();
  }

  save = () => {
    simpanLokal();
    if (!saya) return;
    const m = meta();
    setMeta({ ...m, slug: saya, n: (m.n || 0) + 1, dirty: true });
    tampil('Menyimpan…');
    clearTimeout(timer);
    timer = setTimeout(antrekan, 1500);
  };

  draw = () => {
    gambar();
    if (!saya) return;
    document.querySelector('#who').innerHTML = `<b>${esc(DB.users[saya].nama)}</b>
      <small id="sync">${status}</small><button id="muat">Sinkronkan</button><button id="out">Keluar</button>`;
    document.querySelector('#muat').onclick = async () => { await antrekan(); await tarik(); };
    document.querySelector('#out').onclick = async () => {
      await antrekan();
      if (meta().dirty) return alert('Masih ada data belum tersinkron. Sambungkan internet dulu.');
      await sb.auth.signOut();
      localStorage.removeItem(KEY);
      localStorage.removeItem(META);
      location.reload();
    };
    // "pulihkan semua" tidak berlaku saat online
    const semua = document.querySelector('[onchange="restore(this,true)"]');
    if (semua) semua.parentElement.hidden = true;
  };

  async function masuk() {
    const { data, error } = await sb.from('anggota').select('slug').maybeSingle();
    if (error || !data) {
      await sb.auth.signOut();
      return pesan('Akun ini belum terdaftar sebagai anggota tim.');
    }
    saya = DB.u = data.slug;
    layar.remove();
    draw();
    await tarik();
  }

  layar.querySelector('form').onsubmit = async (ev) => {
    ev.preventDefault();
    const f = ev.target.elements;
    pesan('Memeriksa…');
    const { error } = await sb.auth.signInWithPassword({ email: f.email.value, password: f.sandi.value });
    if (error) return pesan('Gagal masuk. Periksa email, kata sandi, dan internet.');
    masuk();
  };
  sb.auth.getSession().then(({ data }) => data.session && masuk());
  window.addEventListener('online', antrekan);
}
