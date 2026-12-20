import assert from "node:assert/strict";
import { test } from "node:test";
import { cocokProdi, polaProdi, prodiSepadan } from "./formasi.ts";
import { dasarProdi, padananProdi, sepadan } from "./padanan.ts";

test("nama dasar membuang kata pengisi, bukan kata yang membedakan", () => {
  assert.equal(dasarProdi("S-1 Ilmu Hukum".replace(/^S-1 /, "")), "hukum");
  assert.equal(dasarProdi("Bidang Manajemen"), "manajemen");
  assert.equal(dasarProdi("Psikologi Umum"), "psikologi");
  assert.equal(dasarProdi("Studi Pemerintahan"), "pemerintahan");
  // kata yang membedakan program harus tetap ada
  assert.equal(dasarProdi("Hukum Tata Negara"), "hukum tata negara");
  assert.equal(dasarProdi("Manajemen Informatika"), "manajemen informatika");
});

test("padanan hanya untuk program yang memang sama", () => {
  assert.ok(sepadan("Ilmu Hukum", "Hukum"));
  assert.ok(sepadan("Teknik Informatika", "Informatika"));
  assert.ok(sepadan("Ilmu Komputer", "Informatika"));
  assert.ok(sepadan("Administrasi Publik", "Administrasi Negara"));
  assert.ok(sepadan("Statistik", "Statistika"));
  // yang isinya beda tetap dianggap beda
  assert.ok(!sepadan("Manajemen Informatika", "Informatika"));
  assert.ok(!sepadan("Teknik Komputer", "Informatika"));
  assert.ok(!sepadan("Hukum Tata Negara", "Hukum"));
  assert.ok(!sepadan("Akuntansi", "Manajemen"));
});

test("padanan tidak melompati jenjang bila jenjangnya ditulis", () => {
  assert.ok(prodiSepadan("S-1 Ilmu Hukum", "S-1 Hukum"));
  assert.ok(!prodiSepadan("D-III Ilmu Hukum", "S-1 Hukum"));
  // tanpa jenjang di jurusan pengguna, jenjang apa pun boleh
  assert.ok(prodiSepadan("D-III Ilmu Hukum", "Hukum"));
});

test("cocokProdi membedakan persis dan padanan, dan menyebut lewat nama apa", () => {
  const isi = "S-1 Ilmu Hukum; S-1 Manajemen";
  assert.deepEqual(cocokProdi(isi, "S-1 Manajemen"), { level: 2, lewat: "" });
  assert.deepEqual(cocokProdi(isi, "S-1 Hukum"), { level: 1, lewat: "S-1 Ilmu Hukum" });
  assert.equal(cocokProdi(isi, "S-1 Akuntansi").level, 0);
  assert.equal(cocokProdi(isi, "").level, 0);
});

test("pola regex padanan ikut menangkap kata pengisi di data", () => {
  const re = (j: string, pad: boolean) => new RegExp(polaProdi(j, pad), "i");
  assert.ok(re("S-1 Hukum", true).test("S-1 Ilmu Hukum; S-1 Manajemen"));
  assert.ok(!re("S-1 Hukum", false).test("S-1 Ilmu Hukum; S-1 Manajemen"));
  assert.ok(re("S-1 Hukum", false).test("S-1 Hukum; S-1 Manajemen"));
  // padanan tidak boleh membuka pintu untuk program lain
  assert.ok(!re("S-1 Informatika", true).test("S-1 Manajemen Informatika"));
  assert.ok(!re("S-1 Hukum", true).test("S-1 Hukum Tata Negara"));
  assert.ok(re("S-1 Informatika", true).test("S-1 Teknik Informatika"));
});

test("jenis formasi yang ditulis berbeda dianggap satu", async () => {
  const { jenisUtama, varianJenis } = await import("./formasi.ts");
  assert.equal(jenisUtama("Cum laude"), "Cumlaude");
  assert.equal(jenisUtama("Putra/Putri Lulusan Terbaik"), "Cumlaude");
  assert.equal(jenisUtama("Penyandang Disabilitas"), "Disabilitas");
  assert.equal(jenisUtama("Orang Asli Papua"), "Putra/Putri Papua");
  assert.equal(jenisUtama("Umum"), "Umum");
  // jenis yang belum dikenal tidak diubah diam-diam
  assert.equal(jenisUtama("Tenaga Ahli"), "Tenaga Ahli");
  assert.deepEqual(varianJenis("Disabilitas"), ["Disabilitas", "Penyandang Disabilitas"]);
});

test("gaji pokok dipetakan dari jenjang sesuai PP 5/2024", async () => {
  const { gajiPokokAwal, pangkatAwal } = await import("./gaji-pokok.ts");
  assert.equal(gajiPokokAwal("SMA"), 2_184_000);
  assert.equal(gajiPokokAwal("D-III"), 2_485_900);
  assert.equal(gajiPokokAwal("S-1"), 2_785_700);
  assert.equal(gajiPokokAwal("D-IV"), 2_785_700);
  assert.equal(gajiPokokAwal("S-2"), 2_903_600);
  assert.equal(gajiPokokAwal("Profesi"), 2_903_600);
  assert.equal(gajiPokokAwal("S-3"), 3_026_400);
  // jenjang campuran memakai yang paling rendah supaya tidak kebesaran
  assert.equal(gajiPokokAwal("S-1/D-IV"), 2_785_700);
  assert.equal(gajiPokokAwal("Profesi/S-1"), 2_785_700);
  assert.equal(gajiPokokAwal("Profesi/S-1/D-IV"), 2_785_700);
  // golongan ikut dilaporkan, dan D-III memang mulai dari masa kerja 3 tahun
  assert.deepEqual(pangkatAwal("D-III"), { golongan: "II/c", mkg: 3, pokok: 2_485_900 });
  assert.equal(pangkatAwal("S-1")?.golongan, "III/a");
  // jenjang yang tidak dikenali tidak ditebak
  assert.equal(gajiPokokAwal(""), null);
  assert.equal(gajiPokokAwal("S-9"), null);
});

test("parser menerima soal bernomor dengan opsi menyatu dan membuang watermark", async () => {
  const { parseSoal } = await import("./parse-soal.ts");
  const hias = "www.ContohBimbel.com - situs latihan soal lengkap";
  const txt = [
    hias,
    "1. BPUPKI bersidang kedua pada 10-17 Juli 1945. Panitia yang dibentuk adalah .... A. Panitia hukum dasar B. Panitia ekonomi C. Panitia kenegaraan D. Panitia bela negara E. Panitia kemerdekaan",
    hias,
    "2. Perhatikan pernyataan berikut:",
    "1) Mengakui harkat manusia",
    "2) Mengembangkan sikap adil",
    "3) Menghormati hak orang lain",
    "Yang merupakan pengamalan sila kedua adalah ..... A. 1), 2) B. 1), 3) C. 2), 3) D. 1) saja E. Semua benar",
    hias,
  ].join("\n");
  const [a, b] = parseSoal(txt);
  assert.equal(parseSoal(txt).length, 2);
  assert.ok(a.body.startsWith("BPUPKI bersidang kedua"));
  assert.deepEqual(a.options.map((o) => o.label), ["A", "B", "C", "D", "E"]);
  assert.equal(a.options[0].body, "Panitia hukum dasar");
  assert.equal(a.options[4].body, "Panitia kemerdekaan");
  // watermark tidak boleh ikut ke teks soal
  assert.ok(!a.body.includes("ContohBimbel"));
  // daftar bernomor di dalam teks soal tidak memotong blok jadi soal baru
  assert.ok(b.body.includes("Mengakui harkat manusia"));
  assert.equal(b.options.length, 5);
  // berkas tanpa kunci tetap dilaporkan supaya diisi sendiri di pratinjau
  assert.ok(a.errors.some((e) => /Kunci/i.test(e)));
});

test("huruf di tengah kalimat tidak disalahartikan sebagai opsi", async () => {
  const { parseSoal } = await import("./parse-soal.ts");
  const txt = "Soal 1: Pasal 28 E, Pasal 28 F, dan Pasal 28 G mengatur hak.\nA. Benar\nB. Salah\nC. Ragu\nD. Tidak tahu\nE. Kosong\nKunci: A";
  const [q] = parseSoal(txt);
  assert.equal(q.body, "Pasal 28 E, Pasal 28 F, dan Pasal 28 G mengatur hak.");
  assert.equal(q.options.length, 5);
  assert.deepEqual(q.errors, []);
});

test("contoh soal di materi: kunci dan bobotnya sah", async () => {
  const { ALL_SUBS } = await import("./materi/index.ts");
  let n = 0;
  for (const { modul, sub } of ALL_SUBS) {
    for (const c of sub.contoh) {
      const di = `${modul.id}/${sub.slug}: ${c.soal.slice(0, 45)}`;
      assert.ok(c.opsi.length >= 2, `pilihan terlalu sedikit — ${di}`);
      assert.equal(new Set(c.opsi).size, c.opsi.length, `pilihan kembar — ${di}`);
      assert.ok(c.bahas.trim().length > 10, `pembahasan kosong — ${di}`);
      // satu soal memakai kunci (benar-salah) atau bobot (TKP), tidak keduanya dan tidak kosong
      assert.notEqual(c.kunci === undefined, c.bobot === undefined, `harus pilih kunci atau bobot — ${di}`);
      if (c.bobot) assert.deepEqual([...c.bobot].sort(), [1, 2, 3, 4, 5], `bobot TKP harus 1-5 lengkap tanpa kembar — ${di}`);
      else assert.ok(c.kunci! >= 0 && c.kunci! < c.opsi.length, `kunci di luar jangkauan pilihan — ${di}`);
      n++;
    }
  }
  assert.ok(n >= 70, `contoh soal terlalu sedikit: ${n}`);
});
