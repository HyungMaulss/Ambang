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
