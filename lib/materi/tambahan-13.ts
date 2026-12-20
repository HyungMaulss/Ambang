import type { SubMateri } from "./types.ts";

export const TKP_RENTAN: SubMateri = {
  id: "TKP-RENTAN",
  bank: "TKP-PEL",
  slug: "melayani-kelompok-rentan",
  judul: "Melayani kelompok rentan",
  ringkas: "Lansia, penyandang disabilitas, ibu hamil, dan warga yang tidak paham prosedur. Yang dinilai bukan keramahan, melainkan penyesuaian cara melayani.",
  menit: 11,
  bagian: [
    {
      judul: "Pelayanan yang sama belum tentu adil",
      isi: [
        "Memperlakukan semua orang dengan cara yang persis sama terdengar adil, tetapi hasilnya tidak. Warga yang tidak bisa membaca formulir dan warga yang terbiasa mengurus dokumen tidak berangkat dari titik yang sama.",
        "Soal TKP sering menguji hal ini lewat pilihan yang berbunyi mempersilakan antre seperti yang lain. Pilihan itu tidak salah secara aturan, tetapi hampir selalu bukan yang bernilai tertinggi.",
      ],
    },
    {
      judul: "Siapa yang termasuk kelompok rentan",
      isi: [],
      poin: [
        "Lansia dan orang sakit.",
        "Penyandang disabilitas, termasuk yang tidak terlihat seperti gangguan pendengaran.",
        "Ibu hamil dan orang yang membawa bayi.",
        "Warga yang buta huruf atau tidak terbiasa dengan prosedur daring.",
        "Warga yang berbahasa daerah dan kesulitan memahami istilah resmi.",
      ],
    },
    {
      judul: "Yang diharapkan dari petugas",
      isi: [],
      poin: [
        "Mendatangi, bukan memanggil. Bila seseorang sulit berdiri, petugaslah yang menghampiri.",
        "Mengganti istilah resmi dengan kata sehari-hari, lalu memastikan dengan bertanya ulang.",
        "Membantu mengisi formulir bila diminta, tanpa mengubah isi keterangannya.",
        "Memakai jalur prioritas bila tersedia, dan menjelaskannya kepada yang antre agar tidak timbul salah paham.",
        "Menawarkan bantuan sebelum diminta, tetapi tidak memaksakannya bila ditolak.",
      ],
    },
    {
      judul: "Batas yang tetap harus dijaga",
      isi: [
        "Menyesuaikan cara melayani tidak berarti menyimpang dari aturan. Dua hal ini tetap tidak boleh.",
      ],
      poin: [
        "Mengisi atau mengubah data atas nama warga tanpa persetujuannya.",
        "Meluluskan berkas yang syaratnya tidak lengkap karena merasa iba. Yang tepat adalah menjelaskan kekurangannya dan menunjukkan cara melengkapinya.",
      ],
    },
    {
      judul: "Pola jawaban yang bernilai rendah",
      isi: [],
      poin: [
        "Menyuruh warga kembali besok tanpa menjelaskan apa yang kurang.",
        "Mengalihkan ke petugas lain tanpa memastikan ia terlayani.",
        "Menyarankan meminta bantuan keluarga, padahal persoalannya dapat diselesaikan di tempat.",
        "Menjelaskan sekali lalu melanjutkan ke warga berikutnya ketika jelas belum dipahami.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Seorang lansia kesulitan membaca formulir dan antrean sedang panjang. Sikap Anda",
      opsi: [
        "Memintanya meminta bantuan keluarga",
        "Membantu membacakan dan mengisikan sesuai keterangannya, lalu memastikan ia memeriksanya",
        "Mempersilakan antre seperti yang lain",
        "Memintanya kembali pada jam sepi",
        "Mengisikan formulirnya dengan perkiraan agar cepat",
      ],
      bobot: [3, 5, 4, 2, 1],
      bahas: "Membantu membacakan menyelesaikan persoalan di tempat. Mengisi dengan perkiraan justru berisiko memalsukan keterangan.",
    },
    {
      soal: "Seorang warga dengan gangguan pendengaran datang dan Anda kesulitan berkomunikasi. Yang Anda lakukan",
      opsi: [
        "Berbicara dengan suara lebih keras",
        "Menuliskan pertanyaan dan jawabannya di kertas atau layar",
        "Meminta ia datang bersama pendamping",
        "Memberi isyarat seadanya",
        "Mengalihkan ke petugas lain",
      ],
      bobot: [2, 5, 3, 1, 4],
      bahas: "Menulis adalah cara paling cepat yang tersedia di meja mana pun. Berbicara lebih keras tidak menolong bagi gangguan pendengaran.",
    },
    {
      soal: "Berkas seorang ibu hamil kurang satu dokumen, dan ia terlihat lelah menunggu. Sikap Anda",
      opsi: [
        "Meluluskan berkasnya karena kasihan",
        "Menjelaskan kekurangannya, menunjukkan cara melengkapinya, dan menawarkan jalur prioritas saat ia kembali",
        "Memintanya kembali besok tanpa penjelasan",
        "Menyuruhnya melengkapi sekarang juga",
        "Menerima berkasnya lalu menyusulkan dokumen itu sendiri",
      ],
      bobot: [1, 5, 2, 4, 3],
      bahas: "Rasa iba tidak boleh mengubah syarat. Yang dapat disesuaikan adalah cara dan urutan melayaninya, bukan kelengkapan berkasnya.",
    },
  ],
  rujukan: ["Undang-undang tentang Pelayanan Publik dan kisi-kisi TKP butir pelayanan publik"],
};

export const TKP_TOLERANSI: SubMateri = {
  id: "TKP-TOLERANSI",
  bank: "TKP-SOS",
  slug: "toleransi-dan-keberagaman",
  judul: "Toleransi dan keberagaman",
  ringkas: "Bekerja dan melayani di lingkungan yang berbeda suku, agama, dan kebiasaan, tanpa kehilangan kesetaraan layanan.",
  menit: 11,
  bagian: [
    {
      judul: "Yang diuji pada aspek sosial budaya",
      isi: [
        "Aspek ini menilai kemampuan menyesuaikan diri dan bekerja sama dalam lingkungan yang beragam. Bukan soal seberapa banyak Anda tahu tentang budaya lain, melainkan apa yang Anda lakukan ketika perbedaan itu menimbulkan gesekan.",
      ],
    },
    {
      judul: "Tiga sikap yang bernilai tinggi",
      isi: [],
      poin: [
        "Mencari tahu sebelum menilai. Kebiasaan yang terlihat aneh biasanya punya alasan yang masuk akal di tempatnya.",
        "Menyesuaikan cara, bukan menyesuaikan prinsip. Anda dapat mengubah cara berbicara dan waktu bertamu, tetapi tidak mengubah kesetaraan layanan.",
        "Menengahi tanpa memihak. Ketika dua rekan berbeda pandangan karena latar belakang, bawa pembicaraan kembali ke tujuan pekerjaan.",
      ],
    },
    {
      judul: "Yang jelas bernilai rendah",
      isi: [],
      poin: [
        "Mendahulukan warga yang satu daerah, satu suku, atau satu agama dengan Anda.",
        "Ikut menertawakan lelucon yang menyinggung kelompok tertentu, meski hanya di dalam ruangan.",
        "Menghindari rekan yang berbeda latar belakang agar tidak timbul masalah.",
        "Menganggap kebiasaan daerah tempat Anda bertugas sebagai sesuatu yang perlu diluruskan.",
      ],
    },
    {
      judul: "Ditempatkan jauh dari daerah asal",
      isi: [
        "Hampir setiap ASN mengalaminya. Yang dinilai adalah langkah awal Anda, bukan perasaan Anda.",
      ],
      poin: [
        "Mengenali tokoh dan kebiasaan setempat lebih dahulu sebelum menjalankan program.",
        "Belajar beberapa kata dalam bahasa daerah setempat. Hal kecil ini sangat berpengaruh pada penerimaan.",
        "Tidak membandingkan terus-menerus dengan daerah asal, terutama di depan warga.",
        "Mengajak warga setempat terlibat, bukan sekadar memberitahukan keputusan.",
      ],
    },
    {
      judul: "Ketika perbedaan menghambat pekerjaan",
      isi: [
        "Ada kalanya kebiasaan setempat benar-benar berbenturan dengan aturan, misalnya persyaratan yang tidak dapat dipenuhi karena adat tertentu. Jalan yang dinilai paling baik adalah membicarakannya dengan tokoh setempat untuk mencari bentuk yang memenuhi aturan sekaligus dapat diterima, bukan memaksakan atau mengalah seluruhnya.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Rekan sekantor Anda sering bercanda dengan menyinggung logat daerah pegawai lain. Sikap Anda",
      opsi: [
        "Ikut tertawa agar suasana cair",
        "Menegurnya secara pribadi bahwa candaan itu menyinggung",
        "Diam saja karena bukan urusan Anda",
        "Melaporkannya langsung kepada atasan",
        "Membalas dengan candaan serupa",
      ],
      bobot: [2, 5, 3, 4, 1],
      bahas: "Teguran pribadi memberi kesempatan memperbaiki tanpa mempermalukan. Melapor baru tepat bila teguran diabaikan.",
    },
    {
      soal: "Anda ditempatkan di daerah yang adat dan bahasanya asing bagi Anda. Langkah pertama yang tepat adalah",
      opsi: [
        "Menjalankan program sesuai rencana dari pusat",
        "Menemui tokoh setempat dan mempelajari kebiasaan warga lebih dahulu",
        "Meminta pindah ke daerah yang lebih dikenal",
        "Bekerja seperti biasa dan menyesuaikan sambil berjalan",
        "Meminta rekan sedaerah menemani terus",
      ],
      bobot: [3, 5, 1, 4, 2],
      bahas: "Mengenali lebih dahulu membuat program lebih mungkin diterima dan menghemat waktu yang hilang karena salah pendekatan.",
    },
    {
      soal: "Seorang warga yang sedaerah dengan Anda meminta didahulukan karena merasa dekat. Sikap Anda",
      opsi: [
        "Mendahulukannya karena sudah saling kenal",
        "Menjelaskan dengan baik bahwa urutannya sama bagi semua warga",
        "Mendahulukannya diam-diam",
        "Mengabaikannya tanpa menjawab",
        "Memintanya bicara dengan petugas lain",
      ],
      bobot: [2, 5, 1, 3, 4],
      bahas: "Kesetaraan layanan tidak dapat ditawar oleh kedekatan. Menjelaskan dengan baik menjaga hubungan sekaligus aturan.",
    },
  ],
  rujukan: ["Kisi-kisi TKP butir sosial budaya"],
};

export const TKP_DIGITAL: SubMateri = {
  id: "TKP-DIGITAL",
  bank: "TKP-TIK",
  slug: "adaptasi-teknologi-dan-hoaks",
  judul: "Adaptasi teknologi dan menyaring informasi",
  ringkas: "Menghadapi sistem baru di kantor, menjaga data warga, dan tidak ikut menyebarkan kabar yang belum pasti.",
  menit: 12,
  bagian: [
    {
      judul: "Yang diuji pada aspek teknologi informasi",
      isi: [
        "Aspek ini bukan tentang seberapa mahir Anda memakai komputer. Yang dinilai adalah kemauan memakai teknologi untuk memperbaiki pekerjaan, dan kehati-hatian dalam memperlakukan informasi.",
      ],
    },
    {
      judul: "Ketika kantor mengganti sistem",
      isi: [
        "Pergantian sistem hampir selalu membuat pekerjaan terasa lebih lambat pada bulan pertama. Pola jawaban yang bernilai tinggi menerima kelambatan itu sebagai biaya belajar.",
      ],
      poin: [
        "Mempelajari sistem baru lebih dahulu, lalu mengusulkan perbaikan berdasarkan pemakaian nyata.",
        "Membantu rekan yang tertinggal, bukan mengerjakan bagian mereka.",
        "Mencatat kendala yang berulang dan menyampaikannya kepada pengelola sistem.",
        "Tidak kembali ke cara lama secara diam-diam, karena data menjadi terpecah di dua tempat.",
      ],
    },
    {
      judul: "Menjaga data warga",
      isi: [],
      poin: [
        "Tidak membagikan tangkapan layar berisi data warga, termasuk di grup pekerjaan.",
        "Tidak memakai akun bersama. Setiap tindakan di sistem harus dapat ditelusuri ke orangnya.",
        "Mengunci layar saat meninggalkan meja, sekalipun hanya sebentar.",
        "Tidak menyimpan berkas pekerjaan di perangkat pribadi tanpa izin.",
        "Memastikan permintaan data dari pihak lain disertai dasar dan surat resmi.",
      ],
    },
    {
      judul: "Menyaring kabar yang belum pasti",
      isi: [
        "ASN yang ikut menyebarkan kabar palsu merugikan dua kali: sebagai warga dan sebagai pegawai yang dianggap mewakili instansi.",
      ],
      poin: [
        "Periksa sumber aslinya, bukan unggahan yang meneruskannya.",
        "Perhatikan tanggal. Kabar lama yang diunggah ulang sering tampak seperti kejadian baru.",
        "Curigai pesan yang meminta diteruskan segera dan membangkitkan kemarahan.",
        "Bila menyangkut instansi Anda, teruskan ke bagian yang berwenang menjawab, jangan menjawab sendiri atas nama instansi.",
        "Bila terlanjur menyebarkan, ralat di tempat yang sama, jangan sekadar menghapus.",
      ],
    },
    {
      judul: "Pola jawaban yang bernilai rendah",
      isi: [],
      poin: [
        "Menolak sistem baru dengan alasan cara lama lebih cepat.",
        "Meminta rekan mengerjakan bagian Anda di sistem baru.",
        "Meneruskan pesan berantai dengan alasan sekadar berbagi.",
        "Membagikan data warga kepada pihak yang mengaku dari instansi lain tanpa surat resmi.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Kantor mengganti aplikasi kerja dan pekerjaan Anda menjadi lebih lambat. Sikap Anda",
      opsi: [
        "Kembali memakai cara lama untuk sementara",
        "Mempelajari aplikasinya sampai lancar dan mencatat kendala untuk disampaikan",
        "Meminta rekan yang sudah bisa mengerjakannya",
        "Mengeluh di grup kantor",
        "Memakainya hanya untuk pekerjaan yang mudah",
      ],
      bobot: [2, 5, 3, 1, 4],
      bahas: "Kelambatan di awal adalah hal yang wajar. Kembali ke cara lama membuat data terpecah di dua tempat.",
    },
    {
      soal: "Seseorang mengaku dari instansi lain meminta data warga lewat telepon. Yang Anda lakukan",
      opsi: [
        "Memberikan data yang diminta",
        "Meminta permohonan resmi tertulis beserta dasar hukumnya",
        "Memberikan sebagian saja",
        "Menolak tanpa penjelasan",
        "Meneruskan permintaannya kepada atasan",
      ],
      bobot: [1, 5, 2, 3, 4],
      bahas: "Permintaan lisan tidak dapat ditelusuri. Permohonan resmi melindungi warga sekaligus Anda sendiri.",
    },
    {
      soal: "Anda menerima pesan berantai yang menyudutkan instansi tempat Anda bekerja. Sikap Anda",
      opsi: [
        "Meneruskannya ke rekan kerja agar waspada",
        "Memeriksa sumbernya dan meneruskannya ke bagian yang berwenang menjawab",
        "Membalas pesan itu atas nama instansi",
        "Menghapusnya dan tidak melakukan apa-apa",
        "Membantahnya di media sosial pribadi",
      ],
      bobot: [2, 5, 3, 4, 1],
      bahas: "Menjawab atas nama instansi bukan kewenangan perorangan. Membiarkannya juga melewatkan kesempatan menanganinya lebih awal.",
    },
  ],
  rujukan: ["Kisi-kisi TKP butir teknologi informasi dan komunikasi"],
};

export const TKP_PROVOKASI: SubMateri = {
  id: "TKP-PROVOKASI",
  bank: "TKP-RAD",
  slug: "menghadapi-ujaran-dan-provokasi",
  judul: "Menghadapi ujaran kebencian dan provokasi",
  ringkas: "Apa yang dilakukan ketika pembicaraan di kantor, di grup, atau di tengah warga mulai memecah belah.",
  menit: 11,
  bagian: [
    {
      judul: "Beda sikap keras dan paham radikal",
      isi: [
        "Tidak semua pendapat keras adalah radikalisme. Yang menjadi tanda bahaya adalah ketika pendapat itu mulai membenarkan kekerasan, menolak kesepakatan berbangsa, atau memisahkan orang menjadi dua kubu yang salah satunya harus dilawan.",
        "Membedakan keduanya penting, karena menuduh terlalu cepat justru mendorong orang semakin menutup diri.",
      ],
    },
    {
      judul: "Tanda yang perlu diperhatikan",
      isi: [],
      poin: [
        "Menolak dasar negara dan bentuk negara sebagai kesepakatan bersama.",
        "Menganggap kelompok lain sebagai musuh yang sah untuk dirugikan.",
        "Membenarkan kekerasan sebagai cara menyelesaikan perbedaan.",
        "Menarik diri dari kegiatan bersama dan mengajak orang lain ikut menjauh.",
        "Menyebarkan rekaman atau tulisan yang memanaskan keadaan tanpa memeriksa kebenarannya.",
      ],
    },
    {
      judul: "Langkah yang dinilai paling baik",
      isi: [
        "Urutannya hampir selalu sama: dekati, ajak bicara, libatkan, dan baru laporkan bila sudah menyangkut tindakan.",
      ],
      poin: [
        "Tetap berhubungan baik dengan orangnya. Menjauhi justru mempercepat ia mencari kelompok lain.",
        "Mengajak bicara secara pribadi, bertanya lebih banyak daripada membantah.",
        "Melibatkannya dalam kegiatan bersama agar hubungannya dengan rekan tidak putus.",
        "Melaporkan melalui jalur resmi bila sudah ada ajakan atau rencana tindakan, bukan sekadar perbedaan pendapat.",
      ],
    },
    {
      judul: "Di grup percakapan dan media sosial",
      isi: [],
      poin: [
        "Jangan membalas provokasi dengan provokasi. Perdebatan di grup hampir tidak pernah mengubah pendapat siapa pun.",
        "Sampaikan keterangan yang benar satu kali dengan sumbernya, lalu hentikan.",
        "Jangan meneruskan rekaman yang memanaskan keadaan, meski disertai catatan jangan percaya ini.",
        "Sebagai ASN, unggahan pribadi tetap dibaca sebagai sikap pegawai negeri. Jejaknya tidak hilang setelah dihapus.",
      ],
    },
    {
      judul: "Pola jawaban yang bernilai rendah",
      isi: [],
      poin: [
        "Langsung melaporkan rekan hanya karena pendapatnya berbeda.",
        "Membiarkan karena merasa bukan urusan Anda.",
        "Mendebatnya di depan banyak orang sampai ia terpojok.",
        "Memutus hubungan dan mengajak rekan lain ikut menjauhinya.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Seorang rekan mulai sering menyatakan bahwa dasar negara perlu diganti, tetapi belum mengajak siapa pun bertindak. Sikap Anda",
      opsi: [
        "Melaporkannya ke atasan hari itu juga",
        "Mengajaknya bicara secara pribadi dan tetap melibatkannya dalam kegiatan tim",
        "Menjauhinya agar tidak terpengaruh",
        "Mendebatnya di depan rekan lain",
        "Membiarkannya karena itu pendapat pribadi",
      ],
      bobot: [4, 5, 1, 2, 3],
      bahas: "Selama belum ada ajakan bertindak, pendekatan pribadi lebih berpeluang berhasil. Menjauhi justru mendorongnya mencari kelompok lain.",
    },
    {
      soal: "Di grup kantor beredar rekaman yang memanaskan hubungan antarkelompok. Yang Anda lakukan",
      opsi: [
        "Meneruskannya disertai catatan agar berhati-hati",
        "Tidak meneruskannya dan menyampaikan keterangan yang benar satu kali dengan sumbernya",
        "Membalas dengan rekaman tandingan",
        "Keluar dari grup",
        "Mendiamkannya",
      ],
      bobot: [2, 5, 1, 3, 4],
      bahas: "Meneruskan dengan catatan tetap memperluas sebarannya. Menyampaikan keterangan yang benar sekali saja sudah cukup.",
    },
    {
      soal: "Seorang rekan mengajak Anda mengikuti pertemuan kelompok yang membenarkan kekerasan terhadap kelompok lain. Sikap Anda",
      opsi: [
        "Ikut sekali untuk mengetahui isinya",
        "Menolak, menjelaskan alasannya, dan melaporkan melalui jalur resmi",
        "Menolak tanpa menjelaskan",
        "Menolak dan menasihatinya saja",
        "Mengabaikan ajakan itu",
      ],
      bobot: [1, 5, 2, 4, 3],
      bahas: "Ajakan untuk ikut sudah melewati batas perbedaan pendapat. Pada tahap ini pelaporan resmi menjadi langkah yang tepat.",
    },
  ],
  rujukan: ["Kisi-kisi TKP butir anti-radikalisme"],
};
