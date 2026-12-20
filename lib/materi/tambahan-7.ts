import type { SubMateri } from "./types.ts";

export const TIU_ANALITIS: SubMateri = {
  id: "TIU-ANALITIS",
  bank: "TIU-LOG",
  slug: "penalaran-analitis",
  judul: "Penalaran analitis",
  ringkas: "Soal urutan, posisi duduk, dan jadwal: cara menggambar, dari mana memulai, dan kapan berhenti.",
  menit: 13,
  bagian: [
    {
      judul: "Bentuk soalnya",
      isi: [
        "Satu keterangan panjang diikuti beberapa syarat, lalu ditanyakan siapa di posisi mana. Yang diuji bukan pengetahuan, melainkan kesabaran menyusun. Siapa pun bisa mengerjakannya bila mau menggambar, dan hampir pasti keliru bila hanya membayangkan.",
        "Jangan pernah mengerjakan soal analitis di kepala. Satu garis di kertas buram mengubah soal yang terasa rumit menjadi mudah.",
      ],
    },
    {
      judul: "Mulai dari jangkar, bukan dari urutan soal",
      isi: [
        "Syarat yang menyebut tempat pasti adalah jangkar: ujung paling kiri, hari Senin, lantai paling atas, tiba paling awal. Pasang seluruh jangkar lebih dahulu, baru baca syarat yang sifatnya hubungan.",
        "Urutan syarat di soal disusun agar membingungkan. Urutan mengerjakannya Anda sendiri yang tentukan.",
      ],
      poin: [
        "Pertama: pasang semua posisi yang sudah pasti.",
        "Kedua: pasang syarat yang menempel, seperti tepat di sebelah atau tepat sehari setelah, karena keduanya bergerak sebagai satu blok.",
        "Ketiga: pakai syarat larangan untuk mencoret kemungkinan yang tersisa.",
        "Terakhir: isi sisa tempat dengan sisa nama, yang sering hanya tinggal satu kemungkinan.",
      ],
    },
    {
      judul: "Gabungkan rantai yang bertemu di satu nama",
      isi: [
        "Soal urutan tinggi, umur, atau nilai biasanya memberi dua rantai terpisah yang bertemu pada satu nama. Misalnya Pita di atas Opi di atas Lia, dan Lia di atas Mira di atas Nita. Keduanya bertemu di Lia, sehingga dapat disambung menjadi satu urutan utuh.",
        "Carilah nama yang muncul di dua pernyataan berbeda. Nama itulah sambungannya.",
      ],
    },
    {
      judul: "Susunan melingkar",
      isi: [
        "Pada susunan melingkar tidak ada ujung, sehingga yang berarti hanyalah urutannya. Tetapkan satu orang sebagai titik awal, lalu susun yang lain searah jarum jam dari sana. Tanpa titik awal, Anda akan mengira ada banyak jawaban padahal semuanya susunan yang sama diputar.",
        "Perhatikan pula apakah soal menyebut menghadap pusat atau membelakangi pusat, karena kiri dan kanan ikut terbalik.",
      ],
    },
    {
      judul: "Kapan berhenti",
      isi: [
        "Berhenti begitu pertanyaannya terjawab. Bila yang ditanya hanya siapa yang paling muda, Anda tidak perlu menyelesaikan seluruh urutan. Banyak waktu habis karena menyusun hal yang tidak ditanyakan.",
        "Sebaliknya, bila satu soal panjang diikuti tiga pertanyaan sekaligus, barulah menyusun lengkap sejak awal menjadi hemat.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Lima orang duduk berjajar menghadap ke depan.\n\nK duduk di ujung paling kanan.\nM duduk tepat di sebelah kiri K.\nL duduk di ujung paling kiri.\nN duduk di antara L dan O.\n\nYang duduk tepat di tengah adalah",
      opsi: ["O", "N", "M", "L", "K"],
      kunci: 0,
      bahas: "Pasang jangkarnya lebih dahulu: L di kiri, K di kanan, lalu M tepat sebelum K. Dua kursi tersisa untuk N dan O, dan syarat N berada di antara L dan O memaksa N di kursi kedua, sehingga O di tengah.",
    },
    {
      soal: "Lima pegawai piket Senin sampai Jumat, masing-masing satu hari berbeda.\n\nDedi piket hari Senin.\nBudi piket hari Rabu.\nAndi tidak piket hari Senin maupun Jumat.\nCitra piket tepat sehari setelah Andi.\n\nYang piket hari Selasa adalah",
      opsi: ["Eka", "Andi", "Citra", "Budi", "Dedi"],
      kunci: 0,
      bahas: "Andi hanya mungkin Selasa atau Kamis. Andi Selasa menuntut Citra hari Rabu, padahal Rabu sudah milik Budi. Jadi Andi Kamis, Citra Jumat, dan Selasa jatuh kepada Eka, satu-satunya nama yang tersisa.",
    },
  ],
  rujukan: ["Kisi-kisi kemampuan verbal, butir penalaran analitis"],
};

export const TIU_KUANTITATIF: SubMateri = {
  id: "TIU-KUANTITATIF",
  bank: "TIU-NUM",
  slug: "perbandingan-kuantitatif",
  judul: "Perbandingan kuantitatif",
  ringkas: "Soal P dan Q: membandingkan tanpa menghitung penuh, dan kapan jawabannya memang tidak dapat ditentukan.",
  menit: 11,
  bagian: [
    {
      judul: "Bentuk yang perlu dikenali",
      isi: [
        "Soal menyajikan dua besaran, P dan Q, lalu menanyakan hubungannya: mana yang lebih besar, atau apakah keduanya sama. Yang diuji bukan kemampuan menghitung sampai tuntas, melainkan kemampuan membandingkan.",
        "Begitu bentuk ini dikenali, cara mengerjakannya berubah. Pertanyaannya bukan berapa nilai P, melainkan cukupkah yang saya tahu untuk memastikan mana yang lebih besar.",
      ],
    },
    {
      judul: "Bandingkan, jangan selalu hitung",
      isi: [],
      poin: [
        "Pecahan dibandingkan dengan perkalian silang. Untuk 3 per 7 dan 4 per 9, bandingkan 3 kali 9 sama dengan 27 melawan 7 kali 4 sama dengan 28, lalu simpulkan tanpa menghitung desimalnya.",
        "Bila kedua ruas memuat bilangan yang sama, coret bilangan itu dan bandingkan sisanya.",
        "Bila keduanya jelas berada di sisi berlawanan dari satu patokan, misalnya satu ruas kurang dari 1 dan ruas lain lebih dari 1, jawabannya langsung terlihat.",
        "Menghitung penuh tetap boleh bila angkanya kecil. Yang dihindari adalah menghitung panjang padahal perbandingannya sudah jelas.",
      ],
    },
    {
      judul: "Empat jebakan yang paling sering muncul",
      isi: [],
      poin: [
        "Urutan operasi: 2 ditambah 3 dikali 4 sama dengan 14, sedangkan tanda kurung mengubahnya menjadi 20.",
        "Pangkat bilangan antara nol dan satu justru memperkecil. Setengah dipangkatkan dua menjadi seperempat, bukan satu.",
        "Diskon bertingkat bukan penjumlahan persennya. Diskon 20 persen lalu 10 persen menyisakan 72 persen harga, bukan 70 persen, karena diskon kedua dihitung dari harga yang sudah turun.",
        "Pangkat yang lebih besar belum tentu memberi hasil lebih besar. Tiga pangkat empat sama dengan 81, sedangkan empat pangkat tiga hanya 64.",
      ],
    },
    {
      judul: "Kapan jawabannya tidak dapat ditentukan",
      isi: [
        "Bila soal memuat huruf yang nilainya tidak dibatasi, uji dengan beberapa nilai sekaligus. Ambil satu bilangan positif, satu negatif, lalu nol bila diperbolehkan.",
        "Misalnya P sama dengan x kuadrat dan Q sama dengan x pangkat tiga. Dengan x sama dengan 2, P lebih kecil. Dengan x sama dengan negatif 2, P lebih besar. Karena hasilnya berubah, hubungannya tidak dapat ditentukan.",
        "Pilihan tidak dapat ditentukan hanya benar bila Anda sudah menemukan dua nilai yang memberi hasil berlawanan. Memilihnya karena ragu hampir selalu keliru.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Manakah hubungan yang tepat antara P dan Q?\n\nP = 3 pangkat 4\nQ = 4 pangkat 3",
      opsi: ["P lebih besar daripada Q", "P lebih kecil daripada Q", "P sama dengan Q", "P dua kali Q", "Hubungan P dan Q tidak dapat ditentukan"],
      kunci: 0,
      bahas: "Tiga pangkat empat sama dengan 81 dan empat pangkat tiga sama dengan 64. Angka pangkat yang lebih besar tidak menjamin hasil lebih besar, karena bilangan pokoknya ikut menentukan.",
    },
    {
      soal: "Harga awal sebuah barang Rp100.000. Manakah hubungan yang tepat antara P dan Q?\n\nP = harga setelah diskon 20% lalu diskon 10% lagi\nQ = harga setelah diskon 30% sekaligus",
      opsi: ["P lebih besar daripada Q", "P lebih kecil daripada Q", "P sama dengan Q", "P dua kali Q", "Hubungan P dan Q tidak dapat ditentukan"],
      kunci: 0,
      bahas: "Diskon bertingkat menyisakan 80 persen lalu 90 persen dari sisanya, yaitu 72.000. Diskon 30 persen sekaligus menyisakan 70.000. Persen diskon tidak boleh dijumlahkan, karena diskon kedua dihitung dari harga yang sudah turun.",
    },
    {
      soal: "Diketahui x adalah bilangan bulat selain nol. Manakah hubungan yang tepat antara P dan Q?\n\nP = x pangkat 2\nQ = x pangkat 3",
      opsi: ["Hubungan P dan Q tidak dapat ditentukan", "P lebih besar daripada Q", "P lebih kecil daripada Q", "P sama dengan Q", "P dua kali Q"],
      kunci: 0,
      bahas: "Dengan x sama dengan 2 diperoleh P sama dengan 4 dan Q sama dengan 8, sehingga P lebih kecil. Dengan x sama dengan negatif 2 diperoleh Q sama dengan negatif 8, sehingga P lebih besar. Dua hasil berlawanan itulah bukti bahwa hubungannya tidak dapat ditentukan.",
    },
  ],
  rujukan: ["Kisi-kisi kemampuan numerik, butir perbandingan kuantitatif"],
};
