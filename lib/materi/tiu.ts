import { TIU_HITUNG } from "./tambahan.ts";
import { TIU_PERSEN, TIU_SILOGISME } from "./tambahan-3.ts";
import { TIU_GEOMETRI, TIU_HIMPUNAN } from "./tambahan-5.ts";
import { TIU_FIGURAL } from "./tambahan-6.ts";
import { TIU_ANALITIS, TIU_KUANTITATIF } from "./tambahan-7.ts";
import { TIU_ALJABAR, TIU_KECEPATAN } from "./tambahan-8.ts";
import { TIU_FPBKPK, TIU_TABEL } from "./tambahan-10.ts";
import { TIU_BACAAN, TIU_BARISAN, TIU_PADANAN } from "./tambahan-12.ts";
import { TIU_FIGURAL2 } from "./tambahan-14.ts";
import { TIU_ANALOGI, TIU_PANGKAT } from "./tambahan-15.ts";
import { TIU_JADWAL } from "./tambahan-17.ts";
import { TIU_SATUAN, TIU_TABELBENAR } from "./tambahan-18.ts";
import type { Modul } from "./types.ts";

export const TIU: Modul = {
  id: "TIU",
  slug: "tiu",
  judul: "Tes Intelegensia Umum",
  ringkas: "Kemampuan verbal, numerik, dan penalaran logis. 35 soal, benar 5, salah 0, ambang 80.",
  subs: [
    {
      id: "TIU-VER",
      slug: "verbal",
      judul: "Kemampuan verbal: sinonim, antonim, analogi",
      ringkas: "Cara cepat menjawab padanan kata, lawan kata, dan hubungan kata (analogi).",
      menit: 9,
      bagian: [
        {
          judul: "Sinonim dan antonim",
          isi: [
            "Sinonim adalah kata dengan makna sama atau mirip; antonim adalah lawan makna. Jebakan umum: opsi yang berhubungan tetapi bukan padanan (misalnya kata dengan kelas berbeda) atau opsi yang maknanya mirip bunyi.",
          ],
          poin: [
            "Tentukan kelas kata dulu: padanan kata kerja juga kata kerja.",
            "Buat kalimat pendek dengan kata soal, lalu ganti dengan tiap opsi. Yang maknanya tidak berubah adalah sinonim.",
            "Contoh: konklusi = simpulan; nisbi = relatif (antonimnya mutlak/absolut); ambigu = taksa.",
          ],
        },
        {
          judul: "Analogi: cari hubungannya",
          isi: [
            "Soal analogi meminta pasangan kata dengan hubungan yang sama. Rumuskan hubungan pasangan pertama dalam satu kalimat, lalu uji ke setiap opsi dengan kalimat yang sama.",
          ],
          poin: [
            "Fungsi: pena : menulis (pena dipakai untuk menulis).",
            "Bagian–keseluruhan: roda : mobil.",
            "Pelaku–alat: nelayan : jala.",
            "Sebab–akibat: hujan : banjir.",
            "Tingkatan: gerimis : hujan : badai.",
          ],
        },
        {
          judul: "Strategi waktu",
          isi: ["Soal verbal biasanya cepat. Bila ragu lebih dari 40 detik, tandai, lanjutkan, dan kembali di akhir. Satu soal TIU bernilai sama, jadi jangan menghabiskan waktu di satu soal."],
        },
      ],
      contoh: [
        {
          soal: "PENA : MENULIS = … : …",
          opsi: ["Buku : membaca", "Gunting : memotong", "Kertas : melipat", "Meja : belajar", "Tinta : mewarnai"],
          kunci: 1,
          bahas: "Hubungannya alat dan fungsi utamanya: pena dipakai untuk menulis, gunting dipakai untuk memotong. Buku dibaca (objek), bukan alat untuk membaca.",
        },
        {
          soal: "Antonim dari kata NISBI adalah …",
          opsi: ["Relatif", "Mutlak", "Sementara", "Samar", "Kecil"],
          kunci: 1,
          bahas: "Nisbi berarti relatif atau tidak mutlak, sehingga lawan katanya mutlak.",
        },
      ],
      rujukan: ["Kisi-kisi SKD CPNS: kemampuan verbal (analogi, silogisme, analitis)", "Kamus Besar Bahasa Indonesia (KBBI) daring"],
    },
    {
      id: "TIU-NUM",
      slug: "numerik",
      judul: "Kemampuan numerik: deret, aritmetika, perbandingan",
      ringkas: "Pola deret angka, persen dan untung-rugi, perbandingan senilai dan berbalik nilai, serta soal cerita.",
      menit: 14,
      bagian: [
        {
          judul: "Deret angka",
          isi: ["Cari selisih antarsuku dulu. Bila selisihnya tidak tetap, cek rasio (perkalian), selisih tingkat dua, atau pola selang-seling."],
          poin: [
            "Aritmetika (selisih tetap): 3, 7, 11, 15, … → +4.",
            "Geometri (rasio tetap): 2, 6, 18, 54, … → ×3.",
            "Bertingkat: 2, 3, 5, 8, 12, … → selisih +1, +2, +3, +4.",
            "Selang-seling: 5, 10, 9, 18, 17, … → ×2 lalu −1 bergantian.",
          ],
        },
        {
          judul: "Persen, untung-rugi, diskon",
          isi: ["Ubah persen ke pecahan supaya cepat: 25% = 1/4, 20% = 1/5, 12,5% = 1/8."],
          poin: [
            "Untung = harga jual − harga beli; persen untung = untung ÷ harga beli × 100%.",
            "Diskon bertingkat 20% lalu 10% bukan 30%: harga × 0,8 × 0,9 = 72% (diskon total 28%).",
            "Naik 10% lalu turun 10% tidak kembali ke awal: 1,1 × 0,9 = 0,99.",
          ],
        },
        {
          judul: "Perbandingan dan soal cerita",
          isi: [
            "Perbandingan senilai: makin banyak barang, makin besar harga. Perbandingan berbalik nilai: makin banyak pekerja, makin singkat waktu. Untuk berbalik nilai, kalikan (pekerja × hari = tetap).",
            "Kecepatan: jarak = kecepatan × waktu. Pekerjaan bersama: 1/T = 1/A + 1/B, misalnya A selesai 6 hari dan B 3 hari, bersama-sama 2 hari.",
          ],
        },
        {
          judul: "Hitung cepat",
          isi: ["Sederhanakan dulu sebelum mengalikan, dan perkirakan jawaban untuk membuang opsi yang jelas jauh. Contoh: 15% × 240 = 0,15 × 240 = 36."],
        },
      ],
      contoh: [
        {
          soal: "Lanjutan deret 4, 7, 12, 19, 28, … adalah",
          opsi: ["35", "37", "39", "41", "43"],
          kunci: 2,
          bahas: "Selisihnya 3, 5, 7, 9, berikutnya 11. Jadi 28 + 11 = 39.",
        },
        {
          soal: "Sebuah pekerjaan selesai dalam 12 hari oleh 6 orang. Jika dikerjakan 8 orang dengan kecepatan sama, pekerjaan selesai dalam …",
          opsi: ["8 hari", "9 hari", "10 hari", "14 hari", "16 hari"],
          kunci: 1,
          bahas: "Berbalik nilai: 6 × 12 = 72 hari-orang. 72 ÷ 8 = 9 hari.",
        },
      ],
      rujukan: ["Kisi-kisi SKD CPNS: kemampuan numerik (berhitung, deret angka, perbandingan kuantitatif, soal cerita)"],
    },
    TIU_HITUNG,
    TIU_PERSEN,
    TIU_FPBKPK,
    TIU_ALJABAR,
    TIU_TABEL,
    TIU_KECEPATAN,
    TIU_KUANTITATIF,
    TIU_GEOMETRI,
    TIU_HIMPUNAN,
    TIU_BARISAN,
    TIU_PANGKAT,
    TIU_SATUAN,
    TIU_FIGURAL,
    TIU_FIGURAL2,
    TIU_ANALITIS,
    TIU_JADWAL,
    TIU_SILOGISME,
    TIU_TABELBENAR,
    TIU_PADANAN,
    TIU_ANALOGI,
    TIU_BACAAN,
    {
      id: "TIU-LOG",
      slug: "logika",
      judul: "Penalaran logis: silogisme dan analitis",
      ringkas: "Menarik simpulan dari premis, kontraposisi, serta soal urutan dan posisi.",
      menit: 12,
      bagian: [
        {
          judul: "Silogisme kategoris",
          isi: ["Silogisme terdiri atas premis mayor, premis minor, dan simpulan. Simpulan hanya boleh memuat hal yang pasti dari premis."],
          poin: [
            "Semua A adalah B. Semua C adalah A. Maka semua C adalah B.",
            "Semua A adalah B. Sebagian C adalah A. Maka sebagian C adalah B.",
            "Bila kedua premis memakai \"sebagian\", tidak ada simpulan yang pasti.",
            "Bila salah satu premis negatif, simpulannya juga negatif.",
          ],
        },
        {
          judul: "Implikasi: jika–maka",
          isi: ["Pernyataan \"jika p maka q\" setara dengan kontraposisinya \"jika tidak q maka tidak p\". Konvers (jika q maka p) dan invers (jika tidak p maka tidak q) tidak setara."],
          poin: [
            "Modus ponens: jika p maka q; p terjadi; maka q.",
            "Modus tollens: jika p maka q; q tidak terjadi; maka p tidak terjadi.",
            "Silogisme hipotetis: jika p maka q; jika q maka r; maka jika p maka r.",
          ],
        },
        {
          judul: "Soal analitis (urutan dan posisi)",
          isi: [
            "Gambarkan informasi dalam tabel atau garis urutan. Mulai dari informasi yang paling pasti (misalnya \"A duduk paling kiri\"), baru tambahkan syarat relatif. Setelah tersusun, cek setiap opsi terhadap semua syarat, bukan hanya satu.",
          ],
        },
      ],
      contoh: [
        {
          soal: "Semua pegawai yang lulus pelatihan mendapat sertifikat. Sebagian pegawai bagian keuangan lulus pelatihan. Simpulan yang tepat adalah …",
          opsi: [
            "Semua pegawai keuangan mendapat sertifikat",
            "Sebagian pegawai keuangan mendapat sertifikat",
            "Pegawai keuangan tidak mendapat sertifikat",
            "Semua yang mendapat sertifikat pegawai keuangan",
            "Tidak dapat ditarik simpulan",
          ],
          kunci: 1,
          bahas: "Pola \"semua A adalah B; sebagian C adalah A\" menghasilkan \"sebagian C adalah B\".",
        },
        {
          soal: "Jika hujan, jalan basah. Jalan tidak basah. Maka …",
          opsi: ["Hujan", "Tidak hujan", "Jalan kering karena panas", "Mungkin hujan", "Tidak dapat disimpulkan"],
          kunci: 1,
          bahas: "Modus tollens: jika p maka q, dan q tidak terjadi, maka p tidak terjadi. Jadi tidak hujan.",
        },
      ],
      rujukan: ["Kisi-kisi SKD CPNS: kemampuan figural dan penalaran (silogisme, analitis)"],
    },
  ],
};
