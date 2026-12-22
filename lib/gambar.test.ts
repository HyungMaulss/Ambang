import { test } from "node:test";
import assert from "node:assert/strict";
import { asimetris, baca, cermin, gabung, pecah, putar, sama, semuaPutaran, terisi, tulis } from "./gambar.ts";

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
const PENUH = "1111/1111/1111/1111";
const satu = (t: string) => t.match(/\[gbr:([^\]|]+)\]/)?.[1] ?? "";

/** Memeriksa satu soal: mengembalikan pesan bila salah, atau null bila benar / bukan soal gambar. */
export function periksaSoalGambar(body: string, opsi: string[], kunci: number): string | null {
  const jawab = satu(opsi[kunci]);
  const cerminkan = body.match(/Bayangan bentuk \[gbr:([^\]]+)\] pada cermin dengan sumbu (tegak|datar)/);
  if (cerminkan) {
    const benar = tulis(cermin(baca(cerminkan[1]), cerminkan[2] as "tegak" | "datar"));
    return jawab === benar ? null : `cermin ${cerminkan[2]} seharusnya ${benar}, kunci ${jawab}`;
  }
  const berputar = body.match(/Bentuk \[gbr:([^\]]+)\] diputar ([a-z ]+) derajat searah jarum jam/);
  if (berputar) {
    const d = SUDUT[berputar[2].trim()];
    if (!d) return `sudut tidak dikenal: ${berputar[2]}`;
    const benar = tulis(putar(baca(berputar[1]), d));
    return jawab === benar ? null : `putar ${d} seharusnya ${benar}, kunci ${jawab}`;
  }
  const deret = body.match(/\[gbr:([^\]]*\|[^\]]*)\]/);
  if (deret && /\|\?$/.test(deret[1])) {
    const anggota = deret[1].split("|").slice(0, -1).map(baca);
    const langkah: (90 | 180 | 270)[] = [90, 180, 270];
    const sudut = langkah.find((d) => anggota.every((a, i) => i === 0 || sama(a, putar(anggota[0], ((d * i) % 360) as 90 | 180 | 270))));
    if (!sudut) return "deret tidak berputar dengan sudut tetap";
    const benar = tulis(putar(anggota[0], ((sudut * anggota.length) % 360) as 90 | 180 | 270));
    return jawab === benar ? null : `lanjutan deret seharusnya ${benar}, kunci ${jawab}`;
  }
  const sambung = body.match(/Potongan \[gbr:([^\]]+)\] akan disambung/);
  if (sambung) {
    const hasil = gabung(baca(sambung[1]), baca(jawab));
    if (!hasil || !sama(hasil, baca(PENUH))) return `potongan tidak melengkapi persegi: ${jawab}`;
    for (const [i, o] of opsi.entries()) {
      if (i === kunci) continue;
      const lain = gabung(baca(sambung[1]), baca(satu(o)));
      if (lain && sama(lain, baca(PENUH))) return `pengecoh ikut melengkapi persegi: ${satu(o)}`;
    }
    return null;
  }
  return null;
}

test("soal gambar: kunci cocok dengan hasil hitungan kisinya", async () => {
  const { readFileSync } = await import("node:fs");
  const bank = JSON.parse(readFileSync(new URL("../data/soal-tiu.json", import.meta.url), "utf8"));
  let diperiksa = 0;
  for (const q of bank.questions as { body: string; options: string[]; scores: number[] }[]) {
    const pesan = periksaSoalGambar(q.body, q.options, q.scores.indexOf(5));
    assert.equal(pesan, null, `${pesan}\npada: ${q.body}`);
    if (/\[gbr:/.test(q.body)) diperiksa++;
  }
  assert.ok(diperiksa > 40, `soal bergambar terlalu sedikit: ${diperiksa}`);

  const { MODULES } = await import("./materi/index.ts");
  let contoh = 0;
  for (const m of MODULES)
    for (const s of m.subs)
      for (const c of s.contoh) {
        if (!/\[gbr:/.test(c.soal)) continue;
        contoh++;
        const pesan = periksaSoalGambar(c.soal, c.opsi, c.kunci ?? 0);
        assert.equal(pesan, null, `${pesan}\npada contoh ${s.id}: ${c.soal}`);
      }
  assert.ok(contoh >= 6, `contoh bergambar terlalu sedikit: ${contoh}`);
});
