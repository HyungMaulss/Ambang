import type { Bagian, Contoh } from "./types.ts";

export const BAGIAN_TIU: Record<string, Bagian[]> = {
  "TIU-NUM": [
    {
      judul: "Hitung cepat yang benar-benar menghemat waktu",
      isi: [
        "Soal numerik SKD jarang memerlukan perhitungan panjang. Yang membedakan peserta bukan ketelitian, melainkan kebiasaan memilih jalan yang lebih pendek. Enam kebiasaan berikut menghemat paling banyak detik.",
      ],
      poin: [
        "Mengali dengan 5 sama dengan mengali 10 lalu membagi 2. Contoh: 86 kali 5 sama dengan 860 dibagi 2, yaitu 430.",
        "Mengali dengan 25 sama dengan mengali 100 lalu membagi 4. Contoh: 36 kali 25 sama dengan 3.600 dibagi 4, yaitu 900.",
        "Membagi dengan 0,5 sama dengan mengali 2, dan membagi dengan 0,25 sama dengan mengali 4.",
        "Persen bersifat bolak-balik: 8 persen dari 50 sama dengan 50 persen dari 8, yaitu 4. Pilih arah yang lebih mudah.",
        "Selisih dua kuadrat: 43 kuadrat dikurangi 37 kuadrat sama dengan selisihnya dikali jumlahnya, yaitu 6 kali 80 sama dengan 480.",
        "Mengali bilangan berakhiran 5 dengan dirinya: 35 kali 35 sama dengan 3 dikali 4 lalu ditempel 25, yaitu 1.225.",
      ],
    },
    {
      judul: "Contoh dikerjakan langkah demi langkah",
      isi: [
        "Tiga contoh berikut mewakili bentuk soal yang paling sering muncul. Perhatikan bahwa langkah pertamanya selalu menyederhanakan, bukan menghitung.",
        "Pertama. Sebuah barang berharga Rp640.000 memperoleh potongan 15 persen, lalu dikenai pajak 10 persen dari harga setelah potongan. Berapa yang dibayar? Potongan 15 persen berarti membayar 85 persen, yaitu 544.000. Pajak 10 persen berarti dikali 1,1, menghasilkan 598.400. Perhatikan bahwa potongan dan pajak tidak boleh dijumlahkan menjadi 5 persen.",
        "Kedua. Rata-rata nilai tujuh siswa adalah 78. Bila dua siswa bernilai 60 dan 64 dikeluarkan, berapa rata-rata sisanya? Jumlah semula 78 dikali 7 sama dengan 546. Dikurangi 124 menjadi 422, dibagi lima siswa menghasilkan 84,4.",
        "Ketiga. Sebuah pekerjaan selesai dalam 24 hari oleh 10 orang. Setelah 6 hari, datang 5 orang tambahan. Berapa hari lagi pekerjaan itu selesai? Seluruh pekerjaan setara 240 orang-hari. Enam hari pertama memakai 60 orang-hari, sisanya 180 orang-hari. Dengan 15 orang, sisanya selesai dalam 12 hari.",
      ],
    },
    {
      judul: "Memeriksa jawaban tanpa menghitung ulang",
      isi: [
        "Menghitung ulang memakan waktu sama banyaknya dengan mengerjakan dari awal. Empat pemeriksaan berikut hanya memakan beberapa detik dan menangkap sebagian besar kesalahan.",
      ],
      poin: [
        "Periksa besaran kasarnya. Bila jawaban diminta dalam ribuan rupiah tetapi hasil Anda jutaan, ada satuan yang terlewat.",
        "Periksa angka terakhirnya. Perkalian berakhiran 4 dan 5 selalu berakhiran 0, sehingga pilihan yang berakhiran lain dapat langsung disisihkan.",
        "Periksa arah perubahannya. Harga setelah diskon harus lebih kecil, dan kecepatan rata-rata harus berada di antara kedua kecepatan.",
        "Periksa dengan memasukkan kembali. Pada soal aljabar, masukkan jawaban Anda ke persamaan asalnya.",
      ],
    },
  ],

  "TIU-HITUNG": [
    {
      judul: "Rata-rata gabungan",
      isi: [
        "Bentuk ini hampir selalu muncul dan sering dijawab keliru karena dua rata-rata dijumlahkan lalu dibagi dua. Cara itu hanya benar bila kedua kelompok berjumlah sama banyak.",
        "Yang benar adalah mengembalikan rata-rata menjadi jumlah. Contoh: kelas A berisi 20 siswa dengan rata-rata 75, kelas B berisi 30 siswa dengan rata-rata 85. Jumlah nilai kelas A adalah 1.500 dan kelas B adalah 2.550. Totalnya 4.050 dibagi 50 siswa menghasilkan 81, bukan 80.",
      ],
      poin: [
        "Rumusnya: jumlah seluruh nilai dibagi jumlah seluruh anggota.",
        "Petunjuk cepat: rata-rata gabungan selalu lebih dekat ke kelompok yang anggotanya lebih banyak.",
        "Bila jawabannya tepat di tengah kedua rata-rata padahal jumlah anggotanya berbeda, jawaban itu pasti keliru.",
      ],
    },
    {
      judul: "Median, modus, dan jangkauan",
      isi: [
        "Ketiganya mudah tetapi sering tertukar karena tergesa-gesa. Langkah pertama untuk median selalu sama: urutkan datanya.",
      ],
      poin: [
        "Median data ganjil adalah nilai tengahnya setelah diurutkan.",
        "Median data genap adalah rata-rata dua nilai tengahnya.",
        "Modus adalah nilai yang paling sering muncul, dan bisa lebih dari satu atau tidak ada sama sekali.",
        "Jangkauan adalah selisih nilai terbesar dan terkecil.",
        "Contoh: data 7, 3, 9, 3, 12, 8. Setelah diurutkan menjadi 3, 3, 7, 8, 9, 12. Mediannya rata-rata 7 dan 8 yaitu 7,5, modusnya 3, jangkauannya 9.",
      ],
    },
    {
      judul: "Peluang yang sering muncul",
      isi: [
        "Peluang pada SKD tidak pernah rumit. Yang diuji hanya kemampuan menghitung banyaknya kemungkinan yang diinginkan dibagi seluruh kemungkinan.",
      ],
      poin: [
        "Satu dadu: enam kemungkinan. Mata genap tiga, mata prima tiga yaitu 2, 3, dan 5, mata lebih dari 4 ada dua.",
        "Dua dadu: tiga puluh enam kemungkinan. Jumlah 7 paling sering muncul, yaitu enam cara.",
        "Satu koin dilempar n kali: seluruh kemungkinan 2 pangkat n.",
        "Satu set kartu remi: 52 kartu, empat jenis masing-masing 13 kartu, dan 12 kartu bergambar.",
        "Pengambilan tanpa pengembalian mengubah penyebutnya pada pengambilan berikutnya.",
        "Contoh: kantong berisi 4 bola merah dan 6 bola putih. Peluang terambil merah pada pengambilan pertama adalah 4 per 10, yaitu 40 persen.",
      ],
    },
    {
      judul: "Bunga tunggal dan potongan",
      isi: [
        "Bunga tunggal selalu dihitung dari pokok, tidak pernah dari saldo berjalan. Karena itu bunganya tetap tiap periode.",
        "Contoh: tabungan Rp4.000.000 dengan bunga 7,5 persen setahun selama 16 bulan. Bunga setahun 300.000. Untuk 16 bulan dikali 16 per 12, menghasilkan 400.000. Saldo akhirnya 4.400.000.",
      ],
      poin: [
        "Potongan bertingkat 20 persen lalu 10 persen tidak sama dengan 30 persen. Hitungannya 0,8 dikali 0,9 sama dengan 0,72, jadi potongan sebenarnya 28 persen.",
        "Kenaikan 25 persen lalu penurunan 20 persen mengembalikan harga ke semula, karena 1,25 dikali 0,8 sama dengan 1.",
        "Penurunan 20 persen lalu kenaikan 20 persen tidak kembali ke semula, melainkan menjadi 96 persen.",
      ],
    },
  ],

  "TIU-HIMPUNAN": [
    {
      judul: "Tiga bentuk pertanyaan dan jawabannya",
      isi: [
        "Soal himpunan dua kelompok hanya punya tiga bentuk pertanyaan. Mengenali bentuknya lebih cepat daripada menggambar diagram tiap kali.",
      ],
      poin: [
        "Berapa yang menyukai sedikitnya satu: jumlah keduanya dikurangi irisannya.",
        "Berapa yang hanya menyukai A: jumlah A dikurangi irisannya.",
        "Berapa yang tidak menyukai keduanya: seluruhnya dikurangi yang menyukai sedikitnya satu.",
        "Satu rumus menampung ketiganya: seluruhnya sama dengan hanya A, ditambah hanya B, ditambah keduanya, ditambah bukan keduanya.",
      ],
    },
    {
      judul: "Contoh dikerjakan dengan empat kotak",
      isi: [
        "Dari 48 pegawai, 30 bisa mengemudi, 25 bisa berenang, dan 5 tidak bisa keduanya. Berapa yang bisa keduanya?",
        "Yang bisa sedikitnya satu adalah 48 dikurangi 5, yaitu 43. Irisannya adalah 30 ditambah 25 dikurangi 43, yaitu 12. Dari situ seluruh kotak dapat diisi: hanya mengemudi 18, hanya berenang 13, keduanya 12, dan bukan keduanya 5. Jumlahnya kembali 48, dan pemeriksaan sederhana itulah yang memastikan hitungan Anda benar.",
      ],
      poin: [
        "Empat kotak yang selalu ada: hanya A, hanya B, keduanya, dan bukan keduanya.",
        "Jumlah keempatnya harus sama dengan seluruh anggota. Bila tidak, ada angka yang salah tempat.",
        "Kata kunci hanya atau saja menunjuk kotak tanpa irisan, sedangkan kata dan menunjuk irisannya.",
      ],
    },
    {
      judul: "Tiga kelompok",
      isi: [
        "Soal tiga kelompok lebih jarang tetapi muncul pada paket yang sulit. Diagramnya memiliki tujuh daerah, dan pengisiannya selalu dimulai dari tengah.",
      ],
      poin: [
        "Isi lebih dahulu irisan ketiganya.",
        "Lanjutkan ke irisan dua kelompok, dan kurangi dengan irisan ketiganya.",
        "Terakhir isi daerah yang hanya satu kelompok, dengan mengurangi seluruh irisan yang sudah terisi.",
        "Rumus gabungannya: A ditambah B ditambah C, dikurangi tiap irisan dua kelompok, ditambah kembali irisan ketiganya.",
      ],
    },
  ],

  "TIU-VER": [
    {
      judul: "Mengenali kata yang belum pernah didengar",
      isi: [
        "Sebagian kata dalam soal sinonim sengaja diambil dari ragam baku yang jarang dipakai sehari-hari. Bila kata itu asing, periksa bentuknya lebih dahulu sebelum menebak, karena banyak serapan membawa makna dari unsur pembentuknya.",
      ],
      poin: [
        "Awalan a dan non berarti tidak: amoral, nonformal, nonblok.",
        "Awalan pra sebelum, pasca sesudah: prasejarah, pascapanen.",
        "Awalan inter antara, intra di dalam: interaksi, intrakurikuler.",
        "Awalan mono satu, bi dua, tri tiga, poli banyak: monoton, bilateral, triwulan, poliklinik.",
        "Akhiran logi ilmu, grafi penggambaran, krasi kekuasaan: biologi, geografi, demokrasi.",
        "Awalan sub di bawah, super di atas, trans menyeberang: subbagian, supervisi, transmigrasi.",
      ],
    },
    {
      judul: "Strategi pada subtes verbal",
      isi: [
        "Subtes verbal adalah bagian TIU yang paling cepat dikerjakan sekaligus paling mudah dibuang percuma. Dua kebiasaan berikut menyelamatkan menit yang biasanya habis di sini.",
      ],
      poin: [
        "Pada soal antonim, lingkari atau garis bawahi kata lawan kata lebih dahulu. Kesalahan paling sering bukan karena tidak tahu artinya, melainkan karena mata membaca sinonim.",
        "Pada soal analogi, susun kalimat penghubungnya sebelum melihat pilihan. Melihat pilihan lebih dahulu membuat dua pilihan sama-sama terasa benar.",
        "Pada soal bacaan, baca pertanyaannya lebih dahulu, baru bacaannya.",
        "Satu soal verbal dirancang selesai dalam sepuluh sampai lima belas detik. Bila lewat dari tiga puluh detik, tandai dan lanjutkan.",
      ],
    },
  ],

  "TIU-LOG": [
    {
      judul: "Empat pola penarikan simpulan",
      isi: [
        "Hampir seluruh soal silogisme memakai salah satu dari empat pola berikut. Dua sah dan dua tidak, dan yang tidak sah justru terdengar paling masuk akal.",
      ],
      poin: [
        "Sah, modus ponens: jika p maka q; p terjadi; maka q terjadi.",
        "Sah, modus tollens: jika p maka q; q tidak terjadi; maka p tidak terjadi.",
        "Tidak sah, menegaskan akibat: jika p maka q; q terjadi; maka p terjadi. Kelulusan dapat terjadi karena sebab lain.",
        "Tidak sah, menyangkal sebab: jika p maka q; p tidak terjadi; maka q tidak terjadi.",
        "Petunjuk cepat: yang sah selalu bergerak searah panah, atau melawan panah sambil menyangkal kedua sisinya.",
      ],
    },
    {
      judul: "Semua, sebagian, dan tidak ada",
      isi: [
        "Kata pengukur inilah yang menentukan sah tidaknya simpulan. Satu kata sebagian pada premis sudah cukup untuk membuat simpulan apa pun menjadi tidak pasti.",
      ],
      poin: [
        "Semua A adalah B, semua B adalah C, maka semua A adalah C. Sah.",
        "Semua A adalah B, sebagian B adalah C, maka tidak dapat disimpulkan. Irisan B dan C belum tentu memuat A.",
        "Sebagian A adalah B, semua B adalah C, maka sebagian A adalah C. Sah.",
        "Tidak ada A yang B, semua C adalah A, maka tidak ada C yang B. Sah.",
        "Aturan praktis: simpulan tidak boleh lebih kuat daripada premis yang paling lemah.",
      ],
    },
    {
      judul: "Ingkaran yang sering tertukar",
      isi: [
        "Soal ingkaran dapat dijawab dalam lima detik bila empat pasangan berikut sudah melekat.",
      ],
      poin: [
        "Ingkaran semua adalah ada yang tidak, bukan semua tidak.",
        "Ingkaran ada yang adalah tidak ada satu pun yang.",
        "Ingkaran p dan q adalah bukan p atau bukan q.",
        "Ingkaran p atau q adalah bukan p dan bukan q.",
        "Ingkaran jika p maka q adalah p terjadi tetapi q tidak terjadi.",
        "Kontraposisi, yaitu jika bukan q maka bukan p, bukan ingkaran melainkan pernyataan yang setara.",
      ],
    },
  ],

  "TIU-FIGURAL": [
    {
      judul: "Bentuk soal figural yang mungkin muncul",
      isi: [
        "Soal figural ditampilkan sebagai gambar, tetapi aturannya selalu dapat dinyatakan dengan kata. Mengenali bentuknya lebih dahulu memperpendek waktu mencari aturan.",
      ],
      poin: [
        "Deret atau serial: beberapa gambar berurutan, diminta lanjutannya.",
        "Analogi gambar: gambar A berbanding B seperti C berbanding apa.",
        "Ketidaksamaan: lima gambar, cari satu yang tidak sekelompok.",
        "Matriks: kisi tiga kali tiga dengan satu kotak kosong.",
        "Pencerminan: cari bayangan sebuah gambar terhadap cermin datar atau tegak.",
        "Perputaran: gambar yang sama diputar, diminta bentuknya setelah berputar.",
        "Jaring-jaring dan lipatan: bidang datar dilipat menjadi bangun ruang, atau kertas dilipat lalu dilubangi.",
      ],
    },
    {
      judul: "Enam ciri yang perlu diperiksa",
      isi: [
        "Jangan memandang gambar secara utuh. Periksa satu ciri pada satu waktu, dalam urutan tetap, sampai salah satunya menunjukkan pola.",
      ],
      poin: [
        "Jumlah: banyaknya bangun, sisi, sudut, titik, atau garis.",
        "Arah: menghadap ke mana, dan apakah berputar searah jarum jam atau sebaliknya.",
        "Warna atau arsiran: berapa bagian yang hitam, dan apakah berpindah.",
        "Ukuran: membesar, mengecil, atau tetap.",
        "Posisi: di dalam, di luar, di atas, atau berpindah tempat.",
        "Jenis bangun: berubah menurut urutan tertentu atau tetap.",
      ],
    },
    {
      judul: "Pencerminan dan perputaran",
      isi: [
        "Dua hal ini paling sering tertukar, dan soal sengaja memasang keduanya sebagai pilihan. Perbedaannya mudah diingat dengan satu pertanyaan: apakah huruf atau bentuknya menjadi terbalik seperti di cermin, atau hanya miring?",
        "Pada perputaran, bagian kiri tetap di kiri terhadap bangunnya sendiri. Pada pencerminan, kiri dan kanan bertukar. Bila sebuah bangun memiliki tanda kecil di salah satu sisi, tanda itulah yang paling cepat memberi tahu mana yang terjadi.",
      ],
      poin: [
        "Perputaran sembilan puluh derajat searah jarum jam: sisi atas berpindah ke kanan.",
        "Perputaran seratus delapan puluh derajat: atas menjadi bawah dan kiri menjadi kanan sekaligus.",
        "Pencerminan terhadap sumbu tegak: kiri dan kanan bertukar, atas dan bawah tetap.",
        "Pencerminan terhadap sumbu datar: atas dan bawah bertukar, kiri dan kanan tetap.",
      ],
    },
    {
      judul: "Jaring-jaring kubus",
      isi: [
        "Soal jaring-jaring menanyakan sisi mana yang berhadapan setelah dilipat. Menggambar lipatan di kepala hampir selalu gagal. Yang berhasil adalah satu aturan sederhana.",
      ],
      poin: [
        "Dua sisi yang berhadapan pada kubus selalu terpisah tepat satu kotak pada jaring-jaringnya, dalam satu baris atau satu lajur.",
        "Dua sisi yang bersebelahan langsung pada jaring-jaring pasti bersentuhan, jadi tidak mungkin berhadapan.",
        "Kubus memiliki enam sisi, dua belas rusuk, dan delapan titik sudut.",
        "Pada soal yang menanyakan gambar pada sisi tertentu, tentukan dahulu pasangan berhadapannya, karena biasanya itu yang ditanyakan.",
      ],
    },
  ],
};

export const CONTOH_TIU: Record<string, Contoh[]> = {
  "TIU-NUM": [
    {
      soal: "Sebuah barang berharga Rp640.000 memperoleh potongan 15 persen, lalu dikenai pajak 10 persen dari harga setelah potongan. Jumlah yang dibayar adalah",
      opsi: ["Rp544.000", "Rp576.000", "Rp598.400", "Rp608.000", "Rp640.000"],
      kunci: 2,
      bahas: "Setelah potongan menjadi 85 persen, yaitu 544.000. Pajak sepuluh persen membuatnya dikali 1,1, menghasilkan 598.400. Potongan dan pajak tidak boleh dijumlahkan.",
    },
    {
      soal: "Hasil dari 43 kuadrat dikurangi 37 kuadrat adalah",
      opsi: ["360", "420", "480", "520", "560"],
      kunci: 2,
      bahas: "Selisih dua kuadrat sama dengan selisihnya dikali jumlahnya, yaitu 6 dikali 80.",
    },
    {
      soal: "Sebuah pekerjaan selesai dalam 24 hari oleh 10 orang. Setelah 6 hari, datang 5 orang tambahan. Sisa pekerjaan selesai dalam",
      opsi: ["10 hari", "12 hari", "14 hari", "15 hari", "18 hari"],
      kunci: 1,
      bahas: "Seluruh pekerjaan setara 240 orang-hari. Enam hari pertama memakai 60, sisanya 180 orang-hari dibagi 15 orang menghasilkan 12 hari.",
    },
  ],
  "TIU-HITUNG": [
    {
      soal: "Kelas A berisi 20 siswa dengan rata-rata 75 dan kelas B berisi 30 siswa dengan rata-rata 85. Rata-rata gabungannya adalah",
      opsi: ["79", "80", "81", "82", "83"],
      kunci: 2,
      bahas: "Jumlah nilai 1.500 ditambah 2.550 sama dengan 4.050, dibagi 50 siswa menghasilkan 81. Menjumlahkan dua rata-rata lalu membaginya dua hanya benar bila jumlah anggotanya sama.",
    },
    {
      soal: "Median dari data 7, 3, 9, 3, 12, 8 adalah",
      opsi: ["3", "7", "7.5", "8", "9"],
      kunci: 2,
      bahas: "Setelah diurutkan menjadi 3, 3, 7, 8, 9, 12. Karena datanya genap, mediannya rata-rata dua nilai tengah, yaitu 7 dan 8.",
    },
    {
      soal: "Harga sebuah barang turun 20 persen lalu naik 20 persen. Dibanding harga semula, harga akhirnya menjadi",
      opsi: ["Sama", "96 persen", "100 persen", "104 persen", "120 persen"],
      kunci: 1,
      bahas: "0,8 dikali 1,2 sama dengan 0,96. Persentase yang sama tidak saling meniadakan karena acuannya berbeda.",
    },
  ],
  "TIU-HIMPUNAN": [
    {
      soal: "Dari 48 pegawai, 30 bisa mengemudi, 25 bisa berenang, dan 5 tidak bisa keduanya. Pegawai yang bisa keduanya adalah",
      opsi: ["7", "10", "12", "13", "18"],
      kunci: 2,
      bahas: "Yang bisa sedikitnya satu adalah 43. Irisannya 30 ditambah 25 dikurangi 43, yaitu 12.",
    },
    {
      soal: "Dari 48 pegawai pada soal sebelumnya, pegawai yang hanya bisa mengemudi adalah",
      opsi: ["12", "13", "15", "18", "20"],
      kunci: 3,
      bahas: "Hanya mengemudi sama dengan 30 dikurangi irisannya 12, yaitu 18.",
    },
  ],
  "TIU-LOG": [
    {
      soal: "Jika rajin maka lulus. Rina lulus. Simpulan yang dapat ditarik adalah",
      opsi: ["Rina rajin", "Rina tidak rajin", "Rina beruntung", "Tidak dapat disimpulkan", "Rina rajin sebagian"],
      kunci: 3,
      bahas: "Menegaskan akibat tidak sah, karena kelulusan dapat terjadi karena sebab lain.",
    },
    {
      soal: "Pernyataan yang setara dengan jika lengkap maka diterima adalah",
      opsi: ["Jika diterima maka lengkap", "Jika tidak diterima maka tidak lengkap", "Jika tidak lengkap maka tidak diterima", "Lengkap dan diterima", "Lengkap atau diterima"],
      kunci: 1,
      bahas: "Hanya kontraposisi yang setara, yaitu menukar sekaligus menyangkal kedua bagiannya.",
    },
  ],
  "TIU-VER": [
    {
      soal: "Awalan pada kata PASCAPANEN menunjukkan makna",
      opsi: ["Sebelum", "Sesudah", "Antara", "Di dalam", "Di luar"],
      kunci: 1,
      bahas: "Pasca berarti sesudah, sedangkan pra berarti sebelum.",
    },
    {
      soal: "Akhiran pada kata DEMOKRASI menunjukkan makna",
      opsi: ["Ilmu", "Kekuasaan", "Penggambaran", "Keadaan", "Perbuatan"],
      kunci: 1,
      bahas: "Akhiran krasi berarti kekuasaan atau pemerintahan, sedangkan logi berarti ilmu dan grafi berarti penggambaran.",
    },
  ],
  "TIU-FIGURAL": [
    {
      soal: "Sebuah bangun diputar sembilan puluh derajat searah jarum jam. Sisi yang semula berada di atas kini berada di",
      opsi: ["Atas", "Kanan", "Bawah", "Kiri", "Tetap di tempatnya"],
      kunci: 1,
      bahas: "Pada perputaran searah jarum jam, atas berpindah ke kanan, kanan ke bawah, bawah ke kiri, dan kiri ke atas.",
    },
    {
      soal: "Pada pencerminan terhadap sumbu tegak, yang bertukar tempat adalah",
      opsi: ["Atas dan bawah", "Kiri dan kanan", "Keduanya", "Tidak ada", "Hanya warnanya"],
      kunci: 1,
      bahas: "Sumbu tegak menukar kiri dan kanan, sedangkan sumbu datar menukar atas dan bawah.",
    },
    {
      soal: "Pada jaring-jaring kubus, dua sisi yang berhadapan setelah dilipat selalu",
      opsi: ["Bersebelahan langsung", "Terpisah tepat satu kotak dalam satu baris atau lajur", "Berada di ujung jaring-jaring", "Memiliki warna sama", "Berada pada baris berbeda"],
      kunci: 1,
      bahas: "Sisi yang bersebelahan langsung pasti bersentuhan setelah dilipat, sehingga tidak mungkin berhadapan.",
    },
  ],
};
