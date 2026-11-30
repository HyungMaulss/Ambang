// Halaman yang boleh dijadikan menu. Dipakai master menu (pilihan & validasi server) dan cadangan navigasi.
// Menu hanya boleh menunjuk halaman yang benar-benar ada agar navigasi tidak berisi tautan mati.
export const PAGES = [
  { path: "/", label: "Beranda" },
  { path: "/latihan", label: "Materi" },
  { path: "/tryout", label: "Tryout" },
  { path: "/excel", label: "Excel Lab" },
  { path: "/formasi", label: "Formasi" },
  { path: "/statistik", label: "Statistik" },
  { path: "/unggah", label: "Unggah soal" },
] as const;

export type Menu = { id: string; label: string; path: string; sort: number; is_active: boolean };

/** Dipakai bila tabel menu belum dibuat (rbac.sql belum dijalankan) atau mode demo. */
export const FALLBACK_MENUS: Menu[] = PAGES.map((p, i) => ({ id: p.path.slice(1) || "beranda", label: p.label, path: p.path, sort: (i + 1) * 10, is_active: true }));

/** Menu yang menaungi sebuah path: "/" hanya cocok persis, lainnya cocok awalan. */
export function menuForPath<T extends { path: string }>(menus: T[], path: string): T | undefined {
  return menus
    .filter((m) => (m.path === "/" ? path === "/" : path === m.path || path.startsWith(m.path + "/")))
    .sort((a, b) => b.path.length - a.path.length)[0];
}
