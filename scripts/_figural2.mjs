// Soal figural dengan bangun bergaris, mengikuti tiga jenis yang dipakai SKD: serial, analogi,
// dan ketidaksamaan. Seperti berkas _figural.mjs, kuncinya dihitung dari sifat bangunnya dan
// pengecohnya diperiksa agar benar-benar salah.
// Jalankan: node --experimental-strip-types scripts/_figural2.mjs
import assert from "node:assert";
import { BANGUN_BAWAAN, bacaBangun, samaBangun, tulisBangun } from "../lib/gambar.ts";
import { muat } from "./soal-helper.mjs";

const { S, simpan } = muat("tiu");
const g = (spec) => `[gbr:${spec}]`;
const B = (ubah) => tulisBangun({ ...BANGUN_BAWAAN, ...ubah });
const ISI = ["polos", "arsir", "penuh"];

function opsi(kunci, pengocoh, benih) {
  const semua = [kunci, ...pengocoh];
  assert.equal(new Set(semua).size, 5, `pilihan kembar: ${semua.join(" | ")}`);
  for (const p of pengocoh) assert.ok(!samaBangun(bacaBangun(p), bacaBangun(kunci)), `pengecoh sama dengan kunci: ${p}`);
  return semua.map((o, i) => [((benih * 37 + i * 23) % 97) + i * 0.001, o]).sort((a, b) => a[0] - b[0]).map(([, o]) => o);
}

function tambah(difficulty, body, kunci, pengocoh, bahas, benih) {
  const daftar = opsi(kunci, pengocoh, benih);
  S("TIU-FIG", difficulty, body, daftar.map(g), daftar.indexOf(kunci), bahas);
}

let n = 0;

// ── Serial: satu sifat berubah dengan langkah tetap ──
const DERET = [
  {
    nama: "sisi bertambah satu",
    buat: (a) => [0, 1, 2, 3].map((i) => B({ sisi: a + i })),
    pengocoh: (a) => [B({ sisi: a + 2 }), B({ sisi: a + 1 }), B({ sisi: a + 3, isi: "penuh" }), B({ sisi: a })],
    bahas: "Banyak sisinya bertambah satu pada tiap langkah, dan tidak ada sifat lain yang berubah. Pilihan yang isinya berbeda dapat langsung dicoret karena deret ini hanya mengubah jumlah sisi.",
    awal: [3, 4, 5],
  },
  {
    nama: "panah berputar",
    buat: (a) => [0, 1, 2, 3].map((i) => B({ sisi: 4, panah: (a + i * 90) % 360 })),
    pengocoh: (a) => [B({ sisi: 4, panah: (a + 180) % 360 }), B({ sisi: 4, panah: a }), B({ sisi: 4, panah: (a + 90) % 360 }), B({ sisi: 3, panah: (a + 270) % 360 })],
    bahas: "Panah berputar sembilan puluh derajat searah jarum jam pada tiap langkah. Gambar keempat berarti tiga langkah dari gambar pertama. Satu pilihan memakai bangun luar yang berbeda, sehingga gugur tanpa perlu melihat arah panahnya.",
    awal: [0, 90, 180, 270],
  },
  {
    nama: "titik bertambah",
    buat: (a) => [0, 1, 2, 3].map((i) => B({ sisi: 0, titik: a + i })),
    pengocoh: (a) => [B({ sisi: 0, titik: a + 2 }), B({ sisi: 0, titik: a + 1 }), B({ sisi: 0, titik: a }), B({ sisi: 4, titik: a + 3 })],
    bahas: "Banyak titik di dalam lingkaran bertambah satu pada tiap langkah. Perhatikan bahwa bangun luarnya tidak pernah berubah, sehingga pilihan yang bangun luarnya berbeda dapat dicoret lebih dahulu.",
    awal: [1, 2, 3],
  },
];

for (const d of DERET) {
  for (const a of d.awal) {
    const urut = d.buat(a);
    const kunci = urut[3];
    tambah(
      2,
      `Perhatikan deret berikut.\n\n${g([urut[0], urut[1], urut[2], "?"].join("|"))}\n\nBangun yang tepat untuk melanjutkannya adalah`,
      kunci,
      d.pengocoh(a),
      d.bahas,
      n++,
    );
  }
}

// ── Analogi: hubungan pada pasangan kiri diterapkan pada bangun ketiga ──
const ANALOGI = [
  { nama: "ditambah satu sisi", ubah: (b) => ({ ...b, sisi: b.sisi + 1 }), kata: "banyak sisinya bertambah satu" },
  { nama: "dijadikan penuh", ubah: (b) => ({ ...b, isi: "penuh" }), kata: "isinya berubah dari polos menjadi penuh" },
  { nama: "diberi bangun dalam", ubah: (b) => ({ ...b, dalam: 3 }), kata: "ditambahkan segitiga di dalamnya" },
  { nama: "diarsir", ubah: (b) => ({ ...b, isi: "arsir" }), kata: "isinya berubah dari polos menjadi arsir" },
];
const PASANGAN = [
  [3, 5],
  [4, 6],
  [5, 7],
  [6, 4],
];

for (const a of ANALOGI) {
  for (const [kiri, kanan] of PASANGAN) {
    const p1 = bacaBangun(B({ sisi: kiri }));
    const p2 = a.ubah(p1);
    const q1 = bacaBangun(B({ sisi: kanan }));
    const kunci = tulisBangun(a.ubah(q1));
    const pengocoh = ANALOGI.filter((x) => x.nama !== a.nama)
      .map((x) => tulisBangun(x.ubah(q1)))
      .concat(tulisBangun(q1))
      .filter((x, i, arr) => arr.indexOf(x) === i && x !== kunci)
      .slice(0, 4);
    if (pengocoh.length < 4) continue;
    tambah(
      3,
      `${g(tulisBangun(p1))} berpasangan dengan ${g(tulisBangun(p2))} seperti ${g(tulisBangun(q1))} berpasangan dengan`,
      kunci,
      pengocoh,
      `Rumuskan dulu hubungan pasangan kiri dengan kalimat: ${a.kata}. Terapkan kalimat yang sama pada bangun ketiga, tanpa mengubah sifat lainnya.`,
      n++,
    );
  }
}

// ── Ketidaksamaan: empat bangun sepakat pada satu sifat, satu menyimpang ──
const BEDA = [
  { sama: [B({ sisi: 3 }), B({ sisi: 5 }), B({ sisi: 7 }), B({ sisi: 5, putar: 36 })], beda: B({ sisi: 4 }), kata: "banyak sisinya ganjil", lain: "genap" },
  { sama: [4, 6, 8].map((s) => B({ sisi: s })).concat(B({ sisi: 4, putar: 45 })), beda: B({ sisi: 5 }), kata: "banyak sisinya genap", lain: "ganjil" },
  { sama: [3, 4, 5, 6].map((s) => B({ sisi: s, isi: "arsir" })), beda: B({ sisi: 7, isi: "penuh" }), kata: "isinya arsir", lain: "penuh" },
  { sama: [3, 4, 5, 6].map((s) => B({ sisi: s, dalam: 3 })), beda: B({ sisi: 7 }), kata: "memuat bangun lain di dalamnya", lain: "kosong di dalam" },
];

// kalimatnya dibuat berbeda-beda karena penjaga soal kembar bekerja atas teks badan soalnya
const KALIMAT = [
  "Dari lima bangun berikut, yang tidak sekelompok dengan yang lain adalah",
  "Empat dari lima bangun berikut memiliki satu sifat yang sama. Bangun yang tidak memilikinya adalah",
  "Satu dari lima bangun berikut menyimpang dari pola keempat lainnya. Bangun itu adalah",
  "Perhatikan kelima bangun berikut. Yang tidak satu kelompok dengan empat sisanya adalah",
];

for (const [i, b] of BEDA.entries()) {
  const semua = [...b.sama, b.beda];
  assert.equal(new Set(semua).size, 5, `ketidaksamaan: ada bangun kembar pada ${b.kata}`);
  tambah(
    2,
    KALIMAT[i],
    b.beda,
    b.sama,
    `Empat bangun lainnya ${b.kata}, sedangkan satu bangun ${b.lain}. Periksa satu sifat pada satu waktu: jumlah sisi lebih dahulu, baru isinya, baru apa yang ada di dalamnya.`,
    n++,
  );
}

assert.ok(ISI.length === 3);
simpan();
