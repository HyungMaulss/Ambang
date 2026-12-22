import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Aturan simpan luring hidup di public/sw.js (bukan modul), jadi fungsinya diambil dari berkasnya.
const sw = readFileSync(new URL("../public/sw.js", import.meta.url), "utf8");
const LURING = "/luring";
const bolehSimpan: (p: string) => boolean = eval(`(${sw.match(/const bolehSimpan = ([\s\S]*?);\n/)![1]})`);

test("luring: materi statis disimpan, halaman soal tidak", () => {
  for (const p of ["/", "/latihan", "/latihan/twk", "/latihan/twk/pancasila", "/excel", "/excel/vlookup", LURING])
    assert.ok(bolehSimpan(p), `seharusnya disimpan: ${p}`);
  // Soal diambil dari Supabase saat dibuka; menyimpan halamannya hanya memberi kerangka yang tidak bisa dipakai.
  for (const p of ["/latihan/bebas", "/latihan/sertifikat/abc", "/tryout", "/statistik", "/profil", "/admin", "/unggah", "/masuk"])
    assert.ok(!bolehSimpan(p), `seharusnya tidak disimpan: ${p}`);
});
