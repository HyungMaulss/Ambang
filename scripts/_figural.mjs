// Soal penalaran gambar: pencerminan, perputaran, deret berputar, dan menyambung potongan.
// Setiap kunci dihitung dari kisinya, tidak ditulis tangan, dan setiap pengecoh diperiksa agar
// benar-benar salah. Jalankan dengan: node --experimental-strip-types scripts/_figural.mjs
import assert from "node:assert";
import { asimetris, baca, cermin, gabung, putar, sama, tulis } from "../lib/gambar.ts";
import { muat } from "./soal-helper.mjs";

const { S, simpan } = muat("tiu");
const g = (spec) => `[gbr:${spec}]`;

// Bentuk dasar. Semuanya harus lolos asimetris(): bayangannya tidak boleh sama dengan salah satu
// perputarannya, kalau tidak soal cermin maupun putar punya lebih dari satu jawaban benar.
// Dipilih dari penelusuran seluruh kisi empat kali empat: lima sampai enam sel, bersambung,
// memakai lebar penuh, dan lolos asimetris(). Menebak bentuk dengan tangan berkali-kali gagal.
const BENTUK = [
  "0001/0001/1111/0000",
  "0010/1110/0010/0010",
  "0100/0100/1100/0100",
  "0100/1100/1000/1100",
  "0111/1100/0100/0000",
  "1000/1100/0111/0000",
  "1100/0100/0111/0000",
  "1110/0011/0000/0000",
];
for (const b of BENTUK) assert.ok(asimetris(baca(b)), `bentuk bermakna ganda: ${b}`);
assert.equal(new Set(BENTUK).size, BENTUK.length, "ada bentuk dasar yang kembar");

/** Lima pilihan wajib berbeda satu sama lain, dan hanya yang pertama boleh benar. */
function opsi(kunci, pengocoh) {
  const semua = [kunci, ...pengocoh];
  assert.equal(new Set(semua).size, 5, `pilihan kembar: ${semua.join(" | ")}`);
  for (const p of pengocoh) assert.notEqual(p, kunci);
  return semua;
}

/** Mengacak tetap: urutan pilihan tidak selalu menaruh kunci di A, tapi hasilnya sama tiap kali dijalankan. */
function sebar(semua, benih) {
  const urut = semua.map((o, i) => [((benih * 31 + i * 17) % 101) + i * 0.001, o]).sort((a, b) => a[0] - b[0]);
  return urut.map(([, o]) => o);
}

function tambah(difficulty, body, kunci, pengocoh, bahas, benih) {
  const daftar = sebar(opsi(kunci, pengocoh), benih);
  S("TIU-FIG", difficulty, body, daftar.map(g), daftar.indexOf(kunci), bahas);
}

let n = 0;

// 1. Pencerminan. Pengecohnya ketiga perputaran dan bayangan pada sumbu yang satunya,
//    yaitu persis pilihan yang menggoda ketika cermin dan putar tertukar.
for (const b of BENTUK) {
  const k = baca(b);
  for (const sumbu of ["tegak", "datar"]) {
    const kunci = tulis(cermin(k, sumbu));
    const lain = sumbu === "tegak" ? "datar" : "tegak";
    tambah(
      2,
      `Bayangan bentuk ${g(b)} pada cermin dengan sumbu ${sumbu} adalah`,
      kunci,
      [tulis(putar(k, 90)), tulis(putar(k, 180)), tulis(putar(k, 270)), tulis(cermin(k, lain))],
      sumbu === "tegak"
        ? "Sumbu tegak menukar kiri dengan kanan, sedangkan atas dan bawah tidak berubah. Pilihan lain adalah hasil perputaran, yang mempertahankan arah putar bentuknya, atau bayangan pada sumbu datar."
        : "Sumbu datar menukar atas dengan bawah, sedangkan kiri dan kanan tidak berubah. Perhatikan sel yang menjorok: setelah dicerminkan ia pindah ke baris pasangannya, bukan ke kolom lain.",
      n++,
    );
  }
}

// 2. Perputaran searah jarum jam.
for (const b of BENTUK) {
  const k = baca(b);
  for (const [derajat, kata] of [
    [90, "sembilan puluh"],
    [180, "seratus delapan puluh"],
    [270, "dua ratus tujuh puluh"],
  ]) {
    const kunci = tulis(putar(k, derajat));
    const sisa = [90, 180, 270].filter((d) => d !== derajat).map((d) => tulis(putar(k, d)));
    tambah(
      derajat === 180 ? 1 : 2,
      `Bentuk ${g(b)} diputar ${kata} derajat searah jarum jam. Hasilnya adalah`,
      kunci,
      [...sisa, tulis(cermin(k, "tegak")), tulis(cermin(k, "datar"))],
      derajat === 180
        ? "Putar seratus delapan puluh derajat menukar atas dengan bawah dan kiri dengan kanan sekaligus. Satu pilihan adalah bayangan cermin, yang terlihat mirip tetapi arah putarnya berlawanan."
        : `Putar ${kata} derajat searah jarum jam memindahkan sisi atas ke ${derajat === 90 ? "kanan" : "kiri"}. Telusuri satu sel penanda saja, jangan seluruh bentuk sekaligus.`,
      n++,
    );
  }
}

// 3. Deret: satu bentuk yang diputar sembilan puluh derajat tiap langkah.
for (const b of BENTUK) {
  const k = baca(b);
  const kunci = tulis(putar(k, 270));
  tambah(
    2,
    `Perhatikan deret berikut.\n\n${g([b, tulis(putar(k, 90)), tulis(putar(k, 180)), "?"].join("|"))}\n\nBentuk yang tepat untuk melanjutkannya adalah`,
    kunci,
    [b, tulis(putar(k, 90)), tulis(cermin(k, "tegak")), tulis(cermin(putar(k, 270), "datar"))],
    "Dari gambar pertama ke kedua, bentuknya berputar sembilan puluh derajat searah jarum jam, dan langkah itu berulang. Gambar keempat berarti tiga langkah dari gambar pertama, yaitu dua ratus tujuh puluh derajat.",
    n++,
  );
}

// 4. Menyambung: satu potongan diberikan, yang ditanya potongan yang melengkapinya jadi persegi penuh.
const PENUH = "1111/1111/1111/1111";
// Juga hasil penelusuran: delapan sel, potongan dan pasangannya sama-sama bersambung, dan
// pasangannya lolos asimetris() supaya kelima pilihan benar-benar berbeda.
const POTONGAN = [
  "0000/0001/1011/1111",
  "0000/0111/0111/0011",
  "0011/0001/0001/1111",
  "0111/0111/0110/0000",
  "1100/1110/1100/1000",
  "1111/0111/0100/0000",
];
for (const p of POTONGAN) {
  const a = baca(p);
  const kunci = baca(tulis(a).replace(/[01]/g, (c) => (c === "1" ? "0" : "1")));
  assert.ok(sama(gabung(a, kunci), baca(PENUH)), `potongan tidak melengkapi persegi: ${p}`);
  const pengocoh = [putar(kunci, 90), putar(kunci, 180), putar(kunci, 270), cermin(kunci, "tegak")].map(tulis);
  for (const c of pengocoh) {
    const hasil = gabung(a, baca(c));
    assert.ok(!hasil || !sama(hasil, baca(PENUH)), `pengecoh ikut melengkapi persegi pada ${p}: ${c}`);
    // pengecoh yang kebetulan sama dengan potongan yang ditanyakan tetap salah, tetapi membingungkan
    assert.notEqual(c, p, `pengecoh sama dengan potongan pada soal: ${p}`);
  }
  tambah(
    3,
    `Potongan ${g(p)} akan disambung dengan satu potongan lain sehingga menjadi persegi penuh ${g(PENUH)} tanpa ada bagian yang bertumpuk. Potongan pasangannya adalah`,
    tulis(kunci),
    pengocoh,
    "Pasangannya adalah kebalikan potongan pertama: setiap sel yang kosong di potongan pertama harus terisi, dan sebaliknya. Pilihan lain adalah pasangan yang diputar atau dicerminkan, sehingga ada sel yang bertabrakan atau tersisa kosong.",
    n++,
  );
}

simpan();
