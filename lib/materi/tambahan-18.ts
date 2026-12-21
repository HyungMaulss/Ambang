import type { SubMateri } from "./types.ts";

export const TIU_SATUAN: SubMateri = {
  id: "TIU-SATUAN",
  bank: "TIU-NUM",
  slug: "satuan-dan-konversi",
  judul: "Satuan dan konversi",
  ringkas: "Tangga satuan panjang, berat, luas, volume, dan waktu. Tempat kesalahan paling mahal di subtes numerik.",
  menit: 12,
  bagian: [
    {
      judul: "Mengapa satuan memakan banyak korban",
      isi: [
        "Kesalahan satuan jarang terasa seperti kesalahan. Hitungannya benar, langkahnya benar, dan jawabannya ada di pilihan, tetapi nilainya nol karena acuannya berbeda seribu kali.",
        "Penyusun soal tahu hal ini. Karena itu pilihan jawaban hampir selalu memuat hasil yang benar dalam satuan yang salah, misalnya 1.500 dan 15 pada satu soal yang sama. Kebiasaan menuliskan satuan di sebelah setiap angka menutup sebagian besar kesalahan ini.",
      ],
    },
    {
      judul: "Tangga satuan panjang dan berat",
      isi: [
        "Urutannya sama untuk keduanya: kilo, hekto, deka, satuan pokok, desi, senti, mili. Tiap turun satu tangga dikali sepuluh, tiap naik satu tangga dibagi sepuluh.",
      ],
      poin: [
        "1 km sama dengan 1.000 m. 1 m sama dengan 100 cm. 1 cm sama dengan 10 mm.",
        "1 kg sama dengan 1.000 g. 1 g sama dengan 1.000 mg.",
        "1 ton sama dengan 1.000 kg. 1 kuintal sama dengan 100 kg. 1 ons sama dengan 100 g.",
        "Jebakan yang paling sering: 1 ons di Indonesia dipakai sebagai 100 gram, berbeda dengan ounce dalam satuan asing.",
      ],
    },
    {
      judul: "Luas dan volume naik lebih cepat",
      isi: [
        "Inilah bagian yang paling sering salah. Pada satuan luas tiap tangga dikali seratus, dan pada satuan volume tiap tangga dikali seribu. Memakai kelipatan sepuluh pada keduanya menghasilkan jawaban yang meleset jauh.",
      ],
      poin: [
        "1 meter persegi sama dengan 10.000 sentimeter persegi, bukan 100.",
        "1 kilometer persegi sama dengan 1.000.000 meter persegi.",
        "1 hektare sama dengan 10.000 meter persegi. 1 are sama dengan 100 meter persegi.",
        "1 meter kubik sama dengan 1.000.000 sentimeter kubik.",
        "1 liter sama dengan 1 desimeter kubik, yaitu 1.000 sentimeter kubik.",
        "1 meter kubik sama dengan 1.000 liter.",
      ],
    },
    {
      judul: "Waktu dan kecepatan",
      isi: [
        "Konversi kecepatan muncul hampir di tiap paket. Dua angka berikut cukup untuk seluruhnya.",
      ],
      poin: [
        "Dari km per jam ke m per detik: bagi 3,6. Contoh 72 km per jam sama dengan 20 m per detik.",
        "Dari m per detik ke km per jam: kali 3,6. Contoh 15 m per detik sama dengan 54 km per jam.",
        "1 jam sama dengan 3.600 detik. 1 hari sama dengan 86.400 detik.",
        "Pecahan jam sering ditulis desimal: 2,5 jam berarti 2 jam 30 menit, bukan 2 jam 50 menit.",
        "Seperempat jam 15 menit, sepertiga jam 20 menit, dan tiga perempat jam 45 menit.",
      ],
    },
    {
      judul: "Satuan jumlah dan debit",
      isi: [],
      poin: [
        "1 lusin 12 buah, 1 gross 12 lusin yaitu 144 buah, 1 kodi 20 buah, 1 rim 500 lembar.",
        "Debit adalah volume dibagi waktu, misalnya liter per detik atau meter kubik per jam.",
        "Volume sama dengan debit dikali waktu. Waktu sama dengan volume dibagi debit.",
        "Contoh: keran berdebit 5 liter per menit mengisi bak 150 liter dalam 30 menit.",
      ],
    },
    {
      judul: "Kebiasaan yang mencegah kesalahan",
      isi: [],
      poin: [
        "Tulis satuan di sebelah tiap angka sejak langkah pertama.",
        "Samakan seluruh satuan sebelum menghitung, bukan sesudah.",
        "Periksa besaran kasarnya di akhir. Berat seorang anak tidak mungkin 25.000 kg.",
        "Baca satuan yang diminta pada pertanyaan, bukan satuan yang dipakai di soal.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Sebuah bak berukuran 2 m kali 1,5 m kali 1 m terisi penuh air. Volume airnya dalam liter adalah",
      opsi: ["300", "1.500", "3.000", "15.000", "30.000"],
      kunci: 2,
      bahas: "Volumenya 3 meter kubik. Satu meter kubik sama dengan 1.000 liter, sehingga hasilnya 3.000 liter.",
    },
    {
      soal: "Kecepatan 90 km per jam sama dengan",
      opsi: ["15 m per detik", "20 m per detik", "25 m per detik", "30 m per detik", "36 m per detik"],
      kunci: 2,
      bahas: "Dari km per jam ke m per detik dibagi 3,6. 90 dibagi 3,6 sama dengan 25.",
    },
    {
      soal: "Sebuah kebun berbentuk persegi panjang berukuran 200 m kali 150 m. Luasnya dalam hektare adalah",
      opsi: ["0,3", "3", "30", "300", "3.000"],
      kunci: 1,
      bahas: "Luasnya 30.000 meter persegi. Satu hektare sama dengan 10.000 meter persegi, sehingga hasilnya 3 hektare.",
    },
    {
      soal: "Seorang pedagang membeli 3 gross pensil. Banyak pensil yang dibelinya adalah",
      opsi: ["36", "144", "360", "432", "600"],
      kunci: 3,
      bahas: "Satu gross sama dengan 144 buah, sehingga tiga gross sama dengan 432 buah.",
    },
  ],
  rujukan: ["Kisi-kisi kemampuan numerik, butir berhitung dan soal cerita"],
};

export const TIU_TABELBENAR: SubMateri = {
  id: "TIU-TABELBENAR",
  bank: "TIU-LOG",
  slug: "pernyataan-dan-kesetaraan",
  judul: "Pernyataan majemuk dan kesetaraan",
  ringkas: "Kapan sebuah pernyataan gabungan bernilai benar, dan bentuk mana yang setara dengan mana. Dasar bagi hampir semua soal logika.",
  menit: 13,
  bagian: [
    {
      judul: "Empat penghubung",
      isi: [
        "Soal logika memakai empat penghubung, dan masing-masing punya satu aturan tentang kapan pernyataan gabungannya benar. Menghafal empat aturan ini menyelesaikan soal yang tampak rumit dalam beberapa detik.",
      ],
      poin: [
        "Dan: benar hanya bila keduanya benar.",
        "Atau: salah hanya bila keduanya salah.",
        "Jika maka: salah hanya bila sebabnya benar tetapi akibatnya salah.",
        "Jika dan hanya jika: benar bila keduanya bernilai sama, baik sama-sama benar maupun sama-sama salah.",
      ],
    },
    {
      judul: "Aturan implikasi yang mengejutkan",
      isi: [
        "Pernyataan jika maka bernilai benar ketika sebabnya salah, apa pun akibatnya. Kalimat jika hari ini Senin maka saya pegawai, yang diucapkan pada hari Selasa, secara logika bernilai benar.",
        "Terdengar aneh, tetapi aturan inilah yang dipakai soal. Satu-satunya keadaan yang membuat implikasi salah adalah ketika sebabnya terjadi dan akibatnya tidak. Itulah sebabnya ingkaran dari jika p maka q adalah p dan bukan q.",
      ],
    },
    {
      judul: "Tiga bentuk turunan implikasi",
      isi: [
        "Dari satu pernyataan jika p maka q lahir tiga bentuk lain. Hanya satu yang setara, dan dua lainnya adalah jebakan yang paling sering dipakai.",
      ],
      poin: [
        "Konvers: jika q maka p. Tidak setara.",
        "Invers: jika bukan p maka bukan q. Tidak setara.",
        "Kontraposisi: jika bukan q maka bukan p. Setara.",
        "Petunjuk: hanya bentuk yang menukar sekaligus menyangkal keduanya yang setara.",
        "Bentuk setara lain: jika p maka q sama dengan bukan p atau q.",
      ],
    },
    {
      judul: "Hukum ingkaran",
      isi: [
        "Dua hukum berikut menyelesaikan seluruh soal ingkaran pernyataan majemuk. Keduanya bekerja dengan cara yang sama: sangkal tiap bagian, lalu tukar penghubungnya.",
      ],
      poin: [
        "Ingkaran dari p dan q adalah bukan p atau bukan q.",
        "Ingkaran dari p atau q adalah bukan p dan bukan q.",
        "Ingkaran dari jika p maka q adalah p dan bukan q.",
        "Ingkaran dari semua adalah ada yang tidak.",
        "Ingkaran dari ada yang adalah tidak ada satu pun yang.",
      ],
    },
    {
      judul: "Menguji tanpa tabel",
      isi: [
        "Menyusun tabel kebenaran lengkap memakan terlalu banyak waktu. Yang lebih cepat adalah mencari satu keadaan yang membuat pernyataan itu salah.",
        "Bila Anda dapat menemukannya, pernyataan itu tidak selalu benar. Bila setelah memeriksa keadaan yang paling mungkin tidak ada yang membuatnya salah, pernyataan itu dapat dianggap sah.",
      ],
      poin: [
        "Untuk menguji implikasi, coba buat sebabnya benar dan akibatnya salah.",
        "Untuk menguji pernyataan dengan dan, coba buat salah satu bagiannya salah.",
        "Untuk menguji pernyataan dengan atau, coba buat keduanya salah.",
        "Bila gagal membuatnya salah, pernyataan itu benar untuk seluruh keadaan.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Pernyataan jika hujan maka jalan basah bernilai salah hanya bila",
      opsi: [
        "Hujan dan jalan basah",
        "Hujan tetapi jalan tidak basah",
        "Tidak hujan dan jalan basah",
        "Tidak hujan dan jalan tidak basah",
        "Tidak dapat ditentukan",
      ],
      kunci: 1,
      bahas: "Implikasi salah hanya ketika sebabnya terjadi tetapi akibatnya tidak. Ketika sebabnya tidak terjadi, implikasinya tetap benar.",
    },
    {
      soal: "Bentuk yang setara dengan jika lulus maka diterima adalah",
      opsi: [
        "Jika diterima maka lulus",
        "Jika tidak lulus maka tidak diterima",
        "Jika tidak diterima maka tidak lulus",
        "Lulus dan diterima",
        "Lulus atau tidak diterima",
      ],
      kunci: 2,
      bahas: "Hanya kontraposisi yang setara. Pilihan pertama adalah konvers dan pilihan kedua adalah invers, keduanya tidak setara.",
    },
    {
      soal: "Ingkaran dari pernyataan ia datang dan membawa berkas adalah",
      opsi: [
        "Ia tidak datang dan tidak membawa berkas",
        "Ia tidak datang atau tidak membawa berkas",
        "Ia datang tetapi tidak membawa berkas",
        "Ia membawa berkas tetapi tidak datang",
        "Ia tidak datang",
      ],
      kunci: 1,
      bahas: "Ingkaran dari p dan q adalah bukan p atau bukan q. Cukup salah satu bagian yang tidak terjadi untuk membuat pernyataan aslinya salah.",
    },
    {
      soal: "Pernyataan p jika dan hanya jika q bernilai benar ketika",
      opsi: [
        "p benar dan q salah",
        "p salah dan q benar",
        "p dan q bernilai sama",
        "p benar saja",
        "q benar saja",
      ],
      kunci: 2,
      bahas: "Pernyataan dua arah bernilai benar ketika kedua bagiannya sama-sama benar atau sama-sama salah.",
    },
  ],
  rujukan: ["Kisi-kisi kemampuan penalaran logis"],
};

export const PSI_SANDI: SubMateri = {
  id: "PSI-SANDI",
  bank: "PSI-UMUM",
  slug: "tes-sandi-dan-simbol",
  judul: "Tes sandi dan simbol",
  ringkas: "Soal yang mengganti huruf dengan simbol, menggeser abjad, atau memberi aturan hitung baru. Cara membacanya tanpa panik.",
  menit: 12,
  bagian: [
    {
      judul: "Yang sebenarnya diuji",
      isi: [
        "Soal sandi tampak seperti teka-teki, padahal yang diuji adalah kemampuan menerapkan aturan baru dengan cepat dan tepat. Tidak ada pengetahuan yang perlu dihafal; seluruh keterangan ada di dalam soal.",
        "Karena itu kesalahan hampir selalu berasal dari satu hal: aturannya dibaca sekilas lalu diterapkan dari ingatan. Menuliskan ulang aturannya di kertas coretan sebelum menjawab menghemat jauh lebih banyak waktu daripada yang dipakainya.",
      ],
    },
    {
      judul: "Empat bentuk yang paling sering muncul",
      isi: [],
      poin: [
        "Pergeseran abjad: tiap huruf digeser sejumlah tetap, misalnya A menjadi D berarti bergeser tiga.",
        "Penggantian simbol: tiap huruf atau angka diwakili satu lambang, dan daftarnya diberikan.",
        "Pembalikan: kata dibaca mundur, atau abjad dibalik sehingga A menjadi Z dan B menjadi Y.",
        "Aturan hitung baru: tanda tambah diartikan kali, tanda kali diartikan bagi, dan seterusnya.",
      ],
    },
    {
      judul: "Nomor urut abjad",
      isi: [
        "Hampir semua soal sandi huruf menjadi mudah bila abjad diubah menjadi angka. Hafalkan lima penanda berikut, dan sisanya dapat dihitung dari situ.",
      ],
      poin: [
        "A sama dengan 1, E sama dengan 5, J sama dengan 10.",
        "O sama dengan 15, T sama dengan 20, Y sama dengan 25, Z sama dengan 26.",
        "Untuk abjad terbalik, nomor barunya adalah 27 dikurangi nomor aslinya. Contoh: C bernomor 3, sehingga pasangannya bernomor 24, yaitu X.",
        "Untuk pergeseran yang melewati Z, lanjutkan dari A. Contoh: Y digeser tiga menjadi B.",
      ],
    },
    {
      judul: "Aturan hitung yang dibalik",
      isi: [
        "Soal jenis ini memberi perjanjian baru, misalnya tanda tambah berarti kali, tanda kurang berarti bagi, tanda kali berarti tambah, dan tanda bagi berarti kurang. Lalu ditanyakan hasil sebuah pernyataan.",
        "Langkah yang menyelamatkan: tulis ulang pernyataannya dengan tanda yang sebenarnya lebih dahulu, baru hitung. Menghitung sambil menerjemahkan hampir selalu tertukar di tengah jalan.",
        "Contoh: bila tambah berarti kali dan kali berarti tambah, maka 4 tambah 3 kali 2 dibaca sebagai 4 kali 3 tambah 2, yaitu 14.",
      ],
    },
    {
      judul: "Memeriksa jawaban",
      isi: [
        "Soal sandi memberi cara pemeriksaan yang jarang dipakai peserta: terapkan aturannya ke arah sebaliknya pada jawaban Anda. Bila kembali ke kata atau angka pada soal, jawabannya benar.",
        "Pemeriksaan ini memakan lima detik dan menangkap hampir seluruh kesalahan arah geseran, yang merupakan kesalahan paling sering pada jenis soal ini.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Bila KODE ditulis NRGH, maka SANDI ditulis",
      opsi: ["VDQGL", "VDQGM", "TBOEJ", "UCPFK", "VDPGL"],
      kunci: 0,
      bahas: "Tiap huruf digeser tiga ke kanan: S menjadi V, A menjadi D, N menjadi Q, D menjadi G, dan I menjadi L.",
    },
    {
      soal: "Bila abjad dibalik sehingga A menjadi Z, maka huruf C menjadi",
      opsi: ["V", "W", "X", "Y", "Z"],
      kunci: 2,
      bahas: "Nomor barunya 27 dikurangi nomor aslinya. C bernomor 3, sehingga 27 dikurangi 3 sama dengan 24, yaitu huruf X.",
    },
    {
      soal: "Bila tanda tambah berarti kali dan tanda kali berarti tambah, hasil dari 5 tambah 4 kali 3 adalah",
      opsi: ["17", "20", "23", "27", "32"],
      kunci: 2,
      bahas: "Pernyataannya dibaca 5 kali 4 tambah 3, yaitu 20 ditambah 3 sama dengan 23.",
    },
    {
      soal: "Bila MEJA ditulis 13-5-10-1, maka BUKU ditulis",
      opsi: ["2-21-11-21", "2-20-11-20", "3-21-12-21", "2-21-12-21", "1-21-11-21"],
      kunci: 0,
      bahas: "Tiap huruf diganti nomor urutnya dalam abjad: B sama dengan 2, U sama dengan 21, dan K sama dengan 11.",
    },
  ],
  rujukan: ["Bentuk soal psikotes kemampuan yang umum dipakai instansi"],
};

export const SKB_KASUS: SubMateri = {
  id: "SKB-KASUS",
  bank: "SKB-UMUM",
  slug: "soal-studi-kasus-dan-penalaran-jabatan",
  judul: "Soal studi kasus pada SKB",
  ringkas: "Bentuk soal yang memberi satu keadaan kerja lalu menanyakan tindakan. Cara membedakan pilihan yang benar menurut aturan dari yang benar menurut perasaan.",
  menit: 13,
  bagian: [
    {
      judul: "Mengapa bentuk ini dipakai",
      isi: [
        "Soal hafalan hanya menguji apakah seseorang pernah membaca aturannya. Soal studi kasus menguji apakah ia dapat memakainya ketika keadaan tidak persis seperti di buku.",
        "Karena itu soal jenis ini hampir selalu memuat dua pilihan yang sama-sama benar menurut aturan, dan yang membedakan adalah urutan langkah atau batas kewenangan. Peserta yang hanya menghafal pasal akan ragu di sini.",
      ],
    },
    {
      judul: "Empat pertanyaan yang memisahkan pilihan",
      isi: [
        "Ketika dua pilihan terasa sama benar, periksa berurutan. Hampir selalu salah satunya gugur pada pertanyaan pertama atau kedua.",
      ],
      poin: [
        "Apakah tindakan itu berada dalam kewenangan jabatan yang disebutkan di soal?",
        "Apakah ada dasar aturannya, atau hanya kebiasaan?",
        "Apakah urutannya benar, misalnya memeriksa sebelum memutuskan, dan memberi tahu sebelum bertindak?",
        "Apakah tindakan itu masih dapat ditarik bila ternyata keliru?",
      ],
    },
    {
      judul: "Pola jawaban yang hampir selalu kalah",
      isi: [],
      poin: [
        "Melampaui kewenangan, meski niatnya mempercepat.",
        "Mengandalkan kebiasaan yang tidak punya dasar tertulis.",
        "Memutuskan sebelum memeriksa keterangan yang tersedia.",
        "Menunda tanpa batas waktu dan tanpa memberi tahu siapa pun.",
        "Menyerahkan seluruhnya kepada atasan untuk hal yang jelas aturannya dan jelas kewenangannya.",
      ],
    },
    {
      judul: "Membaca soal yang panjang",
      isi: [
        "Soal studi kasus sering satu paragraf penuh. Urutan membaca berikut menghemat waktu paling banyak.",
      ],
      poin: [
        "Baca kalimat terakhirnya lebih dahulu, karena di situlah pertanyaannya.",
        "Kembali ke awal dan tandai jabatan Anda dalam kasus itu, karena kewenangan bergantung padanya.",
        "Tandai batas waktu, jumlah, dan nama aturan yang disebut. Angka pada soal kasus hampir selalu dipakai.",
        "Abaikan keterangan yang tidak berhubungan dengan pertanyaannya, meski terdengar penting.",
      ],
    },
    {
      judul: "Ketika semua pilihan terasa salah",
      isi: [
        "Keadaan ini biasa terjadi pada soal kasus yang sulit, dan hampir selalu berarti Anda mencari pilihan yang sempurna. Soal kasus tidak menyediakannya.",
        "Yang dicari adalah pilihan yang paling kecil kerugiannya dan paling sesuai kewenangan. Pilihlah yang melanggar paling sedikit, bukan yang menyenangkan paling banyak pihak.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Anda pejabat pengadaan. Pimpinan meminta pekerjaan senilai dua ratus juta rupiah ditunjuk langsung kepada penyedia tertentu karena waktunya mendesak akibat perencanaan yang terlambat. Tindakan yang tepat adalah",
      opsi: [
        "Melaksanakan penunjukan langsung sesuai perintah",
        "Menjelaskan bahwa keterlambatan perencanaan bukan dasar penunjukan langsung, dan menawarkan metode yang sesuai",
        "Memecah paket agar nilainya turun",
        "Menolak tanpa penjelasan",
        "Menyerahkan keputusan kepada penyedia",
      ],
      kunci: 1,
      bahas: "Penunjukan langsung hanya untuk keadaan tertentu seperti darurat atau penyedia tunggal. Memecah paket justru pelanggaran tersendiri.",
    },
    {
      soal: "Anda petugas layanan. Seorang pemohon mengaku sudah membayar biaya lewat seseorang di luar kantor, padahal layanan ini tidak dipungut biaya. Tindakan pertama yang tepat adalah",
      opsi: [
        "Melayani permohonannya seperti biasa tanpa berkata apa-apa",
        "Mencatat keterangannya, menjelaskan bahwa layanan tidak dipungut biaya, dan meneruskannya ke saluran pengaduan",
        "Menolak melayani sampai persoalan selesai",
        "Mencari orang yang menerima uang itu sendiri",
        "Menyarankan pemohon melapor ke polisi",
      ],
      kunci: 1,
      bahas: "Pemohon tetap dilayani, keterangannya dicatat sebagai bahan pengaduan, dan penelusuran diserahkan kepada yang berwenang.",
    },
    {
      soal: "Anda pengelola arsip. Sebuah unit meminta memusnahkan berkas yang menurut jadwal retensi masih harus disimpan dua tahun lagi. Tindakan yang tepat adalah",
      opsi: [
        "Memusnahkannya karena unit yang memintanya",
        "Menolak dan menunjukkan jadwal retensinya, serta menawarkan pemindahan ke penyimpanan inaktif",
        "Memusnahkan sebagian",
        "Menyimpannya tanpa menjawab permintaan",
        "Meminta unit itu memusnahkan sendiri",
      ],
      kunci: 1,
      bahas: "Jadwal retensi adalah dasar pemusnahan. Keterbatasan ruang diselesaikan lewat pemindahan arsip inaktif, bukan lewat pemusnahan dini.",
    },
  ],
  rujukan: ["Bentuk soal SKB berbasis CAT pada beberapa instansi"],
};
