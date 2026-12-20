// Materi belajar (LMS) per kategori SKD. Ditulis orisinal oleh Ambang berdasarkan sumber resmi yang bersifat publik
// (UUD 1945, undang-undang, kisi-kisi SKD dalam KepmenPANRB). Peraturan perundang-undangan bukan ciptaan yang
// dilindungi hak cipta (UU 28/2014 Pasal 42), sedangkan modul bimbel dan PDF pihak lain tidak disalin.

/** Contoh soal di dalam materi. Soal benar-salah memakai `kunci`; soal TKP memakai `bobot` (nilai 1–5 per opsi). */
export type Contoh = { soal: string; opsi: string[]; kunci?: number; bobot?: number[]; bahas: string };

export type Bagian = { judul: string; isi: string[]; poin?: string[] };

export type SubMateri = {
  /** Kunci progres; sama dengan id subkategori bank soal kecuali `bank` diisi. */
  id: string;
  /** Subkategori bank soal untuk latihan bila berbeda dari id (materi tambahan yang memakai bank induknya). */
  bank?: string;
  slug: string;
  judul: string;
  ringkas: string;
  menit: number;
  bagian: Bagian[];
  contoh: Contoh[];
  rujukan: string[];
};

export type Modul = { id: "TWK" | "TIU" | "TKP" | "PSI" | "SKB"; slug: string; judul: string; ringkas: string; subs: SubMateri[] };
