import { test } from "node:test";
import assert from "node:assert/strict";
import { scoreAnswers } from "./scoring.ts";
import { parseSoal } from "./parse-soal.ts";
import { normalizeFormula, usesFunction } from "./excel-formula.ts";
import { UCAPAN, pilihUcapan } from "./ucapan.ts";

const opt = (q: string, scores: number[]) => scores.map((score, i) => ({ id: `${q}${i}`, label: "ABCDE"[i], score }));

test("skor SKD: TWK/TIU 5/0, TKP berbobot, kosong = 0, ambang per kategori", () => {
  const qs = [
    { id: "t1", group: "TWK", options: opt("t1", [0, 5, 0, 0, 0]) },
    { id: "t2", group: "TWK", options: opt("t2", [5, 0, 0, 0, 0]) },
    { id: "k1", group: "TKP", options: opt("k1", [3, 1, 5, 4, 2]) },
    { id: "k2", group: "TKP", options: opt("k2", [1, 2, 5, 3, 4]) },
  ];
  const b = scoreAnswers(qs, { t1: "t11", t2: "t21", k1: "k13", k2: undefined }, { TWK: 5, TKP: 5 });
  const twk = b.groups.find((g) => g.code === "TWK")!;
  const tkp = b.groups.find((g) => g.code === "TKP")!;
  assert.deepEqual([twk.score, twk.max, twk.answered, twk.passed], [5, 10, 2, true]);
  assert.deepEqual([tkp.score, tkp.max, tkp.answered, tkp.passed], [4, 10, 1, false]);
  assert.equal(b.total, 9);
  assert.equal(b.passed, false);
});

test("parser template: single, TKP berbobot, error, gambar", () => {
  const txt = `Soal 1: Jika 3x + 7 = 25,
berapakah 2x − 4?
A. 4
B. 6
C. 8
D. 10
E. 12
Kunci: C
Pembahasan: x = 6.

Soal 2. Sikap Anda [gambar]
A) a
B) b
C) c
D) d
E) e
Bobot: A=3, B=1, C=5, D=4, E=2

Soal: tanpa kunci
A. x
B. y`;
  const [a, b, c] = parseSoal(txt);
  assert.equal(a.body, "Jika 3x + 7 = 25,\nberapakah 2x − 4?");
  assert.deepEqual(a.options.map((o) => o.score), [0, 0, 5, 0, 0]);
  assert.equal(a.explanation, "x = 6.");
  assert.deepEqual(a.errors, []);
  assert.equal(b.type, "weighted");
  assert.deepEqual(b.options.map((o) => o.score), [3, 1, 5, 4, 2]);
  assert.equal(b.needsImage, true);
  assert.equal(c.errors.length, 2);
});

test("rumus Excel: ; jadi , kecuali di dalam string", () => {
  assert.equal(normalizeFormula('=IF(A1>0;"a;b";0)'), '=IF(A1>0,"a;b",0)');
  assert.equal(normalizeFormula("teks;biasa"), "teks;biasa");
  assert.equal(normalizeFormula('=VLOOKUP(E3;A2:B5;2;FALSE)'), "=VLOOKUP(E3,A2:B5,2,FALSE())");
  assert.equal(normalizeFormula('=IF(TRUE();"FALSE";false)'), '=IF(TRUE(),"FALSE",false())');
  assert.ok(usesFunction("=xlookup(A1,B:B,C:C)", "XLOOKUP"));
  assert.ok(!usesFunction("=VLOOKUP(A1,B:C,2)", "LOOKUP"));
});

import { canInsertRef, currentFunction, fnPrefix, rangeText, refsIn, shiftFormula, upperFormula } from "./excel-formula.ts";

test("editor Excel: geser rumus saat disalin/diisi", () => {
  assert.equal(shiftFormula("=B2*C2", 1, 0), "=B3*C3");
  assert.equal(shiftFormula("=ROUND(B2/$B$5*100;1)", 2, 0), "=ROUND(B4/$B$5*100;1)");
  assert.equal(shiftFormula("=$A2+B$1", 3, 1), "=$A5+C$1");
  assert.equal(shiftFormula('=IF(A1="B2";LOG10(A1);0)', 1, 0), '=IF(A2="B2";LOG10(A2);0)');
  assert.equal(shiftFormula("=A1", -1, 0), "=#REF!");
  assert.equal(shiftFormula("teks A1", 1, 0), "teks A1");
  assert.equal(upperFormula('=sum(b2:b4)&"abc"'), '=SUM(B2:B4)&"abc"');
});

test("editor Excel: referensi, titik sisip, saran, petunjuk argumen", () => {
  assert.equal(rangeText({ r: 4, c: 3 }, { r: 1, c: 1 }), "B2:D5");
  assert.equal(rangeText({ r: 0, c: 0 }, { r: 0, c: 0 }), "A1");
  const refs = refsIn('=SUM(B2:B4)+$C$1+"D9"');
  assert.deepEqual(refs.map((r) => [r.text, r.start, r.end]), [["B2:B4", 5, 10], ["$C$1", 12, 16]]);
  assert.deepEqual(refs[0].to, { r: 3, c: 1 });
  assert.ok(canInsertRef("=SUM("));
  assert.ok(canInsertRef("=B2*"));
  assert.ok(canInsertRef("=IF(A1>0; "));
  assert.ok(!canInsertRef("=SUM(B2"));
  assert.ok(!canInsertRef('=IF(A1="'));
  assert.ok(!canInsertRef("teks+"));
  assert.equal(fnPrefix("=SUM(xl"), "xl");
  assert.equal(fnPrefix("=B2"), null);
  assert.equal(fnPrefix("=IF(A1>0;vl"), "vl");
  assert.deepEqual(currentFunction("=IF(A1>0;VLOOKUP(E2;A2:B4;"), { name: "VLOOKUP", arg: 2 });
  assert.deepEqual(currentFunction("=IF(A1>0;SUM(B2:B3);"), { name: "IF", arg: 2 });
  assert.equal(currentFunction("=B2*C2"), null);
});

test("menuForPath: beranda hanya cocok persis, menu lain cocok awalan terpanjang", async () => {
  const { menuForPath } = await import("./pages.ts");
  const menus = [{ path: "/" }, { path: "/excel" }, { path: "/latihan" }];
  assert.equal(menuForPath(menus, "/")?.path, "/");
  assert.equal(menuForPath(menus, "/excel/dasar")?.path, "/excel");
  assert.equal(menuForPath(menus, "/excellent"), undefined);
  assert.equal(menuForPath(menus, "/admin"), undefined);
});

test("progres materi: status tidak turun, nilai terbaik disimpan, persen dari yang selesai", async () => {
  const { mergeEntry, quizStatus, stats } = await import("./progress-core.ts");
  const done = { status: "selesai" as const, score: 80, at: "2026-01-02" };
  assert.deepEqual(mergeEntry(done, { status: "baca", at: "2026-01-03" }), { ...done, at: "2026-01-03" });
  assert.equal(mergeEntry({ status: "kurang", score: 40, at: "a" }, { status: "kurang", score: 20, at: "b" })?.score, 40);
  assert.equal(quizStatus(60, 60), "selesai");
  assert.equal(quizStatus(59.9, 60), "kurang");
  const s = stats(["A", "B", "C", "D"], { A: done, B: { status: "lewati", at: "x" } });
  assert.deepEqual(s, { total: 4, done: 1, going: 1, pct: 25, complete: false });
});

test("materi: setiap sub-materi punya id bank soal yang valid, slug unik, dan contoh soal yang konsisten", async () => {
  const { MODULES } = await import("./materi/index.ts");
  const { readFileSync } = await import("node:fs");
  const cats = new Set(JSON.parse(readFileSync(new URL("../data/soal-contoh.json", import.meta.url), "utf8")).categories.map((c: { id: string }) => c.id));
  for (const m of MODULES) {
    const slugs = new Set(m.subs.map((s) => s.slug));
    assert.equal(slugs.size, m.subs.length, `slug ganda di ${m.id}`);
    for (const s of m.subs) {
      assert.ok(cats.has(s.bank ?? s.id), `${s.id} tidak punya kategori bank soal yang valid`);
      assert.ok(s.bagian.length && s.contoh.length, `${s.id} tanpa isi`);
      for (const c of s.contoh) {
        assert.equal(c.opsi.length, 5, `${s.id}: opsi harus 5`);
        if (c.bobot) assert.equal(c.bobot.length, 5);
        else assert.ok(c.kunci !== undefined && c.kunci >= 0 && c.kunci < 5, `${s.id}: kunci tidak valid`);
      }
    }
  }
});

test("streak, grafik 7 hari, dan kalimat penyemangat", async () => {
  const { streak, lastWeek, cheer } = await import("./progress-core.ts");
  const days = { "2026-11-30": 2, "2026-11-29": 0, "2026-11-28": 1, "2026-11-26": 4 };
  assert.equal(streak(days, "2026-11-30"), 3);
  assert.equal(streak(days, "2026-12-01"), 3); // hari ini belum belajar: hitung sampai kemarin
  assert.equal(streak(days, "2026-12-03"), 0);
  const w = lastWeek(days, "2026-11-30");
  assert.equal(w.length, 7);
  assert.deepEqual(w[6], { day: "2026-11-30", count: 2, active: true });
  assert.equal(w[0].day, "2026-11-24");
  assert.match(cheer({ done: 0, going: 0, total: 18, streak: 0 }), /Mulai dari satu/);
  assert.match(cheer({ done: 18, going: 0, total: 18, streak: 5 }), /Semua materi beres/);
});

test("contoh soal tambahan hanya untuk sub-materi yang ada", async () => {
  const { MODULES } = await import("./materi/index.ts");
  const { CONTOH_EXTRA } = await import("./materi/tambahan-2.ts");
  const ids = new Set(MODULES.flatMap((m) => m.subs.map((s) => s.id)));
  for (const k of Object.keys(CONTOH_EXTRA)) assert.ok(ids.has(k), `CONTOH_EXTRA berisi id tak dikenal: ${k}`);
});

test("formasi: CSV, normalisasi, kecocokan jurusan, rekomendasi, kesiapan", async () => {
  const f = await import("./formasi.ts");
  const csv = 'Instansi;Jabatan;Lokasi;Kualifikasi Pendidikan;Jumlah Kebutuhan;Tes Tambahan\n"Kementerian A";Analis Keuangan;Jakarta;"S-1 Akuntansi; S-1 Manajemen";12;-\nPemkab B;Pranata Komputer;"Kab. B, Jawa";S-1 Teknik Informatika;3;Tes praktik\n;;;;;\n';
  const rows = f.parseCsv(csv);
  assert.equal(rows.length, 3); // baris kosong dibuang
  assert.equal(rows[1][3], "S-1 Akuntansi; S-1 Manajemen"); // titik koma di dalam kutip tidak memecah
  const { items, errors } = f.toFormasi(rows, 2026);
  assert.equal(errors.length, 0);
  assert.equal(items[0].jenjang, "S-1");
  assert.equal(items[0].tes_tambahan, ""); // "-" berarti tidak ada tes tambahan
  assert.equal(items[1].lokasi, "Kab. B, Jawa");
  assert.equal(items[0].jml_prodi, 2); // kolom jml_prodi tidak ada → dihitung dari teks
  const nol = f.toFormasi(f.parseCsv("instansi,jabatan,pendidikan,jml_prodi\nBPS,Statistisi,Lihat Lampiran 1,0\n"), 2026).items[0];
  assert.equal(nol.jml_prodi, 0); // 0 eksplisit = belum diketahui, rasio jadi "-"
  assert.equal(f.tanpaLampiran("Kantor pusat (12 unit penempatan, lihat Lampiran I)"), "Kantor pusat (12 unit penempatan)");
  assert.equal(f.tanpaLampiran("Seluruh Indonesia (lihat lampiran)"), "Seluruh Indonesia");
  assert.equal(f.tanpaLampiran("Seluruh Indonesia (rincian penempatan di Lampiran 1)"), "Seluruh Indonesia");
  const g = f.toFormasi(f.parseCsv("instansi,jabatan,pendidikan,gaji_min,gaji_max\nBPKP,Auditor,S-1 Akuntansi,\"9.600.000,00\",11500000\nBPS,Statistisi,S-1 Statistika,,\n"), 2026).items;
  assert.deepEqual([g[0].gaji_min, g[0].gaji_max, g[1].gaji_min], [9600000, 11500000, null]);
  assert.equal(f.fmtGaji(9600000, 11500000), "Rp9,6–11,5 jt");
  assert.equal(f.fmtGaji(null, null), "-");
  assert.equal(f.fmtJuta(6791100, 9414528), "6,8–9,4");
  assert.equal(f.fmtJuta(null, null), "–");
  assert.equal(f.instansiInfo("Kementerian Hukum").singkat, "Kemenkum");
  assert.equal(f.instansiInfo("Kementerian Hak Asasi Manusia").singkat, "KemenHAM");
  assert.equal(f.instansiInfo("Pemerintah Kota Bandung").singkat, "PKB");
  const jabar = new RegExp(f.polaLokasi("Jawa Barat"), "i");
  assert.ok(jabar.test("Kejaksaan Negeri Tipe B (Banten, Jawa Barat)"));
  assert.ok(jabar.test("Regional Jawa"));
  assert.ok(jabar.test("Kantor pusat Jakarta dan Perwakilan BPKP di seluruh Indonesia")); // nasional ikut
  assert.ok(!jabar.test("Regional Sumatera"));
  assert.ok(new RegExp(f.polaLokasi("Jawa Tengah"), "i").test("Subbidkimbio Bidlabfor Polda Jateng"));
  assert.ok(new RegExp(f.polaLokasi("Jakarta / kantor pusat"), "i").test("Unit Pusat Kementerian Hukum"));
  assert.ok(new RegExp(f.polaLokasi("bea cukai"), "i").test("Kantor Bea  Cukai")); // teks bebas, spasi longgar
  assert.equal(f.saranLokasi("").some((o) => o.jenis === "Provinsi"), false);
  assert.deepEqual(f.saranLokasi("kalimantan t").map((o) => o.label), ["Kalimantan Tengah", "Kalimantan Timur"]);
  assert.equal(new Set(f.LOKASI.map((o) => o.label)).size, f.LOKASI.length); // label unik
  assert.ok(new RegExp(f.polaLokasi("Pulau Papua"), "i").test("Bidlabfor Polda Papua Selatan"));
  assert.equal(f.matchJurusan("S-1 Akuntansi; S-1 Manajemen", "S1 Akuntansi"), 2);
  assert.equal(f.matchJurusan("S-1 Teknik Informatika", "Informatika"), 1); // mirip, bukan prodi yang sama
  assert.equal(f.matchJurusan("S-1 Informatika; S-1 Teknik Informatika", "S-1 Informatika"), 2);
  assert.equal(f.prodiSama("S-1 Teknik Informatika", "S-1 Informatika"), false);
  assert.equal(f.prodiSama("S-1 Informatika", "S1 informatika"), true);
  assert.equal(f.prodiSama("D-III Informatika", "Informatika"), true); // tanpa jenjang = jenjang apa saja
  const re = new RegExp(f.polaProdi("S-1 Informatika"), "i");
  assert.ok(re.test("S-1 Sistem Informasi; S-1 Informatika; S-1 Ilmu Komputer"));
  assert.ok(!re.test("S-1 Teknik Informatika; D-IV Informatika"));
  assert.ok(new RegExp(f.polaProdi("Informatika"), "i").test("D-IV Informatika"));
  assert.ok(!new RegExp(f.polaProdi("Informatika"), "i").test("S-1 Manajemen Informatika"));
  assert.equal(f.matchJurusan("S-1 Teknik Informatika", "Sastra Inggris"), 0);
  const rek = f.rekomendasi(items, "akuntansi");
  assert.equal(rek.length, 1);
  assert.deepEqual(rek[0].alasan, ["Jurusanmu tercantum", "Rasio 6,00", "Kuota 12", "Cukup tes CAT"]);
  assert.equal(f.toFormasi([["nama", "jabatan"]], 2026).errors.length, 1);
  assert.equal(f.kesiapan({ best: null, materiPct: 0, tryoutCount: 0 }).level, "Baru mulai");
  assert.equal(f.kesiapan({ best: { total: 400, passed: true }, materiPct: 80, tryoutCount: 3 }).level, "Siap bersaing");
  assert.equal(f.guessJenjang("D3 Keperawatan"), "D-III");
});

test("saring pilihanku mengikuti contoh lengkap A–I (rasio, coret, peringkat)", async () => {
  const { saring, countProdi, guessPusatDaerah } = await import("./formasi.ts");
  type J = "" | "ya" | "tidak" | "tidak-ada";
  const mk = (id: string, kuota: number, prodi: number, j: J, sy: J, lo: J) =>
    ({ id, jabatan: id, instansi: "", pusat_daerah: "", lokasi: "", kuota, prodi, syarat: "", jurusan: j, syaratSiap: sy, lokasiSiap: lo, catatan: "" }) as const;
  const list = [
    mk("A", 5, 4, "ya", "tidak-ada", "ya"), mk("B", 8, 16, "ya", "tidak", "ya"), mk("C", 1, 1, "ya", "tidak-ada", "ya"),
    mk("D", 4, 2, "ya", "tidak-ada", "tidak"), mk("E", 6, 15, "ya", "tidak-ada", "ya"), mk("F", 3, 2, "ya", "tidak-ada", "ya"),
    mk("G", 2, 5, "ya", "tidak", "tidak"), mk("H", 7, 4, "ya", "tidak", "ya"), mk("I", 10, 2, "tidak", "tidak-ada", "ya"),
  ];
  const h = saring(list.map((x) => ({ ...x })));
  assert.deepEqual(h.map((x) => x.peringkat), [2, null, 3, null, 4, 1, null, null, null]);
  assert.equal(h[6].alasan, "syarat belum siap, lokasi belum siap");
  assert.equal(h[8].alasan, "jurusan beda");
  assert.equal(saring([{ ...list[0], kuota: null }])[0].status, "Lengkapi dulu");
  assert.equal(countProdi("S-1 Akuntansi; S-1 Manajemen;\nS-1 Ekonomi"), 3);
  assert.equal(guessPusatDaerah("Pemerintah Kabupaten Sleman"), "Daerah");
  assert.equal(guessPusatDaerah("Kementerian Keuangan"), "Pusat");
});

test("ucapan Ambi tidak pernah mengulang kalimat yang baru saja diucapkan", () => {
  for (const daftar of Object.values(UCAPAN))
    for (const lama of daftar) for (const r of [0, 0.5, 0.999]) assert.notEqual(pilihUcapan(daftar, lama, () => r), lama);
  assert.equal(pilihUcapan(["satu"], "satu"), "satu");
  assert.equal(pilihUcapan(["satu"]), "satu");
});
