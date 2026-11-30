import { PSI } from "./psi.ts";
import { TIU } from "./tiu.ts";
import { TKP } from "./tkp.ts";
import { TWK } from "./twk.ts";
import type { Modul, SubMateri } from "./types.ts";

export type { Bagian, Contoh, Modul, SubMateri } from "./types.ts";

export const MODULES: Modul[] = [TWK, TIU, TKP, PSI];

/** Nilai minimal latihan sub-materi agar dihitung selesai (ceklis hijau). */
export const PASS_PCT = 60;

export const findModul = (slug: string) => MODULES.find((m) => m.slug === slug);

/** Sub-materi beserta tetangganya, untuk tombol sebelumnya/berikutnya. */
export function findSub(modulSlug: string, subSlug: string) {
  const modul = findModul(modulSlug);
  const i = modul?.subs.findIndex((s) => s.slug === subSlug) ?? -1;
  if (!modul || i < 0) return null;
  return { modul, sub: modul.subs[i], prev: modul.subs[i - 1] as SubMateri | undefined, next: modul.subs[i + 1] as SubMateri | undefined };
}

export const ALL_SUBS = MODULES.flatMap((m) => m.subs.map((s) => ({ modul: m, sub: s })));
