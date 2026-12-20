import type { SubMateri } from "./types.ts";

export const SKB_ADMINISTRASI: SubMateri = {
  id: "SKB-ADMINISTRASI",
  bank: "SKB-ASN",
  slug: "administrasi-pemerintahan-dan-kearsipan",
  judul: "Administrasi pemerintahan dan kearsipan",
  ringkas: "Asas umum pemerintahan yang baik, keputusan dan tindakan pejabat, tata naskah dinas, serta daur hidup arsip.",
  menit: 13,
  bagian: [
    {
      judul: "Asas umum pemerintahan yang baik",
      isi: [
        "Setiap keputusan dan tindakan pejabat pemerintahan harus berdasar peraturan dan asas umum pemerintahan yang baik. Soal biasanya memberi satu kasus lalu menanyakan asas mana yang dilanggar.",
      ],
      poin: [
        "Kepastian hukum: keputusan berdasar peraturan dan dapat diperkirakan akibatnya.",
        "Kemanfaatan: keputusan menimbang kepentingan yang saling berhadapan.",
        "Ketidakberpihakan: pejabat tidak memihak kepentingan tertentu.",
        "Kecermatan: keputusan didasarkan pada keterangan dan dokumen yang lengkap.",
        "Tidak menyalahgunakan kewenangan, termasuk tidak memakai kewenangan untuk tujuan lain.",
        "Keterbukaan, kepentingan umum, dan pelayanan yang baik.",
      ],
    },
    {
      judul: "Keputusan dan tindakan",
      isi: [
        "Administrasi pemerintahan membedakan keputusan tertulis dan tindakan nyata. Keduanya dapat digugat bila merugikan.",
      ],
      poin: [
        "Keputusan bersifat konkret, individual, dan final, serta menimbulkan akibat hukum.",
        "Keputusan dapat dibatalkan bila ada cacat wewenang, cacat prosedur, atau cacat substansi.",
        "Pejabat wajib menyelesaikan permohonan dalam jangka waktu yang ditentukan; bila lewat tanpa keputusan, permohonan dianggap dikabulkan menurut ketentuan yang berlaku.",
        "Warga dapat mengajukan keberatan kepada pejabat, lalu banding kepada atasannya, sebelum menempuh pengadilan tata usaha negara.",
      ],
    },
    {
      judul: "Delegasi dan mandat",
      isi: [
        "Dua istilah ini paling sering tertukar, dan bedanya terletak pada berpindah atau tidaknya tanggung jawab.",
      ],
      poin: [
        "Atribusi: kewenangan diberikan langsung oleh peraturan perundang-undangan.",
        "Delegasi: kewenangan dialihkan, dan tanggung jawab ikut berpindah kepada penerima.",
        "Mandat: penerima bertindak atas nama pemberi, dan tanggung jawab tetap pada pemberi mandat.",
      ],
    },
    {
      judul: "Tata naskah dinas",
      isi: [],
      poin: [
        "Surat dinas dipakai untuk urusan kedinasan antarinstansi atau kepada perseorangan.",
        "Nota dinas dipakai di dalam satu instansi, antarpejabat.",
        "Surat edaran berisi pemberitahuan dan penjelasan mengenai hal tertentu.",
        "Surat tugas memuat siapa, melakukan apa, di mana, dan kapan.",
        "Berita acara mencatat suatu kejadian atau serah terima, ditandatangani para pihak.",
        "Kewenangan penandatanganan mengikuti jenjang jabatan; istilah untuk atas nama dan untuk beliau menunjukkan penandatanganan berdasarkan mandat.",
      ],
    },
    {
      judul: "Daur hidup arsip",
      isi: [
        "Arsip tidak disimpan selamanya. Jadwal retensi menentukan berapa lama disimpan dan apa yang dilakukan sesudahnya.",
      ],
      poin: [
        "Arsip dinamis masih dipakai dalam kegiatan, terdiri atas arsip aktif, inaktif, dan vital.",
        "Arsip statis sudah tidak dipakai dalam kegiatan tetapi bernilai guna kesejarahan, dan diserahkan ke lembaga kearsipan.",
        "Arsip vital adalah arsip yang menjadi syarat keberadaan instansi dan tidak tergantikan bila rusak.",
        "Penyusutan arsip meliputi pemindahan arsip inaktif, pemusnahan arsip yang tidak bernilai guna, dan penyerahan arsip statis.",
        "Pemusnahan arsip wajib dilakukan dengan berita acara dan daftar arsip yang dimusnahkan.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Pengalihan kewenangan yang menyebabkan tanggung jawab ikut berpindah kepada penerima disebut",
      opsi: ["Atribusi", "Delegasi", "Mandat", "Dekonsentrasi", "Tugas pembantuan"],
      kunci: 1,
      bahas: "Pada mandat, tanggung jawab tetap pada pemberi. Atribusi berasal langsung dari peraturan.",
    },
    {
      soal: "Keputusan pejabat yang diambil tanpa memeriksa dokumen pendukung yang tersedia melanggar asas",
      opsi: ["Kepastian hukum", "Kecermatan", "Keterbukaan", "Kemanfaatan", "Ketidakberpihakan"],
      kunci: 1,
      bahas: "Asas kecermatan menuntut keputusan didasarkan pada keterangan dan dokumen yang lengkap.",
    },
    {
      soal: "Arsip yang menjadi syarat keberadaan instansi dan tidak tergantikan bila rusak disebut arsip",
      opsi: ["Aktif", "Inaktif", "Vital", "Statis", "Duplikat"],
      kunci: 2,
      bahas: "Arsip vital memerlukan perlindungan khusus karena kehilangannya menghentikan kegiatan instansi.",
    },
    {
      soal: "Naskah dinas yang dipakai untuk komunikasi antarpejabat di dalam satu instansi adalah",
      opsi: ["Surat dinas", "Nota dinas", "Surat edaran", "Berita acara", "Surat tugas"],
      kunci: 1,
      bahas: "Surat dinas dipakai keluar instansi, sedangkan nota dinas dipakai di dalamnya.",
    },
  ],
  rujukan: ["Undang-undang tentang Administrasi Pemerintahan dan undang-undang tentang Kearsipan"],
};

export const SKB_ANALISIS: SubMateri = {
  id: "SKB-ANALISIS",
  bank: "SKB-TIK",
  slug: "analisis-data-dan-kecerdasan-buatan",
  judul: "Analisis data dan kecerdasan buatan",
  ringkas: "Istilah yang muncul pada soal data pemerintah, perbedaan jenis analisis, dan batas pemakaian kecerdasan buatan di instansi.",
  menit: 13,
  bagian: [
    {
      judul: "Empat tingkat analisis",
      isi: [
        "Pembagian ini sering ditanyakan karena membedakan pekerjaan menyusun laporan dari pekerjaan mengambil keputusan.",
      ],
      poin: [
        "Deskriptif: menjawab apa yang terjadi, misalnya jumlah permohonan bulan lalu.",
        "Diagnostik: menjawab mengapa terjadi, misalnya tahap mana yang menghambat.",
        "Prediktif: memperkirakan apa yang akan terjadi, misalnya beban layanan bulan depan.",
        "Preskriptif: menyarankan tindakan apa yang sebaiknya diambil.",
      ],
    },
    {
      judul: "Istilah yang sering muncul",
      isi: [],
      poin: [
        "Data mentah: data yang belum diolah. Informasi: data yang sudah diberi makna.",
        "Metadata: keterangan tentang data, misalnya kapan dibuat dan siapa pemiliknya.",
        "Satu data: prinsip agar data pemerintah memenuhi standar, memiliki metadata, dan dapat dibagipakaikan.",
        "Walidata: unit yang bertanggung jawab atas pemeriksaan dan penyebarluasan data di instansi.",
        "Data terbuka: data yang dapat diakses, dipakai, dan disebarluaskan secara bebas.",
        "Gudang data dan danau data: tempat penyimpanan terpusat, yang pertama sudah terstruktur, yang kedua menampung data mentah.",
      ],
    },
    {
      judul: "Kecerdasan buatan dan pembelajaran mesin",
      isi: [],
      poin: [
        "Kecerdasan buatan adalah istilah payung; pembelajaran mesin adalah salah satu pendekatannya yang belajar dari data.",
        "Pembelajaran terbimbing memakai data berlabel, misalnya mengenali berkas lengkap dan tidak lengkap.",
        "Pembelajaran tanpa bimbingan mencari kelompok dalam data tanpa label.",
        "Model bahasa besar menghasilkan teks berdasarkan pola, dan dapat mengarang keterangan yang terdengar meyakinkan.",
        "Bias data: model mewarisi ketimpangan yang ada dalam data latihnya.",
      ],
    },
    {
      judul: "Batas pemakaian di instansi",
      isi: [
        "Soal SKB mulai menanyakan hal ini, dan jawabannya hampir selalu berpusat pada tanggung jawab yang tidak dapat dialihkan ke perangkat.",
      ],
      poin: [
        "Keputusan yang berakibat hukum bagi warga tetap diambil pejabat, bukan oleh sistem.",
        "Data pribadi warga tidak dimasukkan ke layanan luar yang tidak memiliki perjanjian dan dasar hukum.",
        "Keluaran kecerdasan buatan diperiksa ulang sebelum dipakai, terutama angka, kutipan aturan, dan nama.",
        "Warga berhak mengajukan keberatan atas keputusan yang semata-mata diambil secara otomatis.",
        "Penggunaannya dicatat agar dapat ditelusuri bila kemudian dipersoalkan.",
      ],
    },
    {
      judul: "Menyajikan data kepada pimpinan",
      isi: [],
      poin: [
        "Mulai dari kesimpulan, bukan dari cara menghitungnya.",
        "Sertakan periode dan sumber pada setiap angka.",
        "Bandingkan dengan periode setara, bukan dengan angka tunggal.",
        "Sebutkan keterbatasan datanya. Angka yang disajikan tanpa catatan keterbatasan sering menimbulkan keputusan yang keliru.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Analisis yang menjawab pertanyaan mengapa sebuah kelambatan terjadi disebut analisis",
      opsi: ["Deskriptif", "Diagnostik", "Prediktif", "Preskriptif", "Normatif"],
      kunci: 1,
      bahas: "Deskriptif menjawab apa yang terjadi, diagnostik menjawab mengapa, prediktif memperkirakan, dan preskriptif menyarankan tindakan.",
    },
    {
      soal: "Unit yang bertanggung jawab memeriksa dan menyebarluaskan data di instansi menurut prinsip satu data disebut",
      opsi: ["Produsen data", "Walidata", "Pembina data", "Pengguna data", "Pengelola arsip"],
      kunci: 1,
      bahas: "Produsen data menghasilkan data, walidata memeriksa dan menyebarluaskan, dan pembina data menetapkan standarnya.",
    },
    {
      soal: "Keterangan tentang data seperti waktu pembuatan dan pemiliknya disebut",
      opsi: ["Data mentah", "Metadata", "Informasi", "Data terbuka", "Basis data"],
      kunci: 1,
      bahas: "Metadata memungkinkan data ditemukan, dipahami, dan dibagipakaikan antarinstansi.",
    },
    {
      soal: "Penggunaan kecerdasan buatan untuk menyusun rancangan keputusan yang berakibat hukum bagi warga sebaiknya",
      opsi: [
        "Dipakai langsung agar cepat",
        "Dipakai sebagai bantuan, sedangkan keputusannya tetap diambil dan diperiksa pejabat",
        "Dihindari sepenuhnya",
        "Dipakai bila hasilnya terdengar meyakinkan",
        "Dipakai tanpa dicatat agar tidak menimbulkan pertanyaan",
      ],
      kunci: 1,
      bahas: "Tanggung jawab atas keputusan tidak dapat dialihkan kepada perangkat, dan penggunaannya tetap harus dapat ditelusuri.",
    },
  ],
  rujukan: ["Peraturan presiden tentang Satu Data Indonesia dan pedoman pemanfaatan kecerdasan artifisial"],
};
