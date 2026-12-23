import type { ModulRingkas } from "./aturan.ts";
import { BAGIAN_EXTRA, CONTOH_LAGI } from "./perluasan.ts";
import { PSI } from "./psi.ts";
import { SKB } from "./skb.ts";
import { CONTOH_EXTRA } from "./tambahan-2.ts";
import { TIU } from "./tiu.ts";
import { TKP } from "./tkp.ts";
import { TWK } from "./twk.ts";
import type { Modul, SubMateri } from "./types.ts";

export type { Bagian, Contoh, Modul, SubMateri } from "./types.ts";

// contoh soal tambahan digabung ke sub-materinya
export const MODULES: Modul[] = [TWK, TIU, TKP, PSI, SKB].map((m) => ({
  ...m,
  subs: m.subs.map((s) => ({
    ...s,
    bagian: [...s.bagian, ...(BAGIAN_EXTRA[s.id] ?? [])],
    contoh: [...s.contoh, ...(CONTOH_EXTRA[s.id] ?? []), ...(CONTOH_LAGI[s.id] ?? [])],
  })),
}));

export * from "./aturan.ts";

/** Daftar yang dikirim halaman server ke komponen klien. */
export const ringkas = ({ id, slug, judul, subs }: Modul): ModulRingkas => ({
  id,
  slug,
  judul,
  subs: subs.map((s) => ({ id: s.id, slug: s.slug, judul: s.judul, menit: s.menit })),
});
export const MODUL_RINGKAS = MODULES.map(ringkas);

export const findModul = (slug: string) => MODULES.find((m) => m.slug === slug);

/** Sub-materi beserta tetangganya, untuk tombol sebelumnya/berikutnya. */
export function findSub(modulSlug: string, subSlug: string) {
  const modul = findModul(modulSlug);
  const i = modul?.subs.findIndex((s) => s.slug === subSlug) ?? -1;
  if (!modul || i < 0) return null;
  return { modul, sub: modul.subs[i], prev: modul.subs[i - 1] as SubMateri | undefined, next: modul.subs[i + 1] as SubMateri | undefined };
}

export const ALL_SUBS = MODULES.flatMap((m) => m.subs.map((s) => ({ modul: m, sub: s })));
