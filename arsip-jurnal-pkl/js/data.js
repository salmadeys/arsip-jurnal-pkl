const KEY = "pkl-tjkt2-v1",
  TABS = [
    "Beranda",
    "Jurnal & Absensi",
    "Karya & Bukti",
    "Standar 5 Modul",
    "Titik T1–T5",
    "Laporan",
  ];
const MOD = [
  [
    "Artikel & Blog (SEO/GEO/EEAT)",
    [
      "Judul dan struktur heading jelas",
      "Sumber tepercaya dicantumkan",
      "Ditulis dari pengalaman sendiri",
      "Meta deskripsi dan tautan publik",
    ],
  ],
  [
    "GitHub & LinkedIn Profesional",
    [
      "Profil dan README rapi",
      "Pengalaman magang dicantumkan",
      "Post karya berisi screenshot",
      "Post memuat pelajaran dan link bukti",
    ],
  ],
  [
    "Project & Dokumentasi",
    ["Tujuan dan topologi", "Langkah dapat diulang", "Hasil uji", "Tanpa password di repo"],
  ],
  [
    "Kolaborasi Tim",
    ["Pembagian peran tertulis", "Kontribusi masing-masing terlihat", "Ada saling tinjau"],
  ],
  [
    "Etika Penggunaan AI",
    [
      "Alat AI disebutkan",
      "Bagian bantuan AI dijelaskan",
      "Hasil diverifikasi sendiri",
      "Data rahasia tidak dimasukkan",
    ],
  ],
];
const TT = [
  "Karya bukti LINUX-01",
  "Karya bukti LINUX-02",
  "Artikel tutorial Linux",
  "Praktik lab / badge Linux",
  "Proyek jaringan nyata",
];
const CAT = [
    "Artikel/Blog",
    "Repo GitHub",
    "Video Demo",
    "Konfigurasi Jaringan/Linux",
    "Dokumentasi",
  ],
  JAL = ["Misi Harian", "Tugas Mingguan", "Artikel Pribadi"],
  ST = ["Hadir", "Izin", "Sakit", "Libur Nasional"];
function user(nama, absen) {
  return {
    nama,
    absen,
    p: {
      peran: "Peserta PKL",
      tempat: "",
      pembimbing: "",
      periode: "",
      github: "",
      linkedin: "",
      bab1: "Latar belakang, tujuan, dan manfaat PKL bagi siswa TJKT.",
      bab2: "Profil tempat PKL, bidang kerja, dan struktur organisasi.",
      tutup: "PKL menambah keterampilan jaringan, Linux, dan dokumentasi kerja.",
    },
    j: [],
    m: MOD.map(() => ({
      s: "Belum Lulus",
      c: [],
      url: "",
      note: "",
      log: [],
      ai: "",
      bagian: "",
      uji: "",
    })),
    t: TT.map((x, i) => ({
      judul: i ? "" : "Implementasi DNS Server Lokal Menggunakan BIND9 pada Debian 12",
      s: "Belum ada karya",
      j: "",
      url: "",
      due: i ? "" : "2027-01-04",
    })),
    draft: {},
  };
}
function seed() {
  let d = {
    u: "salma",
    users: { salma: user("Salma Desya Gita", 29), zahra: user("Zahra Shanika Twin", 33) },
  };
  const add = (k, tgl, judul, jalur, cat) =>
    d.users[k].j.push({
      id: k + tgl,
      tgl,
      status: "Hadir",
      in: "08:00",
      out: "16:00",
      komp: "Administrasi Linux & Jaringan",
      judul,
      uraian: "[CONTOH] Ganti dengan kegiatan asli.",
      jalur,
      cat,
      url: "",
      tim: false,
      peran: "",
      contoh: true,
    });
  add("salma", "2026-12-21", "Instalasi Debian 12 di mesin virtual", "Misi Harian", CAT[3]);
  add("salma", "2026-12-22", "Catatan belajar perintah dasar Linux", "Artikel Pribadi", CAT[0]);
  add("zahra", "2026-12-21", "Crimping kabel UTP dan uji koneksi", "Misi Harian", CAT[4]);
  add("zahra", "2026-12-22", "Konfigurasi IP statis pada Debian", "Tugas Mingguan", CAT[3]);
  d.users.salma.m[1] = {
    ...d.users.salma.m[1],
    s: "Perlu Revisi",
    note: "[Contoh reviewer] Tambahkan pengalaman magang di LinkedIn, lalu buat post karya berisi screenshot, pelajaran, dan link bukti.",
  };
  return d;
}
