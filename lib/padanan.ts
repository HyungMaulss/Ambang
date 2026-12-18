// Padanan nama program studi: nama yang berbeda di ijazah tetapi merujuk program yang sama.
// Dipakai supaya pelamar S-1 Hukum tidak kehilangan formasi yang menulis "S-1 Ilmu Hukum".
//
// Disusun konservatif dan sengaja tidak menebak: hanya nama yang memang dipakai bergantian
// oleh instansi di data formasi. Program yang berbeda isi tetap dianggap berbeda,
// mis. Manajemen Informatika dan Teknik Komputer bukan padanan Informatika.
// Rujukan susunan nama prodi: data pendidikan pada 712 formasi 2026 dari 18 instansi.

/** Kata di depan nama yang tidak membedakan program, mis. "Ilmu Hukum" = "Hukum". */
const AWALAN = /^(ilmu|studi|program studi|bidang|jurusan)\s+/;
/** Kata di belakang yang tidak membedakan program, mis. "Psikologi Umum" = "Psikologi". */
const AKHIRAN = /\s+umum$/;

// Nama yang dipakai bergantian untuk program yang sama. Semua huruf kecil, tanpa jenjang,
// dan sudah melewati AWALAN/AKHIRAN di atas (jadi "ilmu komputer" ditulis "komputer").
const GRUP: string[][] = [
  ["informatika", "teknik informatika", "teknologi informatika", "komputer"],
  ["administrasi negara", "administrasi publik"],
  ["statistik", "statistika"],
  ["sumber daya manusia", "sdm"],
  ["manajemen sumber daya manusia", "manajemen sdm"],
];

const rapikan = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

/** Nama dasar prodi untuk dibandingkan: huruf kecil, tanpa kata pengisi di depan dan belakang. */
export function dasarProdi(nama: string) {
  let s = rapikan(nama);
  let before = "";
  while (s !== before) {
    before = s;
    s = s.replace(AWALAN, "").replace(AKHIRAN, "").trim();
  }
  return s;
}

// nama dasar → semua nama dasar yang sepadan dengannya (termasuk dirinya)
const INDEKS = new Map<string, string[]>();
for (const grup of GRUP) {
  const anggota = grup.map(dasarProdi);
  for (const a of anggota) INDEKS.set(a, anggota);
}

/**
 * Semua nama dasar yang dianggap sama dengan nama ini, termasuk nama itu sendiri.
 * Satu nama tanpa padanan mengembalikan satu anggota saja.
 */
export function padananProdi(nama: string): string[] {
  const d = dasarProdi(nama);
  if (!d) return [];
  const grup = INDEKS.get(d);
  return grup ? [d, ...grup.filter((x) => x !== d)] : [d];
}

/** true bila kedua nama prodi merujuk program yang sama (nama dasarnya sama atau sepadan). */
export const sepadan = (a: string, b: string) => {
  const da = dasarProdi(a);
  return !!da && padananProdi(b).includes(da);
};
