// Gaji pokok PNS menurut PP Nomor 5 Tahun 2024, dipetakan dari jenjang pendidikan formasi.
//
// Angka dibaca langsung dari Peraturan Badan Kepegawaian Negara Nomor 1 Tahun 2024
// (Ketentuan Teknis Pelaksanaan Penyesuaian Gaji Pokok PNS), Daftar B-1 dan C-1,
// kolom "GAJI POKOK BERDASARKAN LAMPIRAN PP NO. 5 TAHUN 2024":
// https://www.bkn.go.id/wp-content/uploads/2024/02/Peraturan-BKN-1-Tahun-2024-PENYESUAIAN-GAJI-POKOK-PNS.pdf
//
// Ini GAJI POKOK saja, bukan penghasilan yang diterima: tunjangan kinerja tiap instansi
// berbeda dan tidak ada di peraturan ini. Pasal 1 ayat (2) peraturan itu menegaskan
// ketentuan gaji pokok berlaku juga bagi calon pegawai negeri sipil, dan pengumuman
// BPK serta KemenHAM menyebut selama setahun pertama sebagai CPNS dibayar 80%.

export const CPNS_PERSEN = 0.8;

type Pangkat = { golongan: string; mkg: number; pokok: number };

// mkg = masa kerja golongan yang diakui saat diangkat; untuk D-III tabelnya memang
// baru berisi angka mulai masa kerja 3 tahun, bukan 0.
const II_A: Pangkat = { golongan: "II/a", mkg: 0, pokok: 2_184_000 };
const II_C: Pangkat = { golongan: "II/c", mkg: 3, pokok: 2_485_900 };
const III_A: Pangkat = { golongan: "III/a", mkg: 0, pokok: 2_785_700 };
const III_B: Pangkat = { golongan: "III/b", mkg: 0, pokok: 2_903_600 };
const III_C: Pangkat = { golongan: "III/c", mkg: 0, pokok: 3_026_400 };

const JENJANG_PANGKAT: [RegExp, Pangkat][] = [
  [/^(sma|smk|slta|d-?i)$/i, II_A],
  [/^d-?iii$/i, II_C],
  [/^(d-?iv|s-?1)$/i, III_A],
  [/^(s-?2|profesi)$/i, III_B],
  [/^s-?3$/i, III_C],
];

/**
 * Pangkat awal untuk satu jenjang. Jenjang campuran ("S-1/D-IV", "Profesi/S-1")
 * memakai yang paling rendah, supaya angkanya tidak kebesaran.
 * null bila jenjangnya kosong atau tidak dikenali.
 */
export function pangkatAwal(jenjang: string): Pangkat | null {
  const bagian = jenjang
    .split("/")
    .map((x) => x.trim())
    .filter(Boolean);
  const cocok = bagian.map((j) => JENJANG_PANGKAT.find(([re]) => re.test(j))?.[1]).filter((p): p is Pangkat => !!p);
  if (!cocok.length) return null;
  return cocok.reduce((a, b) => (b.pokok < a.pokok ? b : a));
}

/** Gaji pokok awal dalam rupiah untuk jenjang ini; null bila jenjangnya tidak dikenali. */
export const gajiPokokAwal = (jenjang: string) => pangkatAwal(jenjang)?.pokok ?? null;
