import type { SubMateri } from "./types.ts";

// Materi tambahan gelombang keempat: topik TWK dan TKP yang belum terwakili di sub-materi sebelumnya.
// Latihannya memakai bank soal kategori induk (`bank`).

export const TWK_NUSANTARA: SubMateri = {
  id: "TWK-NUSANTARA",
  bank: "TWK-NAS",
  slug: "wawasan-nusantara",
  judul: "Wawasan Nusantara dan wilayah negara",
  ringkas: "Cara pandang Indonesia sebagai negara kepulauan, batas wilayah laut, dan unsur ketahanan nasional.",
  menit: 12,
  bagian: [
    {
      judul: "Satu kesatuan, bukan pulau-pulau terpisah",
      isi: [
        "Wawasan Nusantara adalah cara pandang bangsa Indonesia terhadap diri dan lingkungannya berdasarkan Pancasila dan UUD 1945. Intinya satu: laut antarpulau bukan pemisah, melainkan penghubung. Seluruh wilayah darat, laut, dan udara dipandang sebagai satu kesatuan yang utuh.",
        "Pandangan ini melahirkan empat kesatuan yang sering ditanyakan: kesatuan politik, kesatuan ekonomi, kesatuan sosial budaya, serta kesatuan pertahanan dan keamanan.",
      ],
    },
    {
      judul: "Deklarasi Djuanda mengubah peta Indonesia",
      isi: [
        "Sebelum 1957, aturan warisan kolonial hanya mengakui laut sejauh tiga mil dari garis pantai tiap pulau, sehingga laut di antara pulau-pulau Indonesia berstatus laut bebas. Deklarasi Djuanda pada 13 Desember 1957 menyatakan laut di antara dan di sekitar pulau-pulau Indonesia adalah bagian wilayah negara.",
        "Gagasan itu kemudian diterima dunia lewat Konvensi Hukum Laut PBB tahun 1982, yang mengakui konsep negara kepulauan. Indonesia meratifikasinya dengan Undang-Undang Nomor 17 Tahun 1985. Tanggal Deklarasi Djuanda kini diperingati sebagai Hari Nusantara.",
      ],
    },
    {
      judul: "Batas wilayah laut yang sering ditanyakan",
      isi: ["Ketiganya diukur dari garis pangkal, yaitu garis yang menghubungkan titik-titik terluar pulau terluar."],
      poin: [
        "Laut teritorial: sejauh 12 mil laut. Negara berdaulat penuh di sini, termasuk ruang udara di atasnya.",
        "Zona ekonomi eksklusif: sejauh 200 mil laut. Negara berhak atas pemanfaatan sumber daya alamnya, tetapi kapal dan pesawat negara lain tetap boleh melintas.",
        "Landas kontinen: dasar laut yang merupakan kelanjutan alami daratan, dengan hak atas sumber daya di dasar dan di bawah dasar laut.",
      ],
    },
    {
      judul: "Astagatra: delapan unsur ketahanan nasional",
      isi: ["Ketahanan nasional diukur dari delapan unsur yang dibagi dua kelompok."],
      poin: [
        "Trigatra, unsur alamiah yang relatif tetap: letak geografis, kekayaan alam, dan keadaan penduduk.",
        "Pancagatra, unsur sosial yang dapat diubah: ideologi, politik, ekonomi, sosial budaya, serta pertahanan dan keamanan.",
        "Kunci menjawab soal: trigatra adalah yang diberikan alam, pancagatra adalah yang dibentuk manusia.",
      ],
    },
    {
      judul: "Mengapa ini penting bagi ASN",
      isi: [
        "Wawasan Nusantara menuntut kebijakan dibuat dengan menimbang kepentingan seluruh wilayah, bukan hanya daerah yang ramai penduduknya. Pembangunan di pulau terluar dan daerah perbatasan bukan belas kasihan, melainkan konsekuensi dari memandang Indonesia sebagai satu kesatuan.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Deklarasi Djuanda pada 13 Desember 1957 pada dasarnya menegaskan bahwa",
      opsi: [
        "Indonesia menolak seluruh hukum laut internasional",
        "Laut di antara dan di sekitar pulau-pulau Indonesia adalah bagian wilayah negara",
        "Indonesia memperluas wilayah daratnya",
        "Laut teritorial Indonesia dipersempit menjadi tiga mil",
        "Indonesia menyerahkan pengelolaan laut kepada PBB",
      ],
      kunci: 1,
      bahas: "Sebelumnya laut antarpulau berstatus laut bebas sehingga wilayah Indonesia terpotong-potong. Deklarasi Djuanda menyatukannya, dan gagasan itu kemudian diakui dalam Konvensi Hukum Laut PBB 1982.",
    },
    {
      soal: "Zona laut sejauh 200 mil laut dari garis pangkal, tempat Indonesia berhak atas sumber daya alamnya, disebut",
      opsi: ["Laut teritorial", "Zona ekonomi eksklusif", "Landas kontinen", "Zona tambahan", "Laut bebas"],
      kunci: 1,
      bahas: "Zona ekonomi eksklusif sejauh 200 mil laut memberi hak atas pemanfaatan sumber daya, sedangkan kedaulatan penuh hanya berlaku pada laut teritorial sejauh 12 mil laut.",
    },
    {
      soal: "Yang termasuk trigatra dalam astagatra adalah",
      opsi: ["Ideologi", "Politik", "Kekayaan alam", "Ekonomi", "Sosial budaya"],
      kunci: 2,
      bahas: "Trigatra adalah unsur alamiah: letak geografis, kekayaan alam, dan keadaan penduduk. Ideologi, politik, ekonomi, serta sosial budaya termasuk pancagatra.",
    },
  ],
  rujukan: ["Deklarasi Djuanda 1957", "UU Nomor 17 Tahun 1985 tentang pengesahan Konvensi Hukum Laut PBB 1982"],
};

export const TWK_DEMOKRASI: SubMateri = {
  id: "TWK-DEMOKRASI",
  bank: "TWK-PILAR",
  slug: "demokrasi-dan-pemilu",
  judul: "Demokrasi Pancasila dan pemilu",
  ringkas: "Asas pemilu, lembaga penyelenggara, dan apa yang membedakan demokrasi Pancasila dari demokrasi lain.",
  menit: 11,
  bagian: [
    {
      judul: "Demokrasi yang berpangkal pada sila keempat",
      isi: [
        "Demokrasi Pancasila bersumber pada sila keempat: kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan perwakilan. Yang membedakannya bukan ada atau tidaknya pemungutan suara, melainkan bahwa musyawarah untuk mufakat diutamakan lebih dahulu, dan pemungutan suara ditempuh bila mufakat tidak tercapai.",
        "Keputusan yang diambil juga tidak boleh melanggar sila-sila lain. Suara terbanyak tidak membenarkan keputusan yang merampas hak kelompok kecil, karena sila kedua dan kelima tetap berlaku.",
      ],
    },
    {
      judul: "Enam asas pemilu",
      isi: ["Disingkat luber jurdil, dan tiap kata punya makna yang kerap tertukar di soal."],
      poin: [
        "Langsung: pemilih memberikan suaranya sendiri, tidak diwakilkan.",
        "Umum: berlaku bagi semua warga yang memenuhi syarat, tanpa membedakan suku, agama, jenis kelamin, atau pekerjaan.",
        "Bebas: pemilih menentukan pilihannya tanpa paksaan dari siapa pun.",
        "Rahasia: pilihan seseorang tidak diketahui pihak lain.",
        "Jujur: semua pihak bertindak sesuai aturan, dari penyelenggara sampai peserta.",
        "Adil: setiap pemilih dan peserta mendapat perlakuan sama, tanpa keistimewaan.",
      ],
    },
    {
      judul: "Tiga lembaga penyelenggara",
      isi: ["Pembagian tugasnya sering menjadi pengecoh."],
      poin: [
        "Komisi Pemilihan Umum: menyelenggarakan tahapan pemilu, dari pendaftaran pemilih sampai penetapan hasil.",
        "Badan Pengawas Pemilu: mengawasi seluruh tahapan dan menangani pelanggaran.",
        "Dewan Kehormatan Penyelenggara Pemilu: mengadili pelanggaran kode etik yang dilakukan penyelenggara pemilu sendiri.",
      ],
    },
    {
      judul: "Apa saja yang dipilih",
      isi: [
        "Dalam pemilu nasional, pemilih memilih anggota DPR, anggota DPD, anggota DPRD provinsi dan kabupaten atau kota, serta Presiden dan Wakil Presiden. Kepala daerah dipilih dalam pemilihan tersendiri. Syarat menjadi pemilih adalah genap 17 tahun atau sudah pernah menikah, dan terdaftar sebagai pemilih.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Asas pemilu yang berarti pemilih menentukan pilihannya tanpa paksaan dari pihak mana pun adalah",
      opsi: ["Langsung", "Umum", "Bebas", "Rahasia", "Adil"],
      kunci: 2,
      bahas: "Bebas berkaitan dengan tidak adanya tekanan saat menentukan pilihan. Rahasia berbeda, yaitu pilihannya tidak diketahui orang lain setelah ditentukan.",
    },
    {
      soal: "Lembaga yang berwenang mengadili pelanggaran kode etik penyelenggara pemilu adalah",
      opsi: ["Komisi Pemilihan Umum", "Badan Pengawas Pemilu", "Dewan Kehormatan Penyelenggara Pemilu", "Mahkamah Konstitusi", "Mahkamah Agung"],
      kunci: 2,
      bahas: "DKPP khusus menangani etika penyelenggara. Bawaslu mengawasi tahapan dan pelanggaran pemilu, sedangkan Mahkamah Konstitusi memutus perselisihan hasil pemilu.",
    },
    {
      soal: "Ciri yang paling membedakan demokrasi Pancasila dari demokrasi liberal adalah",
      opsi: [
        "Tidak mengenal pemungutan suara sama sekali",
        "Mengutamakan musyawarah untuk mufakat sebelum pemungutan suara",
        "Keputusan selalu diambil oleh satu orang pemimpin",
        "Tidak mengakui hak kelompok kecil",
        "Pemilu diselenggarakan tanpa pengawasan",
      ],
      kunci: 1,
      bahas: "Demokrasi Pancasila tetap mengenal pemungutan suara, tetapi menempatkannya setelah musyawarah tidak mencapai mufakat. Hak kelompok kecil justru dilindungi karena sila lain tetap berlaku.",
    },
  ],
  rujukan: ["UUD 1945 Pasal 22E", "UU Nomor 7 Tahun 2017 tentang Pemilihan Umum"],
};

export const TKP_TEKANAN: SubMateri = {
  id: "TKP-TEKANAN",
  bank: "TKP-PRO",
  slug: "tekanan-dan-konflik",
  judul: "Menghadapi tekanan dan konflik kerja",
  ringkas: "Mengelola emosi, menerima kritik, menghadapi kegagalan, dan menyelesaikan perselisihan dengan rekan.",
  menit: 10,
  bagian: [
    {
      judul: "Yang dinilai adalah langkah pertama Anda",
      isi: [
        "Soal tentang tekanan hampir selalu menguji satu hal: apakah Anda menghadapi masalahnya atau menghindarinya. Jawaban bernilai tinggi biasanya berisi tindakan yang menyentuh akar masalah dan melibatkan pihak yang tepat, bukan sekadar menenangkan diri atau menunggu keadaan membaik.",
        "Perhatikan bahwa menghindar dan meledak sama-sama bernilai rendah, meski terasa berlawanan. Keduanya tidak menyelesaikan apa pun.",
      ],
    },
    {
      judul: "Menerima kritik",
      isi: [],
      poin: [
        "Pisahkan isi kritik dari cara penyampaiannya. Cara yang kasar tidak otomatis membuat isinya salah.",
        "Tanyakan contoh yang konkret bila kritiknya terlalu umum, agar ada yang bisa diperbaiki.",
        "Ucapkan terima kasih dan tunjukkan perbaikan pada pekerjaan berikutnya, bukan pada janji.",
        "Yang bernilai rendah: membela diri sebelum mendengar penuh, atau mencari siapa yang melaporkan.",
      ],
    },
    {
      judul: "Menghadapi kegagalan dan kesalahan sendiri",
      isi: [
        "Urutan yang hampir selalu bernilai tertinggi: akui, perbaiki akibatnya, lalu cegah berulang. Mengakui lebih dulu penting karena kesalahan yang disembunyikan biasanya membesar, dan orang lain sudah terlanjur mengambil keputusan dari informasi yang salah.",
        "Menyalahkan keadaan, sistem, atau rekan termasuk pola bernilai rendah, meskipun pernyataannya mungkin ada benarnya.",
      ],
    },
    {
      judul: "Konflik dengan rekan kerja",
      isi: ["Urutan penanganan yang diharapkan bersifat berjenjang, dari yang paling dekat ke yang paling resmi."],
      poin: [
        "Bicarakan empat mata lebih dahulu, dengan menyebut perilaku yang menjadi masalah, bukan sifat orangnya.",
        "Bila tidak selesai, libatkan atasan atau pihak yang berwenang menengahi.",
        "Gunakan saluran resmi bila menyangkut pelanggaran aturan.",
        "Yang bernilai rendah: membicarakannya kepada rekan lain, membawanya ke media sosial, atau mendiamkan berkepanjangan.",
      ],
    },
    {
      judul: "Beban kerja yang berlebihan",
      isi: [
        "Menyanggupi semua pekerjaan lalu terlambat di semuanya bukan sikap yang dinilai baik. Yang diharapkan adalah jujur tentang kapasitas, menyampaikan prioritas yang bertabrakan kepada atasan, dan menawarkan urutan penyelesaian yang masuk akal.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Atasan menegur hasil kerja Anda di depan rekan-rekan dengan nada tinggi, padahal sebagian teguran itu benar. Sikap Anda",
      opsi: [
        "Membantah saat itu juga karena caranya tidak pantas",
        "Menerima teguran yang benar, memperbaiki pekerjaannya, lalu menyampaikan keberatan atas caranya secara pribadi",
        "Diam dan tidak memperbaiki apa pun",
        "Menceritakan kejadian itu kepada rekan lain",
        "Memperbaiki pekerjaannya tanpa menyampaikan keberatan apa pun",
      ],
      bobot: [3, 5, 1, 2, 4],
      bahas: "Isi teguran dan cara penyampaiannya dipisahkan. Memperbaiki pekerjaan menyelesaikan masalah kerjanya, sedangkan keberatan atas cara disampaikan pada waktu dan tempat yang tepat.",
    },
    {
      soal: "Anda dan seorang rekan berselisih soal pembagian tugas, dan suasana mulai tidak enak. Langkah pertama yang paling tepat",
      opsi: [
        "Melaporkannya kepada atasan agar diputuskan",
        "Mengajak rekan tersebut bicara empat mata untuk menyepakati pembagian yang jelas",
        "Mengerjakan semuanya sendiri agar tidak berdebat",
        "Membicarakan sikapnya kepada rekan yang lain",
        "Mendiamkannya sampai keadaan mereda sendiri",
      ],
      bobot: [4, 5, 3, 1, 2],
      bahas: "Pembicaraan langsung adalah jenjang pertama dan paling sering menyelesaikan masalah. Melibatkan atasan tetap bernilai cukup tinggi, tetapi lebih tepat setelah upaya langsung tidak berhasil.",
    },
  ],
  rujukan: ["Kisi-kisi aspek profesionalisme pada tes karakteristik pribadi"],
};

export const TKP_NETRALITAS: SubMateri = {
  id: "TKP-NETRALITAS",
  bank: "TKP-PRO",
  slug: "etika-dan-netralitas-asn",
  judul: "Etika dan netralitas ASN",
  ringkas: "Batas perilaku pegawai pemerintah, terutama menjelang dan selama pemilu, serta di media sosial.",
  menit: 10,
  bagian: [
    {
      judul: "Mengapa netralitas diminta",
      isi: [
        "ASN melayani seluruh warga, termasuk yang pilihan politiknya berbeda. Begitu pegawai terlihat berpihak, kepercayaan terhadap layanan ikut goyah: warga akan menduga keputusan dibuat berdasarkan dukungan politik, bukan aturan.",
        "Karena itu netralitas bukan soal menyembunyikan pilihan pribadi. ASN tetap punya hak memilih di bilik suara. Yang dibatasi adalah menunjukkan keberpihakan di ruang publik dan memakai kedudukan untuk memengaruhi orang lain.",
      ],
    },
    {
      judul: "Yang jelas dilarang",
      isi: [],
      poin: [
        "Menjadi anggota atau pengurus partai politik.",
        "Ikut berkampanye, menjadi juru kampanye, atau menghadiri kampanye sebagai pendukung.",
        "Memakai atribut partai atau pasangan calon, termasuk di foto profil media sosial.",
        "Memakai fasilitas negara untuk kepentingan kampanye, dari kendaraan dinas sampai ruang rapat.",
        "Mengerahkan bawahan atau warga untuk mendukung calon tertentu.",
        "Mengunggah, menyukai, atau membagikan unggahan yang berisi dukungan atau penolakan terhadap calon.",
      ],
    },
    {
      judul: "Media sosial menghapus batas kantor",
      isi: [
        "Banyak pelanggaran netralitas terjadi di akun pribadi, karena pegawai menganggapnya ruang tertutup. Padahal tangkapan layar menyebar jauh lebih cepat daripada unggahan aslinya, dan jejaknya bertahan meski sudah dihapus.",
        "Ukuran sederhana sebelum mengunggah: bila unggahan itu dibaca warga yang pilihannya berbeda, apakah ia masih percaya Anda akan melayaninya dengan adil? Bila ragu, jangan diunggah.",
      ],
    },
    {
      judul: "Menghadapi tekanan dari atasan atau keluarga",
      isi: [
        "Tekanan untuk berpihak sering datang dari orang yang sulit ditolak. Sikap yang diharapkan adalah menolak dengan tenang sambil menjelaskan bahwa larangan itu melekat pada jabatan, bukan pada hubungan pribadi, dan mendokumentasikan bila tekanannya berulang.",
        "Ikut saja agar tidak dianggap melawan termasuk pola bernilai rendah, karena tanggung jawab tetap melekat pada yang melakukan.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Seorang kerabat meminta Anda membagikan unggahan dukungan untuk calon kepala daerah di akun media sosial pribadi Anda. Sikap Anda",
      opsi: [
        "Membagikannya karena akun pribadi bukan urusan kantor",
        "Menolak dan menjelaskan bahwa ASN terikat kewajiban netral",
        "Membagikannya lalu menghapusnya setelah beberapa jam",
        "Menyukai unggahannya saja tanpa membagikan",
        "Menolak tanpa memberi alasan",
      ],
      bobot: [1, 5, 2, 3, 4],
      bahas: "Menolak sambil menjelaskan dasarnya menjaga hubungan baik sekaligus menegakkan aturan. Menyukai unggahan pun sudah termasuk bentuk keberpihakan yang dilarang, dan menghapus tidak menghilangkan jejaknya.",
    },
    {
      soal: "Atasan Anda meminta seluruh pegawai menghadiri acara yang ternyata berisi kampanye calon tertentu. Sikap Anda",
      opsi: [
        "Hadir karena itu perintah atasan",
        "Tidak hadir dan menjelaskan bahwa kehadiran di acara kampanye melanggar kewajiban netralitas ASN",
        "Hadir tetapi tidak ikut bersorak",
        "Hadir sebentar lalu pulang",
        "Tidak hadir tanpa memberi keterangan",
      ],
      bobot: [1, 5, 2, 3, 4],
      bahas: "Perintah atasan tidak menghapus larangan yang melekat pada jabatan. Hadir meski pasif tetap menunjukkan keberpihakan, dan menolak sebaiknya disertai alasan agar tidak dianggap pembangkangan.",
    },
  ],
  rujukan: ["UU tentang Aparatur Sipil Negara", "Surat keputusan bersama tentang netralitas ASN dalam pemilu"],
};
