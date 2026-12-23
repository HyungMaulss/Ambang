// Bagian materi yang ringan. Komponen klien mengimpor dari sini; mengimpor index.ts ikut membawa isi seluruh materi.
import type { Modul, SubMateri } from "./types.ts";

export type SubRingkas = Pick<SubMateri, "id" | "slug" | "judul" | "menit">;
/** Modul beserta daftar judulnya, tanpa isi bacaan dan contoh soal. */
export type ModulRingkas = Pick<Modul, "id" | "slug" | "judul"> & { subs: SubRingkas[] };

/** Nilai minimal latihan sub-materi agar dihitung selesai (ceklis hijau). */
export const PASS_PCT = 60;

/** Jatah baca untuk yang belum masuk: tiga sub-materi pertama tiap modul, sisanya terkunci.
    Per modul, bukan tiga untuk seluruh situs, supaya tiap subtes masih bisa dicicipi. */
export const GRATIS = 3;
export const nomorSub = (modul: ModulRingkas, subId: string) => modul.subs.findIndex((s) => s.id === subId);
export const terkunci = (modul: ModulRingkas, subId: string) => nomorSub(modul, subId) >= GRATIS;
