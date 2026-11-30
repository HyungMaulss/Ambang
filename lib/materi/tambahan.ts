import type { SubMateri } from "./types.ts";

// Materi tambahan yang sering keluar di SKD. Latihannya memakai bank soal kategori induk (`bank`).

export const TWK_LEMBAGA: SubMateri = {
  id: "TWK-LEMBAGA",
  bank: "TWK-PILAR",
  slug: "lembaga-negara",
  judul: "Lembaga negara dan sistem pemerintahan",
  ringkas: "Siapa berwenang apa menurut UUD 1945: MPR, DPR, DPD, Presiden, MA, MK, KY, BPK, dan otonomi daerah.",
  menit: 12,
  bagian: [
    {
      judul: "Sistem pemerintahan presidensial",
      isi: [
        "Indonesia memakai sistem presidensial: Presiden adalah kepala negara sekaligus kepala pemerintahan, dipilih langsung oleh rakyat, dan tidak bisa menjatuhkan atau dijatuhkan DPR begitu saja. Masa jabatan Presiden dan Wakil Presiden lima tahun, dan sesudahnya dapat dipilih kembali dalam jabatan yang sama hanya untuk satu kali masa jabatan (Pasal 7).",
      ],
    },
    {
      judul: "Lembaga legislatif",
      isi: ["Soal sering menukar kewenangan antarlembaga. Ingat kata kuncinya:"],
      poin: [
        "MPR: mengubah dan menetapkan UUD, melantik Presiden dan Wakil Presiden, serta dapat memberhentikan mereka menurut UUD (Pasal 3).",
        "DPR: fungsi legislasi, anggaran, dan pengawasan (Pasal 20A). Kekuasaan membentuk undang-undang ada di DPR (Pasal 20 ayat 1).",
        "DPD: mengajukan dan ikut membahas RUU yang berkaitan dengan otonomi daerah, hubungan pusat dan daerah, serta sumber daya alam (Pasal 22D).",
      ],
    },
    {
      judul: "Kekuasaan kehakiman dan pemeriksa keuangan",
      isi: [],
      poin: [
        "Mahkamah Agung (MA): mengadili pada tingkat kasasi dan menguji peraturan di bawah undang-undang terhadap undang-undang (Pasal 24A).",
        "Mahkamah Konstitusi (MK): menguji undang-undang terhadap UUD, memutus sengketa kewenangan lembaga negara, pembubaran partai politik, dan perselisihan hasil pemilu; juga wajib memutus pendapat DPR dalam proses pemakzulan (Pasal 24C).",
        "Komisi Yudisial (KY): mengusulkan pengangkatan hakim agung serta menjaga kehormatan dan perilaku hakim (Pasal 24B).",
        "Badan Pemeriksa Keuangan (BPK): memeriksa pengelolaan dan tanggung jawab keuangan negara (Pasal 23E).",
      ],
    },
    {
      judul: "Pemerintahan daerah",
      isi: [
        "Pasal 18 UUD 1945 membagi NKRI atas daerah provinsi, kabupaten, dan kota yang mengatur dan mengurus sendiri urusan pemerintahan menurut asas otonomi dan tugas pembantuan. Gubernur, bupati, dan wali kota dipilih secara demokratis.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Lembaga yang berwenang menguji undang-undang terhadap Undang-Undang Dasar adalah …",
      opsi: ["Mahkamah Agung", "Mahkamah Konstitusi", "Komisi Yudisial", "MPR", "DPR"],
      kunci: 1,
      bahas: "Menguji UU terhadap UUD adalah kewenangan MK (Pasal 24C). MA menguji peraturan di bawah UU terhadap UU.",
    },
    {
      soal: "Kewenangan mengusulkan pengangkatan hakim agung dimiliki oleh …",
      opsi: ["Presiden", "DPR", "Komisi Yudisial", "Mahkamah Konstitusi", "BPK"],
      kunci: 2,
      bahas: "Pasal 24B UUD 1945: Komisi Yudisial berwenang mengusulkan pengangkatan hakim agung. Calon kemudian dimintakan persetujuan DPR.",
    },
  ],
  rujukan: ["UUD NRI Tahun 1945 Pasal 3, 7, 18, 20, 20A, 22D, 23E, 24A, 24B, 24C"],
};

export const TWK_SEJARAH: SubMateri = {
  id: "TWK-SEJARAH",
  bank: "TWK-NAS",
  slug: "sejarah-ketatanegaraan",
  judul: "Sejarah kemerdekaan dan ketatanegaraan",
  ringkas: "Peristiwa menjelang proklamasi, pengakuan kedaulatan, dan pergantian konstitusi sampai Dekrit 1959.",
  menit: 10,
  bagian: [
    {
      judul: "Menjelang proklamasi",
      isi: [
        "Setelah Jepang menyerah kepada Sekutu, golongan muda membawa Soekarno dan Hatta ke Rengasdengklok pada 16 Agustus 1945 agar kemerdekaan segera diproklamasikan tanpa campur tangan Jepang. Teks proklamasi dirumuskan malam itu di rumah Laksamana Maeda, diketik oleh Sayuti Melik, lalu dibacakan pada 17 Agustus 1945 di Jalan Pegangsaan Timur 56, Jakarta.",
      ],
    },
    {
      judul: "Mempertahankan kemerdekaan",
      isi: ["Belanda berusaha kembali berkuasa. Jalur diplomasi dan perjuangan bersenjata berjalan bersamaan."],
      poin: [
        "Perjanjian Linggarjati (1946) dan Renville (1948).",
        "Agresi Militer Belanda I (1947) dan II (1948).",
        "Konferensi Meja Bundar (KMB) 1949; pengakuan kedaulatan pada 27 Desember 1949.",
      ],
    },
    {
      judul: "Pergantian konstitusi",
      isi: ["Konstitusi Indonesia pernah berganti beberapa kali. Urutan ini sering ditanyakan:"],
      poin: [
        "UUD 1945: 18 Agustus 1945 sampai 27 Desember 1949.",
        "Konstitusi RIS: 1949 sampai 1950, bentuk negara serikat.",
        "UUDS 1950: 1950 sampai 1959, sistem parlementer.",
        "Dekrit Presiden 5 Juli 1959: kembali ke UUD 1945 dan membubarkan Konstituante.",
        "Amandemen UUD 1945 empat kali: 1999, 2000, 2001, 2002.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Isi Dekrit Presiden 5 Juli 1959 antara lain …",
      opsi: ["Membentuk negara serikat", "Kembali berlakunya UUD 1945", "Mengesahkan Konstitusi RIS", "Memindahkan ibu kota", "Membentuk BPUPKI"],
      kunci: 1,
      bahas: "Dekrit 5 Juli 1959 menyatakan berlakunya kembali UUD 1945, tidak berlakunya UUDS 1950, dan pembubaran Konstituante.",
    },
    {
      soal: "Teks proklamasi kemerdekaan diketik oleh …",
      opsi: ["Soekarno", "Mohammad Hatta", "Ahmad Soebardjo", "Sayuti Melik", "Sukarni"],
      kunci: 3,
      bahas: "Naskah tulisan tangan Soekarno diketik oleh Sayuti Melik dengan beberapa perubahan kecil.",
    },
  ],
  rujukan: ["UUD NRI Tahun 1945", "Dekrit Presiden 5 Juli 1959"],
};

export const TIU_HITUNG: SubMateri = {
  id: "TIU-HITUNG",
  bank: "TIU-NUM",
  slug: "rata-rata-peluang",
  judul: "Rata-rata, pecahan, bunga, dan peluang",
  ringkas: "Rumus singkat untuk soal statistik dasar, pecahan, bunga tunggal, dan peluang yang sering muncul di TIU.",
  menit: 12,
  bagian: [
    {
      judul: "Rata-rata, median, modus",
      isi: ["Rata-rata = jumlah data ÷ banyak data. Untuk rata-rata gabungan, jangan merata-ratakan dua rata-rata begitu saja; kalikan dulu dengan banyak datanya."],
      poin: [
        "Rata-rata gabungan = (n₁ × x̄₁ + n₂ × x̄₂) ÷ (n₁ + n₂).",
        "Median: nilai tengah setelah data diurutkan.",
        "Modus: nilai yang paling sering muncul.",
      ],
    },
    {
      judul: "Pecahan, desimal, persen",
      isi: ["Hafalkan pasangan yang sering keluar agar tidak perlu menghitung panjang: 1/2 = 0,5 = 50%; 1/4 = 25%; 1/5 = 20%; 1/8 = 12,5%; 3/4 = 75%; 2/3 ≈ 66,7%."],
    },
    {
      judul: "Bunga tunggal",
      isi: ["Bunga = modal × persen bunga per tahun × waktu (dalam tahun). Untuk waktu dalam bulan, bagi dengan 12. Contoh: Rp2.000.000 dengan bunga 6% per tahun selama 8 bulan → 2.000.000 × 0,06 × 8/12 = Rp80.000."],
    },
    {
      judul: "Peluang sederhana",
      isi: ["Peluang = banyak kejadian yang diharapkan ÷ banyak kemungkinan seluruhnya. Peluang dua kejadian saling bebas dikalikan."],
      poin: ["Satu dadu, muncul angka genap: 3/6 = 1/2.", "Dua koin, keduanya angka: 1/2 × 1/2 = 1/4."],
    },
  ],
  contoh: [
    {
      soal: "Rata-rata nilai 20 siswa kelas A adalah 70 dan rata-rata 30 siswa kelas B adalah 80. Rata-rata gabungannya …",
      opsi: ["74", "75", "76", "77", "78"],
      kunci: 2,
      bahas: "(20 × 70 + 30 × 80) ÷ 50 = (1.400 + 2.400) ÷ 50 = 3.800 ÷ 50 = 76.",
    },
    {
      soal: "Dalam kotak ada 4 bola merah dan 6 bola biru. Satu bola diambil acak. Peluang terambil bola merah adalah …",
      opsi: ["1/4", "2/5", "1/2", "3/5", "2/3"],
      kunci: 1,
      bahas: "Bola merah 4 dari total 10, jadi 4/10 = 2/5.",
    },
  ],
  rujukan: ["Kisi-kisi SKD CPNS: kemampuan numerik"],
};
