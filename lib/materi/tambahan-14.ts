import type { SubMateri } from "./types.ts";

export const TIU_FIGURAL2: SubMateri = {
  id: "TIU-FIG2",
  bank: "TIU-FIG",
  slug: "figural-ketidaksamaan-dan-serial",
  judul: "Figural: ketidaksamaan dan serial",
  ringkas: "Dua bentuk soal figural selain analogi: mencari gambar yang berbeda sendiri, dan melanjutkan rangkaian yang berubah bertahap.",
  menit: 12,
  bagian: [
    {
      judul: "Ketidaksamaan: cari aturannya, bukan gambarnya",
      isi: [
        "Soal ketidaksamaan memberi lima gambar dan meminta satu yang tidak sekelompok. Kesalahan yang paling sering adalah mencari gambar yang tampak aneh. Yang benar adalah mencari aturan yang dipenuhi empat gambar, lalu melihat gambar mana yang melanggarnya.",
        "Bila dua aturan berlaku sekaligus, ambil aturan yang dipenuhi tepat empat gambar. Aturan yang dipenuhi tiga atau lima bukan jawabannya.",
      ],
      poin: [
        "Hitung jumlah unsurnya: sisi, sudut, titik, garis.",
        "Periksa arah: menghadap kiri atau kanan, berputar searah jarum jam atau sebaliknya.",
        "Periksa sifat bangunnya: tertutup atau terbuka, simetris atau tidak.",
        "Periksa warna atau arsirannya: berapa bagian yang hitam.",
      ],
    },
    {
      judul: "Serial: satu perubahan pada satu waktu",
      isi: [
        "Soal serial memberi tiga atau empat gambar berurutan lalu meminta lanjutannya. Rahasianya adalah memeriksa satu jenis perubahan saja dari gambar pertama ke gambar kedua, lalu memastikan perubahan itu berlaku ke gambar ketiga.",
      ],
      poin: [
        "Pertambahan atau pengurangan unsur, biasanya satu demi satu.",
        "Perputaran dengan sudut tetap: sembilan puluh atau empat puluh lima derajat tiap langkah.",
        "Perpindahan tempat: satu unsur bergeser searah jarum jam.",
        "Pergantian warna selang-seling.",
        "Pencerminan terhadap sumbu datar atau tegak.",
      ],
    },
    {
      judul: "Ketika dua aturan berjalan bersamaan",
      isi: [
        "Soal yang sulit biasanya menggabungkan dua perubahan, misalnya bentuk berputar sekaligus jumlah titik bertambah. Tanganilah satu per satu: tentukan dahulu lanjutan menurut aturan pertama, singkirkan pilihan yang tidak memenuhinya, baru periksa aturan kedua pada sisa pilihan.",
        "Cara ini hampir selalu menyisakan satu pilihan setelah dua penyaringan, tanpa perlu memeriksa seluruh pilihan sampai tuntas.",
      ],
    },
    {
      judul: "Membaca pilihan lebih dahulu",
      isi: [
        "Pada soal figural, pilihan jawaban sering lebih cepat dibaca daripada polanya. Bila empat pilihan memiliki jumlah unsur yang sama dan satu berbeda, kemungkinan besar jumlah unsur bukan aturan yang diuji. Perbedaan yang tersebar merata antarpilihan justru menunjukkan ciri mana yang sedang diuji.",
      ],
    },
    {
      judul: "Batas waktu",
      isi: [
        "Soal figural mudah membuat orang terpaku. Bila dalam dua puluh detik aturannya belum terlihat, tandai dan lanjutkan. Satu soal figural bernilai sama dengan satu soal numerik yang dapat Anda selesaikan dalam sepuluh detik.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Perhatikan lima gambar berikut.\n\n1) △△△   2) □□□   3) ○○○   4) ◇◇   5) ☆☆☆\n\nGambar yang tidak sekelompok adalah",
      opsi: ["Gambar 1", "Gambar 2", "Gambar 3", "Gambar 4", "Gambar 5"],
      kunci: 3,
      bahas: "Empat gambar memuat tiga bangun, sedangkan gambar keempat hanya dua. Bentuk bangunnya memang berbeda-beda pada semuanya, sehingga bentuk bukan aturan yang diuji.",
    },
    {
      soal: "Perhatikan deret gambar berikut.\n\n↑   →   ↓   ←   …\n\nGambar yang tepat melanjutkannya adalah",
      opsi: ["↑", "→", "↓", "←", "↖"],
      kunci: 0,
      bahas: "Anak panah berputar sembilan puluh derajat searah jarum jam tiap langkah. Setelah ke kiri, putaran berikutnya kembali ke atas.",
    },
    {
      soal: "Perhatikan deret gambar berikut.\n\n●○○○   ●●○○   ●●●○   …\n\nGambar yang tepat melanjutkannya adalah",
      opsi: ["○○○○", "●●○○", "●●●○", "●●●●", "○●●●"],
      kunci: 3,
      bahas: "Lingkaran hitam bertambah satu tiap langkah sementara jumlah seluruhnya tetap empat, sehingga langkah keempat seluruhnya hitam.",
    },
  ],
  rujukan: ["Kisi-kisi kemampuan figural, butir ketidaksamaan dan serial"],
};

export const TWK_SIMBOL: SubMateri = {
  id: "TWK-SIMBOL",
  bank: "TWK-NAS",
  slug: "simbol-negara-dan-lagu-kebangsaan",
  judul: "Bendera, bahasa, lambang negara, dan lagu kebangsaan",
  ringkas: "Ukuran bendera, aturan pengibaran, bagian lambang Garuda, dan ketentuan menyanyikan Indonesia Raya.",
  menit: 12,
  bagian: [
    {
      judul: "Empat hal yang diatur satu undang-undang",
      isi: [
        "Bendera, bahasa, lambang negara, dan lagu kebangsaan diatur dalam satu undang-undang tersendiri. Soal TWK sering mengambil angka-angka kecil dari aturan ini karena mudah dibuat pilihan jawabannya.",
      ],
    },
    {
      judul: "Bendera Negara Sang Merah Putih",
      isi: [],
      poin: [
        "Berbentuk empat persegi panjang dengan lebar dua pertiga dari panjangnya.",
        "Warna merah di bagian atas dan putih di bagian bawah, keduanya berukuran sama.",
        "Bendera pusaka adalah bendera yang dikibarkan pada 17 Agustus 1945, kini disimpan dan hanya dikeluarkan untuk upacara kenegaraan.",
        "Dikibarkan setiap hari di istana, gedung lembaga negara, kantor pemerintahan, dan sekolah.",
        "Dikibarkan setengah tiang sebagai tanda berkabung, dan dinaikkan penuh lebih dahulu sebelum diturunkan setengah.",
        "Dilarang merobek, menginjak, memakai sebagai pembungkus barang, atau memasang lambang dan huruf di atasnya.",
      ],
    },
    {
      judul: "Lambang Negara Garuda Pancasila",
      isi: [
        "Angka-angka pada bulu Garuda menandai tanggal proklamasi, dan inilah bagian yang paling sering ditanyakan.",
      ],
      poin: [
        "Tujuh belas bulu pada masing-masing sayap, menandai tanggal.",
        "Delapan bulu pada ekor, menandai bulan.",
        "Empat puluh lima bulu pada leher, menandai tahun.",
        "Sembilan belas bulu di bawah perisai atau pada pangkal ekor, melengkapi angka tahun.",
        "Perisai memuat lima lambang sila, dengan garis tebal mendatar yang melambangkan garis khatulistiwa.",
        "Semboyan Bhinneka Tunggal Ika tertulis pada pita yang dicengkeram kedua kaki Garuda.",
      ],
    },
    {
      judul: "Lagu Kebangsaan Indonesia Raya",
      isi: [],
      poin: [
        "Diciptakan Wage Rudolf Supratman dan pertama kali diperdengarkan pada Kongres Pemuda Kedua tahun 1928.",
        "Dinyanyikan pada upacara pengibaran atau penurunan bendera, dan pada acara resmi kenegaraan.",
        "Ketika dinyanyikan atau diperdengarkan, semua yang hadir berdiri tegak tanpa topi, kecuali yang mengenakan seragam tertentu.",
        "Dilarang mengubah nada, irama, kata-kata, dan gubahannya, serta memakainya untuk iklan atau tujuan dagang.",
      ],
    },
    {
      judul: "Bahasa negara",
      isi: [],
      poin: [
        "Bahasa Indonesia adalah bahasa negara menurut Pasal 36 UUD 1945.",
        "Wajib dipakai dalam peraturan perundang-undangan, dokumen resmi negara, pidato resmi, dan nama bangunan serta lembaga.",
        "Bahasa daerah dan bahasa asing tetap dapat dipakai sebagai pendamping, bukan pengganti.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Jumlah bulu pada masing-masing sayap Garuda Pancasila adalah",
      opsi: ["Delapan", "Tujuh belas", "Sembilan belas", "Empat puluh lima", "Lima"],
      kunci: 1,
      bahas: "Tujuh belas bulu sayap menandai tanggal, delapan bulu ekor menandai bulan, dan empat puluh lima bulu leher menandai tahun.",
    },
    {
      soal: "Sebelum diturunkan menjadi setengah tiang, bendera negara terlebih dahulu",
      opsi: ["Dilipat", "Dinaikkan penuh sampai ke puncak tiang", "Diturunkan sepenuhnya", "Diganti dengan bendera baru", "Dikibarkan terbalik"],
      kunci: 1,
      bahas: "Bendera dinaikkan sampai puncak lebih dahulu, baru diturunkan ke setengah tiang. Urutan ini sering ditanyakan.",
    },
    {
      soal: "Perbandingan lebar dan panjang Bendera Negara Sang Merah Putih adalah",
      opsi: ["1 banding 2", "2 banding 3", "3 banding 4", "3 banding 5", "1 banding 1"],
      kunci: 1,
      bahas: "Lebarnya dua pertiga dari panjangnya, sehingga perbandingannya dua banding tiga.",
    },
  ],
  rujukan: ["Undang-undang tentang Bendera, Bahasa, dan Lambang Negara, serta Lagu Kebangsaan"],
};

export const TWK_ANTIKORUPSI: SubMateri = {
  id: "TWK-ANTIKORUPSI",
  bank: "TWK-INT",
  slug: "pencegahan-korupsi-dan-pengaduan",
  judul: "Pencegahan korupsi dan saluran pengaduan",
  ringkas: "Tujuh bentuk korupsi menurut undang-undang, beda suap dan gratifikasi, serta ke mana melapor dan perlindungan bagi pelapor.",
  menit: 13,
  bagian: [
    {
      judul: "Tujuh bentuk korupsi",
      isi: [
        "Undang-undang tentang pemberantasan tindak pidana korupsi memuat banyak pasal, tetapi dapat dikelompokkan menjadi tujuh bentuk. Mengenali kelompoknya lebih berguna daripada menghafal nomor pasalnya.",
      ],
      poin: [
        "Merugikan keuangan negara.",
        "Suap-menyuap.",
        "Penggelapan dalam jabatan.",
        "Pemerasan.",
        "Perbuatan curang, misalnya pada pemborongan atau penyerahan barang.",
        "Benturan kepentingan dalam pengadaan.",
        "Gratifikasi.",
      ],
    },
    {
      judul: "Suap, gratifikasi, dan pemerasan",
      isi: [
        "Ketiganya sering tertukar, padahal bedanya terletak pada siapa yang memulai dan ada tidaknya kesepakatan.",
      ],
      poin: [
        "Suap: ada kesepakatan, ada maksud memengaruhi keputusan. Pemberi dan penerima sama-sama bersalah.",
        "Gratifikasi: pemberian tanpa kesepakatan, tetapi berhubungan dengan jabatan. Menjadi suap bila tidak dilaporkan dalam tenggat yang ditentukan.",
        "Pemerasan: pegawai yang memaksa dengan menyalahgunakan kewenangannya.",
        "Pemberian yang tidak wajib dilaporkan antara lain hadiah dalam hubungan keluarga dan hidangan yang berlaku umum, sepanjang tidak berhubungan dengan jabatan.",
      ],
    },
    {
      judul: "Benturan kepentingan",
      isi: [
        "Benturan kepentingan terjadi ketika kepentingan pribadi seorang pegawai berpotensi memengaruhi keputusan jabatannya. Tidak perlu menunggu keputusannya menyimpang; potensinya saja sudah harus dilaporkan.",
      ],
      poin: [
        "Memutuskan hal yang melibatkan saudara, pasangan, atau perusahaan sendiri.",
        "Merangkap jabatan pada pihak yang diawasi.",
        "Menerima pekerjaan sampingan dari pihak yang berurusan dengan unit kerjanya.",
        "Langkah yang benar adalah menyatakan hubungan itu secara terbuka dan mengundurkan diri dari pengambilan keputusannya.",
      ],
    },
    {
      judul: "Ke mana melapor",
      isi: [],
      poin: [
        "Saluran pengaduan internal instansi, biasanya dikelola inspektorat.",
        "Aparat pengawas internal pemerintah untuk dugaan penyimpangan pengelolaan.",
        "Komisi Pemberantasan Korupsi, kepolisian, atau kejaksaan untuk dugaan tindak pidana.",
        "Ombudsman untuk dugaan maladministrasi pelayanan publik, yang belum tentu pidana.",
        "Laporan harus disertai keterangan yang jelas: apa, siapa, kapan, di mana, dan bukti pendukung sejauh yang dimiliki.",
      ],
    },
    {
      judul: "Perlindungan bagi pelapor",
      isi: [
        "Kekhawatiran paling umum adalah dibalas setelah melapor. Undang-undang menyediakan perlindungan bagi pelapor dan saksi, dan saluran resmi memungkinkan pelaporan tanpa membuka identitas.",
        "Karena itu, menyebarkan dugaan lewat media sosial hampir selalu lebih merugikan pelapor sendiri: buktinya melemah, pelakunya sempat bersiap, dan pelapor kehilangan perlindungan yang tersedia di jalur resmi.",
      ],
    },
    {
      judul: "Sembilan nilai antikorupsi",
      isi: [],
      poin: [
        "Jujur, peduli, mandiri, disiplin, tanggung jawab.",
        "Kerja keras, sederhana, berani, adil.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Seorang pegawai menerima parsel dari rekanan setelah pekerjaan selesai, tanpa pernah ada kesepakatan sebelumnya. Pemberian itu termasuk",
      opsi: ["Suap", "Gratifikasi", "Pemerasan", "Hadiah biasa", "Honorarium"],
      kunci: 1,
      bahas: "Tidak ada kesepakatan, tetapi pemberian itu berhubungan dengan jabatan. Pemberian seperti ini wajib dilaporkan agar tidak dianggap suap.",
    },
    {
      soal: "Seorang pegawai ikut menilai penawaran dari perusahaan milik adiknya. Keadaan ini disebut",
      opsi: ["Gratifikasi", "Benturan kepentingan", "Pemerasan", "Penggelapan", "Maladministrasi"],
      kunci: 1,
      bahas: "Kepentingan pribadi berpotensi memengaruhi keputusan jabatan. Yang benar adalah menyatakannya terbuka dan mundur dari penilaian itu.",
    },
    {
      soal: "Lembaga yang menangani dugaan maladministrasi dalam pelayanan publik adalah",
      opsi: ["Komisi Pemberantasan Korupsi", "Ombudsman Republik Indonesia", "Badan Pemeriksa Keuangan", "Komisi Yudisial", "Kejaksaan Agung"],
      kunci: 1,
      bahas: "Maladministrasi belum tentu tindak pidana. Ombudsman menangani penyimpangan prosedur pelayanan publik.",
    },
    {
      soal: "Langkah pertama yang tepat bagi pegawai yang mengetahui dugaan penyimpangan di unitnya adalah",
      opsi: [
        "Mengunggahnya ke media sosial",
        "Melaporkan melalui saluran pengaduan resmi disertai keterangan dan bukti",
        "Menceritakannya kepada rekan kerja",
        "Menegur pelakunya di depan umum",
        "Menunggu pemeriksaan dari pengawas",
      ],
      kunci: 1,
      bahas: "Saluran resmi memberi perlindungan bagi pelapor dan menjaga bukti tetap utuh.",
    },
  ],
  rujukan: ["Undang-undang tentang Pemberantasan Tindak Pidana Korupsi dan undang-undang tentang Perlindungan Saksi dan Korban"],
};

export const TWK_PERTAHANAN: SubMateri = {
  id: "TWK-PERTAHANAN",
  bank: "TWK-BELA",
  slug: "sistem-pertahanan-dan-ancaman",
  judul: "Sistem pertahanan negara dan jenis ancaman",
  ringkas: "Sistem pertahanan rakyat semesta, tiga komponen kekuatan, serta ancaman militer, nonmiliter, dan hibrida.",
  menit: 12,
  bagian: [
    {
      judul: "Pertahanan rakyat semesta",
      isi: [
        "Indonesia menganut sistem pertahanan rakyat semesta: seluruh warga negara, wilayah, dan sumber daya nasional disiapkan untuk pertahanan. Ciri khasnya kerakyatan, kesemestaan, dan kewilayahan.",
      ],
      poin: [
        "Kerakyatan: pertahanan melibatkan seluruh rakyat, bukan hanya tentara.",
        "Kesemestaan: seluruh sumber daya nasional dapat didayagunakan.",
        "Kewilayahan: kekuatan pertahanan disusun menyebar di seluruh wilayah.",
      ],
    },
    {
      judul: "Tiga komponen kekuatan",
      isi: [
        "Pembagian ini sering ditanyakan, terutama perbedaan komponen cadangan dan pendukung.",
      ],
      poin: [
        "Komponen utama: Tentara Nasional Indonesia, siap digunakan melaksanakan tugas pertahanan.",
        "Komponen cadangan: sumber daya nasional yang telah disiapkan dan dilatih untuk memperbesar kekuatan komponen utama.",
        "Komponen pendukung: sumber daya nasional yang dapat meningkatkan kekuatan komponen utama dan cadangan, tanpa pelatihan khusus.",
        "Keikutsertaan dalam komponen cadangan bersifat sukarela dan melalui seleksi serta pelatihan dasar kemiliteran.",
      ],
    },
    {
      judul: "Jenis ancaman",
      isi: [
        "Ancaman tidak selalu berbentuk serangan bersenjata. Pembagian ini menjadi dasar mengapa bela negara dibebankan pada semua warga, bukan hanya tentara.",
      ],
      poin: [
        "Ancaman militer: agresi, pelanggaran wilayah, pemberontakan bersenjata, sabotase, spionase, aksi teror bersenjata.",
        "Ancaman nonmiliter: ideologi, politik, ekonomi, sosial budaya, teknologi informasi, dan keselamatan umum.",
        "Ancaman hibrida: gabungan keduanya, misalnya serangan siber yang disertai penyebaran kabar bohong untuk memecah masyarakat.",
        "Menghadapi ancaman militer, unsur utamanya TNI. Menghadapi ancaman nonmiliter, unsur utamanya kementerian atau lembaga sesuai bidangnya.",
      ],
    },
    {
      judul: "Bela negara bagi ASN",
      isi: [
        "Bagi ASN, bela negara hampir selalu berwujud pekerjaan sehari-hari: menjaga data negara, tidak menyebarkan kabar yang memecah belah, melayani tanpa membedakan, dan menolak penyalahgunaan anggaran.",
        "Soal sering menguji ini lewat pilihan yang berisi tindakan heroik tetapi tidak berhubungan dengan tugas. Pilihan yang menang biasanya yang paling dekat dengan pekerjaan.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Sumber daya nasional yang telah disiapkan dan dilatih untuk memperbesar kekuatan TNI disebut",
      opsi: ["Komponen utama", "Komponen cadangan", "Komponen pendukung", "Komponen khusus", "Komponen wilayah"],
      kunci: 1,
      bahas: "Komponen cadangan menjalani seleksi dan pelatihan dasar kemiliteran. Komponen pendukung tidak melalui pelatihan khusus.",
    },
    {
      soal: "Penyebaran kabar bohong yang memecah belah masyarakat termasuk ancaman",
      opsi: ["Militer", "Nonmiliter", "Bersenjata", "Agresi", "Pelanggaran wilayah"],
      kunci: 1,
      bahas: "Ancaman nonmiliter mencakup bidang ideologi, politik, ekonomi, sosial budaya, dan teknologi informasi.",
    },
    {
      soal: "Ciri sistem pertahanan rakyat semesta adalah",
      opsi: [
        "Kerakyatan, kesemestaan, kewilayahan",
        "Kemandirian, keterbukaan, kebersamaan",
        "Keadilan, kepastian, kemanfaatan",
        "Kesatuan, kedaulatan, kemerdekaan",
        "Kekeluargaan, kegotongroyongan, kebersamaan",
      ],
      kunci: 0,
      bahas: "Ketiga ciri itu menjelaskan siapa yang terlibat, apa yang didayagunakan, dan bagaimana kekuatannya disusun.",
    },
  ],
  rujukan: ["Undang-undang tentang Pertahanan Negara dan undang-undang tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan"],
};

export const TKP_KELUHAN: SubMateri = {
  id: "TKP-KELUHAN",
  bank: "TKP-PEL",
  slug: "menangani-keluhan-dan-pengaduan",
  judul: "Menangani keluhan dan pengaduan",
  ringkas: "Menghadapi warga yang marah, keluhan yang benar maupun yang keliru, dan menutup pengaduan tanpa menggantung.",
  menit: 11,
  bagian: [
    {
      judul: "Urutan yang hampir selalu benar",
      isi: [
        "Hampir semua soal keluhan dapat diselesaikan dengan urutan empat langkah yang sama. Hafalkan urutannya, bukan kalimatnya.",
      ],
      poin: [
        "Dengarkan sampai selesai tanpa memotong, meski Anda sudah tahu jawabannya.",
        "Akui kerugian yang dialaminya, tanpa harus mengakui kesalahan yang belum terbukti.",
        "Jelaskan apa yang dapat dan tidak dapat dilakukan, beserta alasannya.",
        "Sepakati langkah berikutnya dengan waktu yang jelas, lalu catat.",
      ],
    },
    {
      judul: "Ketika warga marah",
      isi: [
        "Kemarahan hampir selalu tertuju pada keadaan, bukan pada Anda secara pribadi. Jawaban yang bernilai tinggi menurunkan suhu lebih dahulu, baru menyelesaikan persoalannya.",
      ],
      poin: [
        "Ajak ke tempat yang lebih tenang bila memungkinkan, agar ia tidak merasa dipertontonkan.",
        "Jangan membalas nada tinggi, dan jangan pula diam total. Jawab dengan kalimat pendek yang menunjukkan Anda menyimak.",
        "Hindari kalimat yang menyalahkan warga, seperti seharusnya Bapak membaca syaratnya.",
        "Bila ia menuntut hal yang tidak dapat dipenuhi, sampaikan batasnya sekali dengan jelas, lalu tawarkan jalan yang tersedia.",
      ],
    },
    {
      judul: "Ketika keluhannya keliru",
      isi: [
        "Tidak semua keluhan benar. Keliru bukan berarti dapat diabaikan, karena warga tetap kehilangan waktu.",
        "Yang dinilai baik adalah menjelaskan duduk perkaranya dengan sabar, menunjukkan aturannya bila ada, dan memastikan ia tahu langkah yang benar. Menyalahkan warga karena salah paham tidak menambah nilai apa pun.",
      ],
    },
    {
      judul: "Ketika kesalahan ada pada kantor",
      isi: [],
      poin: [
        "Akui, minta maaf, dan sebutkan apa yang akan diperbaiki beserta waktunya.",
        "Jangan menyalahkan rekan atau unit lain di depan warga. Bagi warga, kantor itu satu.",
        "Laporkan ke atasan agar penyebabnya diperbaiki, bukan hanya kasus ini yang ditutup.",
      ],
    },
    {
      judul: "Menutup pengaduan",
      isi: [
        "Pengaduan yang tidak ditutup akan kembali sebagai pengaduan yang lebih besar. Hubungi kembali pelapor setelah selesai, meski jawabannya tidak sesuai harapannya, dan catat hasilnya pada sistem pengaduan.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Seorang warga marah di depan loket karena berkasnya ditolak. Langkah pertama Anda",
      opsi: [
        "Menjelaskan aturannya dengan tegas",
        "Mendengarkan sampai selesai lalu mengajaknya bicara di tempat yang lebih tenang",
        "Memanggil petugas keamanan",
        "Meminta ia menurunkan suaranya",
        "Melayani warga berikutnya lebih dahulu",
      ],
      bobot: [3, 5, 2, 4, 1],
      bahas: "Menurunkan suhu lebih dahulu membuat penjelasan apa pun lebih mungkin didengar. Petugas keamanan baru diperlukan bila ada ancaman.",
    },
    {
      soal: "Seorang warga mengeluh karena merasa dipersulit, padahal prosedurnya sudah benar. Sikap Anda",
      opsi: [
        "Menjelaskan bahwa ia salah paham lalu melanjutkan pekerjaan",
        "Menjelaskan duduk perkaranya dengan sabar dan memastikan ia tahu langkah yang benar",
        "Membiarkannya karena keluhannya tidak berdasar",
        "Meminta ia membaca sendiri papan pengumuman",
        "Meneruskan keluhannya ke atasan",
      ],
      bobot: [3, 5, 1, 2, 4],
      bahas: "Keluhan yang keliru tetap perlu dijawab. Yang dinilai adalah memastikan warga pulang dengan tahu apa yang harus dilakukan.",
    },
    {
      soal: "Kesalahan pada berkas warga ternyata berasal dari unit lain di kantor Anda. Yang Anda sampaikan kepada warga",
      opsi: [
        "Bahwa kesalahan itu berasal dari unit lain",
        "Permintaan maaf atas nama kantor beserta perkiraan waktu perbaikannya",
        "Bahwa Anda tidak dapat berbuat apa-apa",
        "Agar ia menghubungi unit tersebut sendiri",
        "Bahwa hal seperti ini kadang terjadi",
      ],
      bobot: [3, 5, 2, 4, 1],
      bahas: "Bagi warga, kantor itu satu. Menunjuk unit lain tidak menyelesaikan apa pun dan menurunkan kepercayaan pada seluruh kantor.",
    },
  ],
  rujukan: ["Undang-undang tentang Pelayanan Publik, bagian pengelolaan pengaduan"],
};
