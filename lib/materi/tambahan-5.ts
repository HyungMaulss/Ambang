import type { SubMateri } from "./types.ts";

// Materi tambahan gelombang kelima. Latihannya memakai bank soal kategori induk (`bank`).

export const TWK_IDEOLOGI: SubMateri = {
  id: "TWK-IDEOLOGI",
  bank: "TWK-PILAR",
  slug: "pancasila-sebagai-ideologi",
  judul: "Pancasila sebagai ideologi terbuka",
  ringkas: "Tiga tataran nilai Pancasila, apa yang boleh berubah dan apa yang tidak, serta kedudukannya dalam hukum.",
  menit: 11,
  bagian: [
    {
      judul: "Terbuka, tetapi tidak berarti bebas diubah",
      isi: [
        "Pancasila disebut ideologi terbuka karena mampu menyesuaikan diri dengan perkembangan zaman tanpa mengganti jati dirinya. Yang terbuka adalah cara menerapkannya, bukan nilainya. Inilah yang paling sering salah dipahami di soal: terbuka tidak sama dengan boleh diganti.",
        "Lawannya adalah ideologi tertutup, yang memaksakan satu tafsir, menolak gagasan baru, dan biasanya dipaksakan oleh sekelompok orang kepada seluruh masyarakat.",
      ],
    },
    {
      judul: "Tiga tataran nilai",
      isi: ["Membedakan ketiganya hampir selalu cukup untuk menjawab soal tentang ideologi."],
      poin: [
        "Nilai dasar: kelima sila itu sendiri. Bersifat tetap dan tidak berubah, karena di sinilah jati diri bangsa berada.",
        "Nilai instrumental: penjabaran nilai dasar dalam undang-undang, peraturan, dan kebijakan. Dapat berubah mengikuti kebutuhan zaman.",
        "Nilai praksis: pelaksanaan nyata dalam perilaku sehari-hari. Paling sering berubah, karena menyesuaikan keadaan dan tempat.",
        "Kunci menjawab: bila yang ditanyakan sesuatu yang boleh berubah, jawabannya instrumental atau praksis, tidak pernah nilai dasar.",
      ],
    },
    {
      judul: "Kedudukan Pancasila",
      isi: [],
      poin: [
        "Dasar negara: landasan penyelenggaraan pemerintahan, tercantum dalam Pembukaan UUD 1945 alinea keempat.",
        "Pandangan hidup bangsa: pedoman bersikap dan bertindak dalam kehidupan sehari-hari.",
        "Sumber dari segala sumber hukum negara, sehingga tidak boleh ada peraturan yang bertentangan dengannya.",
        "Perjanjian luhur bangsa, yaitu kesepakatan para pendiri negara yang disahkan PPKI pada 18 Agustus 1945.",
      ],
    },
    {
      judul: "Tiga syarat agar sebuah ideologi tetap hidup",
      isi: [
        "Dimensi realitas berarti nilainya berakar pada kenyataan hidup masyarakatnya, bukan dipinjam dari luar. Dimensi idealisme berarti ia memberi harapan dan cita-cita yang menggerakkan. Dimensi fleksibilitas berarti ia membuka ruang bagi pemikiran baru tanpa kehilangan nilai dasarnya.",
        "Pancasila memenuhi ketiganya, dan itulah alasan ia dapat disebut terbuka sekaligus tetap.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Bagian Pancasila yang bersifat tetap dan tidak boleh berubah adalah",
      opsi: ["Nilai praksis", "Nilai instrumental", "Nilai dasar", "Peraturan pelaksananya", "Kebijakan pemerintah"],
      kunci: 2,
      bahas: "Nilai dasar adalah kelima sila itu sendiri dan merupakan jati diri bangsa. Nilai instrumental dan praksis justru dibuat agar dapat menyesuaikan zaman.",
    },
    {
      soal: "Pancasila disebut sebagai ideologi terbuka karena",
      opsi: [
        "Sila-silanya dapat diubah melalui musyawarah",
        "Penerapannya dapat menyesuaikan perkembangan zaman tanpa mengubah nilai dasarnya",
        "Menerima seluruh ideologi lain tanpa kecuali",
        "Tidak memiliki aturan pelaksanaan yang mengikat",
        "Dapat diganti bila rakyat menghendaki",
      ],
      kunci: 1,
      bahas: "Keterbukaan Pancasila terletak pada cara penerapannya, bukan pada nilai dasarnya. Pilihan yang menyebut silanya dapat diubah justru menggambarkan ideologi yang tidak punya jati diri.",
    },
  ],
  rujukan: ["Pembukaan UUD 1945", "Ketetapan MPR tentang kedudukan Pancasila"],
};

export const TWK_OTONOMI: SubMateri = {
  id: "TWK-OTONOMI",
  bank: "TWK-PILAR",
  slug: "otonomi-daerah",
  judul: "Otonomi daerah dan pembagian urusan",
  ringkas: "Urusan mana milik pusat, mana yang dibagi, dan tiga asas penyelenggaraan pemerintahan daerah.",
  menit: 11,
  bagian: [
    {
      judul: "Dasar dan tujuannya",
      isi: [
        "Pasal 18 UUD 1945 membagi Indonesia atas daerah provinsi, kabupaten, dan kota yang mengatur serta mengurus sendiri urusan pemerintahannya menurut asas otonomi dan tugas pembantuan. Tujuannya bukan memperlemah pusat, melainkan mendekatkan pelayanan kepada warga dan mempercepat pengambilan keputusan.",
        "Otonomi tetap dalam kerangka negara kesatuan. Daerah tidak boleh membuat kebijakan yang bertentangan dengan peraturan yang lebih tinggi.",
      ],
    },
    {
      judul: "Enam urusan yang tetap di pusat",
      isi: ["Disebut urusan absolut, tidak boleh diserahkan kepada daerah karena menyangkut keutuhan negara."],
      poin: [
        "Politik luar negeri.",
        "Pertahanan.",
        "Keamanan.",
        "Yustisi, yaitu urusan peradilan.",
        "Moneter dan fiskal nasional.",
        "Agama.",
      ],
    },
    {
      judul: "Urusan yang dibagi",
      isi: [
        "Selain enam urusan itu, sebagian besar urusan bersifat konkuren: dibagi antara pusat, provinsi, dan kabupaten atau kota. Urusan konkuren terbagi lagi menjadi urusan wajib dan urusan pilihan.",
        "Urusan wajib mencakup pelayanan dasar seperti pendidikan, kesehatan, pekerjaan umum, perumahan, ketenteraman, dan sosial. Urusan pilihan menyesuaikan potensi daerah, misalnya kelautan, pariwisata, atau pertanian.",
      ],
    },
    {
      judul: "Tiga asas yang sering tertukar",
      isi: [],
      poin: [
        "Desentralisasi: penyerahan urusan dari pusat kepada daerah otonom, yang kemudian menjadi urusan daerah itu sendiri.",
        "Dekonsentrasi: pelimpahan wewenang dari pusat kepada wakil pemerintah pusat di daerah, misalnya gubernur sebagai wakil pemerintah pusat. Urusannya tetap milik pusat.",
        "Tugas pembantuan: penugasan dari pusat kepada daerah, atau dari provinsi kepada kabupaten dan kota, untuk melaksanakan urusan tertentu disertai pembiayaannya.",
        "Pembeda utamanya: desentralisasi menyerahkan urusannya, dekonsentrasi hanya melimpahkan pelaksanaannya.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Berikut ini yang termasuk urusan pemerintahan absolut adalah",
      opsi: ["Pendidikan dasar", "Kesehatan", "Politik luar negeri", "Pariwisata", "Pekerjaan umum"],
      kunci: 2,
      bahas: "Urusan absolut ada enam: politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama. Pendidikan, kesehatan, dan pekerjaan umum termasuk urusan wajib yang dibagi dengan daerah.",
    },
    {
      soal: "Pelimpahan wewenang dari pemerintah pusat kepada gubernur sebagai wakil pemerintah pusat disebut",
      opsi: ["Desentralisasi", "Dekonsentrasi", "Tugas pembantuan", "Otonomi khusus", "Devolusi"],
      kunci: 1,
      bahas: "Pada dekonsentrasi urusannya tetap milik pusat dan hanya pelaksanaannya yang dilimpahkan. Bila urusannya benar-benar diserahkan menjadi milik daerah, itu desentralisasi.",
    },
  ],
  rujukan: ["UUD 1945 Pasal 18", "Undang-undang tentang Pemerintahan Daerah"],
};

export const TIU_GEOMETRI: SubMateri = {
  id: "TIU-GEOMETRI",
  bank: "TIU-NUM",
  slug: "geometri-dan-pengukuran",
  judul: "Geometri dan pengukuran",
  ringkas: "Keliling, luas, volume, Pythagoras, dan skala, beserta satuan yang paling sering membuat salah.",
  menit: 12,
  bagian: [
    {
      judul: "Rumus yang benar-benar perlu dihafal",
      isi: ["Sisanya bisa diturunkan dari yang ini."],
      poin: [
        "Persegi: keliling 4 kali sisi, luas sisi dikali sisi.",
        "Persegi panjang: keliling 2 kali jumlah panjang dan lebar, luas panjang dikali lebar.",
        "Segitiga: luas setengah dikali alas dikali tinggi.",
        "Lingkaran: keliling 2 kali pi kali jari-jari, luas pi kali jari-jari kuadrat.",
        "Kubus: volume sisi pangkat tiga, luas permukaan 6 kali sisi kuadrat.",
        "Balok: volume panjang kali lebar kali tinggi.",
        "Tabung: volume pi kali jari-jari kuadrat kali tinggi.",
      ],
    },
    {
      judul: "Jari-jari atau diameter",
      isi: [
        "Kesalahan paling sering pada soal lingkaran adalah memasukkan diameter ke rumus yang meminta jari-jari. Bila soal menyebut diameter 14, jari-jarinya 7. Biasakan menulis r sama dengan berapa sebelum menghitung.",
        "Untuk pi, pakai 22 per 7 bila jari-jarinya kelipatan 7, dan 3,14 bila kelipatan 10 atau 5. Pemilihan ini membuat hitungan jatuh bulat.",
      ],
    },
    {
      judul: "Pythagoras dan tiga serangkai yang sering muncul",
      isi: [
        "Pada segitiga siku-siku, kuadrat sisi miring sama dengan jumlah kuadrat dua sisi lainnya. Menghafal beberapa pasangan akan sangat mempercepat: 3-4-5, 6-8-10, 5-12-13, dan 8-15-17, beserta kelipatannya.",
      ],
    },
    {
      judul: "Satuan: tempat kesalahan paling mahal",
      isi: [],
      poin: [
        "Satuan panjang naik turun dikali atau dibagi 10 tiap tingkat.",
        "Satuan luas dikali atau dibagi 100 tiap tingkat, karena dua dimensi.",
        "Satuan volume dikali atau dibagi 1000 tiap tingkat, karena tiga dimensi.",
        "Satu liter sama dengan satu desimeter kubik, dan satu meter kubik sama dengan 1000 liter.",
        "Jadi 1 meter persegi bukan 100 sentimeter persegi, melainkan 10.000.",
      ],
    },
    {
      judul: "Skala",
      isi: [
        "Skala 1 banding 50.000 berarti 1 sentimeter pada peta mewakili 50.000 sentimeter di lapangan, yaitu 500 meter atau 0,5 kilometer. Ubah dulu ke satuan yang sama sebelum menghitung, karena di sinilah sebagian besar kesalahan terjadi.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Sebuah lingkaran berdiameter 14 sentimeter. Luasnya, dengan pi 22 per 7, adalah",
      opsi: ["154 sentimeter persegi", "308 sentimeter persegi", "44 sentimeter persegi", "616 sentimeter persegi", "88 sentimeter persegi"],
      kunci: 0,
      bahas: "Diameter 14 berarti jari-jari 7. Luas sama dengan pi kali 7 kuadrat, yaitu 22 per 7 dikali 49 sama dengan 154. Memakai 14 sebagai jari-jari akan menghasilkan 616, dan itu kekeliruan yang paling sering.",
    },
    {
      soal: "Sebuah tangga bersandar pada dinding. Kaki tangga berjarak 6 meter dari dinding dan ujungnya mencapai ketinggian 8 meter. Panjang tangga adalah",
      opsi: ["9 meter", "10 meter", "12 meter", "14 meter", "15 meter"],
      kunci: 1,
      bahas: "Tangga menjadi sisi miring segitiga siku-siku dengan sisi 6 dan 8. Ini pasangan 6-8-10, sehingga panjangnya 10 meter.",
    },
    {
      soal: "Jarak dua kota pada peta berskala 1 banding 200.000 adalah 4 sentimeter. Jarak sebenarnya adalah",
      opsi: ["4 kilometer", "8 kilometer", "20 kilometer", "40 kilometer", "80 kilometer"],
      kunci: 1,
      bahas: "Empat sentimeter dikali 200.000 sama dengan 800.000 sentimeter. Dibagi 100.000 menjadi 8 kilometer. Pastikan satuannya diubah ke kilometer di akhir.",
    },
  ],
  rujukan: ["Kisi-kisi kemampuan numerik pada seleksi kompetensi dasar"],
};

export const TIU_HIMPUNAN: SubMateri = {
  id: "TIU-HIMPUNAN",
  bank: "TIU-LOG",
  slug: "himpunan-dan-diagram",
  judul: "Himpunan dan diagram Venn",
  ringkas: "Menghitung irisan dan gabungan, serta membaca soal yang menyebut kedua-duanya dan tidak keduanya.",
  menit: 10,
  bagian: [
    {
      judul: "Satu rumus yang menyelesaikan sebagian besar soal",
      isi: [
        "Banyaknya anggota gabungan sama dengan jumlah anggota kedua himpunan dikurangi anggota irisannya. Pengurangan itu perlu karena anggota yang masuk keduanya terlanjur dihitung dua kali.",
        "Bila ada yang tidak termasuk keduanya, tambahkan sebagai kelompok di luar lingkaran. Jumlah seluruhnya adalah gabungan ditambah kelompok di luar itu.",
      ],
    },
    {
      judul: "Cara menggambar yang menghindari kebingungan",
      isi: [
        "Selalu isi irisannya lebih dahulu, baru bagian yang hanya milik satu himpunan. Bagian yang hanya A diperoleh dari jumlah anggota A dikurangi irisan, bukan dari angka yang tertulis di soal.",
        "Banyak jawaban salah muncul karena angka di soal dianggap sebagai bagian yang hanya A, padahal maksudnya seluruh A termasuk yang beririsan.",
      ],
    },
    {
      judul: "Kata kunci dalam soal cerita",
      isi: [],
      poin: [
        "Hanya atau saja berarti bagian yang tidak beririsan.",
        "Kedua-duanya atau sekaligus menunjuk ke irisan.",
        "Tidak keduanya berarti berada di luar kedua lingkaran.",
        "Setidaknya satu berarti gabungan, mencakup yang beririsan.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Dari 40 siswa, 25 gemar matematika, 20 gemar bahasa, dan 10 gemar keduanya. Banyak siswa yang tidak gemar keduanya adalah",
      opsi: ["3 siswa", "5 siswa", "7 siswa", "10 siswa", "15 siswa"],
      kunci: 1,
      bahas: "Gabungannya 25 ditambah 20 dikurangi 10, yaitu 35. Dari 40 siswa, yang di luar kedua kelompok adalah 40 dikurangi 35, yaitu 5 siswa.",
    },
    {
      soal: "Pada soal yang sama, banyak siswa yang hanya gemar matematika adalah",
      opsi: ["10 siswa", "15 siswa", "20 siswa", "25 siswa", "35 siswa"],
      kunci: 1,
      bahas: "Angka 25 mencakup yang gemar keduanya. Yang hanya matematika adalah 25 dikurangi 10, yaitu 15 siswa. Menjawab 25 berarti terjebak membaca angka soal sebagai bagian yang tidak beririsan.",
    },
  ],
  rujukan: ["Kisi-kisi kemampuan penalaran pada seleksi kompetensi dasar"],
};

export const TKP_PIMPIN: SubMateri = {
  id: "TKP-PIMPIN",
  bank: "TKP-JEJ",
  slug: "kepemimpinan-dan-delegasi",
  judul: "Kepemimpinan dan pembagian tugas",
  ringkas: "Memimpin tim kecil, membagi tugas tanpa melempar, memberi umpan balik, dan menanggung hasil bersama.",
  menit: 10,
  bagian: [
    {
      judul: "Memimpin tidak menunggu jabatan",
      isi: [
        "Soal kepemimpinan di TKP jarang menanyakan jabatan. Yang diuji adalah apakah Anda mengambil peran ketika keadaan memerlukannya: menata pekerjaan yang berantakan, mengajak bicara ketika tim macet, atau memastikan tenggat diketahui semua orang.",
        "Mengambil peran tidak sama dengan mengambil alih. Mengerjakan semuanya sendiri justru pola bernilai rendah, karena tim tidak belajar dan Anda menjadi penghambat berikutnya.",
      ],
    },
    {
      judul: "Membagi tugas, bukan melempar tugas",
      isi: ["Pembagian yang baik mengandung empat hal, dan soal sering menguji kelengkapannya."],
      poin: [
        "Apa hasil yang diharapkan, bukan sekadar nama pekerjaannya.",
        "Kapan tenggatnya, disepakati bukan diumumkan.",
        "Sampai mana kewenangan orang itu memutuskan sendiri.",
        "Ke siapa ia bertanya bila menemui kendala.",
        "Melempar tugas berarti menyebut pekerjaannya saja dan menghilang.",
      ],
    },
    {
      judul: "Memberi umpan balik",
      isi: [
        "Umpan balik yang dinilai baik menyebut perilaku dan dampaknya, bukan sifat orangnya. Laporanmu terlambat dua hari sehingga rapat tertunda lebih berguna daripada kamu memang tidak disiplin, karena yang pertama bisa diperbaiki sedangkan yang kedua hanya memancing pembelaan diri.",
        "Sampaikan secara pribadi bila isinya koreksi, dan di depan tim bila isinya penghargaan.",
      ],
    },
    {
      judul: "Menanggung hasil",
      isi: [
        "Ketika tim gagal, pola bernilai tinggi adalah menyampaikan keadaan sebenarnya kepada atasan tanpa menunjuk satu nama sebagai penyebab, lalu memperbaiki cara kerjanya. Ketika tim berhasil, sebutkan kontribusi anggota.",
        "Menyalahkan anggota di depan atasan dan mengaku sendiri atas keberhasilan adalah dua sisi dari pola yang sama, dan keduanya bernilai rendah.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Anda memimpin tim kecil dan satu anggota berulang kali terlambat menyerahkan bagiannya. Langkah Anda",
      opsi: [
        "Mengerjakan bagiannya sendiri agar tidak mengganggu tim",
        "Mengajaknya bicara untuk mengetahui kendalanya, lalu menyepakati tenggat dan dukungan yang diperlukan",
        "Melaporkannya kepada atasan tanpa berbicara dengannya lebih dulu",
        "Menegurnya di depan tim agar yang lain ikut belajar",
        "Mengurangi tugasnya tanpa penjelasan",
      ],
      bobot: [3, 5, 2, 1, 4],
      bahas: "Berbicara lebih dahulu membuka kendala sebenarnya dan menjaga tanggung jawabnya tetap melekat. Menegur di depan tim mempermalukan tanpa menyelesaikan sebabnya, dan mengerjakan sendiri hanya memindahkan masalah ke Anda.",
    },
    {
      soal: "Pekerjaan tim Anda gagal mencapai target dan atasan menanyakan penyebabnya. Sikap Anda",
      opsi: [
        "Menyebut nama anggota yang paling lambat bekerja",
        "Menyampaikan keadaan sebenarnya beserta hambatannya, dan mengusulkan perbaikan cara kerja",
        "Mengatakan semuanya sudah maksimal",
        "Menjelaskan bahwa targetnya memang terlalu tinggi sejak awal",
        "Meminta waktu untuk memeriksa dulu sebelum menjawab",
      ],
      bobot: [1, 5, 2, 3, 4],
      bahas: "Laporan yang jujur beserta usulan perbaikan menjaga kepercayaan sekaligus menyelesaikan masalahnya. Menunjuk satu nama memindahkan tanggung jawab yang seharusnya ada pada pemimpin tim.",
    },
  ],
  rujukan: ["Kisi-kisi aspek jejaring kerja pada tes karakteristik pribadi"],
};

export const PSI_KEPRIBADIAN: SubMateri = {
  id: "PSI-KEPRIBADIAN",
  bank: "PSI-UMUM",
  slug: "tes-kepribadian",
  judul: "Tes kepribadian dan konsistensi",
  ringkas: "Bentuk soal kepribadian, mengapa jujur lebih aman daripada memoles jawaban, dan cara membaca pernyataan ganda.",
  menit: 9,
  bagian: [
    {
      judul: "Yang diukur bukan benar atau salah",
      isi: [
        "Tes kepribadian tidak mencari jawaban benar, melainkan gambaran kecenderungan Anda dan seberapa konsisten gambaran itu. Karena itu tidak ada kunci jawaban yang bisa dihafal, dan berusaha menebak profil yang diinginkan justru berisiko.",
        "Pertanyaan serupa sengaja diulang dengan kalimat berbeda, kadang dibalik maknanya. Orang yang menjawab jujur otomatis konsisten tanpa perlu mengingat jawaban sebelumnya. Orang yang memoles jawaban harus mengingat kebohongannya, dan di situlah ketidakkonsistenan muncul.",
      ],
    },
    {
      judul: "Bentuk soal yang umum",
      isi: [],
      poin: [
        "Skala setuju sampai tidak setuju, biasanya empat sampai lima tingkat.",
        "Pilihan paksa: memilih mana yang paling menggambarkan diri dan mana yang paling tidak, dari beberapa pernyataan yang sama-sama baik.",
        "Pernyataan terbalik, misalnya saya jarang merasa cemas dibandingkan saya sering merasa cemas, untuk menguji ketelitian membaca.",
      ],
    },
    {
      judul: "Hati-hati pada pernyataan ganda",
      isi: [
        "Beberapa pernyataan memuat dua hal sekaligus, misalnya saya selalu datang tepat waktu dan tidak pernah lupa janji. Bila hanya salah satu yang benar bagi Anda, jangan memilih tingkat tertinggi. Pilih tingkat tengah yang mencerminkan keadaan sebenarnya.",
        "Kata selalu, tidak pernah, dan semua membuat pernyataan menjadi mutlak. Menyetujui semuanya tanpa ragu justru terbaca tidak wajar.",
      ],
    },
    {
      judul: "Yang perlu dihindari",
      isi: [],
      poin: [
        "Memilih jawaban yang terdengar paling ideal pada setiap nomor.",
        "Memilih tingkat tengah pada hampir semua pernyataan agar aman; pola ini terbaca sebagai menghindar.",
        "Mengubah-ubah jawaban agar terlihat beragam.",
        "Mengosongkan pernyataan yang terasa berulang, padahal pengulangan itu disengaja.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Pernyataan saya selalu menyelesaikan pekerjaan lebih cepat dari tenggat dan tidak pernah meminta bantuan sebaiknya dijawab dengan",
      opsi: [
        "Sangat setuju, karena terdengar paling baik",
        "Tingkat yang sesuai keadaan sebenarnya, karena pernyataan itu memuat dua hal sekaligus",
        "Sangat tidak setuju, agar terlihat rendah hati",
        "Dikosongkan karena membingungkan",
        "Mengikuti jawaban pada nomor sebelumnya",
      ],
      kunci: 1,
      bahas: "Pernyataan itu menggabungkan dua hal yang belum tentu keduanya benar, dan memakai kata mutlak selalu serta tidak pernah. Menyetujuinya sepenuhnya terbaca tidak wajar sekaligus berisiko bertabrakan dengan jawaban lain.",
    },
    {
      soal: "Alasan utama pertanyaan serupa diulang dengan kalimat berbeda dalam tes kepribadian adalah",
      opsi: [
        "Menambah jumlah soal agar tes terasa panjang",
        "Menguji konsistensi jawaban peserta",
        "Menguji daya ingat peserta",
        "Memberi kesempatan memperbaiki jawaban",
        "Mengurangi kemungkinan menyontek",
      ],
      kunci: 1,
      bahas: "Pengulangan dipakai untuk melihat apakah gambaran diri yang muncul tetap sama. Jawaban jujur konsisten dengan sendirinya, sedangkan jawaban yang dipoles sulit dipertahankan.",
    },
  ],
  rujukan: ["Pengumuman seleksi kompetensi bidang instansi yang memakai psikotes"],
};
