import type { Bagian, Contoh } from "./types.ts";

export const BAGIAN_TKP: Record<string, Bagian[]> = {
  "TKP-PEL": [
    {
      judul: "Enam asas yang dipakai menilai jawaban",
      isi: [
        "Soal pelayanan publik hampir selalu dapat dijawab dengan menanyakan asas mana yang sedang diuji. Pilihan yang melanggar salah satu asas berikut tidak pernah menjadi jawaban bernilai lima, sebagus apa pun bunyinya.",
      ],
      poin: [
        "Kepentingan umum: kepentingan pribadi, golongan, atau kedekatan tidak boleh didahulukan.",
        "Kepastian hukum: syarat, waktu, dan biaya jelas dan tidak berubah-ubah di meja petugas.",
        "Kesamaan hak: tidak membedakan suku, agama, golongan, kedudukan, maupun penampilan.",
        "Keterbukaan: warga berhak tahu sedang berada di tahap mana berkasnya.",
        "Akuntabilitas: setiap tindakan dapat dipertanggungjawabkan dan tercatat.",
        "Fasilitas bagi kelompok rentan: pelayanan disesuaikan caranya, bukan disamakan bentuknya.",
      ],
    },
    {
      judul: "Urutan yang hampir selalu menang",
      isi: [
        "Dalam ratusan soal pelayanan, jawaban bernilai tertinggi mengikuti pola yang sama. Hafalkan urutannya, bukan kalimatnya, karena kalimatnya selalu berganti.",
      ],
      poin: [
        "Selesaikan di tempat bila masih bisa, jangan menyuruh kembali.",
        "Bila tidak bisa, jelaskan sebabnya beserta langkah yang harus ditempuh warga.",
        "Sebutkan perkiraan waktu dan cara menanyakan perkembangannya.",
        "Bila di luar kewenangan Anda, antarkan ke tempat yang tepat, jangan sekadar menunjuk arah.",
        "Catat dan laporkan bila masalahnya berulang, karena yang perlu diperbaiki adalah sistemnya.",
      ],
    },
    {
      judul: "Pola jawaban yang bernilai rendah",
      isi: [
        "Empat bentuk jawaban berikut terlihat tertib tetapi hampir selalu bernilai satu atau dua. Mengenalinya menghemat waktu karena dapat langsung disisihkan.",
      ],
      poin: [
        "Menyuruh warga kembali besok tanpa menjelaskan apa yang kurang.",
        "Mengalihkan ke petugas atau bagian lain tanpa memastikan ia terlayani.",
        "Menegakkan aturan tanpa menawarkan jalan memenuhinya.",
        "Melanggar aturan karena merasa iba, termasuk meluluskan berkas yang tidak lengkap.",
      ],
    },
    {
      judul: "Kalau Anda sendiri yang salah",
      isi: [
        "Sebagian soal menempatkan kesalahan pada Anda atau pada kantor. Pola jawabannya berbeda dan sering salah dijawab karena peserta berusaha membela diri.",
        "Yang dinilai tinggi selalu memuat tiga hal sekaligus: mengakui, memperbaiki, dan mengabari warga sebelum ia menanyakan. Menunjuk unit lain sebagai penyebab menurunkan nilai, karena bagi warga kantor itu satu.",
      ],
    },
  ],

  "TKP-JEJ": [
    {
      judul: "Apa yang sebenarnya diukur",
      isi: [
        "Aspek jejaring kerja bukan tentang seberapa banyak kenalan Anda. Yang diukur adalah kemampuan membuat pekerjaan selesai lewat orang lain, tanpa memerintah dan tanpa bergantung sepenuhnya.",
        "Karena itu kasusnya hampir selalu berbentuk hambatan antarunit: data yang tidak dikirim, kesepakatan yang tidak ditepati, atau rapat yang tidak menghasilkan keputusan.",
      ],
      poin: [
        "Kemampuan membuka pembicaraan lebih dahulu, bukan menunggu dihubungi.",
        "Kemampuan menyepakati cara kerja dan tenggat, bukan sekadar menyampaikan permintaan.",
        "Kemampuan menjaga hubungan ketika terjadi perselisihan.",
        "Kemampuan menyatakan batas kewenangan sendiri secara jujur.",
      ],
    },
    {
      judul: "Empat langkah ketika kerja sama macet",
      isi: [],
      poin: [
        "Hubungi penanggung jawabnya langsung, bukan mengirim pengingat berulang ke saluran yang tidak dibaca.",
        "Tanyakan hambatannya lebih dahulu sebelum menyampaikan keberatan. Kelambatan sering berasal dari sebab yang dapat diatasi bersama.",
        "Sepakati tenggat baru yang jelas, dan catat kesepakatannya secara tertulis.",
        "Naikkan ke atasan hanya setelah dua langkah di atas gagal, dan sampaikan sebagai masalah pekerjaan, bukan sebagai pengaduan tentang orang.",
      ],
    },
    {
      judul: "Yang menurunkan nilai pada aspek ini",
      isi: [],
      poin: [
        "Mengerjakan sendiri bagian unit lain agar cepat selesai. Pekerjaan memang selesai, tetapi masalahnya terulang bulan depan.",
        "Melaporkan ke atasan sebagai langkah pertama.",
        "Menunggu tanpa menanyakan apa pun.",
        "Membalas sikap tidak kooperatif dengan sikap yang sama.",
        "Menyanggupi hal yang berada di luar kewenangan Anda.",
      ],
    },
    {
      judul: "Rapat dan forum",
      isi: [
        "Sebagian soal berlangsung di ruang rapat. Yang dinilai bukan seberapa banyak Anda berbicara, melainkan apakah pembicaraan Anda membuat keputusan lebih dekat.",
      ],
      poin: [
        "Menyampaikan pertimbangan pelaksanaan sebelum keputusan ditutup, bukan sesudahnya.",
        "Mengusulkan agenda tertulis dan catatan keputusan bila rapat selalu berlarut.",
        "Menanyakan alasan ketika usul ditolak, agar usul berikutnya lebih tepat.",
        "Menyebutkan kontribusi unit lain ketika hasilnya dipuji.",
      ],
    },
  ],

  "TKP-SOS": [
    {
      judul: "Menyesuaikan cara, bukan prinsip",
      isi: [
        "Inti aspek sosial budaya adalah satu kalimat: Anda boleh menyesuaikan cara, tetapi tidak boleh menyesuaikan kesetaraan layanan.",
        "Cara berbicara, waktu bertamu, bahasa yang dipakai, dan urutan basa-basi boleh mengikuti kebiasaan setempat. Yang tidak boleh berubah adalah siapa yang dilayani lebih dahulu dan syarat apa yang berlaku.",
      ],
      poin: [
        "Boleh disesuaikan: bahasa, cara menyapa, waktu kegiatan, bentuk penjelasan.",
        "Tidak boleh disesuaikan: urutan antrean, syarat berkas, besaran biaya, dan perlakuan terhadap kelompok tertentu.",
      ],
    },
    {
      judul: "Langkah pertama di lingkungan baru",
      isi: [
        "Hampir setiap ASN mengalami penempatan di daerah yang asing baginya. Soal menguji langkah awal, bukan perasaan.",
      ],
      poin: [
        "Menemui tokoh setempat sebelum menjalankan program, bukan sesudah program ditolak.",
        "Mempelajari beberapa kata sapaan dan istilah layanan dalam bahasa setempat.",
        "Mengamati kebiasaan sebelum menilai, karena yang terlihat aneh biasanya punya alasan.",
        "Melibatkan warga setempat dalam pelaksanaan, bukan sekadar memberitahukan keputusan.",
        "Tidak membandingkan terus-menerus dengan daerah asal, terutama di depan warga.",
      ],
    },
    {
      judul: "Gesekan di dalam kantor",
      isi: [
        "Perbedaan latar belakang jarang menimbulkan perselisihan secara langsung. Yang menimbulkannya adalah kebiasaan kecil yang dibiarkan, seperti candaan tentang logat atau pengelompokan dalam pembagian tugas.",
        "Jawaban bernilai tinggi menghentikan kebiasaan itu saat terjadi dan secara pribadi, bukan setelah berlarut dan bukan di depan banyak orang.",
      ],
      poin: [
        "Menegur yang memulai, secara pribadi, pada kesempatan terdekat.",
        "Mengusulkan pembagian tugas berdasarkan kemampuan ketika pengelompokan mulai terbentuk.",
        "Mengajak pegawai yang tersisih ikut dalam kegiatan bersama.",
        "Melaporkan hanya bila teguran diabaikan atau kejadiannya berulang.",
      ],
    },
    {
      judul: "Kepekaan terhadap keadaan orang lain",
      isi: [
        "Sebagian soal tidak menyebut perbedaan budaya sama sekali, melainkan menguji apakah Anda menangkap keadaan rekan atau warga sebelum diberi tahu.",
        "Tandanya biasanya kecil: rekan yang mendadak pendiam, warga yang berulang kali menanyakan hal yang sama, atau pegawai yang selalu menolak diajak makan bersama. Jawaban yang menanyakan kabarnya secara pribadi hampir selalu menang dari jawaban yang melaporkan atau membiarkan.",
      ],
    },
  ],

  "TKP-TIK": [
    {
      judul: "Yang diuji bukan kemahiran teknis",
      isi: [
        "Aspek ini sering disalahpahami sebagai ujian kemampuan komputer. Yang dinilai sebenarnya adalah dua hal: kemauan memakai teknologi untuk memperbaiki pekerjaan, dan kehati-hatian dalam memperlakukan informasi.",
        "Karena itu peserta yang tidak mahir komputer tetap dapat memperoleh nilai penuh, asalkan jawabannya menunjukkan kemauan belajar dan kehati-hatian menjaga data.",
      ],
    },
    {
      judul: "Ketika sistem berganti",
      isi: [
        "Pergantian sistem hampir selalu membuat pekerjaan terasa lebih lambat pada bulan pertama. Jawaban bernilai tinggi menerima kelambatan itu sebagai biaya belajar, bukan sebagai alasan kembali ke cara lama.",
      ],
      poin: [
        "Mempelajari sistem baru sampai lancar, lalu mengusulkan perbaikan berdasarkan pemakaian nyata.",
        "Membantu rekan yang tertinggal belajar, bukan mengerjakan bagian mereka.",
        "Mencatat kendala yang berulang dan menyampaikannya kepada pengelola sistem.",
        "Tidak memakai dua cara sekaligus, karena data menjadi terpecah di dua tempat.",
      ],
    },
    {
      judul: "Delapan kebiasaan menjaga data",
      isi: [
        "Kebocoran data di instansi jarang berasal dari peretasan canggih. Hampir semuanya berasal dari kebiasaan kecil yang dianggap sepele.",
      ],
      poin: [
        "Tidak membagikan tangkapan layar berisi data warga, termasuk di grup pekerjaan.",
        "Tidak memakai akun bersama, agar setiap tindakan dapat ditelusuri ke orangnya.",
        "Mengunci layar saat meninggalkan meja, sekalipun sebentar.",
        "Tidak meninggalkan dokumen di mesin pencetak bersama.",
        "Tidak menyimpan berkas pekerjaan di perangkat pribadi tanpa izin.",
        "Memastikan permintaan data dari pihak lain disertai surat resmi dan dasar hukumnya.",
        "Membatasi akses berkas bersama hanya untuk yang memerlukannya, bukan untuk siapa pun yang memiliki tautan.",
        "Tidak memberikan kata sandi atau kode sekali pakai kepada siapa pun, termasuk yang mengaku petugas teknis.",
      ],
    },
    {
      judul: "Menyaring kabar",
      isi: [
        "ASN yang ikut menyebarkan kabar palsu merugikan dua kali, sebagai warga dan sebagai pegawai yang dianggap mewakili instansi.",
      ],
      poin: [
        "Periksa sumber aslinya, bukan unggahan yang meneruskannya.",
        "Perhatikan tanggalnya. Kabar lama yang diunggah ulang sering tampak seperti kejadian baru.",
        "Curigai pesan yang meminta diteruskan segera dan membangkitkan kemarahan.",
        "Bila menyangkut instansi Anda, teruskan ke bagian yang berwenang menjawab, jangan menjawab sendiri atas nama instansi.",
        "Meneruskan dengan catatan jangan percaya ini tetap memperluas sebarannya.",
      ],
    },
  ],

  "TKP-PRO": [
    {
      judul: "Tiga hal yang diukur",
      isi: [
        "Aspek profesionalisme adalah yang paling banyak soalnya pada tryout, karena mencakup hampir seluruh kejadian di tempat kerja. Meski begitu, yang diukur hanya tiga hal.",
      ],
      poin: [
        "Tanggung jawab atas hasil kerja sendiri, termasuk kesalahannya.",
        "Kemauan mengembangkan kemampuan tanpa menunggu diperintah.",
        "Kemampuan menyelesaikan masalah tanpa melempar tanggung jawab kepada orang lain atau keadaan.",
      ],
    },
    {
      judul: "Pola jawaban terbaik",
      isi: [
        "Hampir seluruh jawaban bernilai lima pada aspek ini memuat dua unsur sekaligus: tindakan yang menyelesaikan masalah, dan pemberitahuan kepada pihak yang perlu tahu.",
        "Jawaban yang hanya memuat satu unsur biasanya bernilai tiga atau empat. Jawaban yang menunda, menunggu ditanya, atau menyalahkan keadaan hampir selalu bernilai satu.",
      ],
      poin: [
        "Menyelesaikan sendiri lalu diam: bernilai sedang, karena orang lain tidak tahu.",
        "Melapor tanpa menyelesaikan: bernilai sedang, karena masalahnya belum berkurang.",
        "Menyelesaikan sambil mengabari: bernilai tertinggi.",
        "Menunggu sampai ada yang menanyakan: hampir selalu bernilai terendah.",
      ],
    },
    {
      judul: "Ketika beban melebihi kemampuan",
      isi: [
        "Soal sering menempatkan Anda pada keadaan yang memang tidak mungkin diselesaikan seorang diri. Yang diuji adalah apakah Anda menyadarinya dan membicarakannya, bukan apakah Anda sanggup memaksakan diri.",
      ],
      poin: [
        "Menyanggupi tenggat yang tidak mungkin lalu terlambat selalu bernilai lebih rendah daripada menyampaikan perkiraan yang jujur sejak awal.",
        "Mengerjakan dua pekerjaan setengah-setengah bernilai lebih rendah daripada meminta atasan menetapkan urutannya.",
        "Kesalahan yang mulai berulang adalah tanda beban melewati batas, dan itu perlu dibicarakan sebelum akibatnya besar.",
      ],
    },
    {
      judul: "Pengembangan diri",
      isi: [
        "Satu kelompok soal menguji apakah Anda menunggu kantor atau bergerak sendiri. Jawaban yang menunggu pelatihan kantor hampir selalu kalah dari jawaban yang belajar lebih dahulu lalu mengajukan pelatihan.",
      ],
      poin: [
        "Mempelajari acuan dan bertanya kepada yang berpengalaman ketika menerima tugas baru.",
        "Meluangkan waktu belajar sendiri ketika menyadari kemampuan tertinggal.",
        "Menerima tugas yang melampaui kemampuan sekarang sambil meminta pendampingan.",
        "Menanggapi kritik dengan memeriksa pekerjaannya lebih dahulu, bukan dengan membela diri.",
      ],
    },
  ],

  "TKP-RAD": [
    {
      judul: "Membedakan pendapat keras dari paham radikal",
      isi: [
        "Tidak semua pendapat keras adalah radikalisme. Menuduh terlalu cepat justru mendorong orang semakin menutup diri dan mencari kelompok yang menerimanya.",
        "Yang menjadi tanda bahaya adalah ketika pendapat mulai membenarkan kekerasan, menolak kesepakatan berbangsa, atau membagi orang menjadi dua kubu yang salah satunya harus dilawan.",
      ],
      poin: [
        "Perbedaan pendapat: menolak kebijakan, mengkritik pejabat, tidak setuju dengan cara kerja.",
        "Tanda bahaya: menolak dasar dan bentuk negara, membenarkan kekerasan, menganggap kelompok lain sah untuk dirugikan.",
        "Tanda yang sering mendahului: menarik diri dari kegiatan bersama dan mengajak orang lain ikut menjauh.",
      ],
    },
    {
      judul: "Urutan yang hampir selalu benar",
      isi: [
        "Pada aspek ini, urutan langkahnya tetap dan jarang berubah antarsoal. Yang membedakan hanyalah sejauh mana keadaan sudah berkembang.",
      ],
      poin: [
        "Tetap berhubungan baik. Menjauhi mempercepat ia mencari kelompok lain.",
        "Ajak bicara secara pribadi, bertanya lebih banyak daripada membantah.",
        "Libatkan dalam kegiatan bersama agar hubungannya dengan rekan tidak putus.",
        "Laporkan lewat jalur resmi bila sudah ada ajakan atau rencana tindakan, bukan sekadar perbedaan pendapat.",
        "Pada tahap ajakan bertindak, pelaporan menjadi langkah yang tepat dan tidak perlu didahului teguran berulang.",
      ],
    },
    {
      judul: "Netralitas sebagai bagian aspek ini",
      isi: [
        "Soal anti-radikalisme sering bersinggungan dengan netralitas ASN, karena keduanya menyangkut keberpihakan yang merusak kesetaraan layanan.",
      ],
      poin: [
        "Menjadi anggota atau pengurus partai politik termasuk pelanggaran berat.",
        "Mengajak memilih calon tertentu, termasuk lewat media sosial pribadi, melanggar netralitas.",
        "Perintah atasan tidak menghapus kewajiban netral.",
        "Menjadi pembicara pada kegiatan yang berafiliasi dengan partai sudah dibaca sebagai keberpihakan, meski isinya teknis.",
        "Unggahan pribadi ASN tetap dibaca sebagai sikap pegawai negeri, dan jejaknya tidak hilang setelah dihapus.",
      ],
    },
    {
      judul: "Di ruang percakapan",
      isi: [
        "Sebagian besar kejadian sekarang berlangsung di grup percakapan, bukan di tempat kerja. Pola jawabannya berbeda dari pertemuan langsung.",
      ],
      poin: [
        "Jangan membalas provokasi dengan provokasi. Perdebatan di grup hampir tidak pernah mengubah pendapat siapa pun.",
        "Sampaikan keterangan yang benar satu kali dengan sumbernya, lalu hentikan.",
        "Jangan meneruskan rekaman yang memanaskan keadaan.",
        "Keluar dari grup adalah pilihan yang sah, tetapi menyampaikan keberatan lebih dahulu bernilai lebih tinggi.",
      ],
    },
  ],

  "TKP-KARAKTER": [
    {
      judul: "Kenali dua pilihan jebakan",
      isi: [
        "Setiap soal TKP memuat satu pilihan bernilai lima dan satu pilihan bernilai satu. Tiga sisanya berada di antaranya, dan di situlah nilai paling banyak hilang.",
        "Dua jebakan yang paling sering memakan korban adalah pilihan yang terdengar paling sopan dan pilihan yang terdengar paling tegas. Keduanya sering bernilai menengah karena tidak menyelesaikan masalahnya.",
      ],
      poin: [
        "Pilihan paling sopan: meminta maaf, menyatakan turut prihatin, menyerahkan kepada atasan. Terdengar baik, tetapi keadaannya tidak berubah.",
        "Pilihan paling tegas: menolak, menegur di depan umum, melaporkan segera. Benar menurut aturan, tetapi melewatkan langkah yang lebih berpeluang berhasil.",
        "Pilihan bernilai lima hampir selalu berada di antara keduanya: bertindak, lalu memberi tahu.",
      ],
    },
    {
      judul: "Menimbang antarpilihan",
      isi: [
        "Ketika dua pilihan terasa sama baiknya, empat pertanyaan berikut hampir selalu memisahkannya.",
      ],
      poin: [
        "Mana yang menyelesaikan masalahnya, bukan sekadar meredakan suasana?",
        "Mana yang tetap berada dalam kewenangan Anda?",
        "Mana yang membuat pihak yang perlu tahu menjadi tahu?",
        "Mana yang mencegah hal yang sama terulang, bukan hanya menyelesaikan kejadian ini?",
      ],
    },
    {
      judul: "Menjawab jujur atau menjawab ideal",
      isi: [
        "Pertanyaan ini sering muncul ketika berlatih. Jawabannya: jawablah yang paling ideal menurut nilai ASN, bukan yang paling mirip dengan kebiasaan Anda sekarang.",
        "TKP tidak mengukur apa yang biasa Anda lakukan, melainkan apakah Anda mengenali sikap yang diharapkan. Karena tidak ada jawaban salah, menjawab ideal tidak menimbulkan risiko apa pun, dan justru itulah yang diukur.",
      ],
    },
    {
      judul: "Mengelola waktu di subtes TKP",
      isi: [
        "TKP berisi 45 soal, paling banyak di antara ketiga subtes, dan soalnya panjang. Peserta yang kehabisan waktu hampir selalu kehabisan di sini.",
      ],
      poin: [
        "Jangan membaca seluruh pilihan dua kali. Baca sekali, tandai yang jelas bernilai rendah, lalu pilih di antara sisanya.",
        "Jangan membandingkan dengan soal sebelumnya. Tiap soal dinilai sendiri.",
        "Jangan mengosongkan satu soal pun, karena nilai terendahnya tetap satu, bukan nol.",
        "Targetkan dua puluh detik per soal, sehingga 45 soal selesai dalam lima belas menit.",
      ],
    },
  ],
};

export const BAGIAN_PSI: Record<string, Bagian[]> = {
  "PSI-UMUM": [
    {
      judul: "Dua kelompok besar psikotes",
      isi: [
        "Semua alat tes yang dipakai instansi dapat dibagi menjadi dua kelompok, dan cara menghadapinya berlawanan. Mencampuradukkan keduanya adalah kesalahan yang paling sering terjadi.",
      ],
      poin: [
        "Tes kemampuan: deret, analogi, pengelompokan, ketelitian, penalaran ruang. Ada jawaban benar dan salah, dan nilainya dapat dinaikkan dengan berlatih.",
        "Tes kepribadian dan kerja: Kraepelin, Pauli, Wartegg, menggambar, pernyataan diri. Tidak ada jawaban benar, dan yang dibaca adalah pola serta ketetapan.",
        "Pada kelompok pertama, berlatih menaikkan nilai. Pada kelompok kedua, berlatih hanya mengurangi kegugupan.",
      ],
    },
    {
      judul: "Tujuh bentuk soal yang paling sering muncul",
      isi: [],
      poin: [
        "Deret angka: pola tambah, kali, selisih bertingkat, atau selang-seling.",
        "Deret huruf: lompatan tetap, lompatan bertambah, atau kelompok berpasangan.",
        "Analogi kata: hubungan antara dua kata diterapkan pada pasangan lain.",
        "Pengelompokan: cari satu yang tidak termasuk kelompok.",
        "Ketelitian: membandingkan dua deret angka atau huruf yang hampir sama.",
        "Penalaran ruang: putaran, pencerminan, jaring-jaring, dan potongan bangun.",
        "Aritmatika cepat: penjumlahan berpasangan yang dikerjakan di bawah tekanan waktu.",
      ],
    },
    {
      judul: "Cara berlatih yang benar-benar menaikkan nilai",
      isi: [
        "Mengerjakan banyak soal tanpa batas waktu hampir tidak menaikkan nilai psikotes, karena yang diuji justru ketahanan di bawah tekanan waktu.",
      ],
      poin: [
        "Selalu pakai pengatur waktu, bahkan saat berlatih sendiri.",
        "Ulangi soal yang pernah salah, bukan soal yang sudah benar.",
        "Untuk tes hitung cepat, latih penjumlahan dua angka sampai otomatis, bukan menghafal hasil.",
        "Berlatih dalam sesi pendek yang sering lebih berguna daripada satu sesi panjang.",
        "Untuk tes ketelitian, latih memeriksa dari belakang ke depan, karena mata lebih mudah tertipu dari depan.",
      ],
    },
    {
      judul: "Yang tidak perlu dikhawatirkan",
      isi: [
        "Banyak kecemasan menjelang psikotes berasal dari anggapan yang keliru. Empat hal berikut sering dikhawatirkan padahal tidak berpengaruh.",
      ],
      poin: [
        "Tidak menyelesaikan seluruh soal pada tes kecepatan adalah hal yang biasa. Alat tes memang dirancang agar hampir tidak ada yang selesai.",
        "Gambar yang jelek pada tes menggambar tidak menurunkan nilai. Yang dibaca adalah kelengkapan dan ketegasan garis, bukan keindahannya.",
        "Satu nomor yang terlewat pada tes instruksi lisan tidak menggugurkan, asalkan Anda tidak ikut mundur pada nomor berikutnya.",
        "Tidak ada jawaban kepribadian yang membuat Anda langsung gugur, kecuali jawaban yang jelas bertentangan satu sama lain.",
      ],
    },
  ],
  "PSI-KEPRIBADIAN": [
    {
      judul: "Mengapa menjawab ideal lebih aman daripada mengarang",
      isi: [
        "Alat ukur kepribadian memuat butir pembanding: pernyataan yang isinya serupa tetapi dibuat berbeda dan tersebar jauh satu sama lain. Bila jawaban Anda pada keduanya bertentangan, pemeriksaan akan menandainya.",
        "Karena itu menjawab dengan menebak apa yang dicari penguji justru berisiko, sebab sulit mengingat jawaban yang dibuat-buat di puluhan nomor sebelumnya. Yang aman adalah menjawab ajek dan sesuai sikap yang Anda yakini benar.",
      ],
      poin: [
        "Hindari memilih nilai tengah pada semua nomor. Pola itu terbaca sebagai menghindari pilihan.",
        "Hindari memilih nilai paling ujung pada semua nomor. Pola itu terbaca sebagai berlebihan.",
        "Hati-hati pada pernyataan ganda, misalnya saya teliti dan cepat. Jawablah sesuai bagian yang paling menonjol.",
        "Jangan terlalu lama memikirkan satu pernyataan. Jawaban pertama biasanya lebih ajek.",
      ],
    },
    {
      judul: "Sifat yang biasanya dicari",
      isi: [
        "Instansi berbeda mencari sifat berbeda, tetapi beberapa hal hampir selalu dinilai baik karena berhubungan langsung dengan tugas pelayanan.",
      ],
      poin: [
        "Ketelitian dan ketaatan pada prosedur.",
        "Ketahanan terhadap tekanan dan pekerjaan berulang.",
        "Kemauan bekerja sama dan menerima masukan.",
        "Kejujuran, termasuk mengakui kesalahan sendiri.",
        "Kemauan belajar hal baru tanpa menunggu diperintah.",
      ],
    },
  ],
  "PSI-ARMYALPHA": [
    {
      judul: "Mengapa tes ini terasa sulit padahal soalnya mudah",
      isi: [
        "Soal Army Alpha sebenarnya sederhana. Yang membuatnya sulit adalah instruksinya dibacakan satu kali, cepat, dan memuat dua sampai tiga perintah sekaligus dalam satu kalimat.",
        "Kegagalan hampir selalu berasal dari satu hal: peserta masih memikirkan nomor yang terlewat ketika nomor berikutnya dibacakan. Satu nomor yang hilang berubah menjadi lima.",
      ],
      poin: [
        "Dengarkan sampai kalimat selesai sebelum menggerakkan pena. Perintah terakhir sering mengubah seluruh maksudnya.",
        "Tandai kata kerjanya: coret, lingkari, hubungkan, beri angka, beri tanda silang.",
        "Perhatikan kata kecil yang membalik perintah: kecuali, kecuali bila, selain, jangan.",
        "Bila satu nomor terlewat, relakan dan pusatkan perhatian pada nomor berikutnya.",
      ],
    },
    {
      judul: "Bentuk perintah yang sering dipakai",
      isi: [],
      poin: [
        "Coret huruf ketiga dari kiri pada deretan huruf.",
        "Beri tanda silang pada gambar yang paling besar, kecuali bila gambar itu berbentuk lingkaran.",
        "Hubungkan angka ganjil dengan huruf vokal.",
        "Tulis angka 5 di kotak paling kanan, lalu lingkari kotak di sebelah kirinya.",
        "Beri nomor urut pada gambar dari yang terkecil, dimulai dari kanan.",
      ],
    },
  ],
};

export const CONTOH_TKP: Record<string, Contoh[]> = {
  "TKP-PEL": [
    {
      soal: "Seorang warga datang mengurus berkas dan ternyata salah satu syaratnya baru berubah pekan lalu. Sikap Anda",
      opsi: [
        "Menolak berkasnya karena tidak sesuai syarat",
        "Menjelaskan perubahannya, menunjukkan dasar aturannya, dan merinci apa yang perlu dilengkapi",
        "Menyuruhnya membaca pengumuman di papan",
        "Menerima berkasnya dan menyusulkan kekurangannya",
        "Menyarankan ia menghubungi kantor lewat telepon",
      ],
      bobot: [2, 5, 1, 4, 3],
      bahas: "Perubahan syarat adalah hal yang tidak diketahui warga. Menjelaskan dasar beserta rinciannya mencegah ia bolak-balik.",
    },
    {
      soal: "Anda tidak mengetahui jawaban atas pertanyaan warga. Sikap Anda",
      opsi: [
        "Menjawab dengan perkiraan agar warga tidak menunggu",
        "Mengatakan akan memastikan dahulu, lalu memberi jawaban yang pasti",
        "Menyuruhnya bertanya ke bagian lain",
        "Mengatakan tidak tahu lalu melanjutkan pekerjaan",
        "Mencarikan jawabannya saat itu juga bila memungkinkan",
      ],
      bobot: [1, 5, 2, 3, 4],
      bahas: "Jawaban perkiraan yang keliru merugikan warga lebih jauh daripada menunda sebentar untuk memastikan.",
    },
  ],
  "TKP-JEJ": [
    {
      soal: "Unit lain berulang kali terlambat mengirim data yang Anda perlukan. Langkah pertama Anda",
      opsi: [
        "Mengerjakan bagian mereka sendiri",
        "Menemui penanggung jawabnya untuk menanyakan hambatannya dan menyepakati tenggat",
        "Mengirim pengingat berkali-kali",
        "Melaporkan kepada atasan",
        "Mencari data itu dari sumber lain",
      ],
      bobot: [2, 5, 1, 3, 4],
      bahas: "Menanyakan hambatan membereskan sebabnya, sedangkan mengerjakan bagian mereka membuat masalahnya terulang bulan depan.",
    },
  ],
  "TKP-SOS": [
    {
      soal: "Anda baru ditempatkan di daerah yang adat dan bahasanya asing bagi Anda. Langkah pertama yang tepat adalah",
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
  ],
  "TKP-TIK": [
    {
      soal: "Rekan meminta Anda mengirimkan daftar data warga lewat aplikasi pesan pribadi. Sikap Anda",
      opsi: [
        "Mengirimkannya karena rekan sekantor",
        "Menolak dan mengarahkan lewat sistem resmi yang tercatat",
        "Mengirimkan sebagian saja",
        "Menanyakan keperluannya lebih dahulu",
        "Meneruskan permintaannya kepada atasan",
      ],
      bobot: [1, 5, 2, 4, 3],
      bahas: "Pengiriman lewat saluran pribadi tidak tercatat dan sulit dipertanggungjawabkan bila kemudian bocor.",
    },
  ],
  "TKP-PRO": [
    {
      soal: "Anda menemukan kesalahan pada laporan yang sudah Anda kirim ke pimpinan. Sikap Anda",
      opsi: [
        "Menunggu sampai ada yang menanyakannya",
        "Segera memberi tahu pimpinan dan mengirim perbaikannya",
        "Memperbaikinya diam-diam pada laporan berikutnya",
        "Menganggap kesalahannya kecil dan tidak berpengaruh",
        "Meminta rekan menyampaikannya kepada pimpinan",
      ],
      bobot: [2, 5, 3, 1, 4],
      bahas: "Pola bernilai tertinggi memuat dua unsur sekaligus: memperbaiki dan mengabari pihak yang perlu tahu.",
    },
  ],
  "TKP-RAD": [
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
  ],
  "TKP-KARAKTER": [
    {
      soal: "Dalam sebuah soal TKP, dua pilihan terasa sama baiknya. Cara memilih yang paling tepat adalah",
      opsi: [
        "Memilih yang kalimatnya paling panjang",
        "Memilih yang menyelesaikan masalahnya sekaligus memberi tahu pihak yang perlu tahu",
        "Memilih yang paling sopan",
        "Memilih yang paling tegas",
        "Memilih yang paling mirip dengan kebiasaan Anda",
      ],
      bobot: [1, 5, 3, 2, 4],
      bahas: "Pilihan paling sopan dan paling tegas sama-sama sering bernilai menengah, karena keduanya belum tentu mengubah keadaan.",
    },
  ],
};

export const CONTOH_PSI: Record<string, Contoh[]> = {
  "PSI-UMUM": [
    {
      soal: "Pada tes kecepatan yang soalnya tidak mungkin diselesaikan seluruhnya, sikap yang tepat adalah",
      opsi: [
        "Memaksakan diri menyelesaikan semuanya",
        "Menjaga ketepatan pada soal yang sempat dikerjakan",
        "Melewati soal yang terlihat sulit",
        "Menebak seluruh sisa soal",
        "Berhenti sebelum waktu habis",
      ],
      kunci: 1,
      bahas: "Alat tes kecepatan memang dirancang agar hampir tidak ada yang selesai. Yang dinilai adalah ketepatan dan ketetapan hasil kerja.",
    },
    {
      soal: "Cara berlatih psikotes yang paling menaikkan nilai adalah",
      opsi: [
        "Mengerjakan banyak soal tanpa batas waktu",
        "Mengerjakan dengan pengatur waktu dan mengulang soal yang pernah salah",
        "Menghafal kunci jawaban soal yang beredar",
        "Membaca teori tentang psikotes",
        "Mengerjakan satu sesi panjang seminggu sekali",
      ],
      kunci: 1,
      bahas: "Yang diuji adalah ketahanan di bawah tekanan waktu, sehingga berlatih tanpa pengatur waktu hampir tidak menaikkan nilai.",
    },
  ],
  "PSI-KEPRIBADIAN": [
    {
      soal: "Butir pembanding dalam alat ukur kepribadian dipakai untuk",
      opsi: [
        "Menambah jumlah soal",
        "Menangkap jawaban yang dibuat-buat",
        "Mengukur kecepatan menjawab",
        "Menilai kemampuan berhitung",
        "Menentukan urutan pertanyaan",
      ],
      kunci: 1,
      bahas: "Pernyataan serupa disebar jauh satu sama lain, sehingga jawaban yang tidak ajek akan tertangkap.",
    },
  ],
  "PSI-ARMYALPHA": [
    {
      soal: "Kesalahan yang paling merugikan pada tes Army Alpha adalah",
      opsi: [
        "Menjawab terlalu cepat",
        "Masih memikirkan nomor yang terlewat ketika nomor berikutnya dibacakan",
        "Memakai pensil yang salah",
        "Duduk terlalu jauh",
        "Menulis terlalu rapi",
      ],
      kunci: 1,
      bahas: "Satu nomor yang hilang dapat berubah menjadi lima bila perhatian ikut tertinggal di nomor itu.",
    },
  ],
};
