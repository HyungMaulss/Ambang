import { PSI_ANALOGI, PSI_DERET, PSI_TELITI } from "./tambahan-3.ts";
import { PSI_KEPRIBADIAN } from "./tambahan-5.ts";
import { PSI_GAMBAR, PSI_KRAEPELIN } from "./tambahan-9.ts";
import { PSI_ARMYALPHA, PSI_WAWANCARA } from "./tambahan-11.ts";
import { PSI_HARITES } from "./tambahan-15.ts";
import { PSI_SANDI } from "./tambahan-18.ts";
import type { Modul } from "./types.ts";

export const PSI: Modul = {
  id: "PSI",
  slug: "psi",
  judul: "Psikotes",
  ringkas: "Bukan bagian SKD, tetapi muncul di seleksi kompetensi bidang sebagian instansi. Pengelompokan, deret, dan ketelitian.",
  subs: [
    {
      id: "PSI-UMUM",
      slug: "psikotes-umum",
      judul: "Psikotes umum",
      ringkas: "Jenis soal psikotes kemampuan yang paling umum dan cara mengerjakannya dengan tenang.",
      menit: 8,
      bagian: [
        {
          judul: "Jenis soal yang sering muncul",
          isi: ["Psikotes kemampuan menguji cara berpikir, bukan hafalan. Jenis yang paling sering:"],
          poin: [
            "Pengelompokan: cari satu yang tidak termasuk kelompok (misalnya planet vs satelit).",
            "Deret angka dan huruf: pola tambah, kali, atau selang-seling.",
            "Padanan kata dan analogi sederhana.",
            "Ketelitian dan kecepatan: membandingkan data atau menjumlah dalam waktu singkat.",
          ],
        },
        {
          judul: "Cara mengerjakan",
          isi: [
            "Untuk pengelompokan, rumuskan dulu ciri yang dimiliki sebagian besar opsi, lalu cari yang tidak memenuhinya. Untuk tes ketelitian, utamakan akurasi; kecepatan meningkat dengan latihan rutin.",
            "Untuk tes kepribadian, jawablah jujur dan konsisten. Pertanyaan serupa sering diulang dengan kalimat berbeda untuk melihat konsistensi.",
          ],
        },
      ],
      contoh: [
        {
          soal: "Manakah yang tidak termasuk kelompoknya: Merkurius, Venus, Bulan, Mars, Jupiter?",
          opsi: ["Merkurius", "Venus", "Bulan", "Mars", "Jupiter"],
          kunci: 2,
          bahas: "Merkurius, Venus, Mars, dan Jupiter adalah planet. Bulan adalah satelit alami Bumi.",
        },
        {
          soal: "Lanjutan deret huruf A, C, F, J, … adalah",
          opsi: ["M", "N", "O", "P", "L"],
          kunci: 2,
          bahas: "Lompatannya +2, +3, +4, berikutnya +5. J adalah huruf ke-10, ditambah 5 menjadi huruf ke-15, yaitu O.",
        },
      ],
      rujukan: ["Pengumuman seleksi kompetensi bidang instansi yang memakai psikotes"],
    },
    PSI_KEPRIBADIAN,
    PSI_KRAEPELIN,
    PSI_ARMYALPHA,
    PSI_WAWANCARA,
    PSI_GAMBAR,
    PSI_DERET,
    PSI_ANALOGI,
    PSI_TELITI,
    PSI_SANDI,
    PSI_HARITES,
  ],
};
