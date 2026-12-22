/**
 * Bentuk untuk soal penalaran gambar.
 *
 * Satu bentuk adalah kisi persegi berisi sel terisi dan kosong, ditulis sebagai baris "0" dan "1"
 * yang dipisah garis miring: "1100/1000/1000/0000" adalah huruf L pada kisi empat kali empat.
 *
 * Bank soal hanya punya kolom teks, jadi bentuk ditanam di dalam kalimat soal dan pilihan memakai
 * penanda [gbr:...], lalu digambar ulang di peramban. Dengan begitu tidak ada kolom baru di basis
 * data, pemeriksaan soal ganda tetap bekerja, dan kunci jawabannya bisa dihitung, bukan ditulis
 * tangan: memutar dan mencerminkan kisi adalah operasi yang hasilnya pasti.
 */

export type Kisi = boolean[][];

export const PENANDA = /\[gbr:([^\]]+)\]/g;

/** "1100/1000" → kisi. Melempar bila barisnya tidak sama panjang atau bukan persegi. */
export function baca(spec: string): Kisi {
  const baris = spec.trim().split("/");
  const n = baris.length;
  if (n < 2) throw new Error(`kisi minimal dua baris: ${spec}`);
  return baris.map((b) => {
    if (b.length !== n) throw new Error(`kisi harus persegi ${n}x${n}, baris "${b}" panjangnya ${b.length}`);
    return [...b].map((c) => {
      if (c !== "0" && c !== "1") throw new Error(`sel hanya boleh 0 atau 1, ditemukan "${c}"`);
      return c === "1";
    });
  });
}

export const tulis = (k: Kisi) => k.map((b) => b.map((s) => (s ? "1" : "0")).join("")).join("/");

/** Searah jarum jam. Sembilan puluh derajat: baris pertama menjadi kolom terakhir. */
export function putar(k: Kisi, derajat: 90 | 180 | 270): Kisi {
  const n = k.length;
  const sekali = (g: Kisi) => g.map((_, i) => g.map((b) => b[i]).reverse());
  let hasil = sekali(k);
  for (let i = 90; i < derajat; i += 90) hasil = sekali(hasil);
  return hasil;
}

/** Sumbu tegak menukar kiri dan kanan; sumbu datar menukar atas dan bawah. */
export const cermin = (k: Kisi, sumbu: "tegak" | "datar"): Kisi => (sumbu === "tegak" ? k.map((b) => [...b].reverse()) : [...k].reverse());

export const sama = (a: Kisi, b: Kisi) => tulis(a) === tulis(b);

export const terisi = (k: Kisi) => k.reduce((n, b) => n + b.filter(Boolean).length, 0);

/** Menumpuk dua kisi. null bila ada sel yang bertabrakan, jadi potongan tidak bisa saling menimpa. */
export function gabung(a: Kisi, b: Kisi): Kisi | null {
  if (a.length !== b.length) return null;
  const hasil: Kisi = [];
  for (let i = 0; i < a.length; i++) {
    const baris: boolean[] = [];
    for (let j = 0; j < a.length; j++) {
      if (a[i][j] && b[i][j]) return null;
      baris.push(a[i][j] || b[i][j]);
    }
    hasil.push(baris);
  }
  return hasil;
}

/** Keempat perputaran sebuah bentuk, tanpa yang kembar: dipakai untuk menolak soal bermakna ganda. */
export function semuaPutaran(k: Kisi): Kisi[] {
  const semua = [k, putar(k, 90), putar(k, 180), putar(k, 270)];
  return semua.filter((g, i) => semua.findIndex((h) => sama(g, h)) === i);
}

/** Bentuk yang layak jadi bahan soal cermin maupun putar.
    Syaratnya bukan sekadar tidak setangkup: bayangannya tidak boleh sama dengan salah satu
    perputarannya. Persegi dua kali dua di sudut, misalnya, bayangan tegaknya persis sama dengan
    hasil putar sembilan puluh derajat, sehingga soal "mana yang dicerminkan" punya dua jawaban. */
export function asimetris(k: Kisi) {
  const putaran = semuaPutaran(k);
  if (putaran.length !== 4) return false;
  return ![cermin(k, "tegak"), cermin(k, "datar")].some((b) => putaran.some((p) => sama(b, p)));
}

/** Memisah teks menjadi potongan biasa dan potongan bergambar, untuk dirender komponen. */
export function pecah(teks: string): { jenis: "teks" | "gambar"; isi: string }[] {
  const keping: { jenis: "teks" | "gambar"; isi: string }[] = [];
  let akhir = 0;
  for (const c of teks.matchAll(PENANDA)) {
    if (c.index > akhir) keping.push({ jenis: "teks", isi: teks.slice(akhir, c.index) });
    keping.push({ jenis: "gambar", isi: c[1] });
    akhir = c.index + c[0].length;
  }
  if (akhir < teks.length) keping.push({ jenis: "teks", isi: teks.slice(akhir) });
  return keping;
}

/** true bila teks memuat setidaknya satu bentuk. */
export const bergambar = (teks: string) => new RegExp(PENANDA.source).test(teks);

/* ───────── Bangun bergaris ─────────
   Kisi di atas cukup untuk putar, cermin, dan sambung, tetapi soal figural SKD yang sebenarnya
   memakai bangun bergaris: segitiga sampai segi delapan, berisi polos, arsir, atau penuh, kadang
   dengan bangun lain di dalamnya, titik, atau panah. Bentuk itu ditulis sebagai pasangan kunci
   dan nilai: "sisi=5;isi=arsir;putar=30;dalam=3". Semua nilainya angka atau kata terbatas,
   sehingga aturan deret maupun matriks bisa dihitung dan diperiksa, bukan dipercaya. */

export type Bangun = { sisi: number; isi: "polos" | "arsir" | "penuh"; putar: number; dalam: number; titik: number; panah: number };

export const BANGUN_BAWAAN: Bangun = { sisi: 4, isi: "polos", putar: 0, dalam: 0, titik: 0, panah: -1 };

const ISI = ["polos", "arsir", "penuh"] as const;

/** "sisi=5;isi=arsir" → bangun. sisi=0 berarti lingkaran. panah=-1 berarti tanpa panah. */
export function bacaBangun(spec: string): Bangun {
  const b = { ...BANGUN_BAWAAN };
  for (const bagian of spec.trim().split(";")) {
    const [k, v] = bagian.split("=");
    if (k === "isi") {
      if (!ISI.includes(v as (typeof ISI)[number])) throw new Error(`isi tidak dikenal: ${v}`);
      b.isi = v as Bangun["isi"];
      continue;
    }
    if (!(k in b)) throw new Error(`kunci bangun tidak dikenal: ${k}`);
    const n = Number(v);
    if (!Number.isFinite(n)) throw new Error(`nilai ${k} bukan angka: ${v}`);
    (b as unknown as Record<string, number>)[k] = n;
  }
  if (b.sisi !== 0 && (b.sisi < 3 || b.sisi > 8)) throw new Error(`sisi di luar jangkauan: ${b.sisi}`);
  if (b.dalam !== 0 && (b.dalam < 3 || b.dalam > 8)) throw new Error(`sisi dalam di luar jangkauan: ${b.dalam}`);
  if (b.titik < 0 || b.titik > 6) throw new Error(`titik di luar jangkauan: ${b.titik}`);
  return b;
}

export const tulisBangun = (b: Bangun) =>
  (["sisi", "isi", "putar", "dalam", "titik", "panah"] as const)
    .filter((k) => b[k] !== BANGUN_BAWAAN[k])
    .map((k) => `${k}=${b[k]}`)
    .join(";") || "sisi=4";

export const samaBangun = (a: Bangun, b: Bangun) => tulisBangun(a) === tulisBangun(b);

/** Bentuk kisi ditulis hanya dengan 0, 1, dan garis miring; selain itu dianggap bangun bergaris. */
export const jenisBentuk = (spec: string) => (/^[01/]+$/.test(spec.trim()) ? "kisi" : "bangun");

/** Penanda matriks tiga kali tiga: "m3:" diikuti sembilan sel yang dipisah garis tegak,
    salah satunya "?" sebagai sel yang ditanyakan. Dipisahkan dari deret karena tata letaknya
    berbeda dan aturannya berlaku per baris dan per kolom, bukan sepanjang satu garis. */
export const AWALAN_MATRIKS = "m3:";

export function bacaMatriks(spec: string): string[] {
  const sel = spec.slice(AWALAN_MATRIKS.length).split("|");
  if (sel.length !== 9) throw new Error(`matriks butuh sembilan sel, ada ${sel.length}`);
  if (sel.filter((s) => s === "?").length !== 1) throw new Error("matriks harus punya tepat satu sel yang ditanyakan");
  return sel;
}

export const adaMatriks = (spec: string) => spec.startsWith(AWALAN_MATRIKS);
