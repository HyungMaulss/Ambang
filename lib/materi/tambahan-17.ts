import type { SubMateri } from "./types.ts";

export const TWK_PERADILAN: SubMateri = {
  id: "TWK-PERADILAN",
  bank: "TWK-PILAR",
  slug: "lembaga-peradilan-dan-sistem-hukum",
  judul: "Lembaga peradilan dan sistem hukum",
  ringkas: "Empat lingkungan peradilan, jenjang perkara, penggolongan hukum, dan lembaga penegak hukum beserta batas kewenangannya.",
  menit: 13,
  bagian: [
    {
      judul: "Empat lingkungan peradilan",
      isi: [
        "Mahkamah Agung membawahkan empat lingkungan peradilan. Soal sering memberi satu jenis perkara lalu menanyakan peradilan mana yang berwenang.",
      ],
      poin: [
        "Peradilan umum: perkara pidana dan perdata pada umumnya.",
        "Peradilan agama: perkawinan, waris, wakaf, dan ekonomi syariah bagi yang beragama Islam.",
        "Peradilan militer: tindak pidana yang dilakukan prajurit.",
        "Peradilan tata usaha negara: sengketa keputusan pejabat pemerintahan.",
        "Mahkamah Konstitusi berada di luar keempatnya dan tidak memeriksa perkara perorangan biasa.",
      ],
    },
    {
      judul: "Jenjang perkara",
      isi: [],
      poin: [
        "Tingkat pertama: pengadilan negeri, pengadilan agama, pengadilan militer, atau pengadilan tata usaha negara.",
        "Tingkat banding: pengadilan tinggi pada masing-masing lingkungan.",
        "Kasasi: Mahkamah Agung, yang memeriksa penerapan hukumnya, bukan fakta perkaranya.",
        "Peninjauan kembali: upaya luar biasa setelah putusan berkekuatan hukum tetap, dengan alasan terbatas seperti ditemukannya bukti baru.",
      ],
    },
    {
      judul: "Penggolongan hukum",
      isi: [],
      poin: [
        "Hukum publik mengatur hubungan negara dengan warga, misalnya hukum pidana, tata negara, dan administrasi negara.",
        "Hukum privat mengatur hubungan antarorang, misalnya hukum perdata dan dagang.",
        "Hukum tertulis berbentuk peraturan perundang-undangan, hukum tidak tertulis berupa hukum adat dan kebiasaan.",
        "Hukum materiil mengatur isi dan perbuatan, hukum formil mengatur cara menegakkannya.",
      ],
    },
    {
      judul: "Lembaga penegak hukum",
      isi: [],
      poin: [
        "Kepolisian: penyelidikan dan penyidikan tindak pidana umum, serta pemeliharaan keamanan.",
        "Kejaksaan: penuntutan, dan penyidikan pada tindak pidana tertentu seperti korupsi.",
        "Pengadilan: memeriksa dan memutus perkara.",
        "Advokat: memberi bantuan dan jasa hukum bagi pihak yang berperkara.",
        "Komisi Pemberantasan Korupsi: penyelidikan, penyidikan, dan penuntutan perkara korupsi tertentu, serta pencegahan.",
        "Lembaga pemasyarakatan: pembinaan narapidana setelah putusan.",
      ],
    },
    {
      judul: "Asas yang sering diuji",
      isi: [],
      poin: [
        "Praduga tak bersalah: seseorang dianggap tidak bersalah sampai ada putusan yang berkekuatan hukum tetap.",
        "Persamaan di hadapan hukum: semua orang diperlakukan sama tanpa memandang kedudukan.",
        "Peradilan dilakukan sederhana, cepat, dan berbiaya ringan.",
        "Asas legalitas: tidak ada perbuatan yang dapat dipidana tanpa ketentuan yang mengaturnya lebih dahulu.",
        "Sidang terbuka untuk umum, kecuali ditentukan lain seperti perkara kesusilaan dan anak.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Sengketa atas keputusan pejabat pemerintahan diperiksa oleh",
      opsi: ["Pengadilan negeri", "Pengadilan agama", "Pengadilan tata usaha negara", "Pengadilan militer", "Mahkamah Konstitusi"],
      kunci: 2,
      bahas: "Keputusan pejabat yang konkret, individual, dan final menjadi kewenangan peradilan tata usaha negara.",
    },
    {
      soal: "Upaya hukum luar biasa setelah putusan berkekuatan hukum tetap disebut",
      opsi: ["Banding", "Kasasi", "Peninjauan kembali", "Verzet", "Praperadilan"],
      kunci: 2,
      bahas: "Peninjauan kembali hanya dapat diajukan dengan alasan terbatas, misalnya ditemukannya bukti baru.",
    },
    {
      soal: "Asas yang menyatakan seseorang dianggap tidak bersalah sampai ada putusan berkekuatan hukum tetap disebut",
      opsi: ["Legalitas", "Praduga tak bersalah", "Persamaan di hadapan hukum", "Peradilan cepat", "Nebis in idem"],
      kunci: 1,
      bahas: "Asas ini menjadi dasar mengapa seorang tersangka belum boleh diperlakukan sebagai orang yang bersalah.",
    },
    {
      soal: "Hukum yang mengatur cara menegakkan hukum materiil disebut hukum",
      opsi: ["Publik", "Privat", "Formil", "Adat", "Tertulis"],
      kunci: 2,
      bahas: "Hukum acara adalah contoh hukum formil, sedangkan isi perbuatan yang dilarang diatur hukum materiil.",
    },
  ],
  rujukan: ["UUD 1945 Bab IX tentang Kekuasaan Kehakiman dan undang-undang tentang Kekuasaan Kehakiman"],
};

export const TWK_DESA: SubMateri = {
  id: "TWK-DESA",
  bank: "TWK-PILAR",
  slug: "pemerintahan-desa",
  judul: "Pemerintahan desa",
  ringkas: "Kedudukan desa, perangkat dan lembaganya, sumber keuangan, serta musyawarah desa sebagai tempat keputusan diambil.",
  menit: 12,
  bagian: [
    {
      judul: "Kedudukan desa",
      isi: [
        "Desa adalah kesatuan masyarakat hukum yang memiliki batas wilayah dan berwenang mengatur urusan pemerintahan serta kepentingan masyarakat setempat berdasarkan prakarsa masyarakat, hak asal usul, dan hak tradisional.",
        "Pengakuan ini membuat desa bukan sekadar wilayah administrasi paling bawah, melainkan memiliki kewenangan asli yang tidak berasal dari pelimpahan.",
      ],
      poin: [
        "Desa berbeda dengan kelurahan: desa dipimpin kepala desa yang dipilih warga, kelurahan dipimpin lurah yang merupakan pegawai negeri sipil.",
        "Kepala desa dipilih langsung oleh warga untuk masa jabatan yang ditentukan undang-undang dan dapat menjabat beberapa periode sesuai ketentuan.",
      ],
    },
    {
      judul: "Perangkat dan lembaga",
      isi: [],
      poin: [
        "Pemerintah Desa terdiri atas kepala desa dan perangkat desa.",
        "Perangkat desa meliputi sekretariat desa, pelaksana kewilayahan seperti kepala dusun, dan pelaksana teknis.",
        "Badan Permusyawaratan Desa menyalurkan aspirasi warga, membahas rancangan peraturan desa bersama kepala desa, dan mengawasi kinerja kepala desa.",
        "Lembaga kemasyarakatan desa seperti rukun tetangga, rukun warga, dan karang taruna membantu pelaksanaan pembangunan.",
        "Badan Usaha Milik Desa dibentuk untuk mengelola usaha dan aset desa.",
      ],
    },
    {
      judul: "Keuangan desa",
      isi: [
        "Sumber pendapatan desa beragam, dan yang paling sering ditanyakan adalah bedanya Dana Desa dengan Alokasi Dana Desa.",
      ],
      poin: [
        "Pendapatan asli desa: hasil usaha, hasil aset, dan swadaya masyarakat.",
        "Dana Desa: berasal dari anggaran pendapatan dan belanja negara.",
        "Alokasi Dana Desa: bagian dari dana perimbangan yang diterima kabupaten atau kota.",
        "Bagi hasil pajak dan retribusi daerah, bantuan keuangan provinsi dan kabupaten, hibah, serta sumbangan yang tidak mengikat.",
        "Pengelolaan keuangan desa dituangkan dalam Anggaran Pendapatan dan Belanja Desa yang ditetapkan dengan peraturan desa.",
      ],
    },
    {
      judul: "Musyawarah desa",
      isi: [
        "Musyawarah desa adalah forum antara Badan Permusyawaratan Desa, pemerintah desa, dan unsur masyarakat untuk memusyawarahkan hal yang bersifat strategis.",
      ],
      poin: [
        "Hal strategis antara lain penataan desa, perencanaan pembangunan, kerja sama desa, pembentukan badan usaha milik desa, penambahan dan pelepasan aset, serta kejadian luar biasa.",
        "Musyawarah desa diselenggarakan oleh Badan Permusyawaratan Desa, bukan oleh kepala desa.",
        "Hasil musyawarah menjadi dasar penyusunan rencana pembangunan desa.",
      ],
    },
    {
      judul: "Perencanaan pembangunan desa",
      isi: [],
      poin: [
        "Rencana Pembangunan Jangka Menengah Desa disusun untuk enam tahun.",
        "Rencana Kerja Pemerintah Desa disusun untuk satu tahun sebagai penjabarannya.",
        "Keduanya ditetapkan dengan peraturan desa dan menjadi dasar penyusunan anggaran desa.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Perbedaan pokok antara desa dan kelurahan terletak pada",
      opsi: [
        "Jumlah penduduknya",
        "Cara pemilihan pimpinannya dan kewenangan mengatur urusan sendiri",
        "Luas wilayahnya",
        "Letaknya di perkotaan atau pedesaan",
        "Sumber anggarannya saja",
      ],
      kunci: 1,
      bahas: "Kepala desa dipilih warga dan desa memiliki kewenangan asli, sedangkan lurah adalah pegawai negeri sipil yang menjalankan pelimpahan dari camat.",
    },
    {
      soal: "Dana Desa bersumber dari",
      opsi: [
        "Anggaran pendapatan dan belanja negara",
        "Dana perimbangan yang diterima kabupaten",
        "Pendapatan asli desa",
        "Bagi hasil pajak daerah",
        "Hibah pihak ketiga",
      ],
      kunci: 0,
      bahas: "Yang berasal dari dana perimbangan kabupaten adalah Alokasi Dana Desa. Keduanya sering tertukar.",
    },
    {
      soal: "Musyawarah desa diselenggarakan oleh",
      opsi: ["Kepala desa", "Badan Permusyawaratan Desa", "Camat", "Bupati", "Lembaga kemasyarakatan desa"],
      kunci: 1,
      bahas: "Badan Permusyawaratan Desa yang menyelenggarakan, meski yang dibahas menyangkut rencana pemerintah desa.",
    },
    {
      soal: "Rencana Pembangunan Jangka Menengah Desa disusun untuk jangka waktu",
      opsi: ["Satu tahun", "Tiga tahun", "Lima tahun", "Enam tahun", "Sepuluh tahun"],
      kunci: 3,
      bahas: "Enam tahun untuk rencana jangka menengah, dan satu tahun untuk rencana kerja tahunannya.",
    },
  ],
  rujukan: ["Undang-undang tentang Desa dan peraturan pelaksanaannya"],
};

export const TIU_JADWAL: SubMateri = {
  id: "TIU-JADWAL",
  bank: "TIU-LOG",
  slug: "penalaran-jadwal-dan-penugasan",
  judul: "Penalaran jadwal dan penugasan",
  ringkas: "Soal yang memasangkan orang dengan hari, ruang, atau tugas. Cara membuat tabel yang menyelesaikannya tanpa coba-coba.",
  menit: 13,
  bagian: [
    {
      judul: "Bentuk soalnya",
      isi: [
        "Berbeda dengan soal urutan yang hanya menata satu baris, soal penugasan memasangkan dua hal sekaligus: lima pegawai dengan lima hari, empat peserta dengan empat ruang, atau tiga petugas dengan tiga shift.",
        "Soal seperti ini hampir mustahil diselesaikan dengan membayangkan. Yang menyelesaikannya adalah tabel kecil, dan menggambarnya hanya memakan sepuluh detik.",
      ],
    },
    {
      judul: "Membuat tabelnya",
      isi: [
        "Buat kotak dengan nama di baris dan pilihan di lajur. Isi tanda silang untuk yang pasti tidak mungkin, dan tanda centang untuk yang pasti.",
      ],
      poin: [
        "Satu centang pada sebuah baris berarti seluruh kotak lain pada baris itu disilang.",
        "Satu centang pada sebuah lajur berarti seluruh kotak lain pada lajur itu disilang.",
        "Bila dalam satu baris hanya tersisa satu kotak kosong, kotak itu pasti centang.",
        "Aturan dua terakhir inilah yang menyelesaikan sebagian besar soal, bukan penalaran panjang.",
      ],
    },
    {
      judul: "Menerjemahkan kalimat menjadi tanda",
      isi: [],
      poin: [
        "Bukan pada hari Senin: silang satu kotak.",
        "Sehari sebelum: hubungan antarbaris, catat di pinggir tabel, bukan di dalamnya.",
        "Tidak bersebelahan: catat sebagai larangan, lalu uji pada akhir.",
        "Salah satu di antara dua orang: belum dapat disilang, tandai sebagai pasangan yang saling meniadakan.",
        "Jika A maka B: catat sebagai panah, dan ingat bahwa bukan B berarti bukan A.",
      ],
    },
    {
      judul: "Urutan mengerjakan",
      isi: [],
      poin: [
        "Isi dahulu keterangan yang langsung memastikan, biasanya kalimat yang menyebut nama dan pilihannya sekaligus.",
        "Lanjutkan dengan keterangan yang melarang, karena menyilang lebih cepat daripada menebak.",
        "Baru gabungkan keterangan hubungan seperti sebelum dan sesudah.",
        "Bila tabel sudah penuh, jawab pertanyaannya. Jangan menyelesaikan seluruh tabel bila pertanyaannya hanya menanyakan satu orang.",
      ],
    },
    {
      judul: "Satu soal, beberapa pertanyaan",
      isi: [
        "Soal penugasan biasanya diikuti dua sampai empat pertanyaan dari satu keterangan yang sama. Karena itu waktu membuat tabel terbayar: tabel yang sama dipakai untuk seluruh pertanyaannya.",
        "Jangan membuang tabel setelah pertanyaan pertama. Itu kesalahan yang paling sering membuat peserta mengerjakan ulang dari awal.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Empat petugas yaitu Ani, Budi, Cici, dan Doni berjaga pada empat hari berbeda: Senin sampai Kamis. Ani tidak berjaga pada Senin maupun Kamis. Budi berjaga sehari setelah Ani. Doni berjaga pada Kamis.\n\nCici berjaga pada hari",
      opsi: ["Senin", "Selasa", "Rabu", "Kamis", "Tidak dapat ditentukan"],
      kunci: 0,
      bahas: "Doni Kamis. Ani bukan Senin dan bukan Kamis, jadi Selasa atau Rabu. Bila Ani Rabu, Budi jatuh pada Kamis yang sudah terisi, sehingga Ani Selasa dan Budi Rabu. Sisanya Senin untuk Cici.",
    },
    {
      soal: "Tiga peserta yaitu Rudi, Sinta, dan Tari menempati ruang A, B, dan C. Rudi tidak di ruang A. Sinta tidak di ruang B. Tari tidak di ruang B dan tidak di ruang C.\n\nSinta menempati ruang",
      opsi: ["A", "B", "C", "A atau B", "Tidak dapat ditentukan"],
      kunci: 2,
      bahas: "Tari pasti di ruang A. Sinta bukan B dan A sudah terisi, sehingga Sinta di C, dan Rudi di B.",
    },
    {
      soal: "Lima karyawan mengambil cuti pada lima bulan berbeda. Eka tidak pada Januari. Fani pada bulan setelah Eka. Gina pada Januari. Hadi pada bulan terakhir. Indra bukan pada Februari.\n\nBila bulannya Januari sampai Mei, Eka mengambil cuti pada bulan",
      opsi: ["Januari", "Februari", "Maret", "April", "Mei"],
      kunci: 1,
      bahas: "Gina Januari dan Hadi Mei, sehingga Eka, Fani, dan Indra mengisi Februari sampai April. Pasangan Eka dan Fani yang berurutan hanya Februari-Maret atau Maret-April. Pilihan kedua membuat Indra jatuh pada Februari, yang dilarang. Jadi Eka Februari, Fani Maret, dan Indra April.",
    },
  ],
  rujukan: ["Kisi-kisi kemampuan penalaran analitis"],
};
