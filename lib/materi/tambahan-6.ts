import type { SubMateri } from "./types.ts";

export const TIU_FIGURAL: SubMateri = {
  id: "TIU-FIGURAL",
  bank: "TIU-FIG",
  slug: "figural-dan-pola-gambar",
  judul: "Figural: deret, analogi, dan matriks",
  ringkas: "Subtes TIU yang memakai gambar, tiga bentuk soalnya, dan urutan memeriksa yang membuatnya cepat.",
  menit: 12,
  bagian: [
    {
      judul: "Subtes yang sering terlewat",
      isi: [
        "TIU menguji tiga kemampuan: verbal, numerik, dan figural. Yang ketiga memakai gambar, bukan kata atau angka, dan justru paling jarang dilatih. Padahal soalnya tidak menuntut pengetahuan apa pun, hanya ketelitian melihat.",
        "Karena tidak ada yang perlu dihafal, figural adalah bagian TIU yang paling cepat naik nilainya dengan latihan. Yang dilatih hanyalah kebiasaan memeriksa secara berurutan.",
      ],
    },
    {
      judul: "Empat hal yang berubah, periksa satu per satu",
      isi: ["Hampir setiap soal figural mengubah salah satu dari empat hal ini. Memeriksanya berurutan mencegah mata melompat-lompat."],
      poin: [
        "Jumlah: banyaknya bentuk bertambah atau berkurang.",
        "Posisi: bentuk bergeser, berpindah sisi, atau bertukar tempat.",
        "Arah: gambar berputar, biasanya 90 atau 180 derajat.",
        "Warna atau isian: bentuk berubah dari kosong menjadi terisi, atau sebaliknya.",
        "Bila satu hal saja berubah, soalnya mudah. Soal sulit mengubah dua sekaligus, misalnya jumlah bertambah sambil warnanya berganti.",
      ],
    },
    {
      judul: "Tiga bentuk soal",
      isi: [
        "Deret meminta gambar berikutnya. Perhatikan perubahan dari gambar pertama ke kedua, lalu pastikan perubahan yang sama berlaku dari kedua ke ketiga. Bila tidak sama, polanya bukan itu.",
        "Analogi memakai bentuk A banding B sama dengan C banding titik-titik. Rumuskan dulu hubungan A ke B dalam satu kalimat, misalnya posisinya ditukar, lalu terapkan kalimat itu pada C. Jangan membandingkan A dengan C.",
        "Matriks menyusun gambar dalam kotak tiga kali tiga atau dua kali dua. Periksa polanya mendatar dan menurun, lalu pakai yang paling jelas. Bila keduanya menunjuk jawaban yang sama, jawaban itu hampir pasti benar.",
      ],
    },
    {
      judul: "Jebakan yang paling sering memakan waktu",
      isi: [],
      poin: [
        "Menebak dari gambar terakhir saja tanpa memeriksa langkah sebelumnya.",
        "Pada analogi, membandingkan ruas kiri dengan ruas kanan, padahal yang dicari hubungan di dalam tiap ruas.",
        "Terpaku pada bentuk sambil melewatkan arah putarannya.",
        "Menghitung ulang berkali-kali pada soal yang sebenarnya hanya menggeser posisi.",
        "Bila dua pilihan sama-sama masuk akal, periksa kembali hal yang belum Anda hitung, biasanya arah atau warna.",
      ],
    },
    {
      judul: "Soal yang tidak terpecahkan dalam dua puluh detik",
      isi: [
        "Figural tidak memberi nilai lebih daripada soal TIU lainnya, sedangkan waktunya dipakai bersama seluruh SKD. Bila sebuah pola tidak terbaca dalam sekitar dua puluh detik, tandai dan lanjutkan.",
        "Soal figural yang ditinggalkan sering langsung terbaca saat dikunjungi kembali, karena mata sudah tidak terpaku pada tafsiran pertama.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Perhatikan deret berikut.\n\n○○○○   ●○○○   ●●○○   …\n\nGambar berikutnya adalah",
      opsi: ["●●●○", "●●○○", "●○○○", "●●●●", "○○○●"],
      kunci: 0,
      bahas: "Yang berubah hanya satu hal, yaitu jumlah lingkaran hitam: nol, satu, dua, lalu tiga. Jumlah seluruh lingkaran tetap empat, sehingga pilihan berisi empat lingkaran hitam dapat langsung dicoret.",
    },
    {
      soal: "■□□  :  □□■   =   ●○○  :  …",
      opsi: ["○○●", "●○○", "○●○", "●●○", "○○○"],
      kunci: 0,
      bahas: "Rumuskan dulu hubungan ruas kiri: urutannya dibalik, sehingga bentuk yang semula di depan berpindah ke belakang. Terapkan kalimat itu pada ●○○ dan hasilnya ○○●.",
    },
    {
      soal: "Perhatikan matriks berikut. Tiap baris dan tiap kolom memuat ketiga bentuk tepat satu kali.\n\n○  ●  ◆\n●  ◆  ○\n◆  ○  ?\n\nBentuk yang tepat adalah",
      opsi: ["●", "○", "◆", "□", "△"],
      kunci: 0,
      bahas: "Baris ketiga sudah memuat ◆ dan ○, jadi yang kurang adalah ●. Kolom ketiga memberi jawaban yang sama, dan kecocokan dua arah itu menandakan jawabannya benar.",
    },
  ],
  rujukan: ["Kisi-kisi kemampuan figural pada seleksi kompetensi dasar"],
};
