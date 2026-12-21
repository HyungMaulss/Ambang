import { SKB_KEUANGAN, SKB_PELAYANAN, SKB_SIBER } from "./skb-2.ts";
import { SKB_ADMINISTRASI, SKB_ANALISIS } from "./skb-3.ts";
import { SKB_KEBIJAKAN } from "./skb-4.ts";
import { SKB_KASUS } from "./tambahan-18.ts";
import type { Modul, SubMateri } from "./types.ts";

const ALUR: SubMateri = {
  id: "SKB-ALUR",
  bank: "SKB-UMUM",
  slug: "alur-seleksi-cpns",
  judul: "Alur seleksi CPNS dari awal sampai NIP",
  ringkas: "Lima tahap yang harus dilewati, apa yang menggugurkan di tiap tahap, dan kapan masih bisa menyanggah.",
  menit: 10,
  bagian: [
    {
      judul: "Lima tahap",
      isi: [
        "Banyak pelamar hanya menyiapkan SKD, padahal tahap sebelum dan sesudahnya sama-sama bisa menggugurkan. Urutannya selalu sama, hanya jadwalnya yang berubah tiap tahun.",
      ],
      poin: [
        "Pendaftaran di SSCASN: buat akun, pilih satu instansi dan satu jabatan, unggah dokumen.",
        "Seleksi administrasi: panitia memeriksa dokumen. Lulus atau tidak lulus diumumkan, dan tersedia masa sanggah.",
        "Seleksi Kompetensi Dasar: TWK, TIU, TKP dengan sistem CAT dan nilai ambang batas.",
        "Seleksi Kompetensi Bidang: bentuknya ditentukan instansi, bisa CAT substansi, wawancara, praktik kerja, psikotes, kesehatan, atau kesamaptaan.",
        "Pengumuman kelulusan akhir, lalu pemberkasan dan usul penetapan NIP ke BKN.",
      ],
    },
    {
      judul: "Satu akun, satu pilihan",
      isi: [
        "Satu NIK hanya boleh mendaftar pada satu instansi dan satu jenis jabatan dalam satu periode. Pilihan yang sudah dikirim tidak dapat diubah, sehingga menentukan formasi adalah keputusan sekali jalan.",
        "Itu sebabnya membaca pengumuman instansi lebih dahulu lebih penting daripada mengejar tanggal pendaftaran. Pengumuman memuat kualifikasi pendidikan yang diterima, dokumen yang diminta, dan bentuk SKB yang akan dipakai.",
      ],
    },
    {
      judul: "Yang paling sering menggugurkan di administrasi",
      isi: [],
      poin: [
        "Nama jurusan pada ijazah berbeda dengan yang tercantum di pengumuman formasi.",
        "Akreditasi program studi saat kelulusan tidak sesuai syarat.",
        "Indeks prestasi di bawah batas minimal yang diminta instansi.",
        "Dokumen terunggah buram, terpotong, atau bukan berkas yang diminta.",
        "Surat lamaran atau surat pernyataan tidak memakai format resmi instansi, tidak ditandatangani, atau tidak bermeterai.",
        "Batas usia terlampaui pada saat pendaftaran, bukan pada saat pengumuman.",
      ],
    },
    {
      judul: "Masa sanggah",
      isi: [
        "Setelah pengumuman administrasi dan setelah pengumuman kelulusan akhir, pelamar diberi masa sanggah beberapa hari. Sanggahan diajukan lewat SSCASN, bukan lewat surel atau media sosial.",
        "Sanggahan hanya diterima bila kesalahan ada pada panitia. Dokumen yang salah unggah oleh pelamar sendiri bukan alasan yang diterima, jadi masa sanggah tidak bisa dipakai untuk memperbaiki berkas.",
      ],
    },
    {
      judul: "Setelah dinyatakan lulus",
      isi: [
        "Pelamar yang lulus mengisi data usul penetapan NIP, melengkapi berkas asli, dan menjalani pemeriksaan kesehatan. Setelah NIP terbit, status menjadi calon pegawai negeri sipil dengan masa percobaan satu tahun.",
        "Selama masa itu CPNS wajib mengikuti pelatihan dasar. Pengangkatan menjadi PNS penuh baru dilakukan setelah lulus pelatihan dasar dan dinyatakan sehat jasmani dan rohani.",
      ],
      poin: [
        "Mengundurkan diri setelah dinyatakan lulus umumnya dikenai sanksi tidak boleh melamar pada periode berikutnya.",
        "Gaji CPNS dibayar sebesar delapan puluh persen gaji pokok sampai diangkat menjadi PNS.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Seorang pelamar dinyatakan tidak lulus seleksi administrasi karena panitia salah membaca tanggal ijazahnya. Langkah yang tepat adalah",
      opsi: [
        "Mengirim surel ke panitia instansi",
        "Mengajukan sanggahan melalui akun SSCASN dalam masa sanggah",
        "Mendaftar ulang pada instansi lain",
        "Menunggu pengumuman kelulusan akhir",
        "Mengunggah ulang ijazah yang benar",
      ],
      kunci: 1,
      bahas: "Sanggahan hanya sah bila diajukan lewat SSCASN pada masa sanggah. Mengunggah ulang berkas tidak lagi dimungkinkan setelah masa pendaftaran ditutup.",
    },
    {
      soal: "Masa percobaan bagi calon pegawai negeri sipil adalah",
      opsi: ["Enam bulan", "Satu tahun", "Dua tahun", "Tiga tahun", "Tidak ada masa percobaan"],
      kunci: 1,
      bahas: "Masa percobaan satu tahun diisi dengan pelatihan dasar. Kelulusan pelatihan dasar menjadi syarat pengangkatan menjadi PNS.",
    },
    {
      soal: "Dalam satu periode pendaftaran, satu pelamar dapat mendaftar pada",
      opsi: [
        "Satu instansi dan satu jabatan",
        "Satu instansi dan tiga jabatan",
        "Tiga instansi dan satu jabatan",
        "Dua instansi dengan jabatan berbeda",
        "Instansi mana pun tanpa batas",
      ],
      kunci: 0,
      bahas: "Satu NIK mengikat pada satu instansi dan satu jabatan. Pilihan yang sudah dikirim tidak dapat diubah.",
    },
  ],
  rujukan: ["Pengumuman pengadaan CPNS instansi dan panduan pendaftaran SSCASN"],
};

const PENGANTAR: SubMateri = {
  id: "SKB-UMUM",
  slug: "pengantar-skb",
  judul: "Pengantar SKB: bobot, bentuk, dan cara nilainya dihitung",
  ringkas: "Siapa yang lolos ke SKB, berapa bobotnya terhadap nilai akhir, dan mengapa nilai SKD tinggi belum berarti aman.",
  menit: 11,
  bagian: [
    {
      judul: "Siapa yang masuk SKB",
      isi: [
        "Peserta yang berhak mengikuti SKB adalah mereka yang memenuhi nilai ambang batas SKD dan masuk peringkat terbaik sebanyak tiga kali jumlah kebutuhan jabatan. Formasi satu orang berarti tiga orang bersaing di SKB.",
        "Angka tiga kali itu dipakai berulang pada beberapa periode terakhir, tetapi tetap ditetapkan ulang tiap tahun lewat keputusan menteri dan pengumuman instansi. Yang mengikat adalah pengumuman resmi periode berjalan.",
      ],
    },
    {
      judul: "Bobot nilai akhir",
      isi: [
        "Nilai SKD dan SKB tidak dijumlahkan begitu saja. Keduanya diubah ke persentase lebih dahulu, lalu digabung dengan bobot yang berbeda: SKD empat puluh persen dan SKB enam puluh persen.",
        "Karena itu nilai SKD yang tinggi hanya memberi keunggulan awal yang terbatas. Peserta dengan SKD lebih rendah dapat menyalip bila SKB-nya jauh lebih baik.",
      ],
      poin: [
        "Nilai SKD diubah menjadi persen terhadap nilai maksimal SKD, yaitu 550.",
        "Nilai SKB CAT diubah menjadi persen terhadap nilai maksimal SKB, yaitu 500.",
        "Nilai akhir dihitung dari empat puluh persen persentase SKD ditambah enam puluh persen persentase SKB.",
        "Bila SKB terdiri atas lebih dari satu jenis tes, SKB CAT diberi bobot paling sedikit setengah dari keseluruhan nilai SKB.",
      ],
    },
    {
      judul: "Bentuk SKB yang mungkin dipakai",
      isi: [
        "Bentuk SKB ditentukan instansi dan diumumkan sebelum pelaksanaan. Satu instansi bisa memakai satu bentuk saja, bisa juga menggabungkan beberapa.",
      ],
      poin: [
        "SKB CAT substansi jabatan, dilaksanakan BKN dan paling umum dipakai.",
        "Wawancara oleh panel penguji instansi.",
        "Praktik kerja, misalnya mengetik, mengolah data, atau menangani perkara.",
        "Tes psikologi lanjutan.",
        "Tes kesehatan jiwa dan raga.",
        "Tes kesamaptaan atau kebugaran, terutama pada instansi penegak hukum dan pertahanan.",
        "Uji kompetensi bahasa asing pada jabatan tertentu.",
      ],
    },
    {
      judul: "Kalau nilai akhir sama",
      isi: [
        "Bila dua pelamar memperoleh nilai akhir yang sama, penentuan kelulusan memakai urutan berjenjang. Urutan ini sering ditanyakan dan jarang dibaca orang sampai selesai.",
      ],
      poin: [
        "Nilai kumulatif SKD yang lebih tinggi menang lebih dahulu.",
        "Bila masih sama, dibandingkan nilai TKP, lalu TIU, lalu TWK.",
        "Bila masih sama juga, yang dibandingkan adalah indeks prestasi atau nilai rata-rata ijazah bagi lulusan sekolah menengah.",
      ],
    },
    {
      judul: "Cara belajar substansi jabatan",
      isi: [
        "Materi SKB CAT bersumber pada tugas jabatan yang dilamar, bukan pada pengetahuan umum. Peta materinya ada di peraturan menteri tentang jabatan fungsional yang bersangkutan, yang memuat uraian tugas tiap jenjang.",
        "Mulailah dari uraian tugas itu, bukan dari kumpulan soal. Satu uraian tugas biasanya menjadi beberapa butir soal, dan pola itu jauh lebih stabil dari tahun ke tahun daripada soal yang beredar.",
      ],
      poin: [
        "Baca peraturan menteri tentang jabatan fungsional yang dilamar, bagian uraian kegiatan.",
        "Tambahkan peraturan sektoral instansi: undang-undang yang dijalankan instansi itu.",
        "Sisakan porsi untuk manajemen ASN dan nilai dasar ASN, yang hampir selalu muncul di semua jabatan.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Jumlah peserta yang dipanggil mengikuti SKB untuk satu jabatan dengan kebutuhan dua orang adalah paling banyak",
      opsi: ["Dua orang", "Tiga orang", "Empat orang", "Enam orang", "Sepuluh orang"],
      kunci: 3,
      bahas: "Paling banyak tiga kali jumlah kebutuhan, jadi dua dikali tiga sama dengan enam orang, diambil dari peringkat tertinggi yang memenuhi nilai ambang batas.",
    },
    {
      soal: "Seorang peserta memperoleh nilai SKD 440 dan nilai SKB CAT 400. Nilai akhirnya adalah",
      opsi: ["72", "76", "80", "84", "88"],
      kunci: 2,
      bahas: "Persentase SKD 440 dibagi 550 sama dengan 80 persen, dan persentase SKB 400 dibagi 500 sama dengan 80 persen. Nilai akhir 0,4 kali 80 ditambah 0,6 kali 80 sama dengan 80.",
    },
    {
      soal: "Dua pelamar memperoleh nilai akhir yang sama. Hal pertama yang dibandingkan untuk menentukan kelulusan adalah",
      opsi: [
        "Nilai TKP",
        "Nilai kumulatif SKD",
        "Indeks prestasi",
        "Usia pelamar",
        "Urutan pendaftaran",
      ],
      kunci: 1,
      bahas: "Perbandingan dimulai dari nilai kumulatif SKD. Nilai TKP, TIU, lalu TWK baru dipakai bila nilai kumulatif SKD juga sama.",
    },
  ],
  rujukan: ["Keputusan menteri tentang nilai ambang batas dan mekanisme pengadaan CPNS"],
};

const ASN: SubMateri = {
  id: "SKB-ASN",
  slug: "manajemen-asn",
  judul: "Manajemen ASN",
  ringkas: "Jenis pegawai, susunan jabatan menurut undang-undang yang berlaku, hak, larangan, dan nilai dasar BerAKHLAK.",
  menit: 13,
  bagian: [
    {
      judul: "Dua jenis pegawai ASN",
      isi: [
        "Pegawai Aparatur Sipil Negara terdiri atas Pegawai Negeri Sipil dan Pegawai Pemerintah dengan Perjanjian Kerja. Keduanya sama-sama ASN dan menjalankan tugas yang sama, tetapi berbeda pada hubungan kerjanya.",
      ],
      poin: [
        "PNS diangkat sebagai pegawai tetap dan memperoleh nomor induk pegawai secara nasional.",
        "PPPK diangkat berdasarkan perjanjian kerja untuk jangka waktu tertentu.",
        "Keduanya berhak atas penghargaan dan pengakuan yang berupa penghasilan, penghargaan motivasional, tunjangan dan fasilitas, jaminan sosial, lingkungan kerja, pengembangan diri, serta bantuan hukum.",
      ],
    },
    {
      judul: "Susunan jabatan",
      isi: [
        "Undang-undang ASN yang berlaku sekarang menyusun jabatan ASN menjadi dua kelompok besar. Pembagian ini menggantikan penggolongan lama yang membagi jabatan menjadi pimpinan tinggi, administrasi, dan fungsional secara sejajar.",
      ],
      poin: [
        "Jabatan manajerial: jabatan pimpinan tinggi utama, madya, dan pratama, serta jabatan administrator dan jabatan pengawas.",
        "Jabatan nonmanajerial: jabatan pelaksana dan jabatan fungsional.",
        "Jabatan fungsional berjenjang dari pemula dan terampil sampai ahli utama, dan kenaikan jenjangnya diukur dari hasil kerja.",
      ],
    },
    {
      judul: "Tiga fungsi dan tiga peran",
      isi: [],
      poin: [
        "Fungsi ASN: pelaksana kebijakan publik, pelayan publik, serta perekat dan pemersatu bangsa.",
        "ASN berperan sebagai perencana, pelaksana, dan pengawas penyelenggaraan tugas umum pemerintahan dan pembangunan.",
        "ASN harus bebas dari pengaruh dan intervensi golongan dan partai politik.",
      ],
    },
    {
      judul: "Nilai dasar BerAKHLAK",
      isi: [
        "Nilai dasar ASN diringkas menjadi tujuh kata yang disingkat BerAKHLAK, dengan semboyan Bangga Melayani Bangsa. Soal SKB sering memberi satu kasus dan menanyakan nilai mana yang paling tercermin, jadi kenali isi tiap nilai, bukan hanya urutannya.",
      ],
      poin: [
        "Berorientasi Pelayanan: memahami dan memenuhi kebutuhan masyarakat, ramah, cekatan, solutif.",
        "Akuntabel: jujur, bertanggung jawab, cermat, disiplin, tidak menyalahgunakan kewenangan.",
        "Kompeten: meningkatkan kemampuan diri dan membantu orang lain belajar.",
        "Harmonis: menghargai perbedaan dan membangun lingkungan kerja yang kondusif.",
        "Loyal: menjaga nama baik sesama ASN, pimpinan, instansi, dan negara, serta menjaga rahasia jabatan.",
        "Adaptif: cepat menyesuaikan diri, terus berinovasi, bertindak proaktif.",
        "Kolaboratif: memberi kesempatan berbagai pihak berkontribusi dan menggerakkan sumber daya bersama.",
      ],
    },
    {
      judul: "Larangan dan disiplin",
      isi: [
        "Aturan disiplin membagi hukuman menjadi ringan, sedang, dan berat. Yang paling sering ditanyakan adalah perbuatan yang langsung masuk kategori berat.",
      ],
      poin: [
        "Menjadi anggota atau pengurus partai politik termasuk pelanggaran berat.",
        "Memberikan dukungan kepada calon dalam pemilihan dengan cara yang melanggar netralitas.",
        "Menyalahgunakan wewenang dan menerima gratifikasi yang berhubungan dengan jabatan.",
        "Tidak masuk kerja tanpa alasan sah secara kumulatif melewati batas yang diatur.",
        "Hukuman disiplin berat mencakup penurunan jabatan, pembebasan dari jabatan, dan pemberhentian.",
      ],
    },
    {
      judul: "Penilaian kinerja",
      isi: [
        "Kinerja ASN dinilai dari sasaran kinerja pegawai yang disepakati dengan atasan pada awal tahun, lalu dievaluasi secara berkala. Penilaian tidak lagi menghitung angka kredit dari butir kegiatan satu per satu, melainkan dari capaian kinerja yang disepakati.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Menurut undang-undang tentang aparatur sipil negara yang berlaku, jabatan ASN terdiri atas",
      opsi: [
        "Jabatan pimpinan tinggi, administrasi, dan fungsional",
        "Jabatan manajerial dan jabatan nonmanajerial",
        "Jabatan struktural dan jabatan fungsional",
        "Jabatan tetap dan jabatan kontrak",
        "Jabatan pusat dan jabatan daerah",
      ],
      kunci: 1,
      bahas: "Penggolongan menjadi manajerial dan nonmanajerial menggantikan pembagian lama. Jabatan pelaksana dan fungsional masuk kelompok nonmanajerial.",
    },
    {
      soal: "Seorang pegawai menolak memberi keterangan palsu kepada pemeriksa meskipun diminta atasannya. Nilai dasar ASN yang paling tercermin adalah",
      opsi: ["Harmonis", "Adaptif", "Akuntabel", "Kolaboratif", "Kompeten"],
      kunci: 2,
      bahas: "Akuntabel menuntut kejujuran dan tanggung jawab atas kepercayaan yang diberikan. Loyal tidak berarti mengikuti perintah yang melanggar hukum.",
    },
    {
      soal: "Fungsi pegawai ASN menurut undang-undang adalah",
      opsi: [
        "Pelaksana kebijakan publik, pelayan publik, perekat dan pemersatu bangsa",
        "Perencana, pelaksana, dan pengawas",
        "Pengatur, penindak, dan pengawas",
        "Pelayan publik, pengawas, dan penegak hukum",
        "Pembuat kebijakan, pelaksana, dan penilai",
      ],
      kunci: 0,
      bahas: "Perencana, pelaksana, dan pengawas adalah peran ASN, bukan fungsinya. Soal sering menukar keduanya.",
    },
  ],
  rujukan: ["Undang-undang tentang Aparatur Sipil Negara dan peraturan pemerintah tentang manajemen PNS"],
};

const SPBE: SubMateri = {
  id: "SKB-SPBE",
  bank: "SKB-TIK",
  slug: "spbe-dan-pemerintahan-digital",
  judul: "SPBE dan pemerintahan digital",
  ringkas: "Sistem pemerintahan berbasis elektronik, arsitektur nasional, keterpaduan layanan, dan istilah yang selalu keluar.",
  menit: 12,
  bagian: [
    {
      judul: "Apa yang dimaksud SPBE",
      isi: [
        "Sistem Pemerintahan Berbasis Elektronik adalah penyelenggaraan pemerintahan yang memanfaatkan teknologi informasi dan komunikasi untuk memberikan layanan kepada pengguna. Dasarnya peraturan presiden tentang SPBE, yang kemudian diubah untuk mengatur arsitektur SPBE nasional.",
        "Tujuannya bukan sekadar memindahkan layanan ke daring, melainkan membuat layanan antarinstansi terpadu sehingga masyarakat tidak diminta data yang sudah dimiliki pemerintah.",
      ],
    },
    {
      judul: "Unsur yang dinilai",
      isi: [
        "Penilaian kematangan SPBE tiap instansi dilakukan berkala. Soal biasanya menanyakan domain penilaiannya.",
      ],
      poin: [
        "Domain kebijakan SPBE.",
        "Domain tata kelola SPBE.",
        "Domain manajemen SPBE.",
        "Domain layanan SPBE.",
        "Manajemen SPBE mencakup manajemen risiko, keamanan informasi, data, aset teknologi informasi, sumber daya manusia, pengetahuan, perubahan, dan layanan.",
      ],
    },
    {
      judul: "Keterpaduan layanan",
      isi: [
        "Keterpaduan dibangun dengan arsitektur bersama dan sarana berbagi data, bukan dengan satu aplikasi raksasa. Istilah berikut sering muncul di soal.",
      ],
      poin: [
        "Arsitektur SPBE: kerangka yang menyelaraskan proses bisnis, data, infrastruktur, aplikasi, dan keamanan.",
        "Peta rencana SPBE: dokumen perencanaan yang menjabarkan arsitektur menjadi program dan kegiatan.",
        "Pusat Data Nasional: tempat penyimpanan dan pengolahan data pemerintah yang dipakai bersama.",
        "Sistem penghubung layanan pemerintah: sarana pertukaran data antarinstansi.",
        "Portal layanan publik: satu pintu bagi masyarakat untuk mengakses layanan.",
        "Interoperabilitas: kemampuan sistem berbeda saling bertukar data dan memakainya.",
      ],
    },
    {
      judul: "Transformasi digital dan layanan prioritas",
      isi: [
        "Percepatan transformasi digital diarahkan pada sejumlah layanan prioritas yang menyentuh langsung masyarakat, antara lain pendidikan, kesehatan, bantuan sosial, administrasi kependudukan, pembayaran, identitas digital, dan layanan aparatur.",
        "Penyelenggaraan teknisnya dipercayakan kepada badan penyelenggara teknologi pemerintah. Inti gagasannya satu: pengguna cukup sekali memasukkan data, lalu dipakai bersama antarinstansi dengan persetujuan.",
      ],
    },
    {
      judul: "Keamanan informasi",
      isi: [
        "Tiga sasaran keamanan informasi adalah kerahasiaan, keutuhan, dan ketersediaan. Ketiganya menjadi dasar pengaturan sistem elektronik pemerintah.",
      ],
      poin: [
        "Kerahasiaan: data hanya dapat diakses pihak yang berhak.",
        "Keutuhan: data tidak berubah tanpa izin.",
        "Ketersediaan: data dan layanan dapat diakses saat dibutuhkan.",
        "Sertifikat elektronik dipakai untuk menjamin keaslian dokumen dan tanda tangan elektronik.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Kemampuan dua sistem elektronik berbeda untuk saling bertukar data dan menggunakannya disebut",
      opsi: ["Integrasi fisik", "Interoperabilitas", "Virtualisasi", "Redundansi", "Normalisasi"],
      kunci: 1,
      bahas: "Interoperabilitas adalah syarat keterpaduan layanan. Integrasi fisik menyatukan perangkat, bukan menyatukan makna data.",
    },
    {
      soal: "Sarana yang dipakai untuk pertukaran data antarinstansi pemerintah disebut",
      opsi: [
        "Portal layanan publik",
        "Pusat Data Nasional",
        "Sistem penghubung layanan pemerintah",
        "Peta rencana SPBE",
        "Arsitektur SPBE",
      ],
      kunci: 2,
      bahas: "Pusat Data Nasional menyimpan dan mengolah, sedangkan sistem penghubung yang mengalirkan data antarinstansi.",
    },
    {
      soal: "Sasaran keamanan informasi yang menjamin data tidak berubah tanpa izin adalah",
      opsi: ["Kerahasiaan", "Keutuhan", "Ketersediaan", "Keterlacakan", "Keaslian"],
      kunci: 1,
      bahas: "Keutuhan menjaga data tetap utuh dan benar. Kerahasiaan mengatur siapa yang boleh melihat, ketersediaan mengatur kapan dapat diakses.",
    },
  ],
  rujukan: ["Peraturan presiden tentang Sistem Pemerintahan Berbasis Elektronik dan perubahannya"],
};

const INFORMATIKA: SubMateri = {
  id: "SKB-INFO",
  bank: "SKB-TIK",
  slug: "substansi-informatika",
  judul: "Substansi informatika dan pranata komputer",
  ringkas: "Jaringan, basis data, pemrograman, keamanan, dan aturan hukum digital yang paling sering ditanyakan.",
  menit: 15,
  bagian: [
    {
      judul: "Jaringan komputer",
      isi: [
        "Model lapisan dipakai untuk menjelaskan letak sebuah masalah. Soal biasanya menanyakan lapisan mana yang menangani sesuatu, atau protokol mana yang dipakai.",
      ],
      poin: [
        "Tujuh lapisan model OSI dari bawah: fisik, tautan data, jaringan, transpor, sesi, presentasi, aplikasi.",
        "Perutean dan alamat IP berada di lapisan jaringan, sedangkan alamat MAC di lapisan tautan data.",
        "TCP menjamin urutan dan pengiriman ulang, UDP tidak menjamin tetapi lebih cepat.",
        "HTTP memakai porta 80, HTTPS 443, SSH 22, DNS 53, SMTP 25.",
        "DNS menerjemahkan nama menjadi alamat IP, DHCP membagikan alamat IP secara otomatis.",
        "Alamat IPv4 panjangnya 32 bit, IPv6 panjangnya 128 bit.",
      ],
    },
    {
      judul: "Basis data",
      isi: [
        "Normalisasi mengurangi perulangan data dan anomali saat menyisipkan, mengubah, atau menghapus baris.",
      ],
      poin: [
        "Bentuk normal pertama: tiap kolom berisi satu nilai tunggal, tidak ada kelompok berulang.",
        "Bentuk normal kedua: sudah 1NF dan tiap kolom bukan kunci bergantung penuh pada seluruh kunci utama.",
        "Bentuk normal ketiga: sudah 2NF dan tidak ada kolom bukan kunci yang bergantung pada kolom bukan kunci lain.",
        "Kunci utama mengidentifikasi baris secara unik, kunci tamu menghubungkan ke tabel lain.",
        "Perintah SQL dikelompokkan menjadi DDL untuk struktur, DML untuk isi, DCL untuk hak akses, dan TCL untuk transaksi.",
        "Sifat transaksi disingkat ACID: atomicity, consistency, isolation, durability.",
      ],
    },
    {
      judul: "Pemrograman dan algoritma",
      isi: [],
      poin: [
        "Notasi O besar menyatakan pertumbuhan waktu terhadap ukuran masukan.",
        "Pencarian biner berjalan O(log n) tetapi mensyaratkan data terurut.",
        "Pengurutan gelembung dan sisip berjalan O(n kuadrat), sedangkan gabung dan cepat rata-rata O(n log n).",
        "Tumpukan memakai urutan masuk terakhir keluar pertama, antrean memakai masuk pertama keluar pertama.",
        "Empat pilar pemrograman berorientasi objek: pembungkusan, pewarisan, polimorfisme, abstraksi.",
      ],
    },
    {
      judul: "Pengembangan sistem",
      isi: [
        "Daur hidup pengembangan perangkat lunak umumnya meliputi analisis kebutuhan, perancangan, pembuatan, pengujian, penerapan, dan pemeliharaan.",
      ],
      poin: [
        "Model air terjun berjalan berurutan dan sulit mundur, cocok untuk kebutuhan yang sudah pasti.",
        "Model tangkas bekerja dalam iterasi pendek dengan umpan balik pengguna di tiap iterasi.",
        "Pengujian kotak hitam menguji keluaran tanpa melihat kode, kotak putih menguji jalur di dalam kode.",
        "Pemeliharaan biasanya memakan porsi biaya terbesar sepanjang umur sistem.",
      ],
    },
    {
      judul: "Keamanan dan hukum digital",
      isi: [],
      poin: [
        "Pengelabuan adalah upaya memperoleh data dengan menyamar sebagai pihak tepercaya.",
        "Perangkat pemeras mengunci data dan meminta tebusan; pencegahan utamanya cadangan data yang terpisah.",
        "Penyuntikan SQL dicegah dengan kueri berparameter, bukan dengan menyaring kata.",
        "Undang-undang informasi dan transaksi elektronik mengatur keabsahan dokumen dan tanda tangan elektronik serta perbuatan yang dilarang.",
        "Undang-undang pelindungan data pribadi mengatur dasar pemrosesan, hak subjek data, serta kewajiban pengendali dan prosesor data.",
        "Data pribadi dibagi menjadi data yang bersifat umum dan data yang bersifat spesifik, misalnya data kesehatan, biometrik, dan catatan kejahatan.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Protokol yang menjamin urutan paket dan mengirim ulang paket yang hilang adalah",
      opsi: ["UDP", "TCP", "ICMP", "ARP", "IP"],
      kunci: 1,
      bahas: "TCP berorientasi sambungan dan menjamin keutuhan urutan. UDP lebih cepat tetapi tidak menjamin paket sampai.",
    },
    {
      soal: "Sebuah tabel sudah memenuhi bentuk normal kedua. Agar memenuhi bentuk normal ketiga, yang harus dihilangkan adalah",
      opsi: [
        "Kolom berisi lebih dari satu nilai",
        "Ketergantungan sebagian pada kunci utama",
        "Ketergantungan antarkolom bukan kunci",
        "Kunci tamu yang menunjuk tabel lain",
        "Baris yang terduplikasi",
      ],
      kunci: 2,
      bahas: "Ketergantungan sebagian dibereskan di bentuk normal kedua. Bentuk normal ketiga menghapus ketergantungan transitif antarkolom bukan kunci.",
    },
    {
      soal: "Pencarian biner pada data sebanyak seribu elemen membutuhkan perbandingan paling banyak sekitar",
      opsi: ["3", "10", "32", "100", "1000"],
      kunci: 1,
      bahas: "Pencarian biner berjalan O(log n) dengan basis dua. Dua pangkat sepuluh sama dengan 1024, jadi sepuluh perbandingan sudah cukup.",
    },
    {
      soal: "Cara paling tepat mencegah penyuntikan SQL adalah",
      opsi: [
        "Menyaring kata kunci SQL dari masukan",
        "Memakai kueri berparameter",
        "Menyembunyikan pesan galat",
        "Membatasi panjang masukan",
        "Mengganti nama tabel",
      ],
      kunci: 1,
      bahas: "Kueri berparameter memisahkan perintah dari data, sehingga masukan tidak pernah diperlakukan sebagai perintah. Menyaring kata selalu dapat dilewati.",
    },
  ],
  rujukan: ["Peraturan menteri tentang Jabatan Fungsional Pranata Komputer dan peraturan tentang informasi elektronik serta pelindungan data pribadi"],
};

const WAWANCARA: SubMateri = {
  id: "SKB-WAWANCARA",
  bank: "SKB-UMUM",
  slug: "wawancara-skb",
  judul: "Wawancara SKB",
  ringkas: "Apa yang dinilai panel, pertanyaan yang hampir selalu muncul, dan cara menjawab yang tidak terdengar dihafal.",
  menit: 11,
  bagian: [
    {
      judul: "Yang dinilai",
      isi: [
        "Wawancara SKB bukan wawancara kerja swasta. Panel memakai lembar penilaian dengan aspek tetap, sehingga jawaban yang menyenangkan tetapi tidak menyentuh aspek yang dinilai tidak menambah angka.",
      ],
      poin: [
        "Integritas: kesediaan menolak hal yang salah meski merugikan diri sendiri.",
        "Motivasi menjadi ASN: alasan yang berhubungan dengan tugas jabatan, bukan dengan rasa aman.",
        "Pemahaman tugas jabatan yang dilamar.",
        "Kemampuan berkomunikasi dan menyusun jawaban secara runtut.",
        "Kesesuaian riwayat pendidikan dan pengalaman dengan jabatan.",
      ],
    },
    {
      judul: "Pertanyaan yang hampir selalu muncul",
      isi: [],
      poin: [
        "Ceritakan tentang diri Anda secara singkat.",
        "Mengapa memilih instansi ini dan jabatan ini.",
        "Apa yang Anda ketahui tentang tugas jabatan yang dilamar.",
        "Bagaimana bila ditempatkan jauh dari keluarga.",
        "Apa yang Anda lakukan bila diminta atasan melakukan sesuatu yang menyalahi aturan.",
        "Kelebihan dan kekurangan Anda, beserta contohnya.",
        "Apa rencana Anda lima tahun ke depan sebagai ASN.",
      ],
    },
    {
      judul: "Cara menyusun jawaban",
      isi: [
        "Jawaban yang kuat berisi peristiwa, bukan sifat. Pakai urutan empat langkah: keadaan yang dihadapi, tugas Anda di dalamnya, tindakan yang Anda ambil, dan hasilnya.",
        "Satu contoh nyata dengan angka atau akibat yang jelas lebih dipercaya daripada tiga kalimat sifat baik. Siapkan tiga peristiwa saja dari pengalaman kuliah, magang, atau organisasi, lalu pakai berulang untuk pertanyaan yang berbeda.",
      ],
    },
    {
      judul: "Yang menurunkan nilai",
      isi: [],
      poin: [
        "Menyebut alasan melamar karena ingin pekerjaan tetap atau karena dorongan orang tua, tanpa dikaitkan dengan tugas jabatan.",
        "Menyatakan keberatan ditempatkan di daerah tertentu, padahal surat pernyataan kesediaan sudah ditandatangani saat mendaftar.",
        "Menjawab pertanyaan integritas dengan jalan tengah, misalnya akan mengikuti perintah atasan yang salah demi menjaga hubungan.",
        "Menjelekkan tempat kerja atau atasan sebelumnya.",
        "Tidak tahu nama jabatan yang dilamar atau tugas pokoknya.",
      ],
    },
    {
      judul: "Persiapan praktis",
      isi: [
        "Baca ulang pengumuman jabatan dan peraturan tentang jabatan fungsional yang dilamar, lalu ringkas tugasnya menjadi tiga kalimat yang dapat Anda ucapkan tanpa membaca.",
        "Siapkan juga satu hal konkret yang ingin Anda perbaiki di instansi itu dengan kemampuan Anda. Pertanyaan tentang rencana lima tahun hampir selalu bermuara ke sana.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Dalam wawancara SKB, jawaban yang paling kuat untuk pertanyaan tentang kelebihan diri adalah",
      opsi: [
        "Menyebut tiga sifat baik secara berurutan",
        "Menyebut satu kemampuan disertai peristiwa nyata dan hasilnya",
        "Menyebut nilai indeks prestasi",
        "Menyebut sifat yang sesuai dengan nilai instansi",
        "Menyerahkan penilaian kepada panel",
      ],
      kunci: 1,
      bahas: "Panel menilai bukti, bukan pernyataan sifat. Peristiwa dengan hasil yang jelas dapat ditelusuri lewat pertanyaan lanjutan.",
    },
    {
      soal: "Ditanya kesediaan ditempatkan di daerah terpencil, jawaban yang tepat adalah",
      opsi: [
        "Menyatakan keberatan dengan alasan keluarga",
        "Menyatakan bersedia sesuai surat pernyataan yang sudah ditandatangani",
        "Menyatakan bersedia asal ada tunjangan tambahan",
        "Menyatakan akan memikirkannya setelah lulus",
        "Menanyakan kemungkinan pindah setelah satu tahun",
      ],
      kunci: 1,
      bahas: "Kesediaan ditempatkan di seluruh wilayah Indonesia sudah dinyatakan saat mendaftar. Menariknya kembali di wawancara menunjukkan ketidaksesuaian.",
    },
  ],
  rujukan: ["Pengumuman pelaksanaan SKB instansi"],
};

const TAMBAHAN: SubMateri = {
  id: "SKB-LAIN",
  bank: "SKB-UMUM",
  slug: "praktik-kesamaptaan-dan-kesehatan",
  judul: "Praktik kerja, kesamaptaan, dan tes kesehatan",
  ringkas: "Bentuk SKB selain CAT: apa yang diukur, cara persiapannya, dan hal yang menggugurkan.",
  menit: 10,
  bagian: [
    {
      judul: "Praktik kerja",
      isi: [
        "Praktik kerja menguji keterampilan yang dipakai sehari-hari pada jabatan itu. Bentuknya sangat berbeda antarjabatan, dan selalu diumumkan sebelum pelaksanaan.",
      ],
      poin: [
        "Jabatan pengolah data: mengetik cepat dan tepat, mengolah tabel, membuat laporan sederhana.",
        "Jabatan teknis komputer: memasang jaringan, menyusun kueri, atau menulis program kecil.",
        "Jabatan hukum: menyusun pertimbangan atau mengulas berkas perkara.",
        "Jabatan kesehatan: peragaan tindakan sesuai prosedur.",
        "Nilai praktik sering ditentukan ketelitian, bukan kecepatan. Pekerjaan setengah jadi yang rapi lebih bernilai daripada yang selesai tetapi salah.",
      ],
    },
    {
      judul: "Kesamaptaan",
      isi: [
        "Tes kesamaptaan dipakai instansi penegak hukum, pemasyarakatan, pertahanan, dan sejenisnya. Umumnya terdiri atas lari dua belas menit, lalu rangkaian gerakan berkekuatan.",
      ],
      poin: [
        "Samapta A: lari selama dua belas menit, dinilai dari jarak tempuh.",
        "Samapta B: gerakan seperti angkat tubuh atau gantung siku, baring duduk, angkat badan, dan lari membentuk angka delapan.",
        "Ambang nilainya berbeda menurut jenis kelamin dan usia, dan diumumkan instansi.",
        "Persiapan hanya berhasil bila dimulai berminggu-minggu sebelumnya. Latihan mendadak justru menaikkan risiko cedera saat tes.",
      ],
    },
    {
      judul: "Tes kesehatan",
      isi: [
        "Pemeriksaan kesehatan dilakukan rumah sakit yang ditunjuk. Pemeriksaan umum meliputi tekanan darah, penglihatan, pendengaran, rekam jantung, foto dada, serta pemeriksaan darah dan air seni.",
      ],
      poin: [
        "Beberapa jabatan menetapkan syarat khusus, misalnya tidak buta warna atau batas minus penglihatan.",
        "Hasil pemeriksaan narkotika yang positif menggugurkan.",
        "Syarat sehat jasmani dan rohani tetap diperiksa lagi pada tahap pemberkasan sebelum penetapan NIP.",
        "Penyandang disabilitas yang melamar pada formasi khusus dinilai berdasarkan kemampuan menjalankan tugas jabatan, bukan berdasarkan jenis disabilitasnya.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Tes kesamaptaan A pada umumnya berupa",
      opsi: [
        "Lari selama dua belas menit",
        "Baring duduk selama satu menit",
        "Lari membentuk angka delapan",
        "Angkat tubuh sebanyak-banyaknya",
        "Renang lima puluh meter",
      ],
      kunci: 0,
      bahas: "Samapta A mengukur daya tahan lewat jarak tempuh selama dua belas menit. Gerakan kekuatan termasuk samapta B.",
    },
    {
      soal: "Dalam tes praktik kerja pengolahan data, yang umumnya paling menentukan nilai adalah",
      opsi: [
        "Kecepatan mengetik",
        "Ketelitian hasil",
        "Penggunaan pintasan papan ketik",
        "Jumlah berkas yang dibuka",
        "Tampilan laporan",
      ],
      kunci: 1,
      bahas: "Pekerjaan pengolahan data dinilai dari kebenaran hasil. Kecepatan hanya berguna bila hasilnya benar.",
    },
  ],
  rujukan: ["Pengumuman pelaksanaan SKB instansi dan ketentuan pemeriksaan kesehatan pengadaan CPNS"],
};

export const SKB: Modul = {
  id: "SKB",
  slug: "skb",
  judul: "Seleksi Kompetensi Bidang",
  ringkas: "Tahap setelah SKD dan penentu enam puluh persen nilai akhir. Alur seleksi, manajemen ASN, SPBE, substansi informatika, wawancara, dan tes lanjutan.",
  subs: [ALUR, PENGANTAR, ASN, SKB_ADMINISTRASI, SKB_PELAYANAN, SKB_KEBIJAKAN, SKB_KEUANGAN, SPBE, SKB_SIBER, INFORMATIKA, SKB_ANALISIS, SKB_KASUS, WAWANCARA, TAMBAHAN],
};
