import { test } from "node:test";
import assert from "node:assert/strict";
import { adaMatriks, asimetris, baca, bacaBangun, bacaMatriks, cermin, gabung, jenisBentuk, pecah, putar, sama, semuaPutaran, terisi, tulis, tulisBangun, type Bangun, type Kisi } from "./gambar.ts";

const L = "1000/1000/1100/0000";

test("kisi: baca dan tulis saling membalik", () => {
  assert.equal(tulis(baca(L)), L);
  assert.equal(terisi(baca(L)), 4);
});

test("kisi: bentuk yang cacat ditolak", () => {
  assert.throws(() => baca("110/1000"), /persegi/);
  assert.throws(() => baca("1x00/1000/1000/0000"), /0 atau 1/);
  assert.throws(() => baca("1"), /dua baris/);
});

test("putar: empat kali sembilan puluh derajat kembali ke asal", () => {
  const k = baca(L);
  assert.ok(sama(putar(putar(k, 90), 270), k));
  assert.ok(sama(putar(k, 180), putar(putar(k, 90), 90)));
  // searah jarum jam: sel kiri-atas berpindah ke kanan-atas
  assert.equal(tulis(putar(baca("1000/0000/0000/0000"), 90)), "0001/0000/0000/0000");
});

test("cermin: sumbu tegak menukar kiri-kanan, sumbu datar menukar atas-bawah", () => {
  assert.equal(tulis(cermin(baca("1000/0000/0000/0000"), "tegak")), "0001/0000/0000/0000");
  assert.equal(tulis(cermin(baca("1000/0000/0000/0000"), "datar")), "0000/0000/0000/1000");
});

test("cermin bukan putar: huruf L terbalik tidak sama dengan L yang diputar", () => {
  const k = baca(L);
  for (const d of [90, 180, 270] as const) assert.ok(!sama(cermin(k, "tegak"), putar(k, d)), `cermin sama dengan putar ${d}`);
});

test("gabung: potongan yang bertabrakan ditolak", () => {
  assert.equal(tulis(gabung(baca("1100/0000/0000/0000"), baca("0011/1111/0000/0000"))!), "1111/1111/0000/0000");
  assert.equal(gabung(baca("1000/0000/0000/0000"), baca("1000/0000/0000/0000")), null);
});

test("asimetris: bentuk yang bayangannya sama dengan putarannya ditolak", () => {
  assert.ok(asimetris(baca(L)));
  assert.ok(!asimetris(baca("1111/1001/1001/1111")), "bingkai setangkup seharusnya ditolak");
  // persegi dua kali dua di sudut tetap berpindah tempat saat diputar, jadi keempat putarannya berbeda,
  // tetapi bayangan tegaknya persis hasil putar sembilan puluh derajat: soal cermin jadi bermakna ganda
  const sudut = baca("1100/1100/0000/0000");
  assert.equal(semuaPutaran(sudut).length, 4);
  assert.ok(sama(cermin(sudut, "tegak"), putar(sudut, 90)));
  assert.ok(!asimetris(sudut), "bentuk bermakna ganda seharusnya ditolak");
});

test("pecah: kalimat bercampur bentuk terurai sesuai urutannya", () => {
  assert.deepEqual(pecah(`Bentuk [gbr:${L}] diputar.`), [
    { jenis: "teks", isi: "Bentuk " },
    { jenis: "gambar", isi: L },
    { jenis: "teks", isi: " diputar." },
  ]);
  assert.deepEqual(pecah("tanpa bentuk"), [{ jenis: "teks", isi: "tanpa bentuk" }]);
  assert.equal(pecah(`[gbr:${L}]`).length, 1);
});

/* Aturan penulisan soal gambar berlaku sama untuk bank soal dan contoh di materi, jadi keduanya
   diperiksa dengan satu aturan: kalimatnya menyebutkan perlakuan, dan kuncinya harus hasil
   perlakuan itu bila dihitung dari kisinya. */
const SUDUT: Record<string, 90 | 180 | 270> = { "sembilan puluh": 90, "seratus delapan puluh": 180, "dua ratus tujuh puluh": 270 };
const satu = (t: string) => t.match(/\[gbr:([^\]|]+)\]/)?.[1] ?? "";

/** Berapa kali tiap aturan dijalankan. Soal yang tidak cocok dengan satu aturan pun lolos diam-diam,
    jadi tes menuntut setiap aturan punya hitungan: pola yang berhenti cocok langsung ketahuan.
    Pernah terjadi dua kali, dan dua-duanya tesnya tetap hijau. */
export const terperiksa = new Map<string, number>();
const catat = (jenis: string) => terperiksa.set(jenis, (terperiksa.get(jenis) ?? 0) + 1);

/** Memeriksa satu soal: mengembalikan pesan bila salah, atau null bila benar / bukan soal gambar. */
export function periksaSoalGambar(body: string, opsi: string[], kunci: number): string | null {
  const jawab = satu(opsi[kunci]);
  const cerminkan = body.match(/Bayangan bentuk \[gbr:([^\]]+)\] pada cermin dengan sumbu (tegak|datar)/);
  if (cerminkan) {
    catat("cermin");
    const benar = tulis(cermin(baca(cerminkan[1]), cerminkan[2] as "tegak" | "datar"));
    return jawab === benar ? null : `cermin ${cerminkan[2]} seharusnya ${benar}, kunci ${jawab}`;
  }
  const berputar = body.match(/Bentuk \[gbr:([^\]]+)\] diputar ([a-z ]+) derajat (ber|se)(?:lawanan )?arah jarum jam/);
  if (berputar) {
    catat("putar");
    const d = SUDUT[berputar[2].trim()];
    if (!d) return `sudut tidak dikenal: ${berputar[2]}`;
    // berlawanan arah jarum jam sebesar d sama dengan searah jarum jam sebesar 360 dikurangi d
    const arah = berputar[3] === "ber" ? ((360 - d) as 90 | 180 | 270) : d;
    const benar = tulis(putar(baca(berputar[1]), arah));
    return jawab === benar ? null : `putar ${berputar[3] === "ber" ? "berlawanan" : "searah"} ${d} seharusnya ${benar}, kunci ${jawab}`;
  }
  const ANGKA = ["sisi", "putar", "titik", "panah"] as const;
  const SIFAT = ["sisi", "putar", "titik", "panah", "dalam", "isi"] as const;

  const matriks = body.match(/\[gbr:(m3:[^\]]+)\]/);
  if (matriks) {
    catat("matriks");
    const sel = bacaMatriks(matriks[1]);
    const kosong = sel.indexOf("?");
    const teks = sel.map((x) => (x === "?" ? jawab : x));
    // Matriks berisi kisi memakai aturan lain sama sekali: pada tiap baris, gambar ketiga adalah
    // gabungan gambar pertama dan kedua. Jenis selnya yang menentukan aturan mana yang berlaku,
    // bukan kalimat soalnya, supaya kalimat yang ditulis lain tidak membuat soal lolos diam-diam.
    if (jenisBentuk(teks[0]) === "kisi") {
      catat("matriks gabungan");
      for (let b = 0; b < 3; b++) {
        const [kiri, tengah, kanan] = [0, 1, 2].map((k) => baca(teks[b * 3 + k]));
        const gab = gabung(kiri, tengah);
        if (!gab) return `baris ${b + 1}: dua gambar pertama saling bertumpuk`;
        if (!sama(gab, kanan)) return `baris ${b + 1}: gabungan seharusnya ${tulis(gab)}, tertulis ${tulis(kanan)}`;
      }
      return null;
    }
    const isiSel = teks.map(bacaBangun);
    const baris = Math.floor(kosong / 3);
    const kolom = kosong % 3;
    const lainBaris = [0, 1, 2].filter((k) => k !== kolom).map((k) => isiSel[baris * 3 + k]);
    const lainKolom = [0, 1, 2].filter((b) => b !== baris).map((b) => isiSel[b * 3 + kolom]);
    const diketahui = isiSel.filter((_, i) => i !== kosong);
    for (const k of SIFAT) {
      const semua = [...new Set(diketahui.map((b) => b[k]))];
      if (semua.length === 1) continue; // sifat yang sama di seluruh matriks tidak mengatur apa pun
      // deret dua nilai sama berarti sifat itu tetap sepanjang baris atau kolomnya;
      // dua nilai berbeda berarti nilai ketiga yang belum muncul di situ
      const harap = (dua: Bangun[]) => {
        if (dua[0][k] === dua[1][k]) return dua[0][k];
        const sisa = semua.filter((v) => v !== dua[0][k] && v !== dua[1][k]);
        return sisa.length === 1 ? sisa[0] : null;
      };
      const dariBaris = harap(lainBaris);
      const dariKolom = harap(lainKolom);
      if (dariBaris === null || dariKolom === null) return `sifat ${k} tidak menentukan isi kotak kosong`;
      if (dariBaris !== dariKolom) return `sifat ${k}: baris meminta ${dariBaris}, kolom meminta ${dariKolom}`;
      if (isiSel[kosong][k] !== dariBaris) return `sifat ${k} seharusnya ${dariBaris}, kunci ${isiSel[kosong][k]}`;
    }
    return null;
  }

  const deret = body.match(/\[gbr:([^\]]*\|[^\]]*)\]/);
  if (deret && adaMatriks(deret[1])) return null;
  if (deret && /\|\?$/.test(deret[1]) && jenisBentuk(deret[1].split("|")[0]) === "bangun") {
    catat("deret bangun");
    const urut = deret[1].split("|").slice(0, -1).map(bacaBangun);
    const kunci = bacaBangun(jawab);
    // setiap sifat berangka harus berubah dengan langkah tetap, dan kuncinya meneruskan langkah itu
    for (const k of ANGKA) {
      // panah bernilai -1 berarti tidak ada panah sama sekali; hitungan putaran tidak berlaku di situ
      const berputar = k === "panah" && urut.every((u) => u[k] >= 0);
      if (k === "panah" && !berputar) {
        if (urut.some((u) => u[k] >= 0) || kunci[k] >= 0) return "panah muncul di sebagian anggota deret saja";
        continue;
      }
      const langkah = urut[1][k] - urut[0][k];
      for (let i = 2; i < urut.length; i++) {
        const diharap = berputar ? (((urut[0][k] + langkah * i) % 360) + 360) % 360 : urut[0][k] + langkah * i;
        if (urut[i][k] !== diharap) return `deret ${k} tidak berlangkah tetap`;
      }
      const lanjut = berputar ? (((urut[0][k] + langkah * urut.length) % 360) + 360) % 360 : urut[0][k] + langkah * urut.length;
      if (kunci[k] !== lanjut) return `lanjutan ${k} seharusnya ${lanjut}, kunci ${kunci[k]}`;
    }
    if (urut.some((u) => u.isi !== urut[0].isi || u.dalam !== urut[0].dalam)) return "deret mengubah lebih dari sifat berangka";
    if (kunci.isi !== urut[0].isi || kunci.dalam !== urut[0].dalam) return "kunci mengubah sifat yang tetap pada deret";
    return null;
  }

  const analogi = body.match(/\[gbr:([^\]]+)\] berpasangan dengan \[gbr:([^\]]+)\] seperti \[gbr:([^\]]+)\] berpasangan dengan/);
  if (analogi && jenisBentuk(analogi[1]) === "kisi") {
    catat("analogi kisi");
    const [p1, p2, q1] = analogi.slice(1, 4).map(baca);
    const ubah: [string, (k: Kisi) => Kisi][] = [
      ["putar sembilan puluh derajat", (k) => putar(k, 90)],
      ["putar seratus delapan puluh derajat", (k) => putar(k, 180)],
      ["putar dua ratus tujuh puluh derajat", (k) => putar(k, 270)],
      ["cermin sumbu tegak", (k) => cermin(k, "tegak")],
      ["cermin sumbu datar", (k) => cermin(k, "datar")],
    ];
    const cocok = ubah.filter(([, f]) => sama(f(p1), p2));
    // bentuk yang setangkup bisa cocok dengan lebih dari satu perlakuan, dan soalnya jadi bermakna ganda
    if (cocok.length !== 1) return `hubungan pasangan kiri tidak tunggal: ${cocok.length} perlakuan cocok`;
    const benar = tulis(cocok[0][1](q1));
    return jawab === benar ? null : `${cocok[0][0]} seharusnya ${benar}, kunci ${jawab}`;
  }
  if (analogi) {
    catat("analogi");
    const [p1, p2, q1] = analogi.slice(1, 4).map(bacaBangun);
    const kunci = bacaBangun(jawab);
    for (const k of ANGKA) if (kunci[k] - q1[k] !== p2[k] - p1[k]) return `perubahan ${k} tidak sama dengan pasangan kiri`;
    if ((p2.isi === p1.isi) !== (kunci.isi === q1.isi)) return "perubahan isi tidak sama dengan pasangan kiri";
    if (p2.isi !== p1.isi && kunci.isi !== p2.isi) return `isi seharusnya ${p2.isi}, kunci ${kunci.isi}`;
    return null;
  }

  // Ketidaksamaan dikenali dari bentuknya, bukan dari kalimatnya: bangunnya ada di pilihan dan
  // tidak ada satu pun di badan soal. Mengandalkan kata-kata soal pernah membuat enam soal lolos
  // tanpa diperiksa sama sekali, hanya karena kalimatnya ditulis dengan susunan lain.
  if (!/\[gbr:/.test(body) && opsi.every((o) => /^\[gbr:/.test(o))) {
    if (jenisBentuk(satu(opsi[0])) === "kisi") {
      catat("ketidaksamaan kisi");
      // empat bentuk adalah perputaran dari bentuk yang sama, satu bentuk bukan
      const kelas = opsi.map((o) => semuaPutaran(baca(satu(o))).map(tulis).sort()[0]);
      if (new Set(kelas).size !== 2) return `bentuk terbagi ke ${new Set(kelas).size} kelompok, seharusnya dua`;
      const sendiri = kelas.findIndex((k) => kelas.filter((x) => x === k).length === 1);
      if (sendiri < 0) return "tidak ada satu bentuk pun yang sendirian";
      return sendiri === kunci ? null : `yang menyimpang adalah pilihan ke-${sendiri + 1}, bukan kunci`;
    }
    catat("ketidaksamaan");
    const bangun = opsi.map((o) => bacaBangun(satu(o)));
    const sifat: Record<string, (b: Bangun) => string> = {
      "ganjil-genap sisi": (b) => String(b.sisi % 2),
      isi: (b) => b.isi,
      "ada bangun dalam": (b) => String(b.dalam > 0),
      "ada titik": (b) => String(b.titik > 0),
    };
    let ketemu = 0;
    for (const [nama, f] of Object.entries(sifat)) {
      const nilai = bangun.map(f);
      const sendiri = nilai.findIndex((v) => nilai.filter((w) => w === v).length === 1);
      if (sendiri < 0) continue;
      ketemu++;
      if (sendiri !== kunci) return `menurut ${nama}, yang menyimpang adalah pilihan ke-${sendiri + 1}, bukan kunci`;
    }
    return ketemu ? null : "tidak ada satu sifat pun yang memisahkan satu bangun dari empat lainnya";
  }

  if (deret && /\|\?$/.test(deret[1])) {
    catat("deret kisi");
    const anggota = deret[1].split("|").slice(0, -1).map(baca);
    const langkah: (90 | 180 | 270)[] = [90, 180, 270];
    const sudut = langkah.find((d) => anggota.every((a, i) => i === 0 || sama(a, putar(anggota[0], ((d * i) % 360) as 90 | 180 | 270))));
    if (!sudut) return "deret tidak berputar dengan sudut tetap";
    const benar = tulis(putar(anggota[0], ((sudut * anggota.length) % 360) as 90 | 180 | 270));
    return jawab === benar ? null : `lanjutan deret seharusnya ${benar}, kunci ${jawab}`;
  }
  const sambung = body.match(/Potongan \[gbr:([^\]]+)\] akan disambung/);
  if (sambung) {
    catat("sambung");
    const awal = baca(sambung[1]);
    // persegi penuhnya diturunkan dari ukuran potongannya, bukan ditulis tetap empat kali empat,
    // supaya soal pada kisi lima kali lima tidak diam-diam lolos tanpa diperiksa
    const penuh = baca(Array(awal.length).fill("1".repeat(awal.length)).join("/"));
    const hasil = gabung(awal, baca(jawab));
    if (!hasil || !sama(hasil, penuh)) return `potongan tidak melengkapi persegi: ${jawab}`;
    for (const [i, o] of opsi.entries()) {
      if (i === kunci) continue;
      const lain = gabung(awal, baca(satu(o)));
      if (lain && sama(lain, penuh)) return `pengecoh ikut melengkapi persegi: ${satu(o)}`;
    }
    return null;
  }
  return null;
}

test("soal gambar: kunci cocok dengan hasil hitungan kisinya", async () => {
  const { readFileSync } = await import("node:fs");
  const bank = JSON.parse(readFileSync(new URL("../data/soal-tiu.json", import.meta.url), "utf8"));
  terperiksa.clear();
  let diperiksa = 0;
  for (const q of bank.questions as { body: string; options: string[]; scores: number[] }[]) {
    const pesan = periksaSoalGambar(q.body, q.options, q.scores.indexOf(5));
    assert.equal(pesan, null, `${pesan}\npada: ${q.body}`);
    if (/\[gbr:/.test(q.body)) diperiksa++;
  }
  assert.ok(diperiksa > 40, `soal bergambar terlalu sedikit: ${diperiksa}`);
  // tiap aturan harus benar-benar dijalankan. Tanpa tuntutan ini, satu pola yang berhenti cocok
  // membuat puluhan soal lolos tanpa diperiksa, dan tesnya tetap hijau.
  for (const [jenis, paling] of [["cermin", 30], ["putar", 30], ["deret kisi", 10], ["sambung", 10], ["matriks", 10], ["deret bangun", 10], ["analogi", 10], ["ketidaksamaan", 10], ["analogi kisi", 10], ["ketidaksamaan kisi", 8], ["matriks gabungan", 8]] as const)
    assert.ok((terperiksa.get(jenis) ?? 0) >= paling, `aturan ${jenis} jarang dijalankan: ${terperiksa.get(jenis) ?? 0} soal`);

  const { MODULES } = await import("./materi/index.ts");
  let contoh = 0;
  for (const m of MODULES)
    for (const s of m.subs) {
      // dua peta di figural-gambar.ts memakai kunci sub yang sama, jadi contoh pernah salah
      // mendarat di daftar bagian bacaan dan baru ketahuan sebagai galat di peramban
      for (const b of s.bagian) assert.ok(Array.isArray(b.isi), `bagian tanpa isi di ${s.id}: ${JSON.stringify(b).slice(0, 80)}`);
      for (const c of s.contoh) {
        if (!/\[gbr:/.test(c.soal)) continue;
        contoh++;
        const pesan = periksaSoalGambar(c.soal, c.opsi, c.kunci ?? 0);
        assert.equal(pesan, null, `${pesan}\npada contoh ${s.id}: ${c.soal}`);
      }
    }
  assert.ok(contoh >= 6, `contoh bergambar terlalu sedikit: ${contoh}`);
});
