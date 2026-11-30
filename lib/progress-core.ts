// Logika progres belajar tanpa React/Supabase, supaya bisa dites langsung.

/** baca = sudah dibuka, lewati = latihan dilewati, kurang = latihan belum lulus (kuning); selesai = lulus latihan (hijau). */
export type Status = "baca" | "lewati" | "kurang" | "selesai";
export type Entry = { status: Status; score?: number; at: string };
export type Progress = Record<string, Entry>;

const RANK: Record<Status, number> = { baca: 1, lewati: 2, kurang: 3, selesai: 4 };

/** Gabungkan dua catatan: status tidak pernah turun, nilai terbaik disimpan. */
export function mergeEntry(a: Entry | undefined, b: Entry | undefined): Entry | undefined {
  if (!a) return b;
  if (!b) return a;
  const top = RANK[b.status] > RANK[a.status] ? b : a;
  const best = Math.max(a.score ?? -1, b.score ?? -1);
  return { ...top, score: best >= 0 ? best : undefined, at: a.at > b.at ? a.at : b.at };
}

export function mergeProgress(a: Progress, b: Progress): Progress {
  const out: Progress = { ...a };
  for (const [k, v] of Object.entries(b)) out[k] = mergeEntry(out[k], v)!;
  return out;
}

/** Status setelah latihan: lulus bila persentase ≥ batas. */
export const quizStatus = (pct: number, pass: number): Status => (pct >= pass ? "selesai" : "kurang");

/** Ringkasan progres sekumpulan sub-materi: selesai (hijau), berjalan (kuning), persen selesai. */
export function stats(ids: string[], p: Progress) {
  const done = ids.filter((id) => p[id]?.status === "selesai").length;
  const going = ids.filter((id) => p[id] && p[id].status !== "selesai").length;
  return { total: ids.length, done, going, pct: ids.length ? Math.round((done / ids.length) * 100) : 0, complete: ids.length > 0 && done === ids.length };
}
