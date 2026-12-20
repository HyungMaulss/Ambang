import type { SubMateri } from "./types.ts";

export const TKP_EMPATI: SubMateri = {
  id: "TKP-EMPATI",
  bank: "TKP-SOS",
  slug: "empati-dan-kepekaan-sosial",
  judul: "Empati dan kepekaan sosial",
  ringkas: "Menangkap keadaan orang lain sebelum diberi tahu, dan menolong dengan cara yang benar-benar menolong.",
  menit: 11,
  bagian: [
    {
      judul: "Empati bukan ikut merasa sedih",
      isi: [
        "Dalam penilaian TKP, empati diukur dari tindakan, bukan dari perasaan. Jawaban yang berbunyi ikut prihatin hampir selalu bernilai lebih rendah daripada jawaban yang menyebutkan satu tindakan yang menolong.",
        "Kuncinya dua: menyadari lebih awal, lalu menawarkan bantuan yang sesuai keadaan orang itu, bukan yang nyaman bagi Anda.",
      ],
    },
    {
      judul: "Tanda yang biasanya terlewat",
      isi: [
        "Soal sering memberi petunjuk kecil, lalu melihat apakah Anda menangkapnya atau hanya membalas kalimat terakhirnya.",
      ],
      poin: [
        "Rekan yang biasanya banyak bicara menjadi pendiam beberapa hari.",
        "Pegawai yang hasil kerjanya tiba-tiba menurun tanpa penjelasan.",
        "Warga yang berulang kali datang menanyakan hal yang sama.",
        "Rekan yang selalu menolak diajak makan bersama sejak awal bulan.",
        "Anggota tim yang tidak pernah bicara dalam rapat sejak ditegur di rapat sebelumnya.",
      ],
    },
    {
      judul: "Menolong dengan cara yang tepat",
      isi: [],
      poin: [
        "Tanyakan lebih dahulu sebelum bertindak. Bantuan yang tidak diminta kadang mempermalukan.",
        "Jaga kerahasiaan. Menceritakan kesulitan rekan kepada orang lain, meski bermaksud mencari bantuan, merusak kepercayaannya.",
        "Tawarkan hal yang konkret: menggantikan satu tugas, menemani mengurus sesuatu, atau sekadar menyediakan waktu mendengar.",
        "Kenali batas Anda. Masalah yang menyangkut kesehatan jiwa, kekerasan, atau utang-piutang perlu diarahkan ke pihak yang berwenang.",
        "Jangan menjanjikan hal yang tidak dapat Anda penuhi, termasuk menjanjikan atasan akan mengerti.",
      ],
    },
    {
      judul: "Empati dalam melayani",
      isi: [
        "Dalam pelayanan, empati berwujud menyesuaikan cara menjelaskan. Warga yang gugup perlu kalimat pendek dan satu langkah pada satu waktu, bukan penjelasan lengkap sekaligus.",
        "Yang dinilai tinggi adalah memastikan orang itu pulang dengan tahu apa yang harus dilakukan, bukan memastikan Anda sudah menjelaskan semuanya.",
      ],
    },
    {
      judul: "Pola jawaban yang bernilai rendah",
      isi: [],
      poin: [
        "Menyatakan turut prihatin lalu melanjutkan pekerjaan.",
        "Menasihati panjang lebar tanpa ditanya.",
        "Menceritakan masalah serupa yang pernah Anda alami sampai pembicaraan berpindah ke Anda.",
        "Melaporkan masalah pribadi rekan kepada atasan tanpa sepengetahuannya.",
        "Memberi bantuan uang sebagai jalan pintas untuk setiap persoalan.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Seorang rekan yang biasanya aktif menjadi pendiam dan hasil kerjanya menurun. Sikap Anda",
      opsi: [
        "Melaporkan penurunan kinerjanya kepada atasan",
        "Mengajaknya bicara berdua dan menanyakan kabarnya",
        "Menunggu sampai ia bercerita sendiri",
        "Menceritakan perubahannya kepada rekan lain",
        "Membantu menyelesaikan pekerjaannya tanpa bertanya",
      ],
      bobot: [2, 5, 3, 1, 4],
      bahas: "Menanyakan langsung dan berdua memberi ruang tanpa mempermalukan. Melapor lebih dahulu melewatkan kesempatan menolong.",
    },
    {
      soal: "Rekan bercerita bahwa ia sedang kesulitan keuangan dan meminta Anda merahasiakannya. Sikap Anda",
      opsi: [
        "Menceritakannya kepada rekan lain agar ada yang membantu",
        "Menjaga kerahasiaannya dan menanyakan bantuan apa yang ia perlukan",
        "Langsung memberinya uang",
        "Menyarankan ia menghadap atasan",
        "Menasihatinya agar berhemat",
      ],
      bobot: [1, 5, 3, 4, 2],
      bahas: "Kerahasiaan yang diminta harus dijaga. Menanyakan bantuan yang diperlukan lebih tepat daripada menebak sendiri.",
    },
    {
      soal: "Seorang warga terlihat gugup dan berulang kali menanyakan hal yang sama. Yang Anda lakukan",
      opsi: [
        "Mengulangi penjelasan yang sama dengan lebih cepat",
        "Menjelaskan satu langkah pada satu waktu dan menuliskannya agar dapat dibawa pulang",
        "Memintanya datang bersama keluarga",
        "Memberinya brosur prosedur",
        "Menyarankannya bertanya pada bagian informasi",
      ],
      bobot: [2, 5, 3, 4, 1],
      bahas: "Pengulangan yang sama tidak menolong. Satu langkah pada satu waktu beserta catatan tertulis memastikan ia tahu apa yang harus dilakukan.",
    },
  ],
  rujukan: ["Kisi-kisi TKP butir sosial budaya"],
};

export const TKP_DATA: SubMateri = {
  id: "TKP-DATA",
  bank: "TKP-TIK",
  slug: "mengolah-data-untuk-keputusan",
  judul: "Mengolah data untuk keputusan",
  ringkas: "Memakai data yang ada di kantor untuk memperbaiki pekerjaan, dan tidak terjebak angka yang menyesatkan.",
  menit: 11,
  bagian: [
    {
      judul: "Data yang sudah ada biasanya cukup",
      isi: [
        "Hampir setiap unit sudah menyimpan data yang dapat menjawab pertanyaannya: catatan antrean, daftar pengaduan, waktu penyelesaian berkas. Yang jarang terjadi adalah ada orang yang membukanya.",
        "Jawaban yang bernilai tinggi hampir selalu dimulai dari memeriksa catatan yang ada, bukan dari mengusulkan survei baru atau meminta tambahan pegawai.",
      ],
    },
    {
      judul: "Urutan yang berguna",
      isi: [],
      poin: [
        "Tentukan pertanyaannya lebih dahulu, misalnya tahap mana yang paling lama.",
        "Ambil data yang sudah ada, meski belum rapi.",
        "Bandingkan antarwaktu atau antarbagian, bukan satu angka tunggal.",
        "Cari sebabnya sebelum mengusulkan perubahan.",
        "Usulkan percobaan kecil yang dapat diukur, bukan perombakan seluruhnya.",
      ],
    },
    {
      judul: "Angka yang menyesatkan",
      isi: [
        "Soal sering memberi satu angka yang terdengar meyakinkan. Tiga hal berikut perlu diperiksa sebelum menyimpulkan.",
      ],
      poin: [
        "Rata-rata dapat menyembunyikan ketimpangan. Waktu layanan rata-rata sepuluh menit bisa berarti sebagian besar lima menit dan sebagian kecil dua jam.",
        "Persentase tanpa jumlah dasar tidak berarti. Naik seratus persen bisa berarti dari satu menjadi dua.",
        "Dua hal yang bergerak bersamaan belum tentu saling menyebabkan.",
        "Periode pembandingnya harus setara. Bulan dengan hari libur panjang tidak dapat dibandingkan dengan bulan biasa.",
      ],
    },
    {
      judul: "Menjaga mutu data",
      isi: [],
      poin: [
        "Catat saat kejadian, bukan di akhir bulan dari ingatan.",
        "Satu data satu tempat. Menyalin ke berkas pribadi membuat dua versi yang berbeda.",
        "Perbaiki kesalahan data pada sumbernya, bukan hanya pada laporannya.",
        "Sebutkan sumber dan tanggal pada setiap angka yang Anda sampaikan ke pimpinan.",
      ],
    },
    {
      judul: "Pola jawaban yang bernilai rendah",
      isi: [],
      poin: [
        "Menyimpulkan dari pengalaman pribadi tanpa memeriksa catatan.",
        "Mengusulkan penambahan pegawai sebagai jalan keluar pertama untuk setiap kelambatan.",
        "Menyajikan angka tanpa menyebutkan periode dan sumbernya.",
        "Memperbaiki angka di laporan agar terlihat baik.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Pimpinan menanyakan mengapa pelayanan di unit Anda melambat. Langkah pertama Anda",
      opsi: [
        "Mengusulkan penambahan pegawai",
        "Memeriksa catatan waktu penyelesaian tiap tahap untuk menemukan tahap yang paling lama",
        "Menanyakan pendapat rekan kerja",
        "Mengadakan survei kepuasan warga",
        "Menjelaskan bahwa jumlah permohonan sedang meningkat",
      ],
      bobot: [1, 5, 2, 3, 4],
      bahas: "Data yang sudah ada menunjuk tahap mana yang bermasalah. Menambah pegawai tanpa mengetahui tahapnya bisa saja tidak mengubah apa pun.",
    },
    {
      soal: "Laporan menyebut pengaduan naik seratus persen dibanding bulan lalu. Yang pertama Anda periksa adalah",
      opsi: [
        "Nama-nama pengadu",
        "Jumlah dasarnya pada kedua bulan itu",
        "Siapa yang menyusun laporan",
        "Jumlah pegawai yang bertugas",
        "Tanggapan pimpinan atas laporan",
      ],
      bobot: [2, 5, 1, 3, 4],
      bahas: "Persentase tanpa jumlah dasar dapat menyesatkan. Naik seratus persen bisa berarti dari dua menjadi empat.",
    },
    {
      soal: "Anda menemukan kesalahan data pada laporan yang sudah dikirim. Sikap Anda",
      opsi: [
        "Memperbaiki laporannya saja",
        "Memperbaiki data pada sumbernya, mengirim laporan ralat, dan memberi tahu penerimanya",
        "Menunggu sampai ada yang menanyakan",
        "Memperbaikinya pada laporan bulan berikutnya",
        "Memberi tahu atasan tanpa memperbaiki",
      ],
      bobot: [2, 5, 1, 3, 4],
      bahas: "Memperbaiki laporan tanpa memperbaiki sumbernya membuat kesalahan yang sama terulang pada laporan berikutnya.",
    },
  ],
  rujukan: ["Kisi-kisi TKP butir teknologi informasi dan komunikasi"],
};

export const TKP_KEBANGSAAN: SubMateri = {
  id: "TKP-KEBANGSAAN",
  bank: "TKP-RAD",
  slug: "wawasan-kebangsaan-di-tempat-kerja",
  judul: "Wawasan kebangsaan di tempat kerja",
  ringkas: "Menjaga kesepakatan berbangsa dalam keputusan sehari-hari, dari pembagian tugas sampai penggunaan fasilitas kantor.",
  menit: 11,
  bagian: [
    {
      judul: "Yang diuji bukan hafalan",
      isi: [
        "Aspek ini menilai apakah kesepakatan berbangsa benar-benar dipakai ketika mengambil keputusan kecil, bukan apakah Anda hafal sila atau pasal.",
        "Karena itu kasusnya hampir selalu biasa saja: pembagian tugas, penggunaan ruang kantor, pemilihan ketua kegiatan, atau perlakuan terhadap warga.",
      ],
    },
    {
      judul: "Tanda bahwa kesepakatan mulai ditinggalkan",
      isi: [],
      poin: [
        "Pembagian tugas yang diam-diam mengelompok berdasarkan suku atau agama.",
        "Fasilitas kantor yang penggunaannya dibatasi untuk kelompok tertentu.",
        "Keputusan tim yang selalu diambil kelompok yang sama tanpa membuka ruang bagi yang lain.",
        "Penolakan terhadap rekan yang berbeda keyakinan untuk memimpin kegiatan.",
        "Penggunaan ruang kerja atau waktu kerja untuk menyebarkan pandangan kelompok tertentu.",
      ],
    },
    {
      judul: "Pegangan yang jelas",
      isi: [],
      poin: [
        "Kesempatan harus terbuka bagi semua pegawai, dengan ukuran kemampuan, bukan latar belakang.",
        "Fasilitas negara dipakai untuk kepentingan tugas, bukan untuk kegiatan golongan.",
        "Perbedaan pendapat dibicarakan dalam rapat, bukan diselesaikan dengan mengucilkan.",
        "Ibadah dan kebiasaan pribadi dihormati sepanjang tidak mengganggu pelayanan.",
        "Netralitas tetap berlaku pada masa pemilihan, termasuk di media sosial pribadi.",
      ],
    },
    {
      judul: "Ketika diminta memihak",
      isi: [
        "Tekanan untuk memihak sering datang dari orang yang dekat: rekan sedaerah, kerabat, atau atasan sendiri. Jawaban yang bernilai tinggi menolak dengan alasan tugas, bukan dengan alasan pribadi.",
        "Kalimat yang berhasil biasanya pendek: aturannya berlaku sama bagi semua, dan saya tidak dapat membedakannya. Penjelasan panjang justru membuka ruang tawar-menawar.",
      ],
    },
    {
      judul: "Pola jawaban yang bernilai rendah",
      isi: [],
      poin: [
        "Mengikuti kelompok mayoritas di kantor agar tidak timbul masalah.",
        "Menyerahkan keputusan kepada atasan untuk hal yang jelas aturannya.",
        "Menolak tanpa menjelaskan dasarnya sehingga terbaca sebagai sikap pribadi.",
        "Membiarkan pengelompokan berjalan karena hasilnya masih terlihat baik.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Pembagian tugas di unit Anda mulai mengelompok berdasarkan daerah asal pegawai. Sikap Anda",
      opsi: [
        "Membiarkannya karena pekerjaan tetap selesai",
        "Mengusulkan pembagian berdasarkan kemampuan dan beban kerja kepada atasan",
        "Mengikuti kelompok Anda sendiri",
        "Menegur rekan yang memulainya",
        "Meminta dipindahkan ke kelompok lain",
      ],
      bobot: [1, 5, 2, 4, 3],
      bahas: "Pengelompokan berdasarkan latar belakang akan menimbulkan masalah meski hasil kerjanya untuk sementara masih baik.",
    },
    {
      soal: "Seorang rekan memakai ruang rapat kantor untuk pertemuan kelompoknya di luar urusan dinas. Sikap Anda",
      opsi: [
        "Membiarkannya karena di luar jam kerja",
        "Mengingatkan bahwa fasilitas kantor dipakai untuk kepentingan tugas dan meminta izin resmi bila perlu",
        "Ikut hadir untuk mengetahui isinya",
        "Melaporkannya langsung tanpa mengingatkan",
        "Menanyakan isi pertemuannya kepada rekan lain",
      ],
      bobot: [3, 5, 1, 4, 2],
      bahas: "Penggunaan fasilitas negara memerlukan dasar. Mengingatkan lebih dahulu memberi kesempatan memperbaiki tanpa menuduh.",
    },
    {
      soal: "Menjelang pemilihan umum, atasan meminta Anda mengajak pegawai lain mendukung calon tertentu. Sikap Anda",
      opsi: [
        "Mengikutinya karena perintah atasan",
        "Menolak dan menjelaskan bahwa ASN wajib menjaga netralitas",
        "Mengikutinya secara diam-diam",
        "Menolak tanpa penjelasan",
        "Menyampaikan ajakan itu tanpa mengajak siapa pun",
      ],
      bobot: [1, 5, 2, 4, 3],
      bahas: "Netralitas ASN adalah kewajiban yang tidak dapat ditawar perintah atasan, dan pelanggarannya termasuk disiplin berat.",
    },
  ],
  rujukan: ["Kisi-kisi TKP butir anti-radikalisme dan ketentuan netralitas ASN"],
};
