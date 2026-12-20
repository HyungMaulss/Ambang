import type { SubMateri } from "./types.ts";

export const TKP_KOMUNIKASI: SubMateri = {
  id: "TKP-KOMUNIKASI",
  bank: "TKP-JEJ",
  slug: "komunikasi-efektif",
  judul: "Komunikasi efektif",
  ringkas: "Mendengarkan sampai selesai, memilih saluran, menyampaikan kabar buruk, dan memastikan pesan diterima.",
  menit: 11,
  bagian: [
    {
      judul: "Mendengarkan adalah separuh pekerjaannya",
      isi: [
        "Pola bernilai tinggi hampir selalu dimulai dari mendengarkan sampai selesai, baru menanggapi. Memotong pembicaraan untuk menjelaskan, meski penjelasan Anda benar, membuat lawan bicara merasa tidak didengar dan biasanya mengulang keluhannya dari awal.",
        "Mengulang kembali inti yang Anda tangkap dengan kalimat sendiri adalah cara tercepat memastikan tidak ada salah paham, sekaligus menunjukkan Anda benar-benar menyimak.",
      ],
    },
    {
      judul: "Memilih saluran yang tepat",
      isi: [],
      poin: [
        "Hal rumit atau sensitif disampaikan bertatap muka, karena nada dan raut wajah ikut menyampaikan maksud.",
        "Hal yang perlu bukti atau akan dirujuk kemudian disampaikan tertulis.",
        "Koreksi disampaikan secara pribadi, penghargaan disampaikan di depan orang banyak.",
        "Kabar mendesak disampaikan melalui saluran yang pasti terbaca saat itu juga, bukan surel yang mungkin baru dibuka besok.",
        "Menyampaikan hal berat lewat pesan singkat adalah pola yang hampir selalu bernilai rendah.",
      ],
    },
    {
      judul: "Menyampaikan kabar yang tidak menyenangkan",
      isi: [
        "Sampaikan keadaannya lebih dahulu dengan jelas, baru alasannya, lalu apa yang akan Anda lakukan. Urutan terbalik, yaitu memulai dari pembelaan panjang, membuat pendengar menunggu dan curiga.",
        "Hindari menghaluskan sampai pesannya hilang. Kalimat yang terlalu berputar sering membuat pendengar mengira keadaannya baik-baik saja, lalu terkejut kemudian.",
      ],
    },
    {
      judul: "Memastikan pesan sampai",
      isi: [
        "Pesan yang sudah dikirim belum tentu diterima, dan yang diterima belum tentu dipahami sama. Pada hal penting, mintalah tanggapan singkat atau ulangi kesepakatannya di akhir pembicaraan.",
        "Pada rapat, catatan kesepakatan yang dibagikan sesudahnya menyelesaikan sebagian besar perselisihan tentang siapa menyanggupi apa.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Seorang warga menyampaikan keluhan panjang yang sebagian keterangannya keliru. Sikap Anda",
      opsi: [
        "Memotong dan segera meluruskan keterangan yang keliru",
        "Mendengarkan sampai selesai, mengulang inti keluhannya, lalu meluruskan bagian yang keliru",
        "Mendengarkan tanpa menanggapi apa pun",
        "Meminta ia menyampaikan keluhannya secara tertulis",
        "Menyerahkannya kepada rekan yang lebih sabar",
      ],
      bobot: [2, 5, 1, 3, 4],
      bahas: "Mendengarkan sampai selesai membuat warga merasa didengar, dan mengulang intinya memastikan Anda menangkap persoalannya dengan benar sebelum meluruskan. Mendengarkan tanpa menanggapi sama sekali justru membiarkan keterangan keliru itu tetap dipegang.",
    },
    {
      soal: "Anda harus memberi tahu rekan bahwa hasil pekerjaannya perlu diulang. Cara yang Anda pilih",
      opsi: [
        "Mengirim pesan singkat agar ia segera tahu",
        "Menyampaikannya secara pribadi, menjelaskan bagian yang perlu diperbaiki dan alasannya",
        "Menyampaikannya saat rapat agar yang lain ikut belajar",
        "Memperbaikinya sendiri tanpa memberi tahu",
        "Meminta atasan yang menyampaikannya",
      ],
      bobot: [3, 5, 1, 2, 4],
      bahas: "Koreksi disampaikan secara pribadi dan disertai alasan agar dapat ditindaklanjuti. Menyampaikannya di rapat mempermalukan rekan tanpa menambah manfaat, dan itulah pilihan dengan nilai terendah.",
    },
  ],
  rujukan: ["Kisi-kisi aspek jejaring kerja pada tes karakteristik pribadi"],
};

export const TKP_KEPUTUSAN: SubMateri = {
  id: "TKP-KEPUTUSAN",
  bank: "TKP-PRO",
  slug: "pengambilan-keputusan",
  judul: "Pengambilan keputusan",
  ringkas: "Memutuskan dengan keterangan yang ada, mengenali batas wewenang, dan bertanggung jawab atas hasilnya.",
  menit: 11,
  bagian: [
    {
      judul: "Keterangan yang cukup, bukan yang lengkap",
      isi: [
        "Menunggu keterangan lengkap sering berarti tidak pernah memutuskan. Pola bernilai tinggi adalah mengumpulkan keterangan yang dapat diperoleh dalam waktu yang tersedia, lalu memutuskan sambil menyiapkan langkah bila ternyata keliru.",
        "Sebaliknya, memutuskan tanpa memeriksa apa pun juga bernilai rendah. Yang dicari soal adalah keseimbangan antara cepat dan teliti, bukan salah satu ujungnya.",
      ],
    },
    {
      judul: "Tiga pertanyaan sebelum memutuskan",
      isi: [],
      poin: [
        "Apakah ini masih wewenang saya? Bila bukan, bentuk keputusan yang tepat adalah mengusulkan atau meneruskan, bukan memutuskan sendiri.",
        "Siapa yang terkena akibatnya? Pihak yang terdampak perlu diberi tahu, bahkan ketika keputusannya sudah tepat.",
        "Dapatkah keputusan ini dibatalkan? Keputusan yang sulit ditarik kembali menuntut pemeriksaan lebih panjang daripada yang mudah diperbaiki.",
      ],
    },
    {
      judul: "Ketika harus memutuskan sendiri saat keadaan mendesak",
      isi: [
        "Bila atasan tidak dapat dihubungi dan keadaan tidak boleh menunggu, pola bernilai tinggi adalah mengambil langkah paling aman yang masih sesuai aturan, mencatat dasar pertimbangannya, lalu melaporkannya pada kesempatan pertama.",
        "Mencatat dasar pertimbangan penting karena keputusan mendesak sering dinilai kemudian oleh orang yang tidak berada di tempat saat itu.",
      ],
    },
    {
      judul: "Setelah keputusan diambil",
      isi: [
        "Keputusan yang ternyata keliru perlu diakui dan diperbaiki secepatnya, bukan dipertahankan karena sudah terlanjur. Mempertahankan keputusan keliru demi menjaga wibawa adalah pola yang dinilai paling rendah.",
        "Keputusan yang sudah disepakati bersama dilaksanakan sepenuhnya meski Anda semula tidak setuju. Melaksanakan setengah hati sambil menunggu gagal merusak tim lebih dalam daripada menolak sejak awal.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Terjadi keadaan mendesak yang menuntut keputusan segera, sementara atasan Anda tidak dapat dihubungi. Tindakan Anda",
      opsi: [
        "Menunggu sampai atasan dapat dihubungi",
        "Mengambil langkah paling aman yang masih sesuai aturan, mencatat dasar pertimbangannya, lalu melaporkannya pada kesempatan pertama",
        "Memutuskan sesuai yang Anda anggap terbaik tanpa mencatat apa pun",
        "Meminta rekan memutuskan agar tanggung jawabnya tidak pada Anda",
        "Mengambil langkah seadanya lalu melaporkannya bila ditanya",
      ],
      bobot: [3, 5, 2, 1, 4],
      bahas: "Langkah teraman yang masih sesuai aturan membatasi akibat buruk bila ternyata keliru, dan catatan pertimbangan melindungi Anda saat dinilai kemudian. Melempar keputusan kepada rekan agar lepas tanggung jawab bernilai terendah.",
    },
    {
      soal: "Keputusan yang Anda ambil pekan lalu ternyata menimbulkan masalah baru. Sikap Anda",
      opsi: [
        "Mempertahankannya agar tidak terlihat ragu-ragu",
        "Mengakui keadaannya, menyampaikan kepada yang terkait, dan mengusulkan perbaikannya",
        "Menunggu apakah masalahnya hilang sendiri",
        "Menjelaskan bahwa keadaan saat itu memang berbeda",
        "Memperbaikinya diam-diam tanpa memberi tahu siapa pun",
      ],
      bobot: [1, 5, 2, 3, 4],
      bahas: "Mengakui dan mengusulkan perbaikan menghentikan kerugian secepatnya. Mempertahankan keputusan keliru demi menjaga wibawa justru memperbesar akibatnya, dan itulah pilihan terendah.",
    },
  ],
  rujukan: ["Kisi-kisi aspek profesionalisme pada tes karakteristik pribadi"],
};

export const PSI_ARMYALPHA: SubMateri = {
  id: "PSI-ARMYALPHA",
  bank: "PSI-UMUM",
  slug: "tes-army-alpha",
  judul: "Tes Army Alpha",
  ringkas: "Tes daya tangkap perintah yang dibacakan sekali: cara menyimak, mencatat, dan tidak tertinggal.",
  menit: 10,
  bagian: [
    {
      judul: "Yang diuji adalah menangkap perintah",
      isi: [
        "Penguji membacakan perintah satu kali, biasanya cukup panjang dan memuat beberapa langkah sekaligus, misalnya menyilang angka tertentu lalu melingkari huruf tertentu. Anda mengerjakannya pada lembar yang sudah tersedia.",
        "Yang diuji bukan kecerdasan berhitung, melainkan kemampuan menangkap perintah lisan dengan cepat dan tepat. Soalnya sendiri biasanya sangat sederhana; yang sulit adalah menangkapnya sekali dengar.",
      ],
    },
    {
      judul: "Cara menyimak yang menolong",
      isi: [],
      poin: [
        "Dengarkan sampai perintah selesai sebelum mulai menggerakkan pensil. Mulai terlalu cepat membuat langkah berikutnya tidak terdengar.",
        "Tangkap kata kerjanya lebih dahulu: silang, lingkari, garis bawahi, hubungkan. Kata kerja menentukan seluruh tindakan.",
        "Perhatikan urutan dan jumlah: angka ketiga, huruf kedua dari kanan, dua lingkaran terakhir.",
        "Waspadai kata yang membalik perintah, misalnya kecuali, selain, dan yang bukan.",
      ],
    },
    {
      judul: "Ketika satu nomor terlewat",
      isi: [
        "Nomor yang terlewat harus direlakan. Mengejar nomor yang sudah lewat membuat perintah berikutnya ikut hilang, dan satu kesalahan berubah menjadi serangkaian kesalahan.",
        "Segera pusatkan perhatian pada perintah yang sedang dibacakan. Pada tes ini kerugian terbesar bukan satu jawaban salah, melainkan kehilangan arah sampai beberapa nomor sesudahnya.",
      ],
    },
    {
      judul: "Menyiapkan diri",
      isi: [
        "Berlatihlah dengan perintah yang dibacakan orang lain, bukan dibaca sendiri, karena keduanya sama sekali berbeda. Mintalah perintah dibacakan sekali tanpa diulang.",
        "Biasakan pula menuliskan tanda dengan jelas dan tidak ragu. Coretan yang bertumpuk sulit dinilai, dan jawaban yang tidak terbaca dihitung salah.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Pada tes Army Alpha, bila Anda tidak menangkap satu perintah yang dibacakan, tindakan terbaik adalah",
      opsi: [
        "Meminta penguji mengulang perintah itu",
        "Melewatkan nomor itu dan segera memusatkan perhatian pada perintah berikutnya",
        "Menebak perintahnya berdasarkan nomor sebelumnya",
        "Berhenti sejenak untuk mengingat-ingat",
        "Mengerjakan nomor itu belakangan",
      ],
      kunci: 1,
      bahas: "Perintah hanya dibacakan sekali dan tidak diulang. Berhenti mengingat-ingat atau menebak membuat perintah berikutnya ikut hilang, sehingga satu kesalahan berkembang menjadi beberapa.",
    },
    {
      soal: "Kemampuan utama yang diukur tes Army Alpha adalah",
      opsi: [
        "Kecepatan berhitung",
        "Daya tangkap terhadap perintah yang diberikan secara lisan",
        "Ketahanan mengerjakan tugas berulang",
        "Kemampuan membayangkan bentuk ruang",
        "Keluasan perbendaharaan kata",
      ],
      kunci: 1,
      bahas: "Soalnya sendiri sederhana, sehingga yang benar-benar diuji adalah kemampuan menangkap dan melaksanakan perintah lisan dengan tepat. Ketahanan mengerjakan tugas berulang justru yang diukur tes Kraepelin dan Pauli.",
    },
  ],
  rujukan: ["Pengumuman seleksi kompetensi bidang instansi yang memakai psikotes"],
};

export const PSI_WAWANCARA: SubMateri = {
  id: "PSI-WAWANCARA",
  bank: "PSI-UMUM",
  slug: "wawancara-dan-diskusi-kelompok",
  judul: "Wawancara dan diskusi kelompok",
  ringkas: "Menjawab dengan contoh nyata, menghadapi pertanyaan sulit, dan bersikap dalam diskusi tanpa pemimpin.",
  menit: 11,
  bagian: [
    {
      judul: "Jawaban yang baik berisi peristiwa, bukan sifat",
      isi: [
        "Mengatakan saya orang yang teliti tidak membuktikan apa pun. Menceritakan satu peristiwa nyata membuktikannya: keadaannya seperti apa, tugas Anda apa, Anda melakukan apa, dan hasilnya bagaimana.",
        "Urutan empat bagian itu membuat jawaban tetap terarah dan tidak melantur. Latihlah tiga sampai empat peristiwa dari pengalaman Anda yang dapat dipakai untuk berbagai pertanyaan.",
      ],
    },
    {
      judul: "Pertanyaan yang sering membuat gugup",
      isi: [],
      poin: [
        "Kelemahan Anda apa: sebutkan kelemahan yang nyata beserta usaha memperbaikinya, bukan kelebihan yang disamarkan seperti terlalu rajin.",
        "Mengapa memilih instansi ini: hubungkan dengan tugas instansinya, bukan dengan penghasilan atau rasa aman.",
        "Pernahkah gagal: ceritakan satu kegagalan nyata dan apa yang Anda ubah sesudahnya. Mengaku tidak pernah gagal terbaca tidak jujur.",
        "Bersedia ditempatkan di mana saja: jawab sesuai keadaan Anda yang sebenarnya, karena jawaban ini sering ditagih kemudian.",
      ],
    },
    {
      judul: "Diskusi kelompok tanpa pemimpin",
      isi: [
        "Beberapa instansi memakai diskusi kelompok yang pesertanya tidak ditunjuk pemimpinnya. Yang dinilai bukan siapa paling banyak bicara, melainkan bagaimana Anda membawa diri di antara orang lain.",
        "Bicara sekali dengan isi yang jelas lebih bernilai daripada menyela berkali-kali. Yang juga dinilai tinggi adalah mengajak peserta yang belum bicara, merangkum pendapat yang berserakan, dan menjaga diskusi tetap pada pokok persoalan.",
      ],
      poin: [
        "Mendominasi pembicaraan dan memotong orang lain dinilai rendah.",
        "Diam sepanjang diskusi juga dinilai rendah, meski tidak mengganggu siapa pun.",
        "Menyerang pendapat dengan merendahkan orangnya adalah kesalahan paling berat.",
        "Menyetujui semua pendapat tanpa menambah apa pun terbaca sebagai tidak punya sikap.",
      ],
    },
    {
      judul: "Hal kecil yang berpengaruh",
      isi: [
        "Datang lebih awal, berpakaian sesuai ketentuan, menyebut nama pewawancara bila Anda mendengarnya, dan menjawab dengan menatap lawan bicara. Semuanya sederhana tetapi terlihat jelas.",
        "Bila tidak mengetahui jawabannya, katakan demikian lalu sampaikan cara Anda akan mencarinya. Menebak dengan percaya diri lebih merugikan daripada mengaku belum tahu.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Cara terbaik menjawab pertanyaan tentang kelemahan diri dalam wawancara adalah",
      opsi: [
        "Menyebut kelebihan yang disamarkan, misalnya terlalu rajin bekerja",
        "Menyebut kelemahan yang nyata beserta usaha Anda memperbaikinya",
        "Mengatakan tidak memiliki kelemahan yang berarti",
        "Menyebut kelemahan yang tidak berhubungan dengan pekerjaan",
        "Mengalihkan pembicaraan ke kelebihan Anda",
      ],
      kunci: 1,
      bahas: "Pewawancara mencari kesadaran diri dan kemauan memperbaiki, bukan daftar kesempurnaan. Kelebihan yang disamarkan sudah terlalu sering dipakai sehingga langsung terbaca.",
    },
    {
      soal: "Dalam diskusi kelompok tanpa pemimpin, perilaku yang dinilai paling baik adalah",
      opsi: [
        "Berbicara sebanyak mungkin agar terlihat aktif",
        "Menyampaikan pendapat yang jelas dan mengajak peserta yang belum bicara",
        "Menyetujui seluruh pendapat agar diskusi berjalan lancar",
        "Diam dan mendengarkan sepanjang diskusi",
        "Membantah pendapat yang menurut Anda lemah sampai peserta itu menyerah",
      ],
      kunci: 1,
      bahas: "Yang dinilai adalah sumbangan terhadap jalannya diskusi, bukan banyaknya bicara. Mengajak peserta yang belum bicara menunjukkan kepemimpinan tanpa mendominasi, sedangkan menyetujui semuanya terbaca sebagai tidak punya sikap.",
    },
  ],
  rujukan: ["Pengumuman seleksi kompetensi bidang instansi yang memakai wawancara"],
};
