// Soal figural matriks tiga kali tiga, bentuk yang di internet biasa disebut "figural 9 kotak".
// Aturannya persegi Latin: tiap baris dan tiap kolom memuat setiap nilai tepat satu kali, untuk
// satu atau dua sifat sekaligus. Sel kanan bawah dikosongkan dan kuncinya dihitung dari aturan itu,
// sehingga tidak mungkin ada dua jawaban benar.
// Jalankan: node --experimental-strip-types scripts/_figural3.mjs
import assert from "node:assert";
import { BANGUN_BAWAAN, bacaBangun, samaBangun, tulisBangun } from "../lib/gambar.ts";
import { muat } from "./soal-helper.mjs";

const { S, simpan } = muat("tiu");
const g = (spec) => `[gbr:${spec}]`;
const B = (ubah) => tulisBangun({ ...BANGUN_BAWAAN, ...ubah });

/** Persegi Latin tiga kali tiga: baris ke-i digeser i langkah, jadi tiap nilai muncul sekali per baris dan per kolom. */
const latin = (nilai, geser = 1) => [0, 1, 2].map((b) => [0, 1, 2].map((k) => nilai[(k + b * geser) % 3]));

/** Memastikan aturan itu benar-benar berlaku sebelum soalnya ditulis. */
function periksaLatin(sel, ambil) {
  for (let i = 0; i < 3; i++) {
    const baris = new Set([0, 1, 2].map((k) => ambil(sel[i * 3 + k])));
    const kolom = new Set([0, 1, 2].map((b) => ambil(sel[b * 3 + i])));
    assert.equal(baris.size, 3, `baris ${i + 1} mengulang nilai`);
    assert.equal(kolom.size, 3, `kolom ${i + 1} mengulang nilai`);
  }
}

let n = 0;

function tambahMatriks(difficulty, sel, pengocoh, bahas, benih) {
  const kunci = sel[8];
  const tampil = [...sel.slice(0, 8), "?"];
  const semua = [kunci, ...pengocoh];
  assert.equal(new Set(semua).size, 5, `pilihan kembar: ${semua.join(" | ")}`);
  for (const p of pengocoh) assert.ok(!samaBangun(bacaBangun(p), bacaBangun(kunci)), `pengecoh sama dengan kunci: ${p}`);
  const daftar = semua.map((o, i) => [((benih * 41 + i * 19) % 89) + i * 0.001, o]).sort((a, b) => a[0] - b[0]).map(([, o]) => o);
  S(
    "TIU-FIG",
    difficulty,
    `Perhatikan matriks berikut. Tiap baris dan tiap kolom memuat setiap pilihan tepat satu kali.\n\n${g("m3:" + tampil.join("|"))}\n\nBangun yang tepat untuk mengisi kotak kosong adalah`,
    daftar.map(g),
    daftar.indexOf(kunci),
    bahas,
    n,
  );
  n++;
}

// 1. Persegi Latin atas banyak sisi.
for (const nilai of [
  [3, 4, 5],
  [4, 5, 6],
  [5, 6, 7],
  [3, 5, 7],
]) {
  const kotak = latin(nilai).flat();
  const sel = kotak.map((s) => B({ sisi: s }));
  periksaLatin(sel, (x) => bacaBangun(x).sisi);
  const kunci = bacaBangun(sel[8]).sisi;
  const lain = nilai.filter((s) => s !== kunci);
  tambahMatriks(
    2,
    sel,
    [B({ sisi: lain[0] }), B({ sisi: lain[1] }), B({ sisi: kunci, isi: "penuh" }), B({ sisi: kunci, dalam: 3 })],
    `Baris ketiga sudah memuat dua bangun, dan kolom ketiga juga. Bangun yang belum muncul di keduanya hanya satu, yaitu segi ${kunci}. Dua pilihan lain memang bersisi ${kunci} tetapi isinya atau bagian dalamnya berbeda, padahal matriks ini hanya mengatur jumlah sisi.`,
    n,
  );
}

// 2. Persegi Latin atas isi, dengan jumlah sisi tetap per baris.
for (const [a, b, c] of [
  [3, 4, 5],
  [4, 6, 8],
  [5, 6, 7],
]) {
  const isi = latin(["polos", "arsir", "penuh"]).flat();
  const sisi = [a, a, a, b, b, b, c, c, c];
  const sel = isi.map((x, i) => B({ sisi: sisi[i], isi: x }));
  periksaLatin(sel, (x) => bacaBangun(x).isi);
  const k = bacaBangun(sel[8]);
  const lainIsi = ["polos", "arsir", "penuh"].filter((x) => x !== k.isi);
  tambahMatriks(
    3,
    sel,
    [B({ sisi: c, isi: lainIsi[0] }), B({ sisi: c, isi: lainIsi[1] }), B({ sisi: b, isi: k.isi }), B({ sisi: a, isi: k.isi })],
    `Dua aturan berjalan bersamaan. Jumlah sisi ditentukan barisnya, jadi baris ketiga seluruhnya segi ${c}. Isinya yang berputar: tiap baris dan tiap kolom memuat polos, arsir, dan penuh masing-masing sekali, sehingga kotak kosong harus ${k.isi}. Periksa kedua aturan itu terpisah, jangan sekaligus.`,
    n,
  );
}

// 3. Persegi Latin atas banyak titik di dalam lingkaran.
for (const nilai of [
  [1, 2, 3],
  [2, 3, 4],
  [1, 3, 5],
]) {
  const kotak = latin(nilai, 2).flat();
  const sel = kotak.map((t) => B({ sisi: 0, titik: t }));
  periksaLatin(sel, (x) => bacaBangun(x).titik);
  const kunci = bacaBangun(sel[8]).titik;
  const lain = nilai.filter((t) => t !== kunci);
  tambahMatriks(
    2,
    sel,
    [B({ sisi: 0, titik: lain[0] }), B({ sisi: 0, titik: lain[1] }), B({ sisi: 4, titik: kunci }), B({ sisi: 0, titik: kunci, isi: "arsir" })],
    `Yang diatur di sini banyaknya titik. Lihat baris ketiga: dua nilai sudah ada, sehingga nilai ketiga tinggal satu kemungkinan. Kolom ketiga memberi jawaban yang sama, dan itulah cara memeriksa ulang tanpa menghitung seluruh matriks.`,
    n,
  );
}

simpan();
