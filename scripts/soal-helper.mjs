// Penolong penulisan batch soal. Dipakai skrip sekali pakai di scripts/_*.mjs:
//   import { muat } from "./soal-helper.mjs";
//   const { S, W, H, simpan } = muat("twk");
// Semua pemeriksaan dilakukan sebelum menulis, jadi berkas data tidak pernah tersentuh bila ada yang salah.
import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert";

const MODUL = ["twk", "tiu", "tkp", "psi", "skb"];

export function muat(modul) {
  // penjaga kembar wajib membaca SELURUH berkas: lib/data.test.ts memeriksa duplikat lintas berkas
  const semua = new Set(
    MODUL.flatMap((m) => JSON.parse(readFileSync(`data/soal-${m}.json`, "utf8")).questions.map((q) => q.body)),
  );
  const db = JSON.parse(readFileSync(`data/soal-${modul}.json`, "utf8"));
  const baru = [];
  const salah = [];

  const periksa = (body, options) => {
    if (options.length !== 5) salah.push(`opsi bukan 5 pada: ${body}`);
    if (new Set(options).size !== options.length) salah.push(`ada opsi kembar pada: ${body}`);
    if (semua.has(body)) salah.push(`soal kembar dengan bank yang ada: ${body}`);
    semua.add(body);
  };

  /** Soal berkunci tunggal. */
  const S = (category, difficulty, body, options, kunci, explanation) => {
    periksa(body, options);
    if (!(kunci >= 0 && kunci < options.length)) salah.push(`kunci di luar jangkauan pada: ${body}`);
    baru.push({
      category, type: "single", difficulty, body, options,
      scores: options.map((_, i) => (i === kunci ? 5 : 0)),
      explanation,
    });
  };

  /** Soal hitungan: kunci dihitung ulang dari fungsinya, tidak ditulis tangan. */
  const H = (category, difficulty, body, options, hitung, explanation) => {
    const x = hitung();
    const nilai = String(typeof x === "number" ? Math.round(x * 1e6) / 1e6 : x);
    const i = options.indexOf(nilai);
    if (i < 0) salah.push(`hasil "${nilai}" tidak ada di [${options.join(" | ")}] pada: ${body}`);
    S(category, difficulty, body, options, Math.max(i, 0), explanation);
  };

  /** Soal TKP. Bobot ditulis sebagai peringkat; yang seri dipisah menurut urutan opsi agar tetap permutasi 1..5. */
  const W = (category, difficulty, body, pasangan, explanation) => {
    const options = pasangan.map((p) => p[0]);
    const urut = pasangan.map((p, i) => [p[1], i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const scores = Array(pasangan.length);
    urut.forEach(([, i], peringkat) => { scores[i] = peringkat + 1; });
    periksa(body, options);
    if (pasangan.filter((p) => p[1] === 5).length !== 1) salah.push(`tidak ada satu opsi terbaik tunggal pada: ${body}`);
    baru.push({ category, type: "weighted", difficulty, body, options, scores, explanation });
  };

  const simpan = () => {
    assert.equal(salah.length, 0, "\n" + salah.join("\n"));
    db.questions.push(...baru);
    writeFileSync(`data/soal-${modul}.json`, JSON.stringify(db, null, 2) + "\n");
    console.log(`${baru.length} soal ditambahkan ke soal-${modul}.json, total ${db.questions.length}`);
  };

  return { S, H, W, simpan };
}
