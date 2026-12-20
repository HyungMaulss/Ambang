import type { SubMateri } from "./types.ts";

// Materi tambahan gelombang ketiga: pendalaman psikotes dan hitungan TIU yang paling sering keluar.
// Latihannya memakai bank soal kategori induk (`bank`).

export const PSI_DERET: SubMateri = {
  id: "PSI-DERET",
  bank: "PSI-UMUM",
  slug: "deret-dan-pola",
  judul: "Deret dan pola bilangan",
  ringkas: "Cara membaca pola deret angka, huruf, dan deret berselang-seling tanpa menebak-nebak.",
  menit: 10,
  bagian: [
    {
      judul: "Mulai dari selisih, bukan dari tebakan",
      isi: [
        "Langkah pertama selalu sama: tuliskan selisih antarsuku. Bila selisihnya tetap, deret itu aritmetika dan suku berikutnya tinggal ditambah. Bila selisihnya sendiri membentuk pola, polanya ada di tingkat kedua.",
        "Contoh 2, 6, 12, 20, 30. Selisihnya 4, 6, 8, 10, yaitu bertambah dua. Maka selisih berikutnya 12 dan suku berikutnya 42. Tanpa menulis selisih, deret ini terlihat acak.",
      ],
    },
    {
      judul: "Bila selisih tidak menolong, periksa perbandingan",
      isi: ["Kalau selisihnya tidak berpola, bandingkan tiap suku dengan suku sebelumnya."],
      poin: [
        "Hasil bagi tetap berarti deret geometri, misalnya 3, 6, 12, 24 yang selalu dikali dua.",
        "Dikali lalu ditambah tetap, misalnya 3, 7, 15, 31 yang selalu dikali dua ditambah satu.",
        "Kuadrat atau pangkat, misalnya 1, 4, 9, 16 yang merupakan kuadrat 1, 2, 3, 4.",
        "Penjumlahan dua suku sebelumnya, misalnya 1, 1, 2, 3, 5, 8.",
      ],
    },
    {
      judul: "Deret berselang-seling",
      isi: [
        "Banyak soal sulit sebenarnya dua deret yang disisipkan. Tandanya: angka naik turun tidak beraturan. Pisahkan suku ganjil dan suku genap menjadi dua baris, lalu baca polanya masing-masing.",
        "Contoh 3, 6, 5, 10, 9, 18. Suku ganjil 3, 5, 9 bertambah 2 lalu 4; suku genap 6, 10, 18 bertambah 4 lalu 8. Cara lain membacanya: dikali dua, lalu dikurangi satu, berulang.",
      ],
    },
    {
      judul: "Deret huruf",
      isi: [
        "Ubah huruf menjadi nomor urut abjad, kerjakan seperti deret angka, lalu kembalikan menjadi huruf. A adalah 1 dan Z adalah 26. Menghafal nomor beberapa huruf penting akan mempercepat: E 5, J 10, O 15, T 20, Y 25.",
      ],
    },
    {
      judul: "Yang sering membuat salah",
      isi: [],
      poin: [
        "Menebak pola dari dua suku pertama saja. Pastikan pola berlaku untuk seluruh suku yang diketahui.",
        "Lupa bahwa pola boleh gabungan, misalnya dikali lalu ditambah.",
        "Pada deret huruf, lupa bahwa setelah Z perhitungan dapat berputar kembali ke A bila soal menyatakannya.",
        "Memaksakan satu pola padahal deretnya berselang-seling.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Lanjutan deret 4, 9, 19, 39, … adalah",
      opsi: ["59", "69", "79", "89", "99"],
      kunci: 2,
      bahas: "Selisihnya 5, 10, 20, tidak tetap. Periksa perbandingannya: setiap suku dikali dua lalu ditambah satu. Dari 39 diperoleh 79.",
    },
    {
      soal: "Lanjutan deret 5, 8, 7, 11, 9, 14, … adalah",
      opsi: ["11", "12", "13", "16", "18"],
      kunci: 0,
      bahas: "Deret ini berselang-seling. Suku ganjil 5, 7, 9 bertambah dua sehingga berikutnya 11. Suku genap 8, 11, 14 bertambah tiga. Yang ditanyakan suku ganjil berikutnya, yaitu 11.",
    },
    {
      soal: "Lanjutan deret huruf B, D, G, K, … adalah",
      opsi: ["N", "O", "P", "Q", "R"],
      kunci: 2,
      bahas: "B, D, G, K adalah huruf ke-2, 4, 7, 11 dengan lompatan 2, 3, 4. Lompatan berikutnya 5 sehingga menjadi huruf ke-16, yaitu P.",
    },
  ],
  rujukan: ["Kisi-kisi kemampuan numerik dan penalaran pada seleksi kompetensi"],
};

export const PSI_ANALOGI: SubMateri = {
  id: "PSI-ANALOGI",
  bank: "PSI-UMUM",
  slug: "analogi-dan-klasifikasi",
  judul: "Analogi dan pengelompokan",
  ringkas: "Menemukan hubungan antarkata dan mencari satu anggota yang tidak sekelompok, dengan cara yang bisa diuji.",
  menit: 9,
  bagian: [
    {
      judul: "Rumuskan hubungannya dalam satu kalimat",
      isi: [
        "Kunci soal analogi bukan menebak, melainkan menyusun kalimat hubungan yang tepat lalu mengujinya pada setiap pilihan. Untuk PENA : TINTA, kalimatnya bisa pena memerlukan tinta agar berfungsi. Kalimat itu kemudian diuji: apakah lampu memerlukan listrik agar berfungsi? Bila cocok, itulah jawabannya.",
        "Kalimat yang terlalu longgar akan membuat banyak pilihan terasa benar. Bila dua pilihan masih cocok, perketat kalimatnya sampai hanya satu yang lolos.",
      ],
    },
    {
      judul: "Hubungan yang paling sering dipakai",
      isi: [],
      poin: [
        "Benda dan bahannya: kursi dan kayu, roti dan tepung.",
        "Pekerja dan alatnya: dokter dan stetoskop, tukang kayu dan gergaji.",
        "Profesi dan tempat kerjanya: hakim dan pengadilan, pilot dan pesawat.",
        "Sebab dan akibat: hujan dan banjir, belajar dan paham.",
        "Bagian dan keseluruhan: roda dan mobil, bab dan buku.",
        "Keadaan dan pengatasnya: haus dan minum, lelah dan istirahat.",
        "Alat ukur dan besarannya: termometer dan suhu, barometer dan tekanan udara.",
      ],
    },
    {
      judul: "Arah hubungan harus sama",
      isi: [
        "Perhatikan urutannya. Bila soal menyusun bagian lalu keseluruhan, jawabannya juga harus bagian lalu keseluruhan, bukan sebaliknya. Banyak pilihan pengecoh dibuat dengan membalik arah ini.",
      ],
    },
    {
      judul: "Pengelompokan: cari ciri bersama lebih dahulu",
      isi: [
        "Pada soal mencari yang tidak sekelompok, jangan langsung menilai satu per satu. Rumuskan dulu ciri yang dimiliki sebagian besar pilihan, lalu periksa pilihan mana yang tidak memenuhinya.",
        "Hati-hati bila ada lebih dari satu dasar pengelompokan. Pada gitar, biola, seruling, harpa, kecapi, dasar yang paling kuat adalah cara membunyikannya: empat memakai dawai, satu ditiup. Dasar lain seperti bahan atau asal daerah biasanya tidak konsisten untuk semua pilihan.",
      ],
    },
  ],
  contoh: [
    {
      soal: "BAB : BUKU = … : …",
      opsi: ["Perpustakaan : buku", "Roda : mobil", "Penulis : novel", "Kertas : pena", "Buku : rak"],
      kunci: 1,
      bahas: "Hubungannya bagian dan keseluruhan, dengan urutan bagian lebih dahulu. Roda adalah bagian dari mobil. Pilihan buku dan rak membalik arah menjadi isi dan wadah.",
    },
    {
      soal: "Manakah yang tidak sekelompok: Jakarta, Surabaya, Medan, Jawa, Makassar?",
      opsi: ["Jakarta", "Surabaya", "Medan", "Jawa", "Makassar"],
      kunci: 3,
      bahas: "Jakarta, Surabaya, Medan, dan Makassar adalah kota. Jawa adalah nama pulau, sehingga tingkatannya berbeda.",
    },
  ],
  rujukan: ["Kisi-kisi kemampuan verbal pada seleksi kompetensi"],
};

export const PSI_TELITI: SubMateri = {
  id: "PSI-TELITI",
  bank: "PSI-UMUM",
  slug: "ketelitian-dan-ruang",
  judul: "Ketelitian dan bayangan ruang",
  ringkas: "Tes kecepatan membandingkan data dan membayangkan benda yang diputar atau dicerminkan.",
  menit: 9,
  bagian: [
    {
      judul: "Tes ketelitian menguji ketepatan, bukan kepintaran",
      isi: [
        "Soal ketelitian biasanya meminta membandingkan dua deret angka atau nama yang hampir sama, dalam waktu singkat. Kesalahan paling sering bukan karena tidak bisa, melainkan karena membaca terlalu cepat.",
        "Cara yang terbukti membantu: bandingkan per potongan, bukan sekaligus. Deret 4471928 dibaca sebagai 447 lalu 19 lalu 28. Mata lebih mudah menangkap perbedaan pada potongan pendek.",
      ],
    },
    {
      judul: "Tanda yang perlu diwaspadai",
      isi: [],
      poin: [
        "Angka yang mirip bentuknya: 1 dan 7, 3 dan 8, 5 dan 6, 0 dan 8.",
        "Huruf yang mirip: I dan l, O dan 0, rn yang terbaca m.",
        "Perbedaan yang hanya pada urutan, misalnya 1368 dan 1386.",
        "Spasi dan tanda baca yang berbeda meski hurufnya sama.",
      ],
    },
    {
      judul: "Putaran dan pencerminan",
      isi: [
        "Dua operasi ini sering tertukar. Pencerminan membalik satu arah saja, seperti bayangan di cermin: kiri menjadi kanan, tetapi atas tetap atas. Perputaran 180 derajat membalik dua arah sekaligus, kiri-kanan sekaligus atas-bawah.",
        "Cara mengujinya tanpa alat: bayangkan satu titik penanda pada benda, misalnya ujung huruf. Ikuti ke mana titik itu berpindah. Bila hanya berpindah sisi, itu pencerminan; bila berpindah sisi sekaligus naik turun, itu perputaran.",
      ],
    },
    {
      judul: "Jaring-jaring dan kubus",
      isi: [
        "Pada soal jaring-jaring kubus, pegang satu sisi sebagai alas lalu lipat sisi lain dalam bayangan satu per satu. Yang paling berguna diingat: dua sisi yang terpisah satu kotak pada baris yang sama akan saling berhadapan setelah dilipat, sehingga keduanya tidak mungkin terlihat bersamaan.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Pasangan manakah yang isinya berbeda?",
      opsi: ["41729 - 41729", "80356 - 80356", "19483 - 19843", "57201 - 57201", "63918 - 63918"],
      kunci: 2,
      bahas: "Pada pasangan ketiga, angka 4 dan 8 tertukar urutannya: 19483 berbeda dari 19843. Perbedaan urutan paling mudah terlewat karena semua angkanya sama.",
    },
    {
      soal: "Huruf R dicerminkan terhadap garis tegak. Hasilnya adalah",
      opsi: ["R tegak seperti semula", "R dengan kaki dan perut menghadap kiri", "R terbalik atas-bawah", "Huruf R diputar 90 derajat", "Huruf B"],
      kunci: 1,
      bahas: "Pencerminan terhadap garis tegak menukar kiri dan kanan, sehingga bagian perut dan kaki huruf R berpindah menghadap kiri. Atas dan bawahnya tidak berubah.",
    },
  ],
  rujukan: ["Kisi-kisi tes ketelitian dan kemampuan spasial pada seleksi kompetensi"],
};

export const TIU_PERSEN: SubMateri = {
  id: "TIU-PERSEN",
  bank: "TIU-NUM",
  slug: "persen-dan-perbandingan",
  judul: "Persen, perbandingan, dan soal cerita",
  ringkas: "Untung rugi, diskon bertingkat, perbandingan senilai dan berbalik nilai, serta jebakan yang paling sering memakan korban.",
  menit: 12,
  bagian: [
    {
      judul: "Persentase selalu dihitung dari acuannya",
      isi: [
        "Kesalahan paling sering pada soal persen adalah salah memilih acuan. Kenaikan dihitung dari nilai awal, bukan nilai akhir. Nilai naik dari 60 menjadi 75 berarti naik 15 dibanding 60, yaitu 25 persen, bukan 20 persen.",
        "Pada untung rugi, acuannya harga beli. Untung 28 persen berarti harga jual 128 persen dari harga beli. Jadi modal 250.000 dijual 320.000.",
      ],
    },
    {
      judul: "Mencari harga awal setelah perubahan",
      isi: [
        "Bila yang diketahui harga setelah naik atau setelah diskon, jangan mengurangi atau menambah persentase pada harga itu. Bagikan dengan pengalinya.",
        "Harga setelah naik 20 persen adalah 84.000, maka harga awal 84.000 dibagi 1,2 yaitu 70.000. Mengurangi 20 persen dari 84.000 memberi 67.200, dan itu keliru karena 20 persennya dihitung dari angka yang salah.",
      ],
    },
    {
      judul: "Diskon bertingkat tidak boleh dijumlahkan",
      isi: [
        "Diskon 20 persen lalu 10 persen bukan diskon 30 persen. Hitung berurutan: 500.000 dikali 0,8 menjadi 400.000, lalu dikali 0,9 menjadi 360.000. Bila dijumlahkan menjadi 30 persen, hasilnya 350.000 dan terlalu kecil.",
      ],
    },
    {
      judul: "Senilai dan berbalik nilai",
      isi: ["Tentukan dulu arah hubungannya sebelum menghitung."],
      poin: [
        "Senilai: satu naik, yang lain ikut naik. Lebih banyak mesin, lebih banyak hasil. Kalikan dengan perbandingan langsung.",
        "Berbalik nilai: satu naik, yang lain turun. Lebih banyak pekerja, lebih sedikit hari. Kalikan jumlah dengan waktu untuk mencari total beban kerja lebih dahulu.",
        "Enam pekerja selama 12 hari berarti beban 72 hari-orang. Dengan delapan pekerja, waktunya 72 dibagi 8 yaitu 9 hari.",
      ],
    },
    {
      judul: "Bunga tunggal",
      isi: [
        "Bunga tunggal dihitung dari modal awal saja, tidak berbunga lagi. Rumusnya modal dikali persen per tahun dikali lama dalam tahun. Untuk 9 bulan, kalikan sembilan per dua belas. Modal 2.000.000 dengan bunga 6 persen setahun menghasilkan 120.000 setahun, atau 90.000 selama 9 bulan.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Harga sebuah barang setelah diskon 25 persen adalah Rp150.000. Harga sebelum diskon adalah",
      opsi: ["Rp175.000", "Rp187.500", "Rp190.000", "Rp200.000", "Rp225.000"],
      kunci: 3,
      bahas: "Harga setelah diskon adalah 75 persen harga awal. Maka harga awal 150.000 dibagi 0,75 yaitu 200.000. Menambahkan 25 persen pada 150.000 akan memberi 187.500 dan itu keliru.",
    },
    {
      soal: "Sepuluh pekerja menyelesaikan proyek dalam 18 hari. Bila dikerjakan 15 pekerja dengan kecepatan sama, waktunya menjadi",
      opsi: ["9 hari", "10 hari", "12 hari", "14 hari", "15 hari"],
      kunci: 2,
      bahas: "Ini perbandingan berbalik nilai. Total beban 10 dikali 18 yaitu 180 hari-orang, lalu dibagi 15 pekerja menghasilkan 12 hari.",
    },
    {
      soal: "Seorang pedagang membeli barang Rp400.000 dan menjualnya Rp340.000. Persentase kerugiannya adalah",
      opsi: ["10 persen", "15 persen", "17,6 persen", "20 persen", "25 persen"],
      kunci: 1,
      bahas: "Kerugian 60.000 dibandingkan harga beli 400.000, yaitu 0,15 atau 15 persen. Membandingkannya dengan harga jual akan memberi 17,6 persen dan itu salah acuan.",
    },
  ],
  rujukan: ["Kisi-kisi kemampuan numerik pada seleksi kompetensi dasar"],
};

export const TIU_SILOGISME: SubMateri = {
  id: "TIU-SILOGISME",
  bank: "TIU-LOG",
  slug: "silogisme-dan-ingkaran",
  judul: "Silogisme dan ingkaran pernyataan",
  ringkas: "Menarik kesimpulan yang sah dari dua pernyataan, dan membalik pernyataan tanpa terjebak kata semua dan sebagian.",
  menit: 11,
  bagian: [
    {
      judul: "Dua bentuk penarikan yang paling sering diuji",
      isi: ["Keduanya memakai pernyataan berbentuk jika maka. Bedakan arahnya baik-baik."],
      poin: [
        "Modus ponens: jika hujan maka jalan basah; hujan turun; maka jalan basah. Syarat terpenuhi, akibat berlaku.",
        "Modus tollens: jika hujan maka jalan basah; jalan tidak basah; maka tidak hujan. Akibat tidak terjadi, syarat tidak terpenuhi.",
      ],
    },
    {
      judul: "Dua bentuk yang tampak benar tetapi tidak sah",
      isi: [
        "Dari jika hujan maka jalan basah, kita tidak boleh menyimpulkan jalan basah berarti hujan. Jalan bisa basah karena disiram. Begitu pula tidak hujan tidak berarti jalan kering.",
        "Dua kekeliruan ini menjadi pengecoh di hampir setiap soal silogisme, karena keduanya terasa masuk akal dalam percakapan sehari-hari.",
      ],
    },
    {
      judul: "Silogisme dengan semua dan sebagian",
      isi: [],
      poin: [
        "Semua A adalah B, semua B adalah C, maka semua A adalah C. Sah, dan arahnya hanya satu.",
        "Semua A adalah B, sebagian B adalah C. Tidak dapat disimpulkan apa pun tentang A, karena sebagian B itu belum tentu mencakup A.",
        "Dua pernyataan yang keduanya memakai sebagian tidak pernah menghasilkan kesimpulan pasti.",
        "Kesimpulan tidak boleh lebih kuat daripada pernyataannya. Bila salah satu memakai sebagian, kesimpulannya juga sebagian.",
      ],
    },
    {
      judul: "Ingkaran pernyataan",
      isi: ["Soal sering meminta makna yang sama dengan tidak semua atau tidak ada."],
      poin: [
        "Ingkaran dari semua A adalah B adalah sebagian A bukan B. Bukan semua A bukan B.",
        "Ingkaran dari sebagian A adalah B adalah tidak ada A yang B.",
        "Ingkaran dari jika p maka q adalah p terjadi tetapi q tidak terjadi.",
        "Tidak semua pegawai hadir tepat waktu berarti ada yang tidak tepat waktu, bukan berarti semuanya terlambat.",
      ],
    },
    {
      judul: "Cara memeriksa jawaban dengan cepat",
      isi: [
        "Bila ragu, gambarkan lingkaran. Letakkan A di dalam B untuk pernyataan semua A adalah B, dan buat lingkaran C yang beririsan sebagian dengan B. Terlihat jelas bahwa A bisa saja berada di luar irisan, sehingga kesimpulan tentang A dan C tidak pasti.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Semua perawat memakai seragam. Sebagian yang memakai seragam bertugas malam. Kesimpulan yang sah adalah",
      opsi: [
        "Semua perawat bertugas malam",
        "Sebagian perawat bertugas malam",
        "Tidak ada perawat yang bertugas malam",
        "Semua yang bertugas malam adalah perawat",
        "Tidak dapat ditarik kesimpulan pasti tentang perawat",
      ],
      kunci: 4,
      bahas: "Pernyataan kedua hanya menyebut sebagian pemakai seragam, dan sebagian itu belum tentu perawat. Karena itu hubungan perawat dengan tugas malam tidak dapat dipastikan.",
    },
    {
      soal: "Jika berkas lengkap maka permohonan diproses. Permohonan Ani tidak diproses. Kesimpulan yang sah adalah",
      opsi: ["Berkas Ani lengkap", "Berkas Ani tidak lengkap", "Ani terlambat mengajukan", "Permohonan Ani ditolak petugas", "Tidak dapat disimpulkan"],
      kunci: 1,
      bahas: "Ini modus tollens. Karena akibatnya tidak terjadi, syaratnya pasti tidak terpenuhi, sehingga berkas Ani tidak lengkap. Alasan lain tidak disebutkan dalam pernyataan.",
    },
    {
      soal: "Ingkaran dari pernyataan semua peserta membawa kartu ujian adalah",
      opsi: [
        "Semua peserta tidak membawa kartu ujian",
        "Sebagian peserta tidak membawa kartu ujian",
        "Tidak ada peserta yang membawa kartu ujian",
        "Sebagian peserta membawa kartu ujian",
        "Semua yang membawa kartu ujian adalah peserta",
      ],
      kunci: 1,
      bahas: "Ingkaran dari semua adalah sebagian tidak. Cukup ada satu peserta yang tidak membawa kartu untuk membuat pernyataan semula menjadi salah.",
    },
  ],
  rujukan: ["Kisi-kisi kemampuan penalaran logis pada seleksi kompetensi dasar"],
};
