import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Aturan simpan luring hidup di public/sw.js (bukan modul), jadi fungsinya diambil dari berkasnya.
const sw = readFileSync(new URL("../public/sw.js", import.meta.url), "utf8");
const LURING = "/luring";
const INTI: string[] = eval(sw.match(/const INTI = (\[[^\]]*\]);/)![1]);
const bolehSimpan: (p: string) => boolean = eval(`(${sw.match(/const bolehSimpan = ([\s\S]*?);\n/)![1]})`);

test("luring: materi statis disimpan, halaman soal tidak", () => {
  for (const p of ["/", "/latihan", "/latihan/twk", "/latihan/twk/pancasila", "/excel", "/excel/vlookup", "/tryout", "/latihan/bebas", LURING])
    assert.ok(bolehSimpan(p), `seharusnya disimpan: ${p}`);
  // Sertifikat butuh progres dari server, sisanya tidak ada gunanya dibaca tanpa jaringan.
  for (const p of ["/latihan/sertifikat/abc", "/statistik", "/profil", "/admin", "/unggah", "/masuk"])
    assert.ok(!bolehSimpan(p), `seharusnya tidak disimpan: ${p}`);
});

test("luring: berkas build ditemukan di HTML dan font di dalam CSS", () => {
  const pola = (nama: string) => {
    const teks = sw.match(new RegExp(`const ${nama} = (/.+/)g;`))![1];
    return new RegExp(teks.slice(1, -1), "g");
  };
  const html =
    '<link href="/_next/static/css/a.css"/><script src="/_next/static/chunks/app/(site)/page-1.js"></script>' +
    '<script>self.__next_f.push([1,"\\"/_next/static/chunks/2619-x.js\\""])</script>';
  assert.deepEqual(
    [...new Set(html.match(pola("POLA_HTML")))],
    ["/_next/static/css/a.css", "/_next/static/chunks/app/(site)/page-1.js", "/_next/static/chunks/2619-x.js"],
  );
  const css = '@font-face{src:url(/_next/static/media/bricolage.p.woff2) format("woff2")}';
  assert.deepEqual([...new Set(css.match(pola("POLA_CSS")))], ["/_next/static/media/bricolage.p.woff2"]);
});
