import type { SubMateri } from "./types.ts";

export const SKB_PELAYANAN: SubMateri = {
  id: "SKB-PELAYANAN",
  bank: "SKB-ASN",
  slug: "pelayanan-publik-dan-reformasi-birokrasi",
  judul: "Pelayanan publik dan reformasi birokrasi",
  ringkas: "Standar pelayanan, maklumat, pengelolaan pengaduan, serta sasaran reformasi birokrasi dan zona integritas.",
  menit: 13,
  bagian: [
    {
      judul: "Asas pelayanan publik",
      isi: [
        "Undang-undang tentang pelayanan publik menyebut sejumlah asas yang menjadi dasar penilaian apakah sebuah layanan sudah benar. Soal SKB sering memberi satu kasus lalu menanyakan asas mana yang dilanggar.",
      ],
      poin: [
        "Kepentingan umum: kepentingan pribadi dan golongan tidak boleh didahulukan.",
        "Kepastian hukum: syarat, waktu, dan biaya jelas serta tidak berubah-ubah.",
        "Kesamaan hak: tidak membedakan suku, agama, golongan, dan status.",
        "Keseimbangan hak dan kewajiban antara penyelenggara dan masyarakat.",
        "Keprofesionalan, partisipatif, keterbukaan, akuntabilitas.",
        "Fasilitas bagi kelompok rentan, ketepatan waktu, serta kecepatan dan keterjangkauan.",
      ],
    },
    {
      judul: "Standar pelayanan dan maklumat",
      isi: [
        "Setiap penyelenggara wajib menyusun standar pelayanan dan mengumumkannya. Dua istilah berikut sering tertukar di pilihan jawaban.",
      ],
      poin: [
        "Standar pelayanan: tolok ukur yang memuat persyaratan, sistem dan prosedur, jangka waktu, biaya, produk layanan, sarana, kompetensi pelaksana, pengawasan, penanganan pengaduan, jaminan pelayanan, dan jaminan keamanan.",
        "Maklumat pelayanan: pernyataan kesanggupan penyelenggara melaksanakan pelayanan sesuai standar, dipasang di tempat yang mudah dibaca.",
        "Standar pelayanan disusun dengan melibatkan masyarakat, bukan ditetapkan sepihak.",
      ],
    },
    {
      judul: "Maladministrasi dan Ombudsman",
      isi: [
        "Maladministrasi adalah perilaku menyimpang dalam penyelenggaraan pelayanan yang menimbulkan kerugian, meski belum tentu merupakan tindak pidana.",
      ],
      poin: [
        "Bentuknya antara lain penundaan berlarut, tidak memberi pelayanan, meminta imbalan, penyalahgunaan wewenang, dan diskriminasi.",
        "Ombudsman Republik Indonesia mengawasi penyelenggaraan pelayanan publik, baik oleh instansi pemerintah maupun badan swasta yang menyelenggarakan layanan publik.",
        "Ombudsman dapat menerbitkan rekomendasi yang wajib dilaksanakan penyelenggara.",
      ],
    },
    {
      judul: "Reformasi birokrasi",
      isi: [
        "Reformasi birokrasi diarahkan pada tiga sasaran yang sering ditanyakan berurutan.",
      ],
      poin: [
        "Birokrasi yang bersih dan akuntabel.",
        "Birokrasi yang efektif dan efisien.",
        "Birokrasi yang memiliki pelayanan publik berkualitas.",
        "Pelaksanaannya diukur lewat penilaian mandiri dan evaluasi oleh kementerian yang menangani aparatur negara.",
      ],
    },
    {
      judul: "Zona integritas",
      isi: [
        "Zona integritas adalah predikat bagi unit kerja yang pimpinan dan jajarannya berkomitmen mewujudkan wilayah bebas dari korupsi dan wilayah birokrasi bersih melayani.",
      ],
      poin: [
        "WBK: Wilayah Bebas dari Korupsi, menekankan tata kelola dan pencegahan penyimpangan.",
        "WBBM: Wilayah Birokrasi Bersih dan Melayani, tahap lanjutan yang juga menuntut mutu pelayanan.",
        "Enam area perubahan yang dinilai antara lain manajemen perubahan, penataan tata laksana, penataan sistem manajemen sumber daya manusia, penguatan akuntabilitas, penguatan pengawasan, dan peningkatan kualitas pelayanan publik.",
      ],
    },
    {
      judul: "Survei kepuasan masyarakat",
      isi: [
        "Mutu pelayanan diukur berkala lewat survei kepuasan masyarakat. Unsurnya mencakup persyaratan, prosedur, waktu, biaya, produk layanan, kompetensi dan perilaku pelaksana, sarana prasarana, serta penanganan pengaduan.",
        "Hasil survei wajib dipublikasikan, karena keterbukaan itu sendiri bagian dari asas pelayanan publik.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Pernyataan kesanggupan penyelenggara untuk melaksanakan pelayanan sesuai standar disebut",
      opsi: ["Standar pelayanan", "Maklumat pelayanan", "Prosedur operasional", "Piagam pelayanan", "Perjanjian kinerja"],
      kunci: 1,
      bahas: "Standar pelayanan adalah tolok ukurnya, sedangkan maklumat adalah pernyataan kesanggupan yang dipasang terbuka.",
    },
    {
      soal: "Penundaan berlarut tanpa alasan yang jelas dalam pelayanan publik termasuk",
      opsi: ["Tindak pidana korupsi", "Maladministrasi", "Pelanggaran disiplin berat", "Benturan kepentingan", "Gratifikasi"],
      kunci: 1,
      bahas: "Maladministrasi adalah penyimpangan prosedur yang merugikan, dan belum tentu merupakan tindak pidana.",
    },
    {
      soal: "Predikat unit kerja yang menekankan tata kelola bersih dan pencegahan penyimpangan disebut",
      opsi: ["WBBM", "WBK", "SAKIP", "SPIP", "LAKIP"],
      kunci: 1,
      bahas: "WBK adalah tahap pertama, sedangkan WBBM adalah tahap lanjutan yang juga menuntut mutu pelayanan.",
    },
  ],
  rujukan: ["Undang-undang tentang Pelayanan Publik dan peraturan tentang pembangunan zona integritas"],
};

export const SKB_KEUANGAN: SubMateri = {
  id: "SKB-KEUANGAN",
  bank: "SKB-ASN",
  slug: "keuangan-negara-dan-pengadaan",
  judul: "Keuangan negara dan pengadaan barang jasa",
  ringkas: "Siklus APBN, pemisahan pejabat pengelola anggaran, jenis belanja, dan dasar pengadaan barang jasa pemerintah.",
  menit: 13,
  bagian: [
    {
      judul: "Siklus anggaran",
      isi: [
        "Anggaran negara berjalan dalam siklus yang berulang tiap tahun. Mengenali urutannya memudahkan menjawab soal tentang siapa berbuat apa pada tahap mana.",
      ],
      poin: [
        "Perencanaan dan penganggaran: menyusun rencana kerja dan anggaran.",
        "Penetapan: pembahasan dan persetujuan DPR, lalu ditetapkan menjadi undang-undang APBN.",
        "Pelaksanaan: penerbitan dokumen pelaksanaan anggaran dan realisasi belanja.",
        "Pelaporan dan pertanggungjawaban: laporan keuangan yang diperiksa BPK.",
        "Pemeriksaan BPK menghasilkan opini, dengan opini tertinggi wajar tanpa pengecualian.",
      ],
    },
    {
      judul: "Pejabat pengelola keuangan",
      isi: [
        "Pemisahan kewenangan ini adalah inti pengendalian anggaran, dan termasuk yang paling sering ditanyakan.",
      ],
      poin: [
        "Pengguna Anggaran: pejabat pemegang kewenangan penggunaan anggaran, umumnya menteri atau pimpinan lembaga.",
        "Kuasa Pengguna Anggaran: pejabat yang memperoleh kuasa dari Pengguna Anggaran.",
        "Pejabat Pembuat Komitmen: mengambil keputusan yang mengakibatkan pengeluaran anggaran, misalnya menandatangani kontrak.",
        "Pejabat Penandatangan Surat Perintah Membayar: menguji tagihan dan menerbitkan perintah membayar.",
        "Bendahara Pengeluaran: menerima, menyimpan, membayarkan, dan mempertanggungjawabkan uang.",
        "Prinsipnya, yang membuat komitmen, yang menguji tagihan, dan yang membayar tidak boleh orang yang sama.",
      ],
    },
    {
      judul: "Jenis belanja",
      isi: [],
      poin: [
        "Belanja pegawai: gaji, tunjangan, dan honorarium.",
        "Belanja barang: keperluan operasional yang habis dipakai dalam satu tahun.",
        "Belanja modal: pengeluaran untuk memperoleh aset yang manfaatnya lebih dari satu tahun dan menambah nilai aset.",
        "Belanja bantuan sosial dan belanja hibah kepada pihak di luar pemerintah.",
        "Pembedaan belanja barang dan belanja modal sering diuji: kuncinya pada masa manfaat dan penambahan aset.",
      ],
    },
    {
      judul: "Pengadaan barang dan jasa",
      isi: [
        "Pengadaan pemerintah berjalan di atas sejumlah prinsip. Soal sering menyajikan kasus lalu menanyakan prinsip mana yang dilanggar.",
      ],
      poin: [
        "Prinsipnya: efisien, efektif, transparan, terbuka, bersaing, adil, dan akuntabel.",
        "Metode pemilihan penyedia antara lain pengadaan langsung, penunjukan langsung, tender, tender cepat, dan e-purchasing melalui katalog elektronik.",
        "Penunjukan langsung hanya untuk keadaan tertentu, misalnya keadaan darurat atau barang yang hanya dapat disediakan satu penyedia.",
        "Memecah paket pengadaan agar nilainya turun sehingga dapat ditunjuk langsung adalah pelanggaran yang sering terjadi.",
        "Pelaku pengadaan antara lain Pejabat Pembuat Komitmen, Pejabat Pengadaan, Pokja Pemilihan, dan penyedia.",
      ],
    },
    {
      judul: "Pengawasan internal",
      isi: [],
      poin: [
        "Sistem pengendalian intern pemerintah dibangun agar penyimpangan dicegah, bukan hanya ditemukan.",
        "Aparat pengawas internal pemerintah, yaitu inspektorat, mengawasi dari dalam instansi.",
        "BPK memeriksa dari luar dan melaporkan hasilnya kepada lembaga perwakilan.",
        "Temuan yang tidak ditindaklanjuti tetap tercatat dan diperiksa kembali pada pemeriksaan berikutnya.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Pejabat yang berwenang menandatangani kontrak dengan penyedia atas nama instansi adalah",
      opsi: ["Bendahara Pengeluaran", "Pejabat Pembuat Komitmen", "Pengguna Barang", "Inspektur", "Pejabat Penandatangan Surat Perintah Membayar"],
      kunci: 1,
      bahas: "Pejabat Pembuat Komitmen mengambil keputusan yang mengakibatkan pengeluaran anggaran. Bendahara hanya membayarkan.",
    },
    {
      soal: "Pembelian komputer yang akan dipakai lebih dari satu tahun dan menambah nilai aset dicatat sebagai",
      opsi: ["Belanja pegawai", "Belanja barang", "Belanja modal", "Belanja hibah", "Belanja bantuan sosial"],
      kunci: 2,
      bahas: "Kuncinya masa manfaat lebih dari satu tahun dan penambahan aset. Barang habis pakai masuk belanja barang.",
    },
    {
      soal: "Memecah satu paket pengadaan menjadi beberapa paket kecil agar dapat ditunjuk langsung melanggar prinsip",
      opsi: ["Efisien dan bersaing", "Ketepatan waktu", "Kesamaan hak", "Kepastian hukum", "Keseimbangan"],
      kunci: 0,
      bahas: "Pemecahan paket menutup persaingan dan menghilangkan penghematan yang seharusnya diperoleh dari tender.",
    },
    {
      soal: "Opini tertinggi yang dapat diberikan BPK atas laporan keuangan adalah",
      opsi: ["Wajar dengan pengecualian", "Wajar tanpa pengecualian", "Tidak wajar", "Tidak menyatakan pendapat", "Memadai"],
      kunci: 1,
      bahas: "Urutannya dari tertinggi: wajar tanpa pengecualian, wajar dengan pengecualian, tidak wajar, dan tidak menyatakan pendapat.",
    },
  ],
  rujukan: ["Undang-undang tentang Keuangan Negara dan peraturan presiden tentang Pengadaan Barang dan Jasa Pemerintah"],
};

export const SKB_SIBER: SubMateri = {
  id: "SKB-SIBER",
  bank: "SKB-TIK",
  slug: "keamanan-siber-dan-pelindungan-data",
  judul: "Keamanan siber dan pelindungan data pribadi",
  ringkas: "Jenis serangan yang paling sering terjadi di instansi, pengendalian yang wajib ada, dan kewajiban saat data bocor.",
  menit: 13,
  bagian: [
    {
      judul: "Serangan yang paling sering mengenai instansi",
      isi: [],
      poin: [
        "Pengelabuan lewat surel yang menyamar sebagai pimpinan atau penyedia layanan.",
        "Perangkat pemeras yang mengunci berkas dan meminta tebusan.",
        "Pembobolan akun karena kata sandi yang dipakai berulang di banyak layanan.",
        "Perusakan tampilan situs akibat perangkat lunak yang tidak diperbarui.",
        "Penolakan layanan terdistribusi yang membanjiri layanan daring dari banyak titik.",
        "Rekayasa sosial lewat telepon yang mengaku dari bagian teknis dan meminta kode satu kali.",
      ],
    },
    {
      judul: "Pengendalian yang paling berguna",
      isi: [
        "Daftarnya panjang, tetapi lima hal berikut menutup sebagian besar kejadian nyata.",
      ],
      poin: [
        "Autentikasi dua faktor pada seluruh akun yang menyentuh data warga.",
        "Pencadangan berkala dengan pola tiga salinan, dua jenis media, satu di luar lokasi, dan diuji pulih.",
        "Pembaruan perangkat lunak dan sistem operasi secara teratur.",
        "Pembatasan hak akses sesuai kebutuhan tugas, bukan sesuai jabatan.",
        "Pencatatan jejak aktivitas sehingga setiap tindakan dapat ditelusuri ke orangnya.",
      ],
    },
    {
      judul: "Dasar pemrosesan data pribadi",
      isi: [
        "Memproses data pribadi tidak selalu memerlukan persetujuan. Undang-undang menyediakan beberapa dasar, dan memilih dasar yang tepat termasuk yang diuji.",
      ],
      poin: [
        "Persetujuan yang sah dari subjek data untuk tujuan yang telah disampaikan.",
        "Pemenuhan kewajiban perjanjian.",
        "Pemenuhan kewajiban hukum pengendali data.",
        "Pelindungan kepentingan vital subjek data.",
        "Pelaksanaan kewenangan, tugas pelayanan publik, atau kepentingan umum.",
        "Pemenuhan kepentingan sah lainnya dengan memperhatikan hak subjek data.",
      ],
    },
    {
      judul: "Hak subjek data",
      isi: [],
      poin: [
        "Mendapat informasi tentang identitas pengendali dan tujuan pemrosesan.",
        "Melengkapi, memperbarui, dan memperbaiki datanya.",
        "Mengakses dan memperoleh salinan datanya.",
        "Mengakhiri pemrosesan, menghapus, dan memusnahkan datanya.",
        "Menarik kembali persetujuan.",
        "Mengajukan keberatan atas pengambilan keputusan yang semata-mata dilakukan secara otomatis.",
      ],
    },
    {
      judul: "Ketika terjadi kebocoran",
      isi: [
        "Kewajiban paling penting adalah memberitahukan, bukan menutupi. Undang-undang menetapkan pemberitahuan tertulis kepada subjek data dan lembaga pengawas paling lambat tiga kali dua puluh empat jam sejak diketahui.",
      ],
      poin: [
        "Pemberitahuan memuat data yang terungkap, kapan dan bagaimana terjadinya, serta upaya penanganannya.",
        "Langkah teknis pertama adalah memutus akses yang disalahgunakan dan menyimpan jejak aktivitas sebagai bukti.",
        "Jangan menghapus berkas catatan aktivitas, karena justru itulah yang diperlukan untuk menelusuri kejadiannya.",
      ],
    },
    {
      judul: "Prinsip yang menyertai",
      isi: [],
      poin: [
        "Minimalisasi data: kumpulkan hanya yang diperlukan untuk tujuannya.",
        "Pembatasan tujuan: data yang dikumpulkan untuk satu tujuan tidak dipakai untuk tujuan lain tanpa dasar baru.",
        "Pembatasan penyimpanan: data dimusnahkan setelah masa simpannya berakhir.",
        "Akuntabilitas: pengendali harus dapat menunjukkan bahwa kewajibannya dipenuhi.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Batas waktu pemberitahuan kegagalan pelindungan data pribadi kepada subjek data dan lembaga pengawas adalah",
      opsi: ["1 x 24 jam", "2 x 24 jam", "3 x 24 jam", "7 hari", "30 hari"],
      kunci: 2,
      bahas: "Pemberitahuan tertulis disampaikan paling lambat tiga kali dua puluh empat jam sejak kegagalan diketahui.",
    },
    {
      soal: "Pihak yang menentukan tujuan dan melakukan kendali pemrosesan data pribadi disebut",
      opsi: ["Prosesor data pribadi", "Pengendali data pribadi", "Subjek data pribadi", "Penyelenggara sistem elektronik", "Lembaga pengawas"],
      kunci: 1,
      bahas: "Prosesor hanya memproses atas nama pengendali, sedangkan pengendali yang menentukan tujuan dan kendalinya.",
    },
    {
      soal: "Pengendalian yang paling menolong ketika sebuah kata sandi pegawai bocor adalah",
      opsi: ["Mengganti nama pengguna", "Autentikasi dua faktor", "Menyembunyikan halaman masuk", "Membatasi panjang kata sandi", "Mengganti alamat situs"],
      kunci: 1,
      bahas: "Dengan faktor kedua, kata sandi yang bocor saja tidak cukup untuk masuk.",
    },
    {
      soal: "Prinsip yang menuntut instansi hanya mengumpulkan data yang benar-benar diperlukan disebut",
      opsi: ["Pembatasan tujuan", "Minimalisasi data", "Akuntabilitas", "Pembatasan penyimpanan", "Keterbukaan"],
      kunci: 1,
      bahas: "Minimalisasi data menekan risiko sejak awal: data yang tidak dikumpulkan tidak dapat bocor.",
    },
  ],
  rujukan: ["Undang-undang tentang Pelindungan Data Pribadi dan pedoman keamanan sistem elektronik pemerintah"],
};
