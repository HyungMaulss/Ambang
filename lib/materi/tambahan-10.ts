import type { SubMateri } from "./types.ts";

export const TWK_HIERARKI: SubMateri = {
  id: "TWK-HIERARKI",
  bank: "TWK-PILAR",
  slug: "hierarki-peraturan",
  judul: "Hierarki peraturan perundang-undangan",
  ringkas: "Tujuh tingkat peraturan, siapa yang membentuknya, dan tiga asas ketika dua aturan bertabrakan.",
  menit: 12,
  bagian: [
    {
      judul: "Tujuh tingkat, berurutan dari atas",
      isi: ["Urutan ini perlu hafal berurutan, karena soal sering menanyakan kedudukan satu peraturan terhadap peraturan lain."],
      poin: [
        "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945.",
        "Ketetapan Majelis Permusyawaratan Rakyat.",
        "Undang-Undang atau Peraturan Pemerintah Pengganti Undang-Undang.",
        "Peraturan Pemerintah.",
        "Peraturan Presiden.",
        "Peraturan Daerah Provinsi.",
        "Peraturan Daerah Kabupaten atau Kota.",
      ],
    },
    {
      judul: "Siapa membentuk apa",
      isi: [],
      poin: [
        "Undang-undang dibentuk DPR bersama Presiden.",
        "Perppu ditetapkan Presiden sendiri dalam keadaan kegentingan yang memaksa, lalu harus memperoleh persetujuan DPR pada persidangan berikutnya.",
        "Peraturan Pemerintah ditetapkan Presiden untuk menjalankan undang-undang.",
        "Peraturan Daerah dibentuk DPRD bersama kepala daerah.",
        "Perhatikan bedanya: Peraturan Pemerintah menjalankan undang-undang, sedangkan Perppu menggantikan undang-undang untuk sementara.",
      ],
    },
    {
      judul: "Tiga asas ketika dua aturan bertabrakan",
      isi: [],
      poin: [
        "Peraturan yang lebih tinggi mengalahkan yang lebih rendah.",
        "Peraturan yang lebih khusus mengalahkan yang lebih umum, bila tingkatannya sama.",
        "Peraturan yang lebih baru mengalahkan yang lebih lama, bila tingkatan dan kekhususannya sama.",
        "Urutan memakainya selalu dimulai dari tingkatannya lebih dahulu, baru kekhususan, lalu waktu.",
      ],
    },
    {
      judul: "Siapa menguji apa",
      isi: [
        "Mahkamah Konstitusi menguji undang-undang terhadap Undang-Undang Dasar. Mahkamah Agung menguji peraturan di bawah undang-undang terhadap undang-undang.",
        "Pembagian ini adalah salah satu jebakan paling sering di TWK. Kuncinya satu kalimat: yang menguji undang-undang hanya Mahkamah Konstitusi.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Urutan peraturan perundang-undangan dari yang tertinggi adalah",
      opsi: [
        "UUD 1945, Ketetapan MPR, Undang-Undang, Peraturan Pemerintah, Peraturan Presiden",
        "UUD 1945, Undang-Undang, Ketetapan MPR, Peraturan Presiden, Peraturan Pemerintah",
        "Ketetapan MPR, UUD 1945, Undang-Undang, Peraturan Pemerintah, Peraturan Presiden",
        "UUD 1945, Undang-Undang, Peraturan Pemerintah, Ketetapan MPR, Peraturan Presiden",
        "UUD 1945, Ketetapan MPR, Peraturan Pemerintah, Undang-Undang, Peraturan Presiden",
      ],
      kunci: 0,
      bahas: "Ketetapan MPR berada tepat di bawah UUD 1945 dan di atas undang-undang. Peraturan Pemerintah selalu di atas Peraturan Presiden, karena yang pertama menjalankan undang-undang.",
    },
    {
      soal: "Peraturan Pemerintah Pengganti Undang-Undang ditetapkan oleh",
      opsi: ["DPR", "Presiden", "MPR", "DPR bersama Presiden", "Mahkamah Konstitusi"],
      kunci: 1,
      bahas: "Perppu ditetapkan Presiden sendiri dalam keadaan kegentingan yang memaksa. Persetujuan DPR tetap diperlukan, tetapi baru pada persidangan berikutnya.",
    },
  ],
  rujukan: ["Undang-undang tentang Pembentukan Peraturan Perundang-undangan"],
};

export const TWK_EKONOMI: SubMateri = {
  id: "TWK-EKONOMI",
  bank: "TWK-PILAR",
  slug: "ekonomi-dan-kesejahteraan",
  judul: "Perekonomian dan kesejahteraan sosial",
  ringkas: "Pasal 33 dan 34, asas kekeluargaan, koperasi, dan peran negara atas kekayaan alam.",
  menit: 11,
  bagian: [
    {
      judul: "Pasal 33, empat ayat yang sering ditanyakan",
      isi: [],
      poin: [
        "Perekonomian disusun sebagai usaha bersama berdasar atas asas kekeluargaan.",
        "Cabang produksi yang penting bagi negara dan menguasai hajat hidup orang banyak dikuasai oleh negara.",
        "Bumi, air, dan kekayaan alam yang terkandung di dalamnya dikuasai negara dan dipergunakan untuk sebesar-besarnya kemakmuran rakyat.",
        "Perekonomian nasional diselenggarakan berdasar atas demokrasi ekonomi dengan prinsip kebersamaan, efisiensi berkeadilan, berkelanjutan, dan berwawasan lingkungan.",
      ],
    },
    {
      judul: "Dikuasai negara, bukan dimiliki negara",
      isi: [
        "Dikuasai negara berarti negara berwenang mengatur, mengurus, dan mengawasi, bukan berarti seluruhnya harus dimiliki dan dikerjakan sendiri oleh negara. Pembedaan ini sering menjadi pilihan jebakan.",
        "Ukurannya tetap satu: sebesar-besarnya kemakmuran rakyat. Kalimat itu muncul berulang di soal dan patut dihafal persis.",
      ],
    },
    {
      judul: "Koperasi dan asas kekeluargaan",
      isi: [
        "Koperasi dipandang paling sesuai dengan asas kekeluargaan karena anggotanya sekaligus pemilik dan pengguna, serta keputusan diambil secara musyawarah dengan satu anggota satu suara.",
        "Bandingkan dengan perseroan, yang suaranya ditentukan besarnya modal. Perbedaan inilah yang biasanya ditanyakan.",
      ],
    },
    {
      judul: "Pasal 34 dan tanggung jawab sosial negara",
      isi: [
        "Pasal 34 menyebut fakir miskin dan anak terlantar dipelihara oleh negara, negara mengembangkan sistem jaminan sosial, serta negara bertanggung jawab atas penyediaan fasilitas pelayanan kesehatan dan fasilitas pelayanan umum yang layak.",
        "Pasal ini menjadi dasar bagi program bantuan sosial dan jaminan kesehatan, dan sering dipasangkan dengan sila kelima Pancasila.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Ketentuan bahwa bumi, air, dan kekayaan alam dikuasai negara untuk sebesar-besarnya kemakmuran rakyat terdapat pada",
      opsi: ["Pasal 27 UUD 1945", "Pasal 31 UUD 1945", "Pasal 33 UUD 1945", "Pasal 34 UUD 1945", "Pasal 29 UUD 1945"],
      kunci: 2,
      bahas: "Ketentuan itu terdapat pada Pasal 33 ayat (3). Pasal 34 mengatur fakir miskin dan jaminan sosial, sedangkan Pasal 31 mengatur pendidikan.",
    },
    {
      soal: "Badan usaha yang dipandang paling sesuai dengan asas kekeluargaan dalam perekonomian Indonesia adalah",
      opsi: ["Perseroan terbatas", "Koperasi", "Firma", "Persekutuan komanditer", "Perusahaan perseorangan"],
      kunci: 1,
      bahas: "Pada koperasi anggotanya sekaligus pemilik dan pengguna, dan tiap anggota memiliki satu suara tanpa memandang besarnya modal. Hal itu sejalan dengan asas kekeluargaan.",
    },
  ],
  rujukan: ["UUD 1945 Pasal 33 dan Pasal 34"],
};

export const TIU_FPBKPK: SubMateri = {
  id: "TIU-FPBKPK",
  bank: "TIU-NUM",
  slug: "fpb-kpk-dan-bilangan",
  judul: "FPB, KPK, dan sifat bilangan",
  ringkas: "Memfaktorkan cepat, membedakan kapan memakai FPB dan kapan KPK, serta ciri bilangan yang sering diuji.",
  menit: 12,
  bagian: [
    {
      judul: "Memfaktorkan lebih dahulu",
      isi: [
        "Uraikan tiap bilangan menjadi perkalian bilangan prima. Misalnya 36 sama dengan 2 pangkat 2 dikali 3 pangkat 2, dan 48 sama dengan 2 pangkat 4 dikali 3.",
        "Setelah terurai, FPB diambil dari faktor yang sama dengan pangkat terkecil, sedangkan KPK diambil dari semua faktor dengan pangkat terbesar. Pada contoh itu FPB sama dengan 2 pangkat 2 dikali 3 sama dengan 12, dan KPK sama dengan 2 pangkat 4 dikali 3 pangkat 2 sama dengan 144.",
      ],
    },
    {
      judul: "Kapan FPB, kapan KPK",
      isi: ["Ini pembeda yang paling menentukan, dan hampir seluruh kesalahan terjadi di sini."],
      poin: [
        "FPB dipakai ketika sesuatu dibagi menjadi kelompok sama besar sebanyak-banyaknya, misalnya membagi 36 pena dan 48 buku ke dalam bingkisan yang sama isinya.",
        "KPK dipakai ketika dua kejadian berulang dan ditanyakan kapan bertemu lagi, misalnya dua lampu yang menyala tiap 12 dan 18 detik.",
        "Kata kunci FPB: sebanyak-banyaknya, paling banyak, sama rata.",
        "Kata kunci KPK: bersamaan lagi, bertemu kembali, serentak.",
      ],
    },
    {
      judul: "Hubungan yang menghemat waktu",
      isi: [
        "Untuk dua bilangan berlaku FPB dikali KPK sama dengan hasil kali kedua bilangan itu. Jadi bila salah satunya sudah diketahui, yang lain dapat dihitung tanpa memfaktorkan ulang.",
        "Periksa dengan contoh tadi: 12 dikali 144 sama dengan 1.728, dan 36 dikali 48 juga 1.728.",
      ],
    },
    {
      judul: "Ciri bilangan yang sering diuji",
      isi: [],
      poin: [
        "Habis dibagi 3 bila jumlah angkanya habis dibagi 3; habis dibagi 9 bila jumlah angkanya habis dibagi 9.",
        "Habis dibagi 4 bila dua angka terakhirnya habis dibagi 4; habis dibagi 8 bila tiga angka terakhirnya habis dibagi 8.",
        "Bilangan prima hanya punya dua faktor, yaitu satu dan dirinya sendiri. Angka 1 bukan prima, dan 2 adalah satu-satunya prima genap.",
        "Bilangan bulat berurutan selalu bergantian ganjil dan genap, sehingga jumlah dua bilangan berurutan selalu ganjil.",
      ],
    },
  ],
  contoh: [
    {
      soal: "FPB dari 36 dan 48 adalah",
      opsi: ["12", "6", "24", "18", "4"],
      kunci: 0,
      bahas: "Uraian primanya 36 sama dengan 2 pangkat 2 dikali 3 pangkat 2, dan 48 sama dengan 2 pangkat 4 dikali 3. Faktor yang sama dengan pangkat terkecil adalah 2 pangkat 2 dikali 3, yaitu 12.",
    },
    {
      soal: "Dua lampu menyala bersamaan. Lampu pertama menyala tiap 12 detik dan lampu kedua tiap 18 detik. Keduanya akan menyala bersamaan lagi setelah",
      opsi: ["36 detik", "6 detik", "30 detik", "24 detik", "216 detik"],
      kunci: 0,
      bahas: "Kata bersamaan lagi menandakan KPK. Uraian primanya 12 sama dengan 2 pangkat 2 dikali 3 dan 18 sama dengan 2 dikali 3 pangkat 2, sehingga KPK sama dengan 2 pangkat 2 dikali 3 pangkat 2 sama dengan 36.",
    },
  ],
  rujukan: ["Kisi-kisi kemampuan numerik, butir berhitung"],
};

export const TIU_TABEL: SubMateri = {
  id: "TIU-TABEL",
  bank: "TIU-NUM",
  slug: "membaca-tabel-dan-grafik",
  judul: "Membaca tabel dan grafik",
  ringkas: "Urutan membaca yang aman, beda persen dengan jumlah, dan jebakan sumbu yang tidak mulai dari nol.",
  menit: 11,
  bagian: [
    {
      judul: "Baca judulnya lebih dahulu, bukan angkanya",
      isi: [
        "Urutan yang aman: baca judul, lalu nama tiap kolom atau sumbu, lalu satuannya, baru pertanyaannya, dan terakhir barulah angka yang diperlukan. Membaca angka lebih dahulu hampir selalu membuat salah kolom.",
        "Perhatikan satuan kecil yang tertulis di sudut, misalnya dalam ribuan atau dalam juta rupiah. Melewatkannya membuat jawaban meleset seribu kali lipat, dan pilihan yang meleset seperti itu biasanya memang disediakan.",
      ],
    },
    {
      judul: "Ambil hanya yang ditanyakan",
      isi: [
        "Tabel soal biasanya jauh lebih besar daripada yang diperlukan. Tandai kolom dan baris yang ditanya, lalu abaikan sisanya. Menghitung seluruh isi tabel adalah cara tercepat kehabisan waktu.",
        "Bila satu tabel diikuti beberapa pertanyaan, baca seluruh pertanyaannya lebih dahulu agar tahu bagian mana yang perlu dihitung sekali untuk dipakai berkali-kali.",
      ],
    },
    {
      judul: "Persen dan jumlah bukan hal yang sama",
      isi: [
        "Kenaikan persentase terbesar belum tentu kenaikan jumlah terbesar. Naik dari 10 menjadi 15 adalah kenaikan 50 persen tetapi hanya 5 satuan, sedangkan naik dari 200 menjadi 240 hanya 20 persen tetapi 40 satuan.",
        "Bacalah pertanyaannya dengan teliti: yang diminta kenaikan terbesar, persentase kenaikan terbesar, atau selisih terbesar. Ketiganya sering memberi jawaban berbeda pada tabel yang sama.",
      ],
    },
    {
      judul: "Jebakan pada grafik",
      isi: [],
      poin: [
        "Sumbu tegak yang tidak dimulai dari nol membuat perbedaan kecil tampak besar.",
        "Diagram lingkaran menunjukkan bagian dari keseluruhan, sehingga tidak dapat dipakai membandingkan dua tahun dengan jumlah total berbeda.",
        "Diagram batang bertumpuk mudah terbaca keliru: yang terbaca tingginya adalah jumlah kumulatif, bukan nilai tiap bagian.",
        "Garis yang menurun belum tentu berarti jumlahnya berkurang, bila yang digambarkan adalah laju pertumbuhan.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Penjualan sebuah toko naik dari 10 unit menjadi 15 unit, sedangkan penjualan toko lain naik dari 200 unit menjadi 240 unit. Pernyataan yang benar adalah",
      opsi: [
        "Toko pertama naik lebih besar dalam jumlah maupun persentase",
        "Toko pertama naik lebih besar dalam persentase, toko kedua lebih besar dalam jumlah",
        "Toko kedua naik lebih besar dalam jumlah maupun persentase",
        "Keduanya naik dengan persentase yang sama",
        "Keduanya naik dengan jumlah yang sama",
      ],
      kunci: 1,
      bahas: "Toko pertama naik 5 unit atau 50 persen, sedangkan toko kedua naik 40 unit atau 20 persen. Inilah sebabnya pertanyaan perlu dibaca teliti: kenaikan terbesar dan persentase terbesar dapat jatuh pada pihak yang berbeda.",
    },
    {
      soal: "Sebuah tabel diberi keterangan dalam ribuan rupiah dan menunjukkan angka 250 pada satu sel. Nilai sebenarnya adalah",
      opsi: ["Rp250.000", "Rp250", "Rp2.500", "Rp25.000", "Rp2.500.000"],
      kunci: 0,
      bahas: "Keterangan dalam ribuan berarti tiap angka dikalikan seribu, sehingga 250 berarti Rp250.000. Keterangan satuan seperti ini biasanya tertulis kecil di sudut tabel dan paling sering terlewat.",
    },
  ],
  rujukan: ["Kisi-kisi kemampuan numerik, butir soal cerita"],
};
