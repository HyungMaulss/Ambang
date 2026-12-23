/** Peta guliran beranda. Tiap babak punya waktu diam, lalu waktu berpindah ke babak berikutnya; satuannya vh. */
export const DIAM = [78, 96, 84, 100, 105, 60, 2];
export const PINDAH = 60;
const jepit = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

export const AWAL: number[] = [];
export const PANJANG = DIAM.reduce((t, d, i) => ((AWAL[i] = t), t + d + (i < DIAM.length - 1 ? PINDAH : 0)), 0);

/** Babak ke-`i` pada guliran `g`: `q` = kemajuan selama diam, `k` = kemajuan perpindahan ke babak berikutnya. */
export function letak(g: number) {
  const v = jepit(g, 0, PANJANG);
  let i = DIAM.length - 1;
  while (AWAL[i] > v) i--;
  const lewat = v - AWAL[i] - DIAM[i];
  return lewat <= 0 ? { i, q: (v - AWAL[i]) / DIAM[i], k: 0 } : { i, q: 1, k: jepit(lewat / PINDAH) };
}

/** Nilai TWK, TIU, dan TKP yang diperagakan guliran. Totalnya sudah tinggi, tetapi TIU baru melewati ambangnya belakangan. */
export const peragaan = (q: number) => {
  const cepat = 1 - (1 - jepit(q / 0.7)) ** 2; // melambat dulu sebelum berhenti
  return [70 + 40 * cepat, 50 + 55 * q, 168 + 32 * cepat];
};

/** Tinggi batang terhadap garis ambang. Sampai garis sebanding dengan nilainya; di atasnya dimampatkan supaya nilai
    tertinggi pun tidak keluar dari layar. `atap` = tinggi terbesar yang muat. */
export const tinggiBatang = (rasio: number, atap: number) => (rasio <= 1 ? rasio : 1 + (atap - 1) * (1 - Math.exp(-(rasio - 1) / (atap - 1))));
