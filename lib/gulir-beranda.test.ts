import { test } from "node:test";
import assert from "node:assert/strict";
import { AWAL, DIAM, letak, PANJANG, peragaan, PINDAH, tinggiBatang } from "./gulir-beranda.ts";

test("letak: awal, akhir, batas diam, dan tengah perpindahan", () => {
  assert.deepEqual(letak(-50), { i: 0, q: 0, k: 0 });
  assert.deepEqual(letak(PANJANG + 500), { i: DIAM.length - 1, q: 1, k: 0 });
  for (let i = 0; i < DIAM.length; i++) {
    assert.deepEqual(letak(AWAL[i]), { i, q: 0, k: 0 });
    assert.deepEqual(letak(AWAL[i] + DIAM[i]), { i, q: 1, k: 0 });
  }
  assert.deepEqual(letak(AWAL[2] + DIAM[2] + PINDAH / 2), { i: 2, q: 1, k: 0.5 });
});

test("peragaan: TIU satu-satunya yang kurang, lalu lewat, dan selalu ada yang berubah", () => {
  const lewat = (q: number) => peragaan(q).map((n, i) => n >= [65, 80, 166][i]);
  assert.deepEqual(lewat(0), [true, false, true]);
  assert.deepEqual(lewat(0.5), [true, false, true]);
  assert.deepEqual(lewat(1), [true, true, true]);
  for (let q = 0; q < 1; q += 0.1) assert.ok(peragaan(q + 0.1)[1] > peragaan(q)[1]);
});

test("tinggiBatang: sebanding sampai garis, lalu naik terus tanpa melewati atap", () => {
  assert.equal(tinggiBatang(0.5, 1.4), 0.5);
  assert.equal(tinggiBatang(1, 1.4), 1);
  assert.ok(tinggiBatang(1.3, 1.4) > tinggiBatang(1.1, 1.4));
  assert.ok(tinggiBatang(9, 1.4) <= 1.4);
});
