// Bacaan dan contoh soal tambahan untuk sub-materi yang ditulis paling awal dan masih tipis.
// Digabungkan ke modul di index.ts, sehingga berkas modul aslinya tidak perlu dibongkar.
import { CONTOH_4 } from "./contoh-4.ts";
import { CONTOH_5 } from "./contoh-5.ts";
import { BAGIAN_FIGURAL, CONTOH_FIGURAL } from "./figural-gambar.ts";
import { BAGIAN_2, CONTOH_2 } from "./perluasan-2.ts";
import { BAGIAN_3, CONTOH_3 } from "./perluasan-3.ts";
import { BAGIAN_TIU, CONTOH_TIU } from "./perluasan-tiu.ts";
import { BAGIAN_PSI, BAGIAN_TKP, CONTOH_PSI, CONTOH_TKP } from "./perluasan-tkp.ts";
import { BAGIAN_TWK, CONTOH_TWK } from "./perluasan-twk.ts";
import type { Bagian, Contoh } from "./types.ts";

export const BAGIAN_EXTRA: Record<string, Bagian[]> = { ...BAGIAN_TWK, ...BAGIAN_TIU, ...BAGIAN_TKP, ...BAGIAN_PSI, ...BAGIAN_2, ...BAGIAN_3, ...BAGIAN_FIGURAL };
export const CONTOH_LAGI: Record<string, Contoh[]> = { ...CONTOH_TWK, ...CONTOH_TIU, ...CONTOH_TKP, ...CONTOH_PSI, ...CONTOH_2, ...CONTOH_3, ...CONTOH_4, ...CONTOH_5, ...CONTOH_FIGURAL };
