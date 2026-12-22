// Tambahan soal gambar tahap dua: bentuk dasar baru untuk cermin, putar, deret, dan sambung,
// lalu bangun bergaris yang berputar, deret menurun, analogi baru, ketidaksamaan, dan matriks
// atas sifat yang belum dipakai (bangun dalam dan sudut putar).
// Kuncinya tetap dihitung dari sifat bentuknya, tidak ditulis tangan.
// Jalankan: node --experimental-strip-types scripts/_figural4.mjs
import assert from "node:assert";
import { BANGUN_BAWAAN, asimetris, baca, bacaBangun, cermin, gabung, putar, sama, samaBangun, tulis, tulisBangun } from "../lib/gambar.ts";
import { muat } from "./soal-helper.mjs";

const { S, simpan } = muat("tiu");
const g = (spec) => `[gbr:${spec}]`;
const B = (ubah) => tulisBangun({ ...BANGUN_BAWAAN, ...ubah });
const PENUH = "1111/1111/1111/1111";
let n = 0;

function daftarOpsi(kunci, pengocoh, benih, langkah) {
  const semua = [kunci, ...pengocoh];
  assert.equal(new Set(semua).size, 5, `pilihan kembar: ${semua.join(" | ")}`);
  return semua.map((o, i) => [((benih * langkah + i * 13) % 83) + i * 0.001, o]).sort((a, b) => a[0] - b[0]).map(([, o]) => o);
}

function tambah(difficulty, body, kunci, pengocoh, bahas, langkah = 29) {
  const urut = daftarOpsi(kunci, pengocoh, n++, langkah);
  S("TIU-FIG", difficulty, body, urut.map(g), urut.indexOf(kunci), bahas);
}

/* ─── Kisi: bentuk dasar baru ───
   Hasil penelusuran seluruh 65 536 kisi empat kali empat dengan syarat yang sama seperti
   _figural.mjs (lima sampai enam sel, bersambung, memakai bingkai penuh, lolos asimetris), lalu
   disaring agar tidak kembar dengan bentuk yang sudah dipakai, termasuk versi putar dan cerminnya. */
const BENTUK = [
  "1110/1010/1000/0000",
  "1010/1110/1000/0000",
  "0010/1111/1000/0000",
  "1110/0110/0100/0000",
  "0110/1110/0100/0000",
  "0010/0111/0100/0000",
  "1000/1111/0100/0000",
  "0110/0110/1100/0000",
  "1000/1110/1010/0000",
  "0010/1110/0110/0000",
  "1000/1000/1111/0000",
];
for (const b of BENTUK) assert.ok(asimetris(baca(b)), `bentuk bermakna ganda: ${b}`);

for (const b of BENTUK) {
  const k = baca(b);
  for (const sumbu of ["tegak", "datar"]) {
    const lain = sumbu === "tegak" ? "datar" : "tegak";
    tambah(
      2,
      `Bayangan bentuk ${g(b)} pada cermin dengan sumbu ${sumbu} adalah`,
      tulis(cermin(k, sumbu)),
      [tulis(putar(k, 90)), tulis(putar(k, 180)), tulis(putar(k, 270)), tulis(cermin(k, lain))],
      sumbu === "tegak"
        ? "Sumbu tegak membalik nomor kolom dan membiarkan nomor baris. Pilih satu sel yang menjorok sendirian, lalu hitung kolomnya dari kanan, bukan dari kiri. Tiga pilihan adalah hasil perputaran, yang tidak pernah membalik arah bentuknya."
        : "Sumbu datar membalik nomor baris dan membiarkan nomor kolom. Sel di baris pertama pindah ke baris keempat, sel di baris kedua ke baris ketiga. Satu pilihan adalah bayangan pada sumbu yang satunya, dan itulah pengecoh yang paling sering terambil.",
    );
  }
}

for (const b of BENTUK) {
  const k = baca(b);
  for (const [derajat, kata] of [[90, "sembilan puluh"], [180, "seratus delapan puluh"], [270, "dua ratus tujuh puluh"]]) {
    tambah(
      derajat === 180 ? 1 : 2,
      `Bentuk ${g(b)} diputar ${kata} derajat searah jarum jam. Hasilnya adalah`,
      tulis(putar(k, derajat)),
      [...[90, 180, 270].filter((d) => d !== derajat).map((d) => tulis(putar(k, d))), tulis(cermin(k, "tegak")), tulis(cermin(k, "datar"))],
      derajat === 180
        ? "Putar seratus delapan puluh derajat menukar atas dengan bawah dan kiri dengan kanan sekaligus, sehingga sel di sudut kiri atas berakhir di sudut kanan bawah. Dua pilihan adalah bayangan cermin: mirip, tetapi arah putar bentuknya berlawanan."
        : `Putar ${kata} derajat searah jarum jam memindahkan baris paling atas menjadi kolom paling ${derajat === 90 ? "kanan" : "kiri"}. Telusuri satu sel penanda saja; membandingkan seluruh bentuk sekaligus justru memperlambat.`,
    );
  }
}

// Deret berputar sembilan puluh derajat, lalu deret yang melangkah dua ratus tujuh puluh derajat.
// Yang kedua terlihat berputar berlawanan arah jarum jam, dan di situlah soalnya menjadi sulit.
for (const b of BENTUK) {
  const k = baca(b);
  tambah(
    2,
    `Perhatikan deret berikut.\n\n${g([b, tulis(putar(k, 90)), tulis(putar(k, 180)), "?"].join("|"))}\n\nBentuk yang tepat untuk melanjutkannya adalah`,
    tulis(putar(k, 270)),
    [b, tulis(putar(k, 90)), tulis(cermin(k, "tegak")), tulis(cermin(putar(k, 270), "datar"))],
    "Bandingkan gambar pertama dengan gambar kedua untuk menemukan besar langkahnya, yaitu sembilan puluh derajat searah jarum jam. Gambar keempat berarti tiga langkah dari gambar pertama. Dua pilihan mengulang gambar yang sudah tampak di deret, sehingga gugur tanpa dihitung.",
  );
  tambah(
    3,
    `Perhatikan deret berikut.\n\n${g([b, tulis(putar(k, 270)), tulis(putar(k, 180)), "?"].join("|"))}\n\nBentuk yang tepat untuk melanjutkannya adalah`,
    tulis(putar(k, 90)),
    [b, tulis(putar(k, 180)), tulis(cermin(k, "tegak")), tulis(cermin(putar(k, 90), "datar"))],
    "Langkahnya dua ratus tujuh puluh derajat searah jarum jam, yang sama saja dengan sembilan puluh derajat berlawanan arah jarum jam. Deret seperti ini sering terbaca terbalik: pastikan arahnya dengan membandingkan gambar pertama dan kedua, lalu teruskan satu langkah lagi dari gambar ketiga.",
  );
}

// Menyambung potongan. Kunci dan pengecohnya diperiksa dulu: hanya satu pilihan boleh menutup persegi.
const POTONGAN = [
  "1111/1101/1000/0000",
  "1111/1011/1000/0000",
  "1111/1110/0100/0000",
  "1111/1001/1100/0000",
  "1110/1110/1010/0000",
  "1111/1100/0110/0000",
  "1110/1110/0110/0000",
  "1111/1010/1000/1000",
  "1111/1001/1000/1000",
];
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
    "Jangan membayangkan sambungannya; baliknya saja. Setiap sel yang terisi pada potongan pertama harus kosong pada pasangannya, dan sebaliknya. Periksa baris paling atas lebih dahulu: bila baris itu belum genap menutup, pilihan tersebut sudah gugur.",
  );
}

/* ─── Bangun bergaris ─── */

function tambahBangun(difficulty, body, kunci, pengocoh, bahas) {
  for (const p of pengocoh) assert.ok(!samaBangun(bacaBangun(p), bacaBangun(kunci)), `pengecoh sama dengan kunci: ${p}`);
  tambah(difficulty, body, kunci, pengocoh, bahas, 37);
}

const deret = (anggota) => `Perhatikan deret berikut.\n\n${g([...anggota, "?"].join("|"))}\n\nBangun yang tepat untuk melanjutkannya adalah`;

// Bangun yang berputar dengan sudut tetap. Sudutnya sengaja bukan kelipatan 360/sisi, kalau tidak
// bangunnya kembali terlihat sama persis dan soalnya punya lebih dari satu jawaban.
for (const [sisi, langkah] of [[3, 25], [4, 18], [5, 15]]) {
  const sudut = [0, 1, 2, 3].map((i) => langkah * i);
  // segi n kembali terlihat sama tiap 360/n derajat, jadi kelima sudut yang dipakai, termasuk
  // sudut pengecoh, harus berbeda setelah dibagi sisa oleh 360/n
  const putaran = [...sudut, langkah * 4].map((a) => a % (360 / sisi));
  assert.equal(new Set(putaran).size, 5, `ada sudut yang tergambar sama pada segi ${sisi}`);
  const kunci = B({ sisi, putar: langkah * 3 });
  tambahBangun(
    3,
    deret(sudut.slice(0, 3).map((a) => B({ sisi, putar: a }))),
    kunci,
    [B({ sisi, putar: langkah }), B({ sisi, putar: langkah * 2 }), B({ sisi, putar: langkah * 4 }), B({ sisi, putar: langkah * 3, isi: "penuh" })],
    `Bangunnya tidak berubah bentuk, hanya miring sedikit demi sedikit: ${langkah} derajat pada tiap langkah. Gambar keempat berarti tiga langkah dari gambar pertama. Satu pilihan sudut miringnya benar tetapi isinya ikut berubah, padahal deret ini tidak pernah mengubah isi.`,
  );
}

// Deret menurun: yang bertambah pada soal sebelumnya kini berkurang.
for (const [awal, sisi] of [[5, 0], [6, 0], [4, 0]]) {
  const kunci = B({ sisi, titik: awal - 3 });
  tambahBangun(
    2,
    deret([0, 1, 2].map((i) => B({ sisi, titik: awal - i }))),
    kunci,
    [B({ sisi, titik: awal - 2 }), B({ sisi, titik: awal - 1 }), B({ sisi, titik: awal }), B({ sisi: 4, titik: awal - 3 })],
    "Banyak titiknya berkurang satu pada tiap langkah, bukan bertambah. Deret menurun sering terbaca terbalik karena mata terbiasa mencari pertambahan. Satu pilihan jumlah titiknya benar tetapi bangun luarnya berubah, padahal bangun luar tidak pernah berubah di deret ini.",
  );
}

for (const awal of [8, 7, 6]) {
  const kunci = B({ sisi: awal - 3 });
  tambahBangun(
    2,
    deret([0, 1, 2].map((i) => B({ sisi: awal - i }))),
    kunci,
    [B({ sisi: awal - 2 }), B({ sisi: awal - 1 }), B({ sisi: awal }), B({ sisi: awal - 3, isi: "arsir" })],
    `Banyak sisinya berkurang satu pada tiap langkah: ${awal}, ${awal - 1}, ${awal - 2}, lalu ${awal - 3}. Hitung sisinya satu per satu dan jangan menilai dari besar bangunnya, karena segi banyak dengan sisi berbeda sering terlihat sama besar.`,
  );
}

// Analogi dengan perlakuan yang belum dipakai, termasuk yang mengurangi dan yang menambah titik.
const ANALOGI = [
  { nama: "titik", ubah: (b) => ({ ...b, titik: b.titik + 2 }), kata: "diberi dua titik di dalamnya" },
  { nama: "kurang", ubah: (b) => ({ ...b, sisi: b.sisi - 1 }), kata: "banyak sisinya berkurang satu" },
  { nama: "dalam", ubah: (b) => ({ ...b, dalam: 4 }), kata: "ditambahkan segi empat di dalamnya" },
  { nama: "arsir", ubah: (b) => ({ ...b, isi: "arsir" }), kata: "isinya berubah dari polos menjadi arsir" },
  { nama: "tambah", ubah: (b) => ({ ...b, sisi: b.sisi + 2 }), kata: "banyak sisinya bertambah dua" },
];
for (const a of ANALOGI) {
  for (const [kiri, kanan] of [[4, 5], [5, 4], [5, 6], [6, 5]]) {
    const p1 = bacaBangun(B({ sisi: kiri }));
    const q1 = bacaBangun(B({ sisi: kanan }));
    const kunci = tulisBangun(a.ubah(q1));
    const pengocoh = ANALOGI.filter((x) => x.nama !== a.nama)
      .map((x) => tulisBangun(x.ubah(q1)))
      .concat(tulisBangun(q1))
      .filter((x, i, arr) => arr.indexOf(x) === i && x !== kunci)
      .slice(0, 4);
    assert.equal(pengocoh.length, 4, `pengecoh kurang pada analogi ${a.nama} ${kiri}-${kanan}`);
    tambahBangun(
      3,
      `${g(tulisBangun(p1))} berpasangan dengan ${g(tulisBangun(a.ubah(p1)))} seperti ${g(tulisBangun(q1))} berpasangan dengan`,
      kunci,
      pengocoh,
      `Rumuskan hubungan pasangan kiri dengan satu kalimat lebih dahulu: ${a.kata}. Kalimat itulah yang diterapkan pada bangun ketiga, dan hanya kalimat itu. Keempat pengecoh adalah perlakuan lain yang sama-sama masuk akal bila hubungannya tidak dirumuskan dulu.`,
    );
  }
}

// Ketidaksamaan. Kalimatnya harus berbeda-beda karena penjaga soal kembar bekerja atas teks badan soal.
const KALIMAT = [
  "Lima bangun berikut dibuat dengan satu sifat bersama, kecuali satu. Bangun yang berbeda itu adalah",
  "Perhatikan kelima bangun berikut dengan teliti. Bangun yang sifatnya tidak sejalan dengan empat lainnya adalah",
  "Dari kelima bangun di bawah ini, empat di antaranya berbagi satu ciri. Bangun yang tidak berbagi ciri itu adalah",
  "Carilah bangun yang tidak sepola dengan empat bangun lain pada pilihan berikut",
  "Empat dari lima bangun berikut mengikuti satu aturan yang sama. Bangun yang melanggar aturan itu adalah",
  "Satu bangun di antara kelima pilihan berikut tidak memenuhi ciri yang dimiliki empat bangun lainnya. Bangun itu adalah",
];
const BEDA = [
  {
    sama: [3, 4, 5, 6].map((s) => B({ sisi: s, titik: 2 })),
    beda: B({ sisi: 7, titik: 0 }),
    bahas: "Jumlah sisinya berbeda-beda pada kelimanya, jadi bukan itu pembedanya. Yang membedakan ada di dalam bangun: empat bangun memuat dua titik, satu bangun kosong. Biasakan memeriksa isi bangun setelah jumlah sisinya ternyata tidak memisahkan satu pun.",
  },
  {
    sama: [3, 4, 5, 6].map((s) => B({ sisi: s, dalam: 4 })),
    beda: B({ sisi: 7 }),
    bahas: "Empat bangun memuat segi empat di dalamnya, satu bangun tidak memuat apa pun. Jumlah sisi bangun luarnya sengaja dibuat berbeda-beda supaya perhatian tertuju ke sana, padahal sifat itu tidak memisahkan satu bangun pun.",
  },
  {
    sama: [3, 4, 5, 6].map((s) => B({ sisi: s, isi: "penuh" })),
    beda: B({ sisi: 7 }),
    bahas: "Empat bangun terisi penuh, satu bangun hanya bergaris. Isi adalah sifat yang paling cepat terlihat, jadi periksalah lebih dahulu sebelum menghitung sisi satu per satu.",
  },
  {
    sama: [B({ sisi: 3, isi: "arsir" }), B({ sisi: 5, isi: "arsir" }), B({ sisi: 7, isi: "arsir" }), B({ sisi: 3, isi: "arsir", putar: 60 })],
    beda: B({ sisi: 6, isi: "arsir" }),
    bahas: "Kelimanya sama-sama diarsir, sehingga isi tidak memisahkan satu pun. Hitung sisinya: tiga, lima, tujuh, tiga, lalu enam. Empat bangun bersisi ganjil, satu bangun bersisi genap. Dua bangun yang sama-sama segitiga hanya berbeda kemiringannya, dan itu bukan sifat yang dipersoalkan.",
  },
  {
    sama: [B({ sisi: 4, titik: 3 }), B({ sisi: 6, titik: 3 }), B({ sisi: 8, titik: 3 }), B({ sisi: 4, titik: 3, putar: 45 })],
    beda: B({ sisi: 5, titik: 3 }),
    bahas: "Semua bangun memuat tiga titik, jadi isinya tidak memisahkan satu pun. Sisinya: empat, enam, delapan, empat, lalu lima. Empat bangun bersisi genap dan satu bangun bersisi ganjil.",
  },
  {
    sama: [0, 4, 6, 8].map((s) => B({ sisi: s, dalam: 3 })),
    beda: B({ sisi: 6 }),
    bahas: "Perhatikan bagian dalamnya, bukan bentuk luarnya. Empat bangun memuat segitiga di dalam, satu bangun kosong. Dua bangun luar yang sama-sama segi enam sengaja dipasang berdampingan supaya pembedanya tidak terletak pada bentuk luar.",
  },
];
for (const [i, b] of BEDA.entries()) tambahBangun(2, KALIMAT[i], b.beda, b.sama, b.bahas);

/* ─── Matriks tiga kali tiga atas sifat yang belum dipakai ─── */
const latin = (nilai, geser = 1) => [0, 1, 2].map((b) => [0, 1, 2].map((k) => nilai[(k + b * geser) % 3])).flat();

function periksaLatin(sel, ambil) {
  for (let i = 0; i < 3; i++) {
    assert.equal(new Set([0, 1, 2].map((k) => ambil(sel[i * 3 + k]))).size, 3, `baris ${i + 1} mengulang nilai`);
    assert.equal(new Set([0, 1, 2].map((b) => ambil(sel[b * 3 + i]))).size, 3, `kolom ${i + 1} mengulang nilai`);
  }
}

function tambahMatriks(difficulty, sel, pengocoh, bahas) {
  tambahBangun(
    difficulty,
    `Perhatikan matriks berikut. Tiap baris dan tiap kolom memuat setiap pilihan tepat satu kali.\n\n${g("m3:" + [...sel.slice(0, 8), "?"].join("|"))}\n\nBangun yang tepat untuk mengisi kotak kosong adalah`,
    sel[8],
    pengocoh,
    bahas,
  );
}

// 1. Bangun dalam yang berputar, bangun luarnya lingkaran agar isinya mudah dibandingkan.
for (const nilai of [[3, 4, 5], [0, 3, 4], [0, 4, 6]]) {
  const sel = latin(nilai).map((d) => B({ sisi: 0, dalam: d }));
  periksaLatin(sel, (x) => bacaBangun(x).dalam);
  const kunci = bacaBangun(sel[8]).dalam;
  const lain = nilai.filter((d) => d !== kunci);
  tambahMatriks(
    3,
    sel,
    [B({ sisi: 0, dalam: lain[0] }), B({ sisi: 0, dalam: lain[1] }), B({ sisi: 4, dalam: kunci }), B({ sisi: 0, dalam: kunci, isi: "arsir" })],
    `Yang diatur di sini bukan bangun luarnya, melainkan bangun yang ada di dalam lingkaran. Baris ketiga sudah memuat dua di antara tiga kemungkinan, sehingga yang tersisa tinggal satu${kunci === 0 ? ", yaitu lingkaran yang di dalamnya kosong" : ""}. Kolom ketiga memberi jawaban yang sama. Dua pilihan terakhir bagian dalamnya benar tetapi bangun luar atau isinya ikut berubah.`,
  );
}

// 2. Jumlah sisi berputar antarbaris, sedangkan isi ditentukan kolomnya.
for (const nilai of [[3, 4, 5], [4, 6, 8], [5, 7, 3]]) {
  const isiKolom = ["polos", "arsir", "penuh"];
  const sel = latin(nilai).map((s, i) => B({ sisi: s, isi: isiKolom[i % 3] }));
  periksaLatin(sel, (x) => bacaBangun(x).sisi);
  const k = bacaBangun(sel[8]);
  const lainSisi = nilai.filter((s) => s !== k.sisi);
  tambahMatriks(
    3,
    sel,
    [B({ sisi: lainSisi[0], isi: k.isi }), B({ sisi: lainSisi[1], isi: k.isi }), B({ sisi: k.sisi, isi: "polos" }), B({ sisi: k.sisi, isi: "arsir" })],
    `Dua aturan berjalan bersamaan dan arahnya berbeda. Isinya ditentukan kolom: kolom ketiga seluruhnya penuh, jadi kotak kosong pasti penuh. Jumlah sisinya berputar seperti teka-teki angka, dan baris ketiga sudah memuat dua nilai, sehingga yang tersisa segi ${k.sisi}. Periksa kedua aturan terpisah, jangan sekaligus.`,
  );
}

// 3. Banyak titik berputar, bangun luarnya ditentukan barisnya.
for (const [nilai, sisi] of [[[1, 2, 3], [4, 5, 6]], [[2, 4, 6], [3, 6, 0]]]) {
  const sel = latin(nilai, 2).map((t, i) => B({ sisi: sisi[Math.floor(i / 3)], titik: t }));
  periksaLatin(sel, (x) => bacaBangun(x).titik);
  const k = bacaBangun(sel[8]);
  const lainTitik = nilai.filter((t) => t !== k.titik);
  tambahMatriks(
    2,
    sel,
    [B({ sisi: k.sisi, titik: lainTitik[0] }), B({ sisi: k.sisi, titik: lainTitik[1] }), B({ sisi: sisi[0], titik: k.titik }), B({ sisi: sisi[1], titik: k.titik })],
    `Bangun luarnya tetap sepanjang satu baris, jadi kotak kosong pasti memakai bangun luar yang sama dengan dua tetangganya di baris ketiga. Yang berputar adalah banyak titiknya, dan baris ketiga sudah memuat dua nilai, sehingga nilai ketiga tinggal satu kemungkinan. Dua pilihan jumlah titiknya benar tetapi bangun luarnya diambil dari baris lain.`,
  );
}

// 4. Kemiringan yang berputar. Besar sudutnya bukan kelipatan 360/sisi, supaya tidak ada dua kotak
//    yang tergambar persis sama.
for (const [sisi, langkah] of [[3, 40], [5, 24]]) {
  const nilai = [0, langkah, langkah * 2];
  for (const a of nilai) for (const b of nilai) if (a !== b) assert.notEqual((a - b) % (360 / sisi), 0, `dua kotak tergambar sama pada segi ${sisi}`);
  const sel = latin(nilai).map((p) => B({ sisi, putar: p }));
  periksaLatin(sel, (x) => bacaBangun(x).putar);
  const k = bacaBangun(sel[8]);
  const lain = nilai.filter((p) => p !== k.putar);
  tambahMatriks(
    3,
    sel,
    [B({ sisi, putar: lain[0] }), B({ sisi, putar: lain[1] }), B({ sisi: sisi + 1, putar: k.putar }), B({ sisi, putar: k.putar, isi: "penuh" })],
    `Bentuk dan isinya sama di seluruh matriks; yang berubah hanya kemiringannya. Ada tiga kemiringan, dan tiap baris maupun tiap kolom memuat ketiganya tepat satu kali. Baris ketiga sudah memakai dua di antaranya. Soal seperti ini menuntut Anda membandingkan sudut, bukan bentuk, sehingga pilihan yang bentuknya berbeda dapat langsung dicoret.`,
  );
}

simpan();
