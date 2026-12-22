// Tambahan soal gambar tahap empat. Tiga jenis yang belum pernah ada, semuanya pada kisi:
// analogi, ketidaksamaan, dan matriks yang gambar ketiganya gabungan dua gambar pertama.
// Ditambah bentuk dasar segar untuk cermin, putar berlawanan arah, dan deret.
// Jalankan: node --experimental-strip-types scripts/_figural6.mjs
import assert from "node:assert";
import { asimetris, baca, cermin, gabung, putar, sama, semuaPutaran, terisi, tulis } from "../lib/gambar.ts";
import { muat } from "./soal-helper.mjs";

const { S, simpan } = muat("tiu");
const g = (spec) => `[gbr:${spec}]`;
let n = 0;

function tambah(difficulty, body, kunci, pengocoh, bahas) {
  const semua = [kunci, ...pengocoh];
  assert.equal(new Set(semua).size, 5, `pilihan kembar: ${semua.join(" | ")}`);
  const urut = semua.map((o, i) => [((n * 43 + i * 19) % 97) + i * 0.001, o]).sort((a, b) => a[0] - b[0]).map(([, o]) => o);
  n++;
  S("TIU-FIG", difficulty, body, urut.map(g), urut.indexOf(kunci), bahas);
}

// Bentuk dasar yang belum terpakai di soal mana pun, hasil penelusuran seluruh kisi empat kali empat.
const BENTUK = [
  "0111/1100/1000/0000",
  "0111/1110/1000/0000",
  "1001/1111/1000/0000",
  "1010/1110/0100/0000",
  "1110/0111/0100/0000",
  "0110/1111/0100/0000",
  "0011/0110/1100/0000",
  "0011/0111/1100/0000",
  "0110/1110/1010/0000",
  "1100/0110/0110/0000",
  "0111/0010/1110/0000",
  "0100/0111/1110/0000",
];
for (const b of BENTUK) assert.ok(asimetris(baca(b)), `bentuk bermakna ganda: ${b}`);

/* ─── Analogi pada kisi ───
   Hubungan pasangan kiri adalah satu perlakuan: diputar atau dicerminkan. Perlakuan itu lalu
   diterapkan pada bentuk ketiga. Pengecohnya perlakuan lain yang sama-sama masuk akal, sehingga
   soal ini tidak bisa dijawab tanpa merumuskan hubungannya lebih dahulu. */
const PERLAKUAN = [
  { nama: "putar sembilan puluh derajat searah jarum jam", f: (k) => putar(k, 90) },
  { nama: "putar seratus delapan puluh derajat", f: (k) => putar(k, 180) },
  { nama: "putar dua ratus tujuh puluh derajat searah jarum jam", f: (k) => putar(k, 270) },
  { nama: "cermin pada sumbu tegak", f: (k) => cermin(k, "tegak") },
  { nama: "cermin pada sumbu datar", f: (k) => cermin(k, "datar") },
];
for (const [i, p] of PERLAKUAN.entries()) {
  for (const [kiri, kanan] of [[0, 1], [2, 3], [4, 5], [6, 7], [8, 9], [10, 11]]) {
    const p1 = baca(BENTUK[kiri]);
    const q1 = baca(BENTUK[kanan]);
    const kunci = tulis(p.f(q1));
    // hanya satu perlakuan boleh memetakan bentuk kiri ke pasangannya, kalau tidak jawabannya dua
    assert.equal(PERLAKUAN.filter((x) => sama(x.f(p1), p.f(p1))).length, 1, `hubungan ganda pada ${p.nama}`);
    const pengocoh = PERLAKUAN.filter((x) => x.nama !== p.nama).map((x) => tulis(x.f(q1)));
    assert.equal(new Set([kunci, ...pengocoh]).size, 5, `pilihan kembar pada ${p.nama}`);
    tambah(
      3,
      `${g(BENTUK[kiri])} berpasangan dengan ${g(tulis(p.f(p1)))} seperti ${g(BENTUK[kanan])} berpasangan dengan`,
      kunci,
      pengocoh,
      `Rumuskan dulu hubungan pasangan kiri dengan satu kalimat: bentuknya mengalami ${p.nama}. Baru setelah kalimat itu ada, terapkan pada bentuk ketiga. Keempat pengecoh adalah perlakuan lain yang sama-sama mungkin, jadi melihat pilihan lebih dahulu hampir pasti menyesatkan. Ingat bahwa perputaran tidak pernah mengubah arah putar bentuknya, sedangkan pencerminan selalu mengubahnya.`,
    );
  }
}

/* ─── Ketidaksamaan pada kisi ───
   Empat pilihan adalah bentuk yang sama yang diputar-putar, satu pilihan adalah bayangan cerminnya.
   Yang dicari bukan bentuk yang terlihat aneh, melainkan bentuk yang tidak bisa dicapai dengan
   memutar keempat lainnya. */
const KALIMAT = [
  "Empat dari lima bentuk berikut adalah bentuk yang sama dalam posisi berbeda. Bentuk yang bukan termasuk adalah",
  "Satu dari lima bentuk berikut tidak dapat diperoleh dengan memutar keempat lainnya. Bentuk itu adalah",
  "Kelima bentuk berikut tampak mirip, tetapi hanya empat yang benar-benar bentuk yang sama. Yang berbeda adalah",
  "Perhatikan kelima bentuk berikut. Empat di antaranya sekadar diputar dari satu bentuk yang sama; yang tidak demikian adalah",
  "Dari kelima bentuk di bawah ini, satu bentuk merupakan bayangan cermin dari yang lain. Bentuk itu adalah",
  "Empat bentuk berikut dapat ditumpuk persis setelah diputar. Bentuk yang tidak bisa adalah",
  "Satu bentuk berikut berbeda arah putarnya dari empat bentuk lainnya. Bentuk itu adalah",
  "Carilah bentuk yang tidak dapat disamakan dengan keempat bentuk lain hanya dengan memutarnya",
  "Lima bentuk berikut berasal dari satu bentuk, kecuali satu yang sudah dibalik. Bentuk yang dibalik itu adalah",
  "Perhatikan kelima bentuk berikut dengan saksama. Bentuk yang tidak satu keluarga dengan empat sisanya adalah",
];
for (const [i, b] of BENTUK.slice(0, 10).entries()) {
  const k = baca(b);
  const putaran = semuaPutaran(k).map(tulis);
  assert.equal(putaran.length, 4, `bentuk ${b} tidak punya empat putaran berbeda`);
  const beda = tulis(cermin(k, "tegak"));
  assert.ok(!putaran.includes(beda), `bayangan sama dengan salah satu putaran: ${b}`);
  tambah(
    3,
    KALIMAT[i],
    beda,
    putaran,
    "Jangan mencari bentuk yang terlihat paling aneh, karena kelimanya memang terlihat berbeda. Yang dicari adalah bentuk yang tidak bisa dicapai dengan memutar yang lain. Pilih satu sel penanda, misalnya sel yang menjorok sendirian, lalu perhatikan urutan sel di sekitarnya searah jarum jam. Pada keempat bentuk yang sekelompok urutan itu sama; pada bayangan cermin urutannya terbalik.",
  );
}

/* ─── Matriks gabungan ───
   Aturannya sama sekali lain dari matriks persegi Latin: pada tiap baris, gambar ketiga adalah
   gabungan gambar pertama dan kedua. Petaknya tidak boleh bertumpuk, jadi gabungannya pasti tunggal. */
// Bentuk hasil gabungan dipilih lebih dahulu, baru dipecah dua. Memilih dua potongan lalu
// menumpuknya menghasilkan balok pejal yang membosankan, dan pernah menghasilkan satu persegi
// penuh sehingga ketiga gambar hasilnya sama persis.
const GABUNGAN = ["0111/1110/0100/0000", "1110/0110/0011/0000", "0110/1111/0100/0000", "1100/0111/0010/0000", "0011/1110/1100/0000"];
const TOPENG = [
  { nama: "selang-seling", f: (r, k) => (r + k) % 2 === 0 },
  { nama: "separuh atas", f: (r) => r < 2 },
  { nama: "separuh kiri", f: (_, k) => k < 2 },
  { nama: "menyerong", f: (r, k) => k <= r },
];
let m = 0;
for (const u of GABUNGAN) {
  for (const topeng of TOPENG.slice(0, 2)) {
    const ku = baca(u);
    const pisah = (ikut) => tulis(ku.map((brs, r) => brs.map((isi, k) => isi && topeng.f(r, k) === ikut)));
    const a = pisah(true);
    const b = pisah(false);
    assert.ok(terisi(baca(a)) > 0 && terisi(baca(b)) > 0, `pemisahan ${topeng.nama} menyisakan bagian kosong pada ${u}`);
    assert.ok(sama(gabung(baca(a), baca(b)), ku), `gabungan tidak kembali ke bentuk semula: ${u}`);
    const baris = [0, 90, 180].map((d) => [a, b, u].map((x) => tulis(d ? putar(baca(x), d) : baca(x))));
    const sel = baris.flat();
    assert.equal(new Set(sel).size, 9, `ada kotak kembar pada matriks ${u} ${topeng.nama}`);
    const kosong = [8, 2, 5, 6][m % 4];
    const kunci = sel[kosong];
    const barisKosong = Math.floor(kosong / 3);
    // pengecoh harus benar-benar salah: bila dipasang di kotak kosong, aturan barisnya tidak berlaku
    const geser = [...kunci.replace(/\//g, "")].map((_, j) => {
      const sel16 = [...kunci.replace(/\//g, "")];
      sel16[j] = sel16[j] === "1" ? "0" : "1";
      return [0, 1, 2, 3].map((r) => sel16.slice(r * 4, r * 4 + 4).join("")).join("/");
    });
    const kandidat = [tulis(putar(baca(kunci), 90)), tulis(putar(baca(kunci), 180)), tulis(putar(baca(kunci), 270)), tulis(cermin(baca(kunci), "tegak")), ...geser];
    const pengocoh = [];
    for (const c of kandidat) {
      if (c === kunci || pengocoh.includes(c) || sel.includes(c)) continue;
      const isi = sel.map((x, j) => (j === kosong ? c : x));
      const [p, q, r] = [0, 1, 2].map((k) => baca(isi[barisKosong * 3 + k]));
      const cek = gabung(p, q);
      if (cek && sama(cek, r)) continue;
      pengocoh.push(c);
      if (pengocoh.length === 4) break;
    }
    assert.equal(pengocoh.length, 4, `pengecoh kurang pada matriks gabungan ${u} ${topeng.nama}`);
    const tampil = sel.map((x, j) => (j === kosong ? "?" : x));
    tambah(
      3,
      `Perhatikan matriks berikut. Pada tiap baris, gambar ketiga adalah gabungan gambar pertama dan gambar kedua.\n\n${g("m3:" + tampil.join("|"))}\n\nGambar yang tepat untuk mengisi kotak kosong adalah`,
      kunci,
      pengocoh,
      kosong % 3 === 2
        ? "Aturannya bukan persegi Latin. Tumpuk gambar pertama dan kedua pada baris yang sama: petak yang terisi di salah satunya akan terisi pada gambar ketiga, dan tidak ada petak yang terisi di keduanya sekaligus. Pastikan dulu aturannya berlaku pada baris yang sudah lengkap, baru hitung baris yang kosong."
        : "Kotak kosongnya bukan gambar hasil, melainkan salah satu gambar yang digabungkan, jadi caranya dibalik. Ambil gambar hasil di ujung baris itu, lalu buang petak yang sudah terisi oleh gambar pasangannya. Sisanya itulah jawabannya. Periksa baris yang sudah lengkap dulu untuk memastikan aturannya.",
    );
    m++;
  }
}

/* ─── Bentuk segar untuk jenis soal yang sudah ada ─── */
for (const b of BENTUK) {
  const k = baca(b);
  for (const sumbu of ["tegak", "datar"]) {
    const lain = sumbu === "tegak" ? "datar" : "tegak";
    tambah(
      2,
      `Bayangan bentuk ${g(b)} pada cermin dengan sumbu ${sumbu} adalah`,
      tulis(cermin(k, sumbu)),
      [tulis(putar(k, 90)), tulis(putar(k, 180)), tulis(putar(k, 270)), tulis(cermin(k, lain))],
      `Sumbu ${sumbu} membalik nomor ${sumbu === "tegak" ? "kolom" : "baris"} dan membiarkan nomor ${sumbu === "tegak" ? "baris" : "kolom"}. Cara tercepat memeriksa jawaban adalah melihat arah putar bentuknya: pencerminan selalu membalik arah itu, perputaran tidak pernah.`,
    );
  }
  tambah(
    3,
    `Bentuk ${g(b)} diputar sembilan puluh derajat berlawanan arah jarum jam. Hasilnya adalah`,
    tulis(putar(k, 270)),
    [tulis(putar(k, 90)), tulis(putar(k, 180)), tulis(cermin(k, "tegak")), tulis(cermin(k, "datar"))],
    "Ubah dulu arahnya menjadi searah: berlawanan sembilan puluh derajat sama dengan searah dua ratus tujuh puluh derajat. Satu pilihan adalah hasil putar sembilan puluh derajat searah jarum jam, dan itulah yang terambil bila kata berlawanan terlewat saat membaca.",
  );
  tambah(
    2,
    `Perhatikan deret berikut.\n\n${g([b, tulis(putar(k, 90)), tulis(putar(k, 180)), "?"].join("|"))}\n\nBentuk yang tepat untuk melanjutkannya adalah`,
    tulis(putar(k, 270)),
    [b, tulis(putar(k, 90)), tulis(cermin(k, "tegak")), tulis(cermin(putar(k, 270), "datar"))],
    "Tentukan besar langkahnya dari gambar pertama ke gambar kedua saja, yaitu sembilan puluh derajat searah jarum jam. Gambar keempat berarti tiga langkah dari gambar pertama. Dua pilihan mengulang gambar yang sudah tampak di deret.",
  );
}

simpan();
