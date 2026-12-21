import type { Contoh } from "./types.ts";

/** Contoh soal tambahan agar tiap sub-materi memiliki sekitar lima contoh. */
export const CONTOH_4: Record<string, Contoh[]> = {
  "TWK-PILAR": [
    {
      soal: "Rumusan sila pertama yang sah dan berlaku sampai sekarang adalah",
      opsi: [
        "Ketuhanan dengan kewajiban menjalankan syariat bagi pemeluknya",
        "Ketuhanan Yang Maha Esa",
        "Ketuhanan yang berkebudayaan",
        "Kepercayaan kepada Tuhan",
        "Ketuhanan yang adil dan beradab",
      ],
      kunci: 1,
      bahas: "Rumusan Piagam Jakarta diubah pada 18 Agustus 1945 menjadi Ketuhanan Yang Maha Esa, dan itulah yang tercantum dalam Pembukaan UUD 1945.",
    },
    {
      soal: "Pasal UUD 1945 yang memuat semboyan Bhinneka Tunggal Ika adalah",
      opsi: ["Pasal 35", "Pasal 36", "Pasal 36A", "Pasal 36B", "Pasal 37"],
      kunci: 2,
      bahas: "Pasal 35 mengatur bendera, Pasal 36 bahasa, Pasal 36A lambang negara beserta semboyannya, dan Pasal 36B lagu kebangsaan.",
    },
  ],
  "TWK-HIERARKI": [
    {
      soal: "Asas yang menyatakan peraturan yang lebih baru mengalahkan yang lebih lama disebut",
      opsi: ["Lex superior", "Lex specialis", "Lex posterior", "Lex certa", "Lex scripta"],
      kunci: 2,
      bahas: "Urutan pemakaiannya selalu tingkatan lebih dahulu, baru kekhususan, lalu waktu berlakunya.",
    },
    {
      soal: "Peraturan Pemerintah ditetapkan untuk",
      opsi: ["Menggantikan undang-undang", "Menjalankan undang-undang", "Mengubah UUD", "Menguji undang-undang", "Membatalkan peraturan daerah"],
      kunci: 1,
      bahas: "Yang menggantikan undang-undang untuk sementara adalah Perppu, bukan Peraturan Pemerintah.",
    },
    {
      soal: "Peraturan yang pengujiannya menjadi kewenangan Mahkamah Agung adalah",
      opsi: ["Undang-undang", "Peraturan menteri", "UUD 1945", "Ketetapan MPR", "Perppu"],
      kunci: 1,
      bahas: "Mahkamah Agung menguji peraturan di bawah undang-undang, sedangkan undang-undang diuji Mahkamah Konstitusi.",
    },
  ],
  "TWK-TANDABACA": [
    {
      soal: "Penulisan yang benar adalah",
      opsi: ["Ia membeli: buku, pena, dan tas", "Ia membeli buku, pena, dan tas", "Ia membeli buku; pena; dan tas", "Ia membeli buku pena dan tas", "Ia membeli, buku, pena, dan tas"],
      kunci: 1,
      bahas: "Titik dua tidak dipakai bila rincian merupakan kelanjutan langsung dari kalimatnya.",
    },
    {
      soal: "Tanda titik koma paling tepat dipakai untuk",
      opsi: [
        "Memisahkan anak kalimat dari induk kalimat",
        "Memisahkan bagian kalimat yang sederajat dan sudah memuat koma",
        "Mengakhiri kalimat",
        "Menandai kutipan",
        "Menandai singkatan",
      ],
      kunci: 1,
      bahas: "Titik koma menolong ketika rinciannya panjang dan masing-masing sudah mengandung koma.",
    },
    {
      soal: "Penulisan tanda hubung yang benar terdapat pada",
      opsi: ["Se-Indonesia", "Se Indonesia", "SeIndonesia", "Se.Indonesia", "Se,Indonesia"],
      kunci: 0,
      bahas: "Tanda hubung dipakai untuk merangkaikan se dengan kata yang diawali huruf kapital.",
    },
  ],
  "TWK-KALIMAT": [
    {
      soal: "Kalimat berikut yang tidak efektif karena subjeknya ganda adalah",
      opsi: [
        "Rapat itu memutuskan tiga hal",
        "Dalam rapat itu, panitia memutuskan tiga hal",
        "Menurut panitia, rapat itu memutuskan tiga hal",
        "Panitia dalam rapat itu memutuskan tiga hal",
        "Rapat itu, panitia memutuskan tiga hal",
      ],
      kunci: 4,
      bahas: "Kalimat terakhir memuat dua bagian yang sama-sama berperan sebagai subjek tanpa penghubung yang jelas.",
    },
    {
      soal: "Kalimat yang memenuhi ciri kecermatan adalah",
      opsi: [
        "Mahasiswa perguruan tinggi yang terkenal itu menerima penghargaan",
        "Mahasiswa dari perguruan tinggi terkenal itu menerima penghargaan",
        "Mahasiswa terkenal perguruan tinggi itu menerima penghargaan",
        "Perguruan tinggi mahasiswa terkenal itu menerima penghargaan",
        "Terkenal itu mahasiswa perguruan tinggi menerima penghargaan",
      ],
      kunci: 1,
      bahas: "Kalimat pertama bertafsir ganda: yang terkenal bisa mahasiswanya, bisa perguruan tingginya.",
    },
  ],
  "TWK-NUSANTARA": [
    {
      soal: "Kedudukan wawasan nusantara dalam paradigma nasional berada di bawah",
      opsi: ["Pancasila dan UUD 1945", "Ketahanan nasional", "Garis besar haluan negara", "Undang-undang", "Peraturan presiden"],
      kunci: 0,
      bahas: "Urutannya Pancasila sebagai landasan idiil, UUD 1945 sebagai landasan konstitusional, lalu wawasan nusantara sebagai landasan visional.",
    },
    {
      soal: "Landasan visional dalam paradigma nasional adalah",
      opsi: ["Pancasila", "UUD 1945", "Wawasan nusantara", "Ketahanan nasional", "Pembangunan nasional"],
      kunci: 2,
      bahas: "Ketahanan nasional berkedudukan sebagai landasan konsepsional, satu tingkat setelah wawasan nusantara.",
    },
  ],
  "TWK-PERTAHANAN": [
    {
      soal: "Pengiriman pasukan untuk menjaga perdamaian di bawah bendera PBB termasuk",
      opsi: ["Operasi militer untuk perang", "Operasi militer selain perang", "Tugas kepolisian", "Bela negara wajib", "Komponen cadangan"],
      kunci: 1,
      bahas: "Operasi militer selain perang mencakup penjagaan perdamaian, penanggulangan bencana, dan pengamanan wilayah perbatasan.",
    },
    {
      soal: "Ancaman berupa masuknya nilai asing yang mengikis jati diri bangsa termasuk ancaman nonmiliter bidang",
      opsi: ["Ekonomi", "Politik", "Sosial budaya", "Teknologi", "Keselamatan umum"],
      kunci: 2,
      bahas: "Ancaman sosial budaya menyentuh nilai, kebiasaan, dan jati diri, sehingga akibatnya lambat tetapi dalam.",
    },
  ],
  "TWK-SIMBOL": [
    {
      soal: "Ukuran bendera negara untuk penggunaan di ruangan umumnya adalah",
      opsi: ["200 cm kali 300 cm", "100 cm kali 150 cm", "120 cm kali 180 cm", "36 cm kali 54 cm", "30 cm kali 45 cm"],
      kunci: 1,
      bahas: "Berapa pun ukurannya, perbandingan lebar dan panjangnya tetap dua banding tiga.",
    },
    {
      soal: "Lagu Kebangsaan Indonesia Raya wajib diperdengarkan pada",
      opsi: ["Setiap rapat kantor", "Upacara pengibaran atau penurunan bendera", "Acara keluarga", "Siaran hiburan", "Kegiatan olahraga biasa"],
      kunci: 1,
      bahas: "Selain itu juga pada acara resmi kenegaraan dan acara yang diatur ketentuan tersendiri.",
    },
  ],
  "TIU-FPBKPK": [
    {
      soal: "FPB dari 54 dan 72 adalah",
      opsi: ["6", "9", "12", "18", "27"],
      kunci: 3,
      bahas: "54 sama dengan 2 kali 3 pangkat 3, dan 72 sama dengan 2 pangkat 3 kali 3 kuadrat. Ambil pangkat terkecil dari faktor bersama: 2 kali 9 sama dengan 18.",
    },
    {
      soal: "KPK dari 15 dan 20 adalah",
      opsi: ["30", "45", "60", "75", "300"],
      kunci: 2,
      bahas: "Ambil pangkat terbesar tiap faktor prima: 2 kuadrat kali 3 kali 5 sama dengan 60.",
    },
    {
      soal: "Tiga pedagang berbelanja ke pasar induk setiap 6, 8, dan 12 hari. Bila hari ini bersamaan, mereka bersamaan lagi setelah",
      opsi: ["12 hari", "18 hari", "24 hari", "36 hari", "48 hari"],
      kunci: 2,
      bahas: "KPK dari 6, 8, dan 12 adalah 24.",
    },
  ],
  "TIU-PERSEN": [
    {
      soal: "Sebuah barang dijual Rp540.000 dengan keuntungan 20 persen. Harga belinya adalah",
      opsi: ["Rp432.000", "Rp450.000", "Rp460.000", "Rp470.000", "Rp480.000"],
      kunci: 1,
      bahas: "Harga jual adalah 120 persen harga beli, sehingga 540.000 dibagi 1,2 menghasilkan 450.000.",
    },
    {
      soal: "Harga sebuah barang naik dari Rp75.000 menjadi Rp90.000. Kenaikannya adalah",
      opsi: ["15 persen", "16 persen", "18 persen", "20 persen", "25 persen"],
      kunci: 3,
      bahas: "Selisihnya 15.000 dibagi harga awal 75.000, yaitu 0,2 atau 20 persen.",
    },
  ],
  "TIU-KUANTITATIF": [
    {
      soal: "Bandingkan P dan Q. P adalah 25 persen dari 80, dan Q adalah 20 persen dari 100. Pernyataan yang benar adalah",
      opsi: ["P lebih besar", "Q lebih besar", "P sama dengan Q", "Tidak dapat ditentukan", "Keduanya nol"],
      kunci: 2,
      bahas: "P sama dengan 20 dan Q sama dengan 20, sehingga keduanya sama.",
    },
    {
      soal: "Bandingkan P dan Q. P adalah akar dari 0,25, dan Q adalah 0,25 kuadrat. Pernyataan yang benar adalah",
      opsi: ["P lebih besar", "Q lebih besar", "P sama dengan Q", "Tidak dapat ditentukan", "Keduanya negatif"],
      kunci: 0,
      bahas: "Akar 0,25 sama dengan 0,5, sedangkan 0,25 kuadrat sama dengan 0,0625. Akar bilangan antara nol dan satu justru membesar.",
    },
  ],
  "TIU-GEOMETRI": [
    {
      soal: "Luas permukaan kubus dengan rusuk 5 cm adalah",
      opsi: ["100", "125", "150", "175", "200"],
      kunci: 2,
      bahas: "Luas permukaan kubus sama dengan enam kali luas satu sisi, yaitu 6 dikali 25.",
    },
    {
      soal: "Sebuah peta berskala 1 banding 500.000. Dua kota berjarak 140 km. Jarak keduanya pada peta adalah",
      opsi: ["14 cm", "20 cm", "28 cm", "35 cm", "70 cm"],
      kunci: 2,
      bahas: "140 km sama dengan 14.000.000 cm, dibagi 500.000 menghasilkan 28 cm.",
    },
  ],
  "TIU-ANALITIS": [
    {
      soal: "Lima orang mengikuti ujian pada lima hari berbeda, Senin sampai Jumat. Ari bukan Senin dan bukan Jumat. Beni sehari setelah Ari. Beni bukan pada Kamis. Cici pada Jumat. Dedi pada Senin.\n\nAri mengikuti ujian pada hari",
      opsi: ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"],
      kunci: 1,
      bahas: "Dedi Senin dan Cici Jumat, sehingga Ari, Beni, dan Eka mengisi Selasa sampai Kamis. Pasangan Ari dan Beni yang berurutan hanya Selasa-Rabu atau Rabu-Kamis, dan yang kedua membuat Beni jatuh pada Kamis yang dilarang. Jadi Ari Selasa, Beni Rabu, dan Eka Kamis.",
    },
    {
      soal: "Tiga rak buku disusun bertingkat. Rak sejarah di atas rak sastra. Rak sains di bawah rak sastra. Rak yang berada paling atas adalah",
      opsi: ["Sejarah", "Sastra", "Sains", "Tidak dapat ditentukan", "Sejarah atau sastra"],
      kunci: 0,
      bahas: "Rantai perbandingannya menghasilkan satu urutan: sejarah, sastra, lalu sains.",
    },
    {
      soal: "Empat peserta memperoleh nilai berbeda. Nilai Rina di atas Sita. Nilai Tari di bawah Sita. Nilai Umi di atas Rina. Peserta dengan nilai terendah adalah",
      opsi: ["Rina", "Sita", "Tari", "Umi", "Tidak dapat ditentukan"],
      kunci: 2,
      bahas: "Urutan dari tertinggi: Umi, Rina, Sita, Tari.",
    },
  ],
  "TIU-FIG2": [
    {
      soal: "Perhatikan lima gambar berikut.\n\n1) ○●   2) ●○   3) ○●   4) ●●   5) ●○\n\nGambar yang tidak sekelompok adalah",
      opsi: ["Gambar 1", "Gambar 2", "Gambar 3", "Gambar 4", "Gambar 5"],
      kunci: 3,
      bahas: "Empat gambar memuat satu lingkaran hitam dan satu putih, sedangkan gambar keempat memuat dua lingkaran hitam.",
    },
    {
      soal: "Perhatikan deret gambar berikut.\n\n△▽   ▽△   △▽   …\n\nGambar yang tepat melanjutkannya adalah",
      opsi: ["△▽", "▽△", "△△", "▽▽", "△"],
      kunci: 1,
      bahas: "Kedua segitiga bertukar arah tiap langkah, sehingga langkah keempat kembali seperti langkah kedua.",
    },
  ],
  "TIU-JADWAL": [
    {
      soal: "Tiga pegawai yaitu Nia, Oki, dan Pita mendapat tugas pada tiga wilayah: utara, tengah, dan selatan. Nia bukan di utara. Oki bukan di tengah dan bukan di selatan. Pita bukan di selatan.\n\nNia bertugas di wilayah",
      opsi: ["Utara", "Tengah", "Selatan", "Utara atau tengah", "Tidak dapat ditentukan"],
      kunci: 2,
      bahas: "Oki pasti di utara karena dua wilayah lain dilarang baginya. Pita bukan selatan dan utara sudah terisi, sehingga Pita di tengah. Sisanya selatan untuk Nia.",
    },
    {
      soal: "Empat petugas berjaga pada empat jam berbeda: 08, 10, 12, dan 14. Qori bukan pada 08. Rudi tepat dua jam sebelum Qori. Sari pada 14. Tono pada 08.\n\nQori berjaga pada pukul",
      opsi: ["08", "10", "12", "14", "Tidak dapat ditentukan"],
      kunci: 2,
      bahas: "Tono pukul 08 dan Sari pukul 14, sehingga Qori dan Rudi mengisi 10 dan 12. Rudi dua jam sebelum Qori berarti Rudi 10 dan Qori 12.",
    },
  ],
  "TIU-SILOGISME": [
    {
      soal: "Semua pegawai yang lulus pelatihan memperoleh sertifikat. Pak Hadi tidak memperoleh sertifikat. Simpulannya adalah",
      opsi: ["Pak Hadi lulus pelatihan", "Pak Hadi tidak lulus pelatihan", "Pak Hadi tidak mengikuti pelatihan", "Pak Hadi mengulang pelatihan", "Tidak dapat disimpulkan"],
      kunci: 1,
      bahas: "Modus tollens: akibat tidak terjadi, sehingga sebabnya pun tidak terjadi.",
    },
    {
      soal: "Sebagian pejabat adalah lulusan magister. Semua lulusan magister pernah menempuh sarjana. Simpulan yang sah adalah",
      opsi: ["Semua pejabat pernah menempuh sarjana", "Sebagian pejabat pernah menempuh sarjana", "Semua lulusan sarjana adalah pejabat", "Tidak ada pejabat yang sarjana", "Tidak dapat disimpulkan"],
      kunci: 1,
      bahas: "Dari sebagian A adalah B dan semua B adalah C, sah disimpulkan sebagian A adalah C.",
    },
  ],
  "TIU-BACAAN": [
    {
      soal: "Jumlah kendaraan di kota itu bertambah dua kali lipat dalam sepuluh tahun. Panjang jalan hanya bertambah seperlimanya. Waktu tempuh rata-rata pada jam sibuk kini hampir dua kali lebih lama.\n\nGagasan utama paragraf tersebut adalah",
      opsi: [
        "Jumlah kendaraan bertambah dua kali lipat",
        "Pertambahan kendaraan jauh melampaui pertambahan jalan sehingga perjalanan melambat",
        "Panjang jalan bertambah seperlima",
        "Jam sibuk semakin panjang",
        "Kota itu memerlukan jalan baru",
      ],
      kunci: 1,
      bahas: "Dua kalimat pertama adalah sebab dan kalimat ketiga adalah akibatnya. Pilihan lain hanya memuat salah satu bagiannya.",
    },
    {
      soal: "Pada bacaan tersebut, pernyataan yang tidak dapat disimpulkan adalah",
      opsi: [
        "Jumlah kendaraan bertambah",
        "Panjang jalan bertambah",
        "Waktu tempuh bertambah",
        "Pemerintah kota akan membangun jalan baru",
        "Pertambahan jalan lebih kecil daripada pertambahan kendaraan",
      ],
      kunci: 3,
      bahas: "Rencana pembangunan tidak disinggung sama sekali, sehingga tidak dapat disimpulkan meski terdengar masuk akal.",
    },
  ],
  "PSI-KRAEPELIN": [
    {
      soal: "Pada tes Kraepelin, hasil penjumlahan dua angka ditulis",
      opsi: ["Di atas kedua angka", "Di antara kedua angka", "Di kolom terpisah", "Di bawah lajur", "Pada lembar lain"],
      kunci: 1,
      bahas: "Penulisan di antara kedua angka membuat angka hasil menjadi bagian dari penjumlahan berikutnya.",
    },
    {
      soal: "Bila hasil penjumlahan dua angka lebih dari sembilan, yang ditulis adalah",
      opsi: ["Seluruh hasilnya", "Angka satuannya saja", "Angka puluhannya saja", "Angka nol", "Tanda silang"],
      kunci: 1,
      bahas: "Hanya satuannya yang ditulis, misalnya 7 ditambah 8 sama dengan 15 ditulis 5.",
    },
    {
      soal: "Penurunan tajam pada grafik Kraepelin di bagian akhir biasanya dibaca sebagai",
      opsi: ["Ketelitian tinggi", "Menurunnya daya tahan kerja", "Kecepatan yang stabil", "Kemampuan berhitung yang baik", "Kehati-hatian"],
      kunci: 1,
      bahas: "Yang dinilai baik adalah grafik yang mendatar dan ajek, bukan yang menanjak atau menurun tajam.",
    },
  ],
  "PSI-WAWANCARA": [
    {
      soal: "Pertanyaan ceritakan tentang diri Anda sebaiknya dijawab dengan",
      opsi: [
        "Riwayat hidup sejak kecil",
        "Ringkasan pendidikan dan pengalaman yang berkaitan dengan jabatan yang dilamar",
        "Daftar sifat baik",
        "Alasan memerlukan pekerjaan",
        "Harapan terhadap instansi",
      ],
      kunci: 1,
      bahas: "Panel memerlukan gambaran yang berhubungan dengan jabatan, bukan riwayat lengkap.",
    },
    {
      soal: "Dalam diskusi kelompok, peserta yang terus menyanggah pendapat orang lain biasanya dinilai",
      opsi: ["Kritis dan unggul", "Kurang mampu bekerja sama", "Paling menguasai bahan", "Calon pemimpin", "Netral"],
      kunci: 1,
      bahas: "Penilaian diarahkan pada peran dalam kelompok, dan menyanggah tanpa membangun dibaca sebagai hambatan.",
    },
    {
      soal: "Jawaban yang menunjukkan integritas pada pertanyaan tentang perintah atasan yang menyalahi aturan adalah",
      opsi: [
        "Mengikuti perintah demi menjaga hubungan",
        "Menolak disertai penjelasan dasar aturannya dan menawarkan jalan yang sah",
        "Mengikuti lalu melaporkannya",
        "Mengabaikan perintah tanpa menjelaskan",
        "Menyerahkan kepada rekan",
      ],
      kunci: 1,
      bahas: "Integritas diukur dari kesediaan menolak yang salah sekaligus kemampuan menawarkan jalan keluar.",
    },
  ],
  "PSI-GAMBAR": [
    {
      soal: "Pada tes menggambar orang, gambar yang tidak lengkap bagiannya biasanya dibaca sebagai",
      opsi: ["Kreativitas", "Ketidaklengkapan perhatian pada perincian", "Kecepatan kerja", "Kemandirian", "Ketegasan"],
      kunci: 1,
      bahas: "Yang dinilai antara lain kelengkapan bagian dan ketegasan garis, bukan keindahannya.",
    },
    {
      soal: "Pada tes Wartegg, peserta umumnya diminta menyebutkan",
      opsi: ["Nama gambar saja", "Urutan pengerjaan, gambar yang paling disukai, dan yang paling sulit", "Warna yang dipakai", "Waktu pengerjaan", "Jumlah garis"],
      kunci: 1,
      bahas: "Keterangan itu dipakai penguji untuk membaca cara peserta mendekati tugas.",
    },
    {
      soal: "Gambar pohon yang tidak memenuhi perintah pada tes Baum adalah",
      opsi: ["Pohon mangga", "Pohon kelapa", "Pohon jati", "Pohon beringin", "Pohon rambutan"],
      kunci: 1,
      bahas: "Pohon kelapa tidak berkayu bercabang, sehingga strukturnya tidak dapat dibaca sesuai maksud tes.",
    },
  ],
  "PSI-ANALOGI": [
    {
      soal: "Sepatu berbanding kaki seperti sarung tangan berbanding",
      opsi: ["Jari", "Tangan", "Kulit", "Hangat", "Pakaian"],
      kunci: 1,
      bahas: "Hubungannya pelindung dan anggota tubuh yang dilindunginya secara keseluruhan, bukan bagiannya.",
    },
    {
      soal: "Api berbanding asap seperti hujan berbanding",
      opsi: ["Awan", "Genangan", "Petir", "Angin", "Dingin"],
      kunci: 1,
      bahas: "Hubungannya peristiwa dan akibat yang ditinggalkannya, bukan penyebabnya.",
    },
    {
      soal: "Dari lima benda berikut, yang tidak sekelompok adalah",
      opsi: ["Pensil", "Pena", "Spidol", "Penghapus", "Kapur"],
      kunci: 3,
      bahas: "Empat lainnya dipakai untuk menulis, sedangkan penghapus untuk menghilangkan tulisan.",
    },
  ],
  "PSI-KEPRIBADIAN": [
    {
      soal: "Pernyataan ganda seperti saya teliti dan cepat sebaiknya dijawab",
      opsi: [
        "Menurut bagian yang paling menonjol pada diri Anda",
        "Selalu setuju",
        "Selalu tidak setuju",
        "Dikosongkan",
        "Menurut bagian yang terdengar paling baik",
      ],
      kunci: 0,
      bahas: "Memilih yang terdengar paling baik berisiko bertentangan dengan jawaban Anda pada butir pembanding.",
    },
    {
      soal: "Waktu yang terlalu lama untuk menjawab satu pernyataan kepribadian biasanya",
      opsi: ["Menaikkan ketepatan", "Menurunkan keajekan jawaban", "Tidak berpengaruh", "Menambah nilai", "Dianjurkan"],
      kunci: 1,
      bahas: "Jawaban pertama biasanya lebih ajek, dan berpikir terlalu lama mendorong jawaban yang dibuat-buat.",
    },
  ],
  "PSI-ARMYALPHA": [
    {
      soal: "Perintah beri tanda silang pada gambar terbesar, kecuali bila gambar itu lingkaran, berarti",
      opsi: [
        "Semua gambar terbesar diberi tanda silang",
        "Gambar terbesar diberi tanda silang kecuali bila berbentuk lingkaran",
        "Semua lingkaran diberi tanda silang",
        "Tidak ada yang diberi tanda silang",
        "Gambar terkecil diberi tanda silang",
      ],
      kunci: 1,
      bahas: "Kata kecuali membalik sebagian perintah, dan itulah bagian yang paling sering terlewat.",
    },
    {
      soal: "Bila satu nomor terlewat pada tes Army Alpha, yang sebaiknya dilakukan adalah",
      opsi: [
        "Meminta instruksi diulang",
        "Merelakannya dan memusatkan perhatian pada nomor berikutnya",
        "Menebak jawabannya",
        "Berhenti mengerjakan",
        "Mengerjakannya setelah tes selesai",
      ],
      kunci: 1,
      bahas: "Instruksi dibacakan satu kali, dan perhatian yang tertinggal pada nomor itu membuat nomor berikutnya ikut hilang.",
    },
  ],
  "PSI-TELITI": [
    {
      soal: "Pasangan karakter yang paling sering tertukar pada tes ketelitian adalah",
      opsi: ["A dan B", "6 dan 9", "X dan Y", "1 dan 2", "C dan D"],
      kunci: 1,
      bahas: "Selain 6 dan 9, pasangan yang sering tertukar adalah 1 dan 7, 0 dan huruf O, serta m dan n.",
    },
    {
      soal: "Selembar kertas dilipat dua kali lalu dilubangi satu kali. Setelah dibuka, banyak lubangnya adalah",
      opsi: ["Dua", "Tiga", "Empat", "Enam", "Delapan"],
      kunci: 2,
      bahas: "Tiap lipatan melipatduakan jumlah lubang, sehingga dua lipatan menghasilkan empat lubang.",
    },
  ],
  "PSI-HARITES": [
    {
      soal: "Peserta yang datang terlambat ke lokasi ujian CAT umumnya",
      opsi: ["Diberi waktu tambahan", "Tidak diizinkan masuk", "Dipindahkan ke sesi lain", "Dikurangi nilainya", "Diizinkan dengan catatan"],
      kunci: 1,
      bahas: "Karena itu memperkirakan waktu tempuh pada jam yang sama termasuk persiapan yang penting.",
    },
    {
      soal: "Belajar hal baru pada malam sebelum ujian umumnya",
      opsi: ["Menaikkan nilai", "Mengurangi waktu tidur tanpa menambah nilai", "Tidak berpengaruh", "Menenangkan pikiran", "Dianjurkan"],
      kunci: 1,
      bahas: "Pada malam terakhir, tidur cukup lebih berpengaruh pada nilai daripada tambahan bacaan.",
    },
  ],
  "SKB-ALUR": [
    {
      soal: "Pelamar yang sudah mengirim pilihan instansi dan jabatan pada SSCASN",
      opsi: ["Dapat mengubahnya sekali", "Tidak dapat mengubahnya", "Dapat mengubahnya sampai pendaftaran ditutup", "Dapat menambah pilihan", "Dapat mengubahnya setelah SKD"],
      kunci: 1,
      bahas: "Pilihan yang sudah dikirim mengikat, sehingga membaca pengumuman instansi lebih dahulu lebih penting daripada mengejar tanggal.",
    },
    {
      soal: "Usia pelamar dihitung pada saat",
      opsi: ["Pengumuman hasil", "Pendaftaran", "Pelaksanaan SKD", "Pelaksanaan SKB", "Penetapan NIP"],
      kunci: 1,
      bahas: "Pelamar yang usianya terlampaui pada saat mendaftar langsung dinyatakan tidak memenuhi syarat.",
    },
  ],
  "SKB-UMUM": [
    {
      soal: "Bila dua pelamar memperoleh nilai akhir sama dan nilai kumulatif SKD juga sama, pembanding berikutnya adalah",
      opsi: ["TWK", "TIU", "TKP", "Indeks prestasi", "Usia"],
      kunci: 2,
      bahas: "Urutannya TKP lebih dahulu, lalu TIU, lalu TWK, dan indeks prestasi baru dipakai bila ketiganya sama.",
    },
    {
      soal: "Peserta memperoleh nilai SKD 440 dan nilai SKB CAT 450. Nilai akhirnya adalah",
      opsi: ["80", "82", "84", "86", "88"],
      kunci: 3,
      bahas: "Persentase SKD 440 dibagi 550 sama dengan 80, dan SKB 450 dibagi 500 sama dengan 90. Nilai akhir 0,4 kali 80 ditambah 0,6 kali 90, yaitu 32 ditambah 54 sama dengan 86.",
    },
  ],
  "SKB-ASN": [
    {
      soal: "Nilai dasar ASN yang tercermin ketika pegawai menolak membocorkan data warga kepada pihak luar adalah",
      opsi: ["Adaptif", "Loyal", "Kompeten", "Harmonis", "Kolaboratif"],
      kunci: 1,
      bahas: "Loyal mencakup menjaga rahasia jabatan dan nama baik instansi.",
    },
    {
      soal: "Penilaian kinerja ASN sekarang bertumpu pada",
      opsi: ["Daftar hadir", "Sasaran kinerja pegawai yang disepakati dengan atasan", "Angka kredit butir kegiatan", "Lama masa kerja", "Hasil ujian dinas"],
      kunci: 1,
      bahas: "Penilaian beralih dari penghitungan butir kegiatan menjadi capaian sasaran kinerja yang disepakati di awal periode.",
    },
  ],
  "SKB-PELAYANAN": [
    {
      soal: "Petugas yang meminta imbalan di luar ketentuan melanggar asas",
      opsi: ["Ketepatan waktu", "Kepentingan umum dan akuntabilitas", "Keterbukaan", "Partisipatif", "Kesamaan hak"],
      kunci: 1,
      bahas: "Perbuatan itu juga termasuk maladministrasi dan dapat menjadi tindak pidana bila memenuhi unsurnya.",
    },
    {
      soal: "Hasil survei kepuasan masyarakat wajib",
      opsi: ["Disimpan sebagai arsip internal", "Dipublikasikan", "Dilaporkan ke BPK", "Diserahkan ke pengadilan", "Dirahasiakan"],
      kunci: 1,
      bahas: "Keterbukaan adalah salah satu asas pelayanan publik, sehingga hasil survei tidak boleh disimpan sendiri.",
    },
  ],
  "SKB-SPBE": [
    {
      soal: "Dokumen yang menjabarkan arsitektur SPBE menjadi program dan kegiatan disebut",
      opsi: ["Arsitektur SPBE", "Peta rencana SPBE", "Standar teknis", "Rencana induk", "Kerangka audit"],
      kunci: 1,
      bahas: "Arsitektur menjadi kerangkanya, sedangkan peta rencana menjabarkannya menjadi langkah pelaksanaan.",
    },
    {
      soal: "Manajemen SPBE mencakup antara lain manajemen risiko, keamanan informasi, dan",
      opsi: ["Manajemen keuangan", "Manajemen data", "Manajemen kepegawaian umum", "Manajemen aset tanah", "Manajemen arsip statis"],
      kunci: 1,
      bahas: "Manajemen SPBE juga mencakup aset teknologi informasi, sumber daya manusia, pengetahuan, perubahan, dan layanan.",
    },
  ],
  "SKB-WAWANCARA": [
    {
      soal: "Pertanyaan tentang kelemahan diri sebaiknya dijawab dengan",
      opsi: [
        "Menyatakan tidak punya kelemahan",
        "Menyebut satu kelemahan nyata beserta cara Anda menanganinya",
        "Menyebut kelemahan yang sebenarnya kelebihan",
        "Menyebut banyak kelemahan",
        "Mengalihkan pertanyaan",
      ],
      kunci: 1,
      bahas: "Panel menilai kesadaran diri dan upaya memperbaiki, bukan ada tidaknya kelemahan.",
    },
    {
      soal: "Menjelekkan tempat kerja sebelumnya dalam wawancara menurunkan nilai pada aspek",
      opsi: ["Kemampuan berkomunikasi", "Integritas dan kematangan sikap", "Pemahaman tugas", "Kesesuaian pendidikan", "Motivasi"],
      kunci: 1,
      bahas: "Panel membacanya sebagai risiko mengulang pola yang sama di tempat baru.",
    },
    {
      soal: "Persiapan wawancara yang paling berguna adalah",
      opsi: [
        "Menghafal jawaban dari internet",
        "Menyiapkan tiga peristiwa nyata yang dapat dipakai untuk berbagai pertanyaan",
        "Membaca berita instansi sehari sebelumnya",
        "Menyusun daftar kelebihan diri",
        "Berlatih berbicara cepat",
      ],
      kunci: 1,
      bahas: "Peristiwa nyata tahan terhadap pertanyaan lanjutan, berbeda dengan jawaban hafalan.",
    },
  ],
  "SKB-KASUS": [
    {
      soal: "Anda pejabat pembuat komitmen. Penyedia meminta pembayaran lebih awal karena kesulitan keuangan, padahal pekerjaan belum selesai. Tindakan yang tepat adalah",
      opsi: [
        "Membayar sebagian sebagai bantuan",
        "Menolak dan menjelaskan bahwa pembayaran mengikuti prestasi pekerjaan dalam kontrak",
        "Membayar penuh lebih awal",
        "Meminta penyedia mencari pinjaman",
        "Membatalkan kontrak",
      ],
      kunci: 1,
      bahas: "Pembayaran mengikuti ketentuan kontrak. Bila kontrak mengatur uang muka, jalurnya pun harus sesuai ketentuan itu.",
    },
    {
      soal: "Anda pengelola sistem. Seorang pejabat meminta akses penuh ke seluruh data warga untuk memudahkan pekerjaannya. Tindakan yang tepat adalah",
      opsi: [
        "Memberikannya karena permintaan pejabat",
        "Memberikan akses sesuai kebutuhan tugasnya setelah ada permohonan tertulis",
        "Menolak tanpa penjelasan",
        "Memberikan akses sementara tanpa pencatatan",
        "Meminta pejabat memakai akun orang lain",
      ],
      kunci: 1,
      bahas: "Hak akses didasarkan pada kebutuhan tugas, bukan pada jabatan, dan pemberiannya harus tercatat.",
    },
  ],
  "SKB-LAIN": [
    {
      soal: "Tes kesamaptaan A dinilai berdasarkan",
      opsi: ["Jumlah gerakan", "Jarak tempuh selama dua belas menit", "Kecepatan seratus meter", "Waktu tempuh satu kilometer", "Lama bertahan"],
      kunci: 1,
      bahas: "Samapta A mengukur daya tahan, sedangkan samapta B mengukur kekuatan lewat rangkaian gerakan.",
    },
    {
      soal: "Pemeriksaan kesehatan pada tahap akhir seleksi umumnya mencakup",
      opsi: [
        "Hanya pemeriksaan fisik luar",
        "Tekanan darah, penglihatan, pendengaran, rekam jantung, foto dada, serta pemeriksaan darah dan air seni",
        "Hanya tes narkotika",
        "Hanya wawancara dokter",
        "Hanya pengukuran tinggi dan berat badan",
      ],
      kunci: 1,
      bahas: "Beberapa jabatan menambahkan syarat khusus, misalnya ketentuan tentang buta warna atau batas minus penglihatan.",
    },
  ],
};
