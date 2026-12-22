// Tambahan soal gambar tahap tiga. Yang baru di sini: kisi lima kali lima, perputaran berlawanan
// arah jarum jam, potongan sambung yang tidak sama besar, deret yang mengubah dua sifat sekaligus,
// deret panah yang berputar mundur, dan matriks yang kotak kosongnya bukan di sudut kanan bawah.
// Jalankan: node --experimental-strip-types scripts/_figural5.mjs
import assert from "node:assert";
import { BANGUN_BAWAAN, asimetris, baca, bacaBangun, cermin, gabung, putar, sama, samaBangun, tulis, tulisBangun } from "../lib/gambar.ts";
import { muat } from "./soal-helper.mjs";

const { S, simpan } = muat("tiu");
const g = (spec) => `[gbr:${spec}]`;
const B = (ubah) => tulisBangun({ ...BANGUN_BAWAAN, ...ubah });
let n = 0;

function tambah(difficulty, body, kunci, pengocoh, bahas) {
  const semua = [kunci, ...pengocoh];
  assert.equal(new Set(semua).size, 5, `pilihan kembar: ${semua.join(" | ")}`);
  const urut = semua.map((o, i) => [((n * 31 + i * 17) % 101) + i * 0.001, o]).sort((a, b) => a[0] - b[0]).map(([, o]) => o);
  n++;
  S("TIU-FIG", difficulty, body, urut.map(g), urut.indexOf(kunci), bahas);
}

/* ─── Kisi empat kali empat: bentuk dasar yang belum terpakai ─── */
const BENTUK = [
  "0011/1110/1000/0000",
  "0110/1111/1000/0000",
  "0111/0110/0100/0000",
  "0111/1101/0100/0000",
  "0100/1111/0100/0000",
  "0111/0100/1100/0000",
  "0010/0111/1100/0000",
  "0100/1110/1010/0000",
  "0111/0100/0110/0000",
  "0100/1111/0110/0000",
  "0011/0011/1110/0000",
  "0010/0111/1101/0000",
  "1000/1001/1111/0000",
];

/* ─── Kisi lima kali lima ───
   Ukurannya saja yang berbeda, aturannya sama persis. Bentuk lima kali lima terasa jauh lebih
   sulit karena sel penandanya tidak lagi berada di tepi, sehingga menelusuri satu sel menjadi
   satu-satunya cara yang masuk akal. Dicari dengan syarat yang sama: sembilan sel, bersambung,
   memakai kelima baris dan kelima kolom, dan lolos asimetris. */
const BENTUK5 = [
  "11111/01000/01000/01000/01000",
  "11110/00010/00010/00011/00001",
  "11100/00110/00010/00011/00010",
  "11100/00100/00100/00111/00001",
  "11000/01110/00011/00010/00010",
  "11000/01000/01111/01000/01000",
  "11000/01000/01100/00111/00010",
  "01000/11111/00010/00010/00010",
];

for (const b of [...BENTUK, ...BENTUK5]) assert.ok(asimetris(baca(b)), `bentuk bermakna ganda: ${b}`);
assert.equal(new Set([...BENTUK, ...BENTUK5]).size, BENTUK.length + BENTUK5.length, "ada bentuk kembar");

// Pencerminan, untuk kedua ukuran kisi.
for (const b of [...BENTUK, ...BENTUK5]) {
  const k = baca(b);
  const besar = k.length === 5;
  for (const sumbu of ["tegak", "datar"]) {
    const lain = sumbu === "tegak" ? "datar" : "tegak";
    tambah(
      besar ? 3 : 2,
      `Bayangan bentuk ${g(b)} pada cermin dengan sumbu ${sumbu} adalah`,
      tulis(cermin(k, sumbu)),
      [tulis(putar(k, 90)), tulis(putar(k, 180)), tulis(putar(k, 270)), tulis(cermin(k, lain))],
      besar
        ? `Pada kisi lima kali lima, membandingkan seluruh bentuk sekaligus hampir pasti gagal. Pilih satu sel yang paling mudah dikenali, lalu hitung letaknya. Sumbu ${sumbu} membalik nomor ${sumbu === "tegak" ? "kolom dan membiarkan nomor baris" : "baris dan membiarkan nomor kolom"}, jadi sel di ${sumbu === "tegak" ? "kolom kesatu pindah ke kolom kelima" : "baris kesatu pindah ke baris kelima"}. Tiga pilihan adalah hasil perputaran.`
        : `Sumbu ${sumbu} membalik nomor ${sumbu === "tegak" ? "kolom" : "baris"} dan membiarkan nomor ${sumbu === "tegak" ? "baris" : "kolom"}. Satu pilihan adalah bayangan pada sumbu yang satunya, dan tiga lainnya hasil perputaran yang tidak pernah membalik arah bentuknya.`,
    );
  }
}

// Perputaran berlawanan arah jarum jam. Pengecoh utamanya adalah hasil putar searah dengan sudut
// yang sama, yaitu tepat kesalahan yang dibuat ketika arahnya terbaca sekilas.
for (const b of [...BENTUK, ...BENTUK5.slice(0, 5)]) {
  const k = baca(b);
  for (const [derajat, kata] of [[90, "sembilan puluh"], [270, "dua ratus tujuh puluh"]]) {
    const kunci = tulis(putar(k, 360 - derajat));
    tambah(
      3,
      `Bentuk ${g(b)} diputar ${kata} derajat berlawanan arah jarum jam. Hasilnya adalah`,
      kunci,
      [tulis(putar(k, derajat)), tulis(putar(k, 180)), tulis(cermin(k, "tegak")), tulis(cermin(k, "datar"))],
      `Berlawanan arah jarum jam sebesar ${kata} derajat sama dengan searah jarum jam sebesar ${360 - derajat === 90 ? "sembilan puluh" : "dua ratus tujuh puluh"} derajat. Ubah dulu arahnya menjadi searah supaya hitungannya seperti biasa. Satu pilihan adalah hasil putar ${kata} derajat searah jarum jam, dan itulah jawaban yang terambil bila arahnya terbaca sekilas.`,
    );
  }
}

// Deret, untuk kedua ukuran kisi.
for (const b of [...BENTUK, ...BENTUK5]) {
  const k = baca(b);
  tambah(
    k.length === 5 ? 3 : 2,
    `Perhatikan deret berikut.\n\n${g([b, tulis(putar(k, 90)), tulis(putar(k, 180)), "?"].join("|"))}\n\nBentuk yang tepat untuk melanjutkannya adalah`,
    tulis(putar(k, 270)),
    [b, tulis(putar(k, 90)), tulis(cermin(k, "tegak")), tulis(cermin(putar(k, 270), "datar"))],
    "Tentukan besar langkahnya dari gambar pertama ke gambar kedua saja, yaitu sembilan puluh derajat searah jarum jam. Gambar keempat berarti tiga langkah dari gambar pertama. Dua pilihan mengulang gambar yang sudah tampak di deret.",
  );
}
for (const b of BENTUK) {
  const k = baca(b);
  tambah(
    3,
    `Perhatikan deret berikut.\n\n${g([b, tulis(putar(k, 270)), tulis(putar(k, 180)), "?"].join("|"))}\n\nBentuk yang tepat untuk melanjutkannya adalah`,
    tulis(putar(k, 90)),
    [b, tulis(putar(k, 180)), tulis(cermin(k, "tegak")), tulis(cermin(putar(k, 90), "datar"))],
    "Langkahnya dua ratus tujuh puluh derajat searah jarum jam, sama saja dengan sembilan puluh derajat berlawanan arah. Deret seperti ini mudah terbaca terbalik, jadi pastikan arahnya dari dua gambar pertama sebelum meneruskan.",
  );
}

/* ─── Sambung dengan potongan yang tidak sama besar ───
   Enam sel lawan sepuluh sel. Patokan menghitung sel jadi tidak berlaku, dan yang tersisa hanya
   memeriksa petak demi petak. */
const POTONGAN = [
  "1111/1100/0000/0000",
  "1111/1010/0000/0000",
  "1110/1110/0000/0000",
  "1111/1000/1000/0000",
  "1110/1010/1000/0000",
  "1100/1110/1000/0000",
  "1111/0100/0100/0000",
  "1110/0110/0100/0000",
  "0111/0110/0100/0000",
  "0111/0101/0100/0000",
];
const PENUH = "1111/1111/1111/1111";
for (const p of POTONGAN) {
  const a = baca(p);
  const kunci = baca(p.replace(/[01]/g, (c) => (c === "1" ? "0" : "1")));
  assert.ok(sama(gabung(a, kunci), baca(PENUH)), `potongan tidak melengkapi persegi: ${p}`);
  const pengocoh = [putar(kunci, 90), putar(kunci, 180), putar(kunci, 270), cermin(kunci, "tegak")].map(tulis);
  for (const c of pengocoh) {
    const hasil = gabung(a, baca(c));
    assert.ok(!hasil || !sama(hasil, baca(PENUH)), `pengecoh ikut melengkapi persegi pada ${p}: ${c}`);
    assert.notEqual(c, p, `pengecoh sama dengan potongan pada soal: ${p}`);
  }
  tambah(
    3,
    `Potongan ${g(p)} akan disambung dengan satu potongan lain sehingga menjadi persegi penuh ${g(PENUH)} tanpa ada bagian yang bertumpuk. Potongan pasangannya adalah`,
    tulis(kunci),
    pengocoh,
    "Kedua potongan di soal ini tidak sama besar, jadi patokan membagi dua belas belas tidak berlaku. Yang berlaku tetap sama: setiap petak yang terisi pada potongan pertama harus kosong pada pasangannya. Periksa baris paling atas lebih dahulu, karena di situ bedanya paling cepat terlihat.",
  );
}

/* ─── Bangun bergaris ─── */
function tambahBangun(difficulty, body, kunci, pengocoh, bahas) {
  for (const p of pengocoh) assert.ok(!samaBangun(bacaBangun(p), bacaBangun(kunci)), `pengecoh sama dengan kunci: ${p}`);
  tambah(difficulty, body, kunci, pengocoh, bahas);
}
const deret = (anggota) => `Perhatikan deret berikut.\n\n${g([...anggota, "?"].join("|"))}\n\nBangun yang tepat untuk melanjutkannya adalah`;

// Dua sifat berubah sekaligus. Pengecohnya sengaja benar pada salah satu sifat saja, karena
// kesalahan yang paling sering terjadi adalah berhenti setelah satu aturan ketemu.
for (const [sisi0, titik0, arah] of [[3, 1, 1], [4, 2, 1], [3, 2, 1], [3, 4, -1], [4, 5, -1], [3, 5, -1]]) {
  const anggota = [0, 1, 2].map((i) => B({ sisi: sisi0 + i, titik: titik0 + arah * i }));
  const kunci = B({ sisi: sisi0 + 3, titik: titik0 + arah * 3 });
  assert.ok(titik0 + arah * 3 >= 0 && titik0 + arah * 3 <= 6 && sisi0 + 3 <= 8, "nilai di luar jangkauan");
  tambahBangun(
    3,
    deret(anggota),
    kunci,
    [
      B({ sisi: sisi0 + 3, titik: titik0 + arah * 2 }),
      B({ sisi: sisi0 + 2, titik: titik0 + arah * 3 }),
      B({ sisi: sisi0 + 2, titik: titik0 + arah * 2 }),
      B({ sisi: sisi0 + 3, titik: titik0 }),
    ],
    `Ada dua aturan sekaligus, dan keduanya harus dipakai. Jumlah sisinya bertambah satu tiap langkah, sedangkan banyak titiknya ${arah > 0 ? "ikut bertambah satu" : "justru berkurang satu"}. Dua pilihan benar pada satu aturan tetapi salah pada aturan yang lain, dan itulah jebakannya: berhenti setelah satu aturan ketemu sudah cukup untuk salah.`,
  );
}

// Panah yang berputar mundur.
for (const [awal, sisi] of [[270, 4], [180, 4], [90, 4], [270, 3]]) {
  const sudut = (i) => (((awal - 90 * i) % 360) + 360) % 360;
  const kunci = B({ sisi, panah: sudut(3) });
  tambahBangun(
    2,
    deret([0, 1, 2].map((i) => B({ sisi, panah: sudut(i) }))),
    kunci,
    [B({ sisi, panah: sudut(1) }), B({ sisi, panah: sudut(2) }), B({ sisi, panah: awal }), B({ sisi: sisi === 4 ? 5 : 4, panah: sudut(3) })],
    "Panahnya berputar sembilan puluh derajat berlawanan arah jarum jam pada tiap langkah, bukan searah. Perhatikan perpindahan dari gambar pertama ke gambar kedua, lalu teruskan satu langkah dari gambar ketiga. Tiga pilihan mengulang arah yang sudah muncul di deret.",
  );
}

/* ─── Matriks yang kotak kosongnya bukan di sudut kanan bawah ───
   Aturannya sama, tetapi mata tidak bisa lagi membaca dari kiri atas ke kanan bawah begitu saja.
   Baris dan kolom tempat kotak kosong berada harus dicari dulu. */
const latin = (nilai, geser = 1) => [0, 1, 2].map((b) => [0, 1, 2].map((k) => nilai[(k + b * geser) % 3])).flat();
const NAMA_KOTAK = { 0: "kiri atas", 2: "kanan atas", 4: "tengah", 6: "kiri bawah" };

function tambahMatriks(difficulty, sel, kosong, pengocoh, bahas) {
  const tampil = sel.map((s, i) => (i === kosong ? "?" : s));
  tambahBangun(
    difficulty,
    `Perhatikan matriks berikut. Tiap baris dan tiap kolom memuat setiap pilihan tepat satu kali.\n\n${g("m3:" + tampil.join("|"))}\n\nBangun yang tepat untuk mengisi kotak kosong adalah`,
    sel[kosong],
    pengocoh,
    bahas,
  );
}

for (const [nilai, kosong] of [[[3, 4, 5], 4], [[4, 5, 6], 0], [[5, 6, 7], 2], [[3, 5, 7], 6]]) {
  const sel = latin(nilai).map((s) => B({ sisi: s }));
  const kunci = bacaBangun(sel[kosong]).sisi;
  const lain = nilai.filter((s) => s !== kunci);
  tambahMatriks(
    3,
    sel,
    kosong,
    [B({ sisi: lain[0] }), B({ sisi: lain[1] }), B({ sisi: kunci, isi: "arsir" }), B({ sisi: kunci, dalam: 3 })],
    `Kotak kosongnya ada di ${NAMA_KOTAK[kosong]}, bukan di sudut kanan bawah, jadi membaca matriks berurutan dari kiri atas tidak membantu. Cari baris dan kolom tempat kotak itu berada lebih dahulu. Keduanya sudah memuat dua bangun, sehingga yang belum muncul tinggal segi ${kunci}. Dua pilihan jumlah sisinya benar tetapi isi atau bagian dalamnya berbeda.`,
  );
}

for (const [nilai, kosong] of [[[1, 2, 3], 4], [[2, 3, 4], 0], [[1, 3, 5], 2], [[2, 4, 6], 6]]) {
  const sel = latin(nilai, 2).map((t) => B({ sisi: 0, titik: t }));
  const kunci = bacaBangun(sel[kosong]).titik;
  const lain = nilai.filter((t) => t !== kunci);
  tambahMatriks(
    2,
    sel,
    kosong,
    [B({ sisi: 0, titik: lain[0] }), B({ sisi: 0, titik: lain[1] }), B({ sisi: 4, titik: kunci }), B({ sisi: 0, titik: kunci, isi: "arsir" })],
    `Yang diatur banyaknya titik. Kotak kosongnya di ${NAMA_KOTAK[kosong]}, jadi baris dan kolomnya harus ditunjuk dulu sebelum dihitung. Dua kotak lain pada baris itu sudah menyebut dua nilai, sehingga nilai ketiga tinggal satu kemungkinan, dan kolomnya dipakai untuk memeriksa ulang.`,
  );
}

simpan();
