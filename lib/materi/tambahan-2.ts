import type { Contoh, SubMateri } from "./types.ts";

export const TWK_HAM: SubMateri = {
  id: "TWK-HAM",
  bank: "TWK-PILAR",
  slug: "ham-warga-negara",
  judul: "HAM serta hak dan kewajiban warga negara",
  ringkas: "Pasal HAM di UUD 1945, batasannya, serta hak dan kewajiban warga negara yang sering ditanyakan.",
  menit: 10,
  bagian: [
    {
      judul: "HAM dalam UUD 1945",
      isi: [
        "Hak asasi manusia diatur dalam Bab XA, Pasal 28A sampai 28J. Rinciannya ada di UU No. 39 Tahun 1999 tentang Hak Asasi Manusia, yang juga menjadi dasar Komnas HAM. Pelanggaran HAM berat diadili di Pengadilan HAM menurut UU No. 26 Tahun 2000.",
      ],
      poin: [
        "Pasal 28A: hak untuk hidup dan mempertahankan hidup.",
        "Pasal 28E ayat (3): kebebasan berserikat, berkumpul, dan mengeluarkan pendapat.",
        "Pasal 28I ayat (1): hak yang tidak dapat dikurangi dalam keadaan apa pun, misalnya hak hidup dan hak beragama.",
        "Pasal 28J ayat (2): HAM dibatasi undang-undang untuk menghormati hak orang lain dan menjaga ketertiban.",
      ],
    },
    {
      judul: "Hak dan kewajiban warga negara",
      isi: ["Pasal-pasal berikut sering muncul berdampingan, jadi hafalkan nomornya:"],
      poin: [
        "Pasal 26: siapa yang menjadi warga negara.",
        "Pasal 27 ayat (1): kesamaan kedudukan di dalam hukum dan pemerintahan.",
        "Pasal 30 ayat (1): hak dan kewajiban ikut usaha pertahanan dan keamanan negara.",
        "Pasal 31 ayat (1): hak mendapat pendidikan. Ayat (2): wajib mengikuti pendidikan dasar dan pemerintah wajib membiayainya.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Pembatasan hak asasi yang ditetapkan dengan undang-undang untuk menghormati hak orang lain diatur dalam …",
      opsi: ["Pasal 28A", "Pasal 28E ayat (3)", "Pasal 28I ayat (1)", "Pasal 28J ayat (2)", "Pasal 29 ayat (2)"],
      kunci: 3,
      bahas: "Pasal 28J ayat (2) mengatur pembatasan HAM dengan undang-undang demi hak orang lain, moral, nilai agama, keamanan, dan ketertiban umum.",
    },
    {
      soal: "Kewajiban warga negara mengikuti pendidikan dasar dan kewajiban pemerintah membiayainya terdapat dalam …",
      opsi: ["Pasal 31 ayat (1)", "Pasal 31 ayat (2)", "Pasal 31 ayat (3)", "Pasal 31 ayat (4)", "Pasal 32 ayat (1)"],
      kunci: 1,
      bahas: "Pasal 31 ayat (2). Ayat (1) tentang hak mendapat pendidikan, ayat (4) tentang anggaran pendidikan minimal 20%.",
    },
  ],
  rujukan: ["UUD NRI Tahun 1945 Pasal 26–31", "UU No. 39 Tahun 1999 tentang Hak Asasi Manusia", "UU No. 26 Tahun 2000 tentang Pengadilan Hak Asasi Manusia"],
};

export const TKP_KARAKTER: SubMateri = {
  id: "TKP-KARAKTER",
  bank: "TKP-PRO",
  slug: "karakter-kerja",
  judul: "Karakter kerja: emosi, adaptasi, dan kemauan belajar",
  ringkas: "Sikap yang dinilai tinggi saat tertekan, saat aturan berubah, dan saat harus belajar hal baru.",
  menit: 8,
  bagian: [
    {
      judul: "Yang sebenarnya dinilai",
      isi: [
        "Banyak soal TKP tidak menyebut aspek secara langsung, tetapi menguji karakter dasar: tetap tenang saat ditekan, cepat menyesuaikan diri, mau belajar, bisa bekerja sama, dan menuntaskan tugas tanpa harus terus diawasi.",
      ],
      poin: [
        "Kestabilan emosi: menanggapi kritik atau kemarahan dengan kepala dingin.",
        "Adaptasi: menerima perubahan aturan atau tim lalu menyesuaikan cara kerja.",
        "Belajar berkelanjutan: mencari tahu sendiri ketika ada hal yang belum dikuasai.",
        "Kerja tuntas: menyelesaikan tugas sampai benar-benar selesai, bukan sekadar terkirim.",
      ],
    },
    {
      judul: "Pola jawaban yang biasanya bernilai rendah",
      isi: ["Meluapkan emosi, menunggu disuruh, menolak perubahan, atau menyerahkan masalah ke orang lain tanpa usaha. Pilihan yang terdengar sopan tetapi pasif juga sering bernilai menengah, bukan tertinggi."],
    },
  ],
  contoh: [
    {
      soal: "Hasil kerja Anda dikritik keras oleh atasan di depan rekan-rekan. Sikap Anda …",
      opsi: [
        "Membalas dengan menjelaskan bahwa kritik itu tidak adil",
        "Diam lalu tidak mau mengerjakan tugas serupa lagi",
        "Menerima dengan tenang, mencatat poin kritiknya, lalu memperbaiki dan menanyakan bagian yang belum jelas",
        "Mengeluhkan atasan kepada rekan setelah rapat",
        "Meminta maaf tanpa menanyakan apa yang perlu diperbaiki",
      ],
      bobot: [2, 1, 5, 1, 3],
      bahas: "Tenang, menerima masukan, lalu bertindak memperbaiki adalah tanda kestabilan emosi dan kemauan belajar.",
    },
    {
      soal: "Prosedur kerja di unit Anda diganti total dan Anda belum memahaminya. Anda …",
      opsi: [
        "Tetap memakai prosedur lama sampai ditegur",
        "Mempelajari aturan baru, bertanya pada penanggung jawab, dan mulai menerapkannya",
        "Menunggu rekan lain mencobanya lebih dulu",
        "Meminta atasan menunda perubahan",
        "Mengikuti prosedur baru hanya untuk pekerjaan yang diawasi",
      ],
      bobot: [1, 5, 3, 2, 2],
      bahas: "Adaptif dan proaktif belajar bernilai tertinggi. Menunggu orang lain masih wajar tetapi kurang inisiatif.",
    },
  ],
  rujukan: ["Kisi-kisi SKD CPNS: karakteristik pribadi"],
};

/** Contoh soal tambahan, digabung ke sub-materi yang sudah ada. */
export const CONTOH_EXTRA: Record<string, Contoh[]> = {
  "TWK-PILAR": [
    { soal: "Hari Lahir Pancasila diperingati setiap tanggal …", opsi: ["1 Juni", "18 Agustus", "1 Oktober", "22 Juni", "29 Mei"], kunci: 0, bahas: "1 Juni, mengacu pada pidato Soekarno di sidang BPUPKI 1 Juni 1945 yang memperkenalkan nama Pancasila. 1 Oktober adalah Hari Kesaktian Pancasila." },
  ],
  "TWK-LEMBAGA": [
    { soal: "Lembaga yang berwenang memeriksa pengelolaan dan tanggung jawab keuangan negara adalah …", opsi: ["DPR", "BPK", "Mahkamah Agung", "Kementerian Keuangan", "KPK"], kunci: 1, bahas: "Pasal 23E UUD 1945: BPK memeriksa pengelolaan dan tanggung jawab tentang keuangan negara." },
  ],
  "TWK-NAS": [
    { soal: "Budi Utomo, yang hari berdirinya diperingati sebagai Hari Kebangkitan Nasional, berdiri pada …", opsi: ["20 Mei 1908", "28 Oktober 1928", "10 November 1945", "16 Oktober 1905", "25 Desember 1912"], kunci: 0, bahas: "Budi Utomo berdiri 20 Mei 1908. Tanggal ini diperingati sebagai Hari Kebangkitan Nasional." },
  ],
  "TWK-SEJARAH": [
    { soal: "Belanda mengakui kedaulatan Indonesia melalui hasil KMB pada tanggal …", opsi: ["17 Agustus 1945", "18 Agustus 1945", "27 Desember 1949", "5 Juli 1959", "17 Agustus 1950"], kunci: 2, bahas: "Pengakuan kedaulatan dilaksanakan 27 Desember 1949 sebagai hasil Konferensi Meja Bundar." },
  ],
  "TWK-INT": [
    { soal: "Nilai dasar BerAKHLAK yang bermakna bertanggung jawab atas kepercayaan yang diberikan adalah …", opsi: ["Akuntabel", "Kompeten", "Harmonis", "Loyal", "Adaptif"], kunci: 0, bahas: "Akuntabel berarti bertanggung jawab atas kepercayaan yang diberikan, jujur, dan menggunakan kekayaan negara secara bertanggung jawab." },
  ],
  "TWK-BELA": [
    { soal: "Hari Bela Negara diperingati setiap tanggal …", opsi: ["10 November", "19 Desember", "20 Mei", "1 Oktober", "28 Oktober"], kunci: 1, bahas: "19 Desember, mengenang berdirinya Pemerintahan Darurat Republik Indonesia (PDRI) pada 1948." },
  ],
  "TWK-BHS": [
    { soal: "Kalimat yang efektif adalah …", opsi: ["Para hadirin-hadirin dimohon berdiri.", "Kami naik ke atas panggung.", "Para hadirin dimohon berdiri.", "Banyak siswa-siswa yang lulus.", "Agar supaya lancar, berlatihlah."], kunci: 2, bahas: "Kalimat lain boros: \"para\" sudah jamak sehingga tidak perlu kata ulang, \"naik\" sudah bermakna ke atas, dan \"agar\" sama dengan \"supaya\"." },
  ],
  "TIU-VER": [
    { soal: "Sinonim kata KONKLUSI adalah …", opsi: ["Simpulan", "Pendahuluan", "Gagasan", "Pertanyaan", "Alasan"], kunci: 0, bahas: "Konklusi berarti simpulan atau kesimpulan." },
  ],
  "TIU-NUM": [
    { soal: "Harga tas setelah diskon 25% adalah Rp150.000. Harga sebelum diskon adalah …", opsi: ["Rp175.000", "Rp187.500", "Rp200.000", "Rp212.500", "Rp225.000"], kunci: 2, bahas: "Harga setelah diskon = 75% harga awal. 150.000 ÷ 0,75 = 200.000." },
  ],
  "TIU-HITUNG": [
    { soal: "Modal Rp5.000.000 ditabung dengan bunga tunggal 8% per tahun. Bunga yang diperoleh setelah 6 bulan adalah …", opsi: ["Rp100.000", "Rp200.000", "Rp300.000", "Rp400.000", "Rp250.000"], kunci: 1, bahas: "5.000.000 × 0,08 × 6/12 = Rp200.000." },
  ],
  "TIU-LOG": [
    { soal: "Semua burung bertelur. Sebagian hewan peliharaan Ani adalah burung. Simpulan yang tepat …", opsi: ["Semua hewan peliharaan Ani bertelur", "Sebagian hewan peliharaan Ani bertelur", "Hewan peliharaan Ani tidak bertelur", "Semua yang bertelur adalah peliharaan Ani", "Tidak dapat disimpulkan"], kunci: 1, bahas: "Pola semua A adalah B, sebagian C adalah A, maka sebagian C adalah B." },
  ],
  "TKP-PEL": [
    {
      soal: "Lima menit sebelum loket tutup, masih ada warga mengantre yang datang dari luar kota. Anda …",
      opsi: ["Menutup loket tepat waktu", "Meminta mereka datang besok", "Tetap melayani yang sudah mengantre sesuai kebijakan, atau mengatur jadwal prioritas bila memang tidak memungkinkan", "Melayani hanya yang berkasnya sederhana", "Menyerahkan ke petugas lain lalu pulang"],
      bobot: [1, 2, 5, 3, 1],
      bahas: "Mengutamakan kebutuhan warga dengan tetap mengikuti kebijakan instansi bernilai tertinggi.",
    },
  ],
  "TKP-JEJ": [
    {
      soal: "Unit lain meminta data yang Anda kelola untuk program bersama. Anda …",
      opsi: ["Menolak karena bukan tugas Anda", "Memberikan semua data tanpa memeriksa izinnya", "Memastikan izin dan aturan berbagi data, lalu memberikan data yang diperlukan dan menawarkan koordinasi lanjutan", "Menunggu surat resmi tanpa memberi kabar", "Meminta imbalan bantuan di lain waktu"],
      bobot: [1, 2, 5, 3, 1],
      bahas: "Bekerja sama lintas unit dengan tetap tertib aturan adalah jejaring kerja yang sehat.",
    },
  ],
  "TKP-SOS": [
    {
      soal: "Rapat diadakan saat makan siang, padahal beberapa rekan sedang berpuasa. Anda sebagai penyelenggara …",
      opsi: ["Tetap menyediakan makanan seperti biasa", "Membatalkan rapat", "Menyesuaikan waktu atau menyediakan makanan untuk dibawa pulang agar semua nyaman", "Meminta yang berpuasa tidak ikut", "Membiarkan setiap orang mengatur sendiri"],
      bobot: [2, 1, 5, 1, 3],
      bahas: "Menghormati keyakinan rekan dengan solusi yang adil bagi semua bernilai tertinggi.",
    },
  ],
  "TKP-TIK": [
    {
      soal: "Anda menerima email yang meminta kata sandi akun kantor lewat sebuah tautan. Anda …",
      opsi: ["Mengisi kata sandi karena emailnya terlihat resmi", "Mengabaikannya", "Tidak mengisi, melaporkannya ke tim TI, dan mengingatkan rekan agar waspada", "Meneruskan email ke rekan untuk ditanyakan", "Mengganti kata sandi tanpa melapor"],
      bobot: [1, 2, 5, 2, 3],
      bahas: "Itu ciri phishing. Melapor dan mencegah rekan lain tertipu bernilai tertinggi.",
    },
  ],
  "TKP-PRO": [
    {
      soal: "Atasan memberi tugas mendadak saat Anda mengerjakan tugas lain yang tenggatnya besok. Anda …",
      opsi: ["Menolak tugas baru", "Mengerjakan tugas baru dan menunda tugas lama tanpa kabar", "Menyampaikan beban kerja Anda, menyepakati prioritas dengan atasan, lalu mengerjakan keduanya sesuai urutan", "Mengerjakan keduanya seadanya", "Meminta rekan mengerjakan tugas lama Anda"],
      bobot: [1, 2, 5, 2, 3],
      bahas: "Komunikasi prioritas yang jelas menjaga kualitas dan tenggat, itu inti profesionalisme.",
    },
  ],
  "TKP-RAD": [
    {
      soal: "Seorang kenalan rutin mengirim video yang mengajak membenci kelompok lain dan menolak Pancasila. Anda …",
      opsi: ["Menonton saja tanpa merespons", "Membagikannya ke grup keluarga", "Menolak dengan sopan, tidak menyebarkannya, dan melaporkan konten tersebut lewat kanal resmi", "Memblokir tanpa melakukan apa pun", "Berdebat panjang di kolom komentar"],
      bobot: [2, 1, 5, 3, 2],
      bahas: "Menghentikan penyebaran dan melaporkan lewat kanal resmi adalah sikap anti radikalisme yang tepat.",
    },
  ],
  "PSI-UMUM": [
    { soal: "Manakah yang tidak termasuk kelompoknya: apel, jeruk, wortel, mangga, pisang?", opsi: ["Apel", "Jeruk", "Wortel", "Mangga", "Pisang"], kunci: 2, bahas: "Wortel adalah sayuran umbi, sementara yang lain buah." },
  ],
};
