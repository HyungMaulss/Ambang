import { dasarProdi, padananProdi } from "./padanan.ts";

// Logika formasi tanpa React/Supabase (bisa dites): baca CSV impor admin, normalisasi baris, kecocokan jurusan,
// rekomendasi, kesiapan, dan "Saring pilihanku" (cara saring diadaptasi dari panduan Pilih Formasi @asn.motion).

export type Formasi = {
  id?: number;
  tahun: number;
  instansi: string;
  jabatan: string;
  lokasi: string;
  pendidikan: string; // kualifikasi, mis. "S-1 Akuntansi; S-1 Manajemen"
  jenjang: string; // SMA, D-III, S-1, S-2, ...
  jenis_formasi: string; // Umum, Cumlaude, Disabilitas, ...
  kebutuhan: number; // kuota
  jml_prodi: number; // jumlah prodi yang boleh melamar (0 = belum diketahui)
  pusat_daerah: string; // Pusat (kementerian/lembaga) atau Daerah (pemprov/pemkab/pemkot)
  syarat: string; // syarat tambahan, mis. TOEFL, STR; kosong = tidak ada
  tes_tambahan: string; // kosong = hanya tes CAT (SKD & SKB berbasis CAT)
  gaji_min?: number | null; // Rupiah per bulan dari pengumuman resmi; null = tidak dicantumkan
  gaji_max?: number | null;
};

/** CSV sederhana yang aman untuk tanda kutip dan baris baru dalam kutip. Pemisah koma atau titik koma dideteksi dari baris judul. */
export function parseCsv(text: string): string[][] {
  const src = text.replace(/^﻿/, "");
  const nl = src.indexOf("\n");
  const firstLine = nl === -1 ? src : src.slice(0, nl);
  const sep = (firstLine.match(/;/g)?.length ?? 0) > (firstLine.match(/,/g)?.length ?? 0) ? ";" : ",";
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quoted) {
      if (c === '"' && src[i + 1] === '"') (cell += '"', i++);
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === sep) (row.push(cell), (cell = ""));
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && src[i + 1] === "\n") i++;
      row.push(cell);
      if (row.some((x) => x.trim() !== "")) rows.push(row);
      row = [];
      cell = "";
    } else cell += c;
  }
  row.push(cell);
  if (row.some((x) => x.trim() !== "")) rows.push(row);
  return rows;
}

// Nama kolom yang diterima (huruf kecil tanpa spasi/tanda baca) → kolom tabel. Termasuk nama kolom ala Excel @asn.motion.
const ALIASES: Record<string, keyof Formasi> = {
  tahun: "tahun",
  instansi: "instansi",
  namainstansi: "instansi",
  jabatan: "jabatan",
  namajabatan: "jabatan",
  namajabatanformasi: "jabatan",
  lokasi: "lokasi",
  unitkerja: "lokasi",
  lokasiformasi: "lokasi",
  lokasipenempatan: "lokasi",
  pendidikan: "pendidikan",
  kualifikasipendidikan: "pendidikan",
  jurusan: "pendidikan",
  prodi: "pendidikan",
  jenjang: "jenjang",
  jenjangpendidikan: "jenjang",
  jenisformasi: "jenis_formasi",
  jenis: "jenis_formasi",
  kebutuhan: "kebutuhan",
  kuota: "kebutuhan",
  jumlahkebutuhan: "kebutuhan",
  jumlahformasi: "kebutuhan",
  formasi: "kebutuhan",
  jmlprodi: "jml_prodi",
  jmlprodibolehdaftar: "jml_prodi",
  jumlahprodi: "jml_prodi",
  pusatdaerah: "pusat_daerah",
  syarat: "syarat",
  syarattambahan: "syarat",
  testambahan: "tes_tambahan",
  seleksitambahan: "tes_tambahan",
  tahapantambahan: "tes_tambahan",
  gajimin: "gaji_min",
  gajiminimal: "gaji_min",
  gajimax: "gaji_max",
  gajimaks: "gaji_max",
  gajimaksimal: "gaji_max",
};
const key = (s: string) => s.toLowerCase().replace(/[^a-z]/g, "");

export const TEMPLATE_HEADER = "tahun,instansi,jabatan,pusat_daerah,lokasi,pendidikan,jenjang,jenis_formasi,kebutuhan,jml_prodi,syarat,tes_tambahan,gaji_min,gaji_max";

/** Banyak prodi dalam teks kualifikasi (dipisah titik koma atau baris baru). */
export const countProdi = (p: string) =>
  p
    .split(/[;\n]+/)
    .map((x) => x.trim())
    .filter(Boolean).length;
const dash = (v: string) => v.replace(/^(-|tidak ada|tidak|none)$/i, "");
/** Buang rujukan "lihat lampiran" yang tidak berguna di aplikasi, mis. "Kantor pusat (12 unit, lihat Lampiran I)" → "Kantor pusat (12 unit)". */
export const tanpaLampiran = (s: string) =>
  s
    .replace(/[,;]?\s*(lihat|rincian[^()]*?di)\s+lampiran[^()]*/gi, "")
    .replace(/\s*\(\s*\)/g, "")
    .trim();
/** "9.600.000,00" / "Rp9600000" → 9600000; kosong → null. */
const rupiah = (v: string) => Math.round(Number(v.replace(/,\d{1,2}$/, "").replace(/[^\d]/g, ""))) || null;
const num = (v: string) => Math.max(0, Math.round(Number(v.replace(/[^\d]/g, "")) || 0));

/** Rasio kursi per prodi (alat bantu dari panduan @asn.motion, bukan aturan resmi). null bila jumlah prodi belum diketahui. */
export const rasio = (kuota: number, prodi: number) => (prodi > 0 ? kuota / prodi : null);
const jt = (n: number) => (n / 1e6).toLocaleString("id-ID", { maximumFractionDigits: 1 });
/** Rentang gaji ringkas, mis. "Rp9,6–11,5 jt". "-" bila instansi tidak mencantumkannya. */
/** Angka gaji dalam juta tanpa "Rp", untuk kotak angka: "9,6–11,5". "–" bila tidak dicantumkan. */
export const fmtJuta = (min?: number | null, max?: number | null) =>
  !min && !max ? "–" : min && max && min !== max ? `${jt(min)}–${jt(max)}` : jt((min || max)!);
export const fmtGaji = (min?: number | null, max?: number | null) =>
  !min && !max ? "-" : min && max && min !== max ? `Rp${jt(min)}–${jt(max)} jt` : `Rp${jt((min || max)!)} jt`;

// Singkatan resmi yang umum dipakai; slug = nama file logo di public/logo.
const INSTANSI: [RegExp, string, string][] = [
  [/badan gizi/i, "BGN", "bgn"],
  [/kependudukan|bkkbn/i, "BKKBN", "bkkbn"],
  [/badan pemeriksa keuangan/i, "BPK", "bpk"],
  [/pengawasan keuangan/i, "BPKP", "bpkp"],
  [/pusat statistik/i, "BPS", "bps"],
  [/siber dan sandi/i, "BSSN", "bssn"],
  [/imigrasi/i, "IMIPAS", "imipas"],
  [/kejaksaan/i, "KEJAKSAAN", "kejagung"],
  [/hak asasi/i, "KemenHAM", "kemenham"],
  [/kehutanan/i, "Kemenhut", "kemenhut"],
  [/kementerian keuangan/i, "Kemenkeu", "kemenkeu"],
  [/koperasi/i, "Kemenkop", "kemenkop"],
  [/kementerian hukum$/i, "Kemenkum", "kemenkum"],
  [/pertanian/i, "Kementan", "kementan"],
  [/luar negeri/i, "Kemlu", "kemlu"],
  [/kelautan/i, "KKP", "kkp"],
  [/mahkamah agung/i, "MA", "ma"],
  [/kepolisian|polri/i, "POLRI", "polri"],
];
/** Singkatan + slug logo instansi; instansi lain memakai inisial kata penting. */
export function instansiInfo(nama: string) {
  const hit = INSTANSI.find(([r]) => r.test(nama.trim()));
  if (hit) return { singkat: hit[1], slug: hit[2] };
  const ini = nama
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w) && !/^(Dan|Republik|Indonesia)$/i.test(w))
    .map((w) => w[0])
    .join("")
    .slice(0, 5);
  return { singkat: ini || nama.slice(0, 3).toUpperCase(), slug: "" };
}

export const fmtRasio = (r: number | null) => (r === null ? "-" : r.toFixed(2).replace(".", ","));

/** Ubah hasil CSV jadi baris formasi + daftar kesalahan per baris (nomor baris sesuai file). */
export function toFormasi(rows: string[][], defaultYear: number) {
  const [head, ...body] = rows;
  const cols = (head ?? []).map((h) => ALIASES[key(h)]);
  const missing = (["instansi", "jabatan", "pendidikan"] as const).filter((c) => !cols.includes(c));
  if (missing.length) return { items: [] as Formasi[], errors: [`Kolom wajib tidak ada: ${missing.join(", ")}.`] };
  const items: Formasi[] = [];
  const errors: string[] = [];
  body.forEach((r, i) => {
    const get = (c: keyof Formasi) => (r[cols.indexOf(c)] ?? "").trim();
    const pendidikan = get("pendidikan");
    const f: Formasi = {
      tahun: Number(get("tahun")) || defaultYear,
      instansi: get("instansi"),
      jabatan: get("jabatan"),
      lokasi: tanpaLampiran(get("lokasi")),
      pendidikan,
      jenjang: get("jenjang") || guessJenjang(pendidikan),
      jenis_formasi: get("jenis_formasi") || "Umum",
      kebutuhan: num(get("kebutuhan")),
      // jml_prodi 0 yang ditulis eksplisit = belum diketahui (mis. prodi hanya di lampiran), jangan ditebak.
      jml_prodi: get("jml_prodi") ? num(get("jml_prodi")) : countProdi(pendidikan),
      pusat_daerah: get("pusat_daerah") || guessPusatDaerah(get("instansi")),
      syarat: dash(get("syarat")),
      tes_tambahan: dash(get("tes_tambahan")),
      gaji_min: rupiah(get("gaji_min")),
      gaji_max: rupiah(get("gaji_max")),
    };
    if (!f.instansi || !f.jabatan || !f.pendidikan) errors.push(`Baris ${i + 2}: instansi, jabatan, dan pendidikan wajib diisi.`);
    else items.push(f);
  });
  return { items, errors };
}

/** Kementerian/lembaga = Pusat; pemerintah provinsi/kabupaten/kota = Daerah. */
export function guessPusatDaerah(instansi: string) {
  if (!instansi) return "";
  return /(pemerintah (provinsi|kabupaten|kota)|pemprov|pemkab|pemkot|kabupaten|provinsi|\bkota\b)/i.test(instansi) ? "Daerah" : "Pusat";
}

/** Tebak jenjang dari teks kualifikasi, mis. "S-1 Akuntansi" → "S-1". */
export function guessJenjang(p: string) {
  const m = p.toUpperCase().match(/\b(SMA|SMK|SLTA|D-?I{1,3}V?|D-?[1-4]|S-?[1-3])\b/);
  if (!m) return "";
  const j = m[1].replace(/^D-?/, "D-").replace(/^S-?/, "S-");
  return ({ "D-1": "D-I", "D-2": "D-II", "D-3": "D-III", "D-4": "D-IV" } as Record<string, string>)[j] ?? (j === "SLTA" ? "SMA" : j);
}

// Awalan jenjang di nama prodi: "S-1 ", "D-III ", "SMK ", "Profesi ".
const JENJANG_AWAL = /^((s|d)\s*-?\s*[0-9iv]+|sma|smk|slta|profesi)\s+/i;
const normProdi = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\b([sd]) (\d|i{1,3}v?|iv)\b/g, "$1$2")
    .trim();
export const tanpaJenjang = (p: string) => p.trim().replace(JENJANG_AWAL, "");

/** Prodi sama persis: "S-1 Informatika" ≠ "S-1 Teknik Informatika". Jurusan tanpa jenjang cocok dengan jenjang apa saja. */
export function prodiSama(prodi: string, jurusan: string) {
  const j = jurusan.trim();
  if (!j) return false;
  return JENJANG_AWAL.test(j) ? normProdi(prodi) === normProdi(j) : normProdi(tanpaJenjang(prodi)) === normProdi(j);
}

// Kata pengisi yang boleh ada di data walau pengguna tidak menuliskannya ("Ilmu Hukum" untuk "Hukum").
const PENGISI = "(ilmu|studi|program\\s+studi|bidang|jurusan)\\s+";

/**
 * Regex Postgres (dipakai dengan imatch) untuk mencari prodi di kolom pendidikan "A; B; C".
 * padanan = true ikut menyertakan nama lain untuk program yang sama (lihat lib/padanan.ts).
 */
export function polaProdi(jurusan: string, padanan = false) {
  const j = jurusan.trim();
  if (!j) return "";
  const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+");
  const m = j.match(JENJANG_AWAL);
  const jenjang = m ? m[1].replace(/^([a-z]+)\s*-?\s*/i, (_, h: string) => `${esc(h)}\\s*-?\\s*`) : "(([a-z]{1,3}\\s*-?\\s*[0-9iv]+)|sma|smk|slta|profesi)";
  const nama = padanan ? padananProdi(tanpaJenjang(j)) : [tanpaJenjang(j)];
  // Hanya saat padanan menyala: nama boleh didahului kata pengisi dan diikuti "Umum",
  // seperti penulisan instansi di data. Tanpa padanan, pencocokan tetap persis seperti sebelumnya.
  const inti = nama.map((n) => (padanan ? `(${PENGISI})?${esc(n)}(\\s+umum)?` : esc(n))).join("|");
  return `(^|;|\\n)\\s*${m ? jenjang + "\\s+" : `(${jenjang}\\s+)?`}(${inti})\\s*(;|\\n|$)`;
}

/** Prodi sepadan: nama dasarnya sama atau terdaftar sebagai padanan. Jenjang tetap harus cocok bila ditulis. */
export function prodiSepadan(prodi: string, jurusan: string) {
  const j = jurusan.trim();
  if (!j) return false;
  if (JENJANG_AWAL.test(j) && guessJenjang(prodi) !== guessJenjang(j)) return false;
  const d = dasarProdi(tanpaJenjang(prodi));
  return !!d && padananProdi(tanpaJenjang(j)).includes(d);
}

export type Cocok = { level: 0 | 1 | 2; lewat: string };

/**
 * Kecocokan kualifikasi dengan jurusan pengguna.
 * 2 = namanya tercantum persis, 1 = tercantum lewat padanan (lewat = nama di pengumuman), 0 = tidak.
 */
export function cocokProdi(pendidikan: string, jurusan: string): Cocok {
  if (!jurusan.trim()) return { level: 0, lewat: "" };
  const list = pendidikan.split(/[;\n]+/).map((p) => p.trim()).filter(Boolean);
  if (list.some((p) => prodiSama(p, jurusan))) return { level: 2, lewat: "" };
  const pad = list.find((p) => prodiSepadan(p, jurusan));
  return pad ? { level: 1, lewat: pad } : { level: 0, lewat: "" };
}

/** Angka kecocokan saja; lihat cocokProdi bila perlu tahu lewat nama apa. */
export const matchJurusan = (pendidikan: string, jurusan: string) => cocokProdi(pendidikan, jurusan).level;

export const hanyaCat = (f: Pick<Formasi, "tes_tambahan">) => !f.tes_tambahan.trim();

/** Urutan rekomendasi: kecocokan jurusan, lalu rasio kursi per prodi, lalu kuota. Alasan ditampilkan apa adanya. */
export function rekomendasi(list: Formasi[], jurusan: string, limit = 6) {
  return list
    .map((f) => ({ f, c: cocokProdi(f.pendidikan, jurusan), r: rasio(f.kebutuhan, f.jml_prodi) }))
    .filter((x) => x.c.level > 0)
    // yang namanya persis selalu di atas yang cocok lewat padanan
    .sort((a, b) => b.c.level - a.c.level || (b.r ?? 0) - (a.r ?? 0) || b.f.kebutuhan - a.f.kebutuhan)
    .slice(0, limit)
    .map(({ f, c, r }) => ({
      f,
      rasio: r,
      alasan: [
        c.level === 2 ? "Jurusanmu tercantum" : `Padanan: ${c.lewat}`,
        r !== null ? `Rasio ${fmtRasio(r)}` : "",
        f.kebutuhan >= 10 ? `Kuota ${f.kebutuhan}` : "",
        hanyaCat(f) ? "Cukup tes CAT" : "",
      ].filter(Boolean),
    }));
}

/** Tingkat kesiapan dari tryout terbaik dan progres materi, plus kalimat penyemangat yang jujur. */
export function kesiapan(input: { best: { total: number; passed: boolean } | null; materiPct: number; tryoutCount: number }) {
  const { best, materiPct, tryoutCount } = input;
  if (best?.passed && materiPct >= 70)
    return { level: "Siap bersaing", pct: 100, pesan: "Skormu sudah lewat ambang dan materi hampir tuntas. Jaga ritme, tryout seminggu sekali." };
  if (best?.passed) return { level: "Hampir siap", pct: 80, pesan: "Kamu pernah lolos ambang. Tuntaskan materi yang masih kuning supaya hasilnya stabil." };
  if (tryoutCount > 0 || materiPct >= 30)
    return { level: "Sedang naik", pct: Math.max(35, Math.min(70, materiPct)), pesan: "Dasarnya sudah ada. Fokus ke subtes yang paling jauh dari ambang." };
  return { level: "Baru mulai", pct: 10, pesan: "Mulai dari satu sub-materi hari ini, lalu coba satu tryout untuk tahu posisimu." };
}

/* ---------- Saring pilihanku ---------- */

export type Jawab = "" | "ya" | "tidak" | "tidak-ada";
export type Kandidat = {
  id: string;
  jabatan: string;
  instansi: string;
  pusat_daerah: string;
  lokasi: string;
  kuota: number | null;
  prodi: number | null;
  syarat: string;
  jurusan: Jawab; // jurusan persis sama?
  syaratSiap: Jawab; // syarat tambahan sudah siap? (ya / tidak / tidak-ada)
  lokasiSiap: Jawab; // siap tinggal di lokasinya?
  catatan: string;
};
export type Hasil = { status: "Lanjut" | "Coret" | "Lengkapi dulu"; alasan: string; rasio: number | null; peringkat: number | null };

/** Status tiap kandidat + peringkat. Satu jawaban "tidak" langsung dicoret; yang lolos diurutkan rasio, lalu kuota, lalu urutan tulis. */
export function saring(list: Kandidat[]): Hasil[] {
  const base = list.map((k): Hasil => {
    const r = k.kuota !== null && k.prodi ? k.kuota / k.prodi : null;
    const gugur = [k.jurusan === "tidak" && "jurusan beda", k.syaratSiap === "tidak" && "syarat belum siap", k.lokasiSiap === "tidak" && "lokasi belum siap"].filter(Boolean);
    if (gugur.length) return { status: "Coret", alasan: gugur.join(", "), rasio: r, peringkat: null };
    if (k.kuota === null || !k.prodi || !k.jurusan || !k.syaratSiap || !k.lokasiSiap) return { status: "Lengkapi dulu", alasan: "masih ada isian kosong", rasio: r, peringkat: null };
    return { status: "Lanjut", alasan: "lolos saringan", rasio: r, peringkat: null };
  });
  base
    .map((h, i) => ({ h, i, k: list[i] }))
    .filter((x) => x.h.status === "Lanjut")
    .sort((a, b) => (b.h.rasio ?? 0) - (a.h.rasio ?? 0) || (b.k.kuota ?? 0) - (a.k.kuota ?? 0) || a.i - b.i)
    .forEach((x, n) => (x.h.peringkat = n + 1));
  return base;
}

/* ---------- Lokasi penempatan ---------- */

// Kolom lokasi berupa teks bebas ("Regional Jawa", "Kantor pusat Jakarta", "seluruh Indonesia"), jadi filter memakai pola teks.
const NASIONAL = "se(luruh)?[- ]?indonesia";
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+");
const PUSAT = "jakarta|(kantor|unit)\\s+pusat";
const PULAU: Record<string, { regional: string; prov: string[] }> = {
  Sumatera: { regional: "regional sumatera", prov: ["Aceh", "Sumatera Utara", "Sumatera Barat", "Riau", "Kepulauan Riau", "Jambi", "Sumatera Selatan", "Bangka Belitung", "Bengkulu", "Lampung"] },
  Jawa: { regional: "regional jawa", prov: ["DKI Jakarta", "Jawa Barat", "Banten", "Jawa Tengah", "Yogyakarta", "Jawa Timur"] },
  Kalimantan: { regional: "regional kalimantan", prov: ["Kalimantan Barat", "Kalimantan Tengah", "Kalimantan Selatan", "Kalimantan Timur", "Kalimantan Utara"] },
  "Bali & Nusa Tenggara": { regional: "regional sulawesi", prov: ["Bali", "Nusa Tenggara Barat", "Nusa Tenggara Timur"] },
  Sulawesi: { regional: "regional sulawesi", prov: ["Sulawesi Utara", "Gorontalo", "Sulawesi Tengah", "Sulawesi Barat", "Sulawesi Selatan", "Sulawesi Tenggara"] },
  Maluku: { regional: "regional sulawesi", prov: ["Maluku", "Maluku Utara"] },
  Papua: { regional: "regional sulawesi", prov: ["Papua", "Papua Barat", "Papua Barat Daya", "Papua Tengah", "Papua Pegunungan", "Papua Selatan"] },
};
// "Jakarta" juga cocok dengan unit/kantor pusat, yang hampir selalu di Jakarta.
// Singkatan yang dipakai di data (mis. "Polda Jateng", "Biddokkes Polda DIY").
const SINGKATAN_PROV: Record<string, string> = {
  "Sumatera Utara": "sumut", "Sumatera Barat": "sumbar", "Sumatera Selatan": "sumsel", "Kepulauan Riau": "kepri", "Bangka Belitung": "babel",
  "Jawa Barat": "jabar", "Jawa Tengah": "jateng", "Jawa Timur": "jatim", Yogyakarta: "diy",
  "Kalimantan Barat": "kalbar", "Kalimantan Tengah": "kalteng", "Kalimantan Selatan": "kalsel", "Kalimantan Timur": "kaltim", "Kalimantan Utara": "kaltara",
  "Nusa Tenggara Barat": "ntb", "Nusa Tenggara Timur": "ntt",
  "Sulawesi Utara": "sulut", "Sulawesi Tengah": "sulteng", "Sulawesi Barat": "sulbar", "Sulawesi Selatan": "sulsel", "Sulawesi Tenggara": "sultra",
  "Maluku Utara": "malut",
};
const namaPola = (p: string) => (p === "DKI Jakarta" ? `${PUSAT}|dki` : [esc(p), SINGKATAN_PROV[p]].filter(Boolean).join("|"));

export type OpsiLokasi = { label: string; jenis: "Nasional" | "Wilayah" | "Provinsi" | "Lainnya"; pola: string };
export const LOKASI: OpsiLokasi[] = [
  { label: "Seluruh Indonesia", jenis: "Nasional", pola: NASIONAL },
  { label: "Jakarta / kantor pusat", jenis: "Lainnya", pola: PUSAT },
  { label: "Luar negeri (Perwakilan RI)", jenis: "Lainnya", pola: "luar\\s+negeri|perwakilan\\s+ri" },
  ...Object.entries(PULAU).map(([pulau, { regional, prov }]) => ({
    // label wilayah dibedakan dari provinsi bernama sama (Papua, Maluku)
    label: pulau === "Maluku" ? "Kepulauan Maluku" : pulau.includes("&") ? pulau : `Pulau ${pulau}`,
    jenis: "Wilayah" as const,
    pola: [esc(regional), ...prov.map(namaPola), NASIONAL].join("|"),
  })),
  ...Object.values(PULAU).flatMap(({ regional, prov }) =>
    prov.map((p) => ({ label: p, jenis: "Provinsi" as const, pola: [namaPola(p), esc(regional), NASIONAL].join("|") })),
  ),
];

/** Regex Postgres (imatch) untuk kolom lokasi. Pilihan dari daftar ikut menyertakan formasi "seluruh Indonesia"/regional; teks bebas dicari apa adanya. */
export function polaLokasi(value: string) {
  const v = value.trim();
  if (!v) return "";
  return LOKASI.find((o) => o.label.toLowerCase() === v.toLowerCase())?.pola ?? esc(v);
}

/** Saran lokasi untuk kotak isian: kosong = pilihan umum, selain itu yang labelnya mengandung teks. */
export function saranLokasi(q: string, max = 12) {
  const k = q.trim().toLowerCase();
  return (k ? LOKASI.filter((o) => o.label.toLowerCase().includes(k)) : LOKASI.filter((o) => o.jenis !== "Provinsi")).slice(0, max);
}

/* ---------- Jenis formasi ---------- */

// Instansi menulis jenis yang sama dengan nama berbeda ("Cumlaude" / "Cum laude" / "Putra/Putri Lulusan Terbaik").
// Satu label dipakai di tampilan dan filter; varian aslinya dipakai saat menanyakan ke database.
const JENIS_VARIAN: Record<string, string[]> = {
  Umum: ["Umum"],
  Cumlaude: ["Cumlaude", "Cum laude", "Putra/Putri Lulusan Terbaik"],
  Disabilitas: ["Disabilitas", "Penyandang Disabilitas"],
  "Putra/Putri Papua": ["Putra/Putri Papua", "Orang Asli Papua"],
};
export const JENIS = Object.keys(JENIS_VARIAN);

/** Label seragam untuk jenis formasi apa adanya dari data. Jenis tak dikenal dibiarkan apa adanya. */
export function jenisUtama(v: string) {
  const t = v.trim();
  return JENIS.find((label) => JENIS_VARIAN[label].some((x) => x.toLowerCase() === t.toLowerCase())) ?? t;
}

/** Semua penulisan yang dipakai instansi untuk satu label, untuk dipakai dengan .in() di query. */
export const varianJenis = (label: string) => JENIS_VARIAN[label] ?? [label];
