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

const shift = (day: string, n: number) => {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

/** Hari belajar berturut-turut sampai hari ini (atau sampai kemarin bila hari ini belum belajar). */
export function streak(days: Record<string, number>, today: string) {
  let d = days[today] !== undefined ? today : shift(today, -1);
  let n = 0;
  while (days[d] !== undefined) (n++, (d = shift(d, -1)));
  return n;
}

/** Tujuh hari terakhir berurutan dari yang terlama: [{ day, count }]. */
export const lastWeek = (days: Record<string, number>, today: string) =>
  Array.from({ length: 7 }, (_, i) => {
    const day = shift(today, i - 6);
    return { day, count: days[day] ?? 0, active: days[day] !== undefined };
  });

/** Kalimat penyemangat sesuai kondisi belajar yang sebenarnya, ditulis seperti teman belajar bicara. */
export function cheer(s: { done: number; going: number; total: number; streak: number }) {
  const left = s.total - s.done;
  if (s.total && s.done === s.total) return "Semua materi beres. Sekarang coba tryout, lihat seberapa jauh kamu sudah melangkah.";
  if (s.streak >= 3) return `${s.streak} hari berturut-turut belajar. Ritme seperti ini yang bikin lolos ambang batas.`;
  if (s.done === 0 && s.going === 0) return "Mulai dari satu sub-materi saja. Sepuluh menit hari ini sudah cukup.";
  if (s.done === 0) return `Ada ${s.going} materi yang sudah kamu buka. Kerjakan latihannya supaya dapat centang hijau.`;
  if (s.done * 2 >= s.total) return `Sudah lewat setengah jalan. Tinggal ${left} sub-materi lagi.`;
  return `${s.done} selesai, ${left} lagi. Pelan-pelan asal rutin.`;
}
