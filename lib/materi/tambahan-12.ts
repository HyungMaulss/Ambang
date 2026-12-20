import type { SubMateri } from "./types.ts";

export const TIU_BACAAN: SubMateri = {
  id: "TIU-BACAAN",
  bank: "TIU-VER",
  slug: "pemahaman-bacaan",
  judul: "Pemahaman bacaan",
  ringkas: "Menemukan ide pokok, menarik simpulan, dan memisahkan fakta dari pendapat tanpa membaca ulang seluruh teks.",
  menit: 12,
  bagian: [
    {
      judul: "Subtes yang paling boros waktu",
      isi: [
        "Soal bacaan memberi satu paragraf atau lebih, lalu menanyakan isinya. Masalahnya bukan sulit, melainkan lama: satu bacaan dapat menghabiskan dua sampai tiga menit bila dibaca seperti membaca buku.",
        "Urutan yang menghemat waktu selalu sama. Baca pertanyaannya lebih dahulu, baru bacaannya. Dengan begitu Anda tahu apa yang dicari sejak kalimat pertama.",
      ],
    },
    {
      judul: "Ide pokok dan kalimat utama",
      isi: [
        "Keduanya sering tertukar. Kalimat utama adalah kalimatnya; ide pokok adalah isinya, yang diucapkan dengan kata Anda sendiri.",
      ],
      poin: [
        "Paragraf deduktif: kalimat utama di awal. Bentuk ini paling sering muncul.",
        "Paragraf induktif: kalimat utama di akhir, biasanya ditandai jadi, dengan demikian, atau oleh sebab itu.",
        "Paragraf campuran: kalimat utama di awal, lalu diulang dengan kata lain di akhir.",
        "Cara memastikan: kalimat utama dapat berdiri sendiri tanpa kalimat lain, sedangkan kalimat penjelas tidak.",
      ],
    },
    {
      judul: "Fakta dan pendapat",
      isi: [
        "Fakta dapat diperiksa benar atau salahnya. Pendapat tidak, karena berisi penilaian.",
      ],
      poin: [
        "Penanda fakta: angka, tanggal, nama tempat, hasil pengukuran, kutipan sumber.",
        "Penanda pendapat: sebaiknya, seharusnya, tampaknya, cukup baik, sangat penting, diperkirakan.",
        "Hati-hati pada kalimat yang memuat angka tetapi menilai, misalnya kenaikan tiga persen itu terlalu kecil. Bagian menilainya tetap pendapat.",
      ],
    },
    {
      judul: "Simpulan yang sah",
      isi: [
        "Simpulan harus berasal dari bacaan, bukan dari pengetahuan Anda sendiri. Pilihan jawaban yang terdengar paling masuk akal justru sering salah karena menambahkan hal yang tidak ada di teks.",
      ],
      poin: [
        "Tolak pilihan yang memuat kata semua, selalu, tidak pernah, bila bacaan hanya menyebut sebagian.",
        "Tolak pilihan yang benar menurut pengetahuan umum tetapi tidak disinggung bacaan.",
        "Terima pilihan yang hanya merangkai ulang apa yang sudah tertulis.",
      ],
    },
    {
      judul: "Makna kata dalam konteks",
      isi: [
        "Bila ditanya arti sebuah kata dalam bacaan, jangan ambil arti kamusnya begitu saja. Tutup kata itu, lalu masukkan tiap pilihan ke dalam kalimatnya. Yang membuat kalimat tetap masuk akal itulah jawabannya.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Kemarau tahun ini berlangsung lebih lama daripada biasanya. Debit sungai di wilayah utara turun hampir empat puluh persen. Petani terpaksa menunda masa tanam, dan sebagian beralih menanam palawija yang lebih tahan kering.\n\nIde pokok paragraf tersebut adalah",
      opsi: [
        "Debit sungai di wilayah utara menurun",
        "Kemarau panjang memengaruhi kegiatan bertani",
        "Palawija lebih tahan kering daripada padi",
        "Petani menunda masa tanam",
        "Wilayah utara mengalami kekeringan",
      ],
      kunci: 1,
      bahas: "Kalimat kedua dan ketiga menjelaskan akibat kemarau. Pilihan lain hanya memuat salah satu penjelasnya, bukan isi seluruh paragraf.",
    },
    {
      soal: "Pernyataan berikut yang merupakan fakta adalah",
      opsi: [
        "Angkutan umum di kota itu sebaiknya ditambah",
        "Jumlah penumpang kereta pada Juni tercatat 1,2 juta orang",
        "Pelayanan di loket terasa cukup lambat",
        "Perbaikan jalan tampaknya akan selesai tahun depan",
        "Tarif baru itu terlalu memberatkan penumpang",
      ],
      kunci: 1,
      bahas: "Hanya pilihan kedua yang dapat diperiksa kebenarannya. Kata sebaiknya, terasa, tampaknya, dan terlalu menandai penilaian.",
    },
    {
      soal: "Program itu dinilai berhasil menekan angka putus sekolah di tiga kecamatan. Namun, perluasannya ke kecamatan lain masih terkendala jumlah pendamping yang terbatas.\n\nSimpulan yang sah dari bacaan tersebut adalah",
      opsi: [
        "Program itu gagal di kecamatan lain",
        "Keberhasilan program itu belum dapat diperluas karena keterbatasan pendamping",
        "Semua kecamatan memerlukan pendamping tambahan",
        "Angka putus sekolah sudah tidak ada lagi",
        "Jumlah pendamping akan ditambah tahun depan",
      ],
      kunci: 1,
      bahas: "Bacaan menyebut hasil di tiga kecamatan dan satu kendala perluasan. Pilihan lain menambahkan hal yang tidak tertulis.",
    },
  ],
  rujukan: ["Kisi-kisi kemampuan verbal, butir pemahaman bacaan"],
};

export const TIU_PADANAN: SubMateri = {
  id: "TIU-PADANAN",
  bank: "TIU-VER",
  slug: "padanan-kata-dan-perbendaharaan",
  judul: "Padanan kata dan perbendaharaan",
  ringkas: "Sinonim dan antonim yang paling sering keluar, beserta cara menebak kata yang belum pernah Anda dengar.",
  menit: 12,
  bagian: [
    {
      judul: "Yang diuji bukan kosakata sehari-hari",
      isi: [
        "Kata yang muncul di soal sinonim dan antonim hampir selalu kata serapan atau kata baku yang jarang dipakai dalam percakapan. Itu disengaja, agar yang terukur adalah perbendaharaan kata, bukan tebakan.",
        "Kabar baiknya, daftarnya berputar di kata yang itu-itu juga. Menghafal lima puluh kata yang paling sering muncul sudah menutup sebagian besar soal.",
      ],
    },
    {
      judul: "Sinonim yang sering keluar",
      isi: [],
      poin: [
        "Abrasi: pengikisan. Akurat: tepat, saksama. Baku: standar.",
        "Bonafide: dapat dipercaya. Dikotomi: pembagian atas dua kelompok. Ekuivalen: setara.",
        "Elaborasi: penggarapan secara tekun. Evokasi: menggugah rasa. Fiktif: rekaan, khayalan.",
        "Friksi: perpecahan, gesekan. Harmonis: selaras. Insinuasi: sindiran.",
        "Introspeksi: mawas diri. Kampiun: juara. Konvensi: kesepakatan.",
        "Kredibel: dapat dipercaya. Laik: layak. Mitra: rekan. Nabati: berasal dari tumbuhan.",
        "Paradoks: pernyataan yang tampak berlawanan. Prominen: terkemuka. Rancu: kacau.",
        "Renovasi: pembaruan. Sahih: sah, benar. Virtual: maya.",
      ],
    },
    {
      judul: "Antonim yang sering keluar",
      isi: [],
      poin: [
        "Abstrak lawan konkret. Aktual lawan kedaluwarsa. Deduksi lawan induksi.",
        "Eksplisit lawan implisit. Elastis lawan kaku. Gasal lawan genap.",
        "Heterogen lawan homogen. Imigrasi lawan emigrasi. Mayor lawan minor.",
        "Nomaden lawan menetap. Pasca lawan pra. Progresif lawan regresif.",
        "Sekuler lawan religius. Statis lawan dinamis. Takzim lawan lancang.",
        "Tesis lawan antitesis. Virtual lawan nyata.",
      ],
    },
    {
      judul: "Menebak kata yang belum pernah didengar",
      isi: [
        "Bila kata itu asing, periksa bentuknya. Banyak kata serapan membawa makna dari unsur pembentuknya, dan itu cukup untuk menyisihkan dua atau tiga pilihan.",
      ],
      poin: [
        "Awalan a atau non berarti tidak: amoral, nonformal.",
        "Awalan pra berarti sebelum, pasca berarti sesudah.",
        "Awalan inter berarti antara, intra berarti di dalam.",
        "Akhiran logi berarti ilmu, akhiran grafi berarti pencatatan atau penggambaran.",
        "Awalan mono satu, bi dua, tri tiga, poli banyak.",
      ],
    },
    {
      judul: "Dua jebakan",
      isi: [
        "Pertama, pada soal antonim mata sering membaca sinonim. Lingkari dahulu kata lawan kata pada soal sebelum melihat pilihan.",
        "Kedua, pilihan yang bunyinya mirip dengan kata soal biasanya sengaja dipasang untuk menjerat, misalnya insinuasi dengan inisiasi, atau konvensi dengan konvensional.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Sinonim dari kata RANCU adalah",
      opsi: ["Rapi", "Kacau", "Nyaring", "Langka", "Rumit"],
      kunci: 1,
      bahas: "Rancu berarti kacau atau tidak teratur, misalnya pada kalimat yang strukturnya tercampur.",
    },
    {
      soal: "Antonim dari kata HETEROGEN adalah",
      opsi: ["Beragam", "Homogen", "Majemuk", "Campuran", "Berbeda"],
      kunci: 1,
      bahas: "Hetero berarti berbeda, homo berarti sama. Empat pilihan lain justru bersinonim dengan heterogen.",
    },
    {
      soal: "Sinonim dari kata NABATI adalah",
      opsi: ["Hewani", "Tumbuhan", "Mineral", "Buatan", "Alami"],
      kunci: 1,
      bahas: "Nabati berasal dari tumbuhan, lawannya hewani yang berasal dari hewan.",
    },
    {
      soal: "Antonim dari kata TAKZIM adalah",
      opsi: ["Hormat", "Santun", "Lancang", "Patuh", "Sopan"],
      kunci: 2,
      bahas: "Takzim berarti sangat hormat. Lawannya lancang, yaitu kurang ajar atau tidak tahu batas.",
    },
  ],
  rujukan: ["Kisi-kisi kemampuan verbal, butir padanan kata dan lawan kata"],
};

export const TIU_BARISAN: SubMateri = {
  id: "TIU-BARISAN",
  bank: "TIU-NUM",
  slug: "barisan-dan-deret",
  judul: "Barisan dan deret",
  ringkas: "Rumus suku ke-n dan jumlah n suku untuk barisan aritmetika dan geometri, serta kapan rumusnya lebih cepat daripada menghitung satu per satu.",
  menit: 12,
  bagian: [
    {
      judul: "Beda dengan soal pola",
      isi: [
        "Soal pola meminta Anda menebak suku berikutnya, dan cukup diselesaikan dengan mengamati selisih. Soal barisan dan deret menanyakan suku ke-dua puluh atau jumlah tiga puluh suku pertama, yang tidak mungkin dihitung satu per satu dalam waktu yang tersedia.",
        "Di sinilah rumus diperlukan. Jumlahnya hanya empat, dan tiga di antaranya jarang keluar bersamaan dalam satu paket.",
      ],
    },
    {
      judul: "Barisan aritmetika",
      isi: [
        "Barisan aritmetika memiliki selisih tetap antarsuku. Selisih itu disebut beda, dilambangkan b, dan suku pertamanya a.",
      ],
      poin: [
        "Suku ke-n sama dengan a ditambah n dikurangi satu, lalu dikali b.",
        "Jumlah n suku pertama sama dengan n per dua dikali jumlah suku pertama dan suku ke-n.",
        "Bentuk lain jumlahnya: n per dua dikali dua a ditambah n dikurangi satu dikali b.",
        "Beda dapat negatif. Barisan 50, 45, 40 memiliki b sama dengan negatif lima.",
      ],
    },
    {
      judul: "Barisan geometri",
      isi: [
        "Barisan geometri memiliki perbandingan tetap antarsuku, disebut rasio dan dilambangkan r.",
      ],
      poin: [
        "Suku ke-n sama dengan a dikali r pangkat n dikurangi satu.",
        "Jumlah n suku pertama sama dengan a dikali r pangkat n dikurangi satu, dibagi r dikurangi satu, dipakai bila r lebih besar dari satu.",
        "Bila nilai mutlak r kurang dari satu, jumlah seluruh sukunya sampai tak hingga sama dengan a dibagi satu dikurangi r.",
        "Cara cepat mengenali: bila selisih antarsuku berubah tetapi hasil baginya tetap, barisannya geometri.",
      ],
    },
    {
      judul: "Suku tengah dan sisipan",
      isi: [],
      poin: [
        "Pada barisan aritmetika dengan jumlah suku ganjil, suku tengahnya sama dengan rata-rata suku pertama dan suku terakhir.",
        "Bila di antara dua bilangan disisipkan k bilangan sehingga terbentuk barisan aritmetika, beda barunya sama dengan selisih kedua bilangan itu dibagi k ditambah satu.",
      ],
    },
    {
      judul: "Kapan tidak perlu rumus",
      isi: [
        "Bila yang ditanya suku ke-enam atau ke-tujuh, menuliskan sukunya berurutan biasanya lebih cepat dan lebih aman daripada memasukkan angka ke rumus. Rumus baru menang ketika n sudah di atas sepuluh.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Suku ke-15 dari barisan aritmetika 7, 11, 15, 19, … adalah",
      opsi: ["55", "59", "63", "67", "71"],
      kunci: 2,
      bahas: "Suku pertamanya 7 dan bedanya 4. Suku ke-15 sama dengan 7 ditambah 14 dikali 4, yaitu 63.",
    },
    {
      soal: "Jumlah 20 suku pertama dari barisan 3, 7, 11, 15, … adalah",
      opsi: ["760", "800", "820", "840", "880"],
      kunci: 2,
      bahas: "Suku ke-20 sama dengan 3 ditambah 19 dikali 4, yaitu 79. Jumlahnya 20 per 2 dikali 3 ditambah 79, yaitu 10 dikali 82 sama dengan 820.",
    },
    {
      soal: "Suku ke-6 dari barisan geometri 2, 6, 18, … adalah",
      opsi: ["162", "324", "486", "648", "729"],
      kunci: 2,
      bahas: "Rasionya 3. Suku ke-6 sama dengan 2 dikali 3 pangkat 5, yaitu 2 dikali 243 sama dengan 486.",
    },
    {
      soal: "Jumlah tak hingga dari deret 16, 8, 4, 2, … adalah",
      opsi: ["24", "28", "30", "32", "36"],
      kunci: 3,
      bahas: "Rasionya setengah, sehingga jumlahnya 16 dibagi satu dikurangi setengah, yaitu 16 dibagi setengah sama dengan 32.",
    },
  ],
  rujukan: ["Kisi-kisi kemampuan numerik, butir berhitung dan deret angka"],
};

export const TWK_WARGANEGARA: SubMateri = {
  id: "TWK-WARGANEGARA",
  bank: "TWK-BELA",
  slug: "kewarganegaraan-dan-naturalisasi",
  judul: "Kewarganegaraan dan naturalisasi",
  ringkas: "Asas penentuan warga negara, enam cara memperolehnya, syarat pewarganegaraan, dan sebab kehilangannya.",
  menit: 12,
  bagian: [
    {
      judul: "Empat asas",
      isi: [
        "Siapa yang menjadi warga negara ditentukan undang-undang, bukan oleh tempat tinggal atau keturunan semata. Indonesia memakai gabungan beberapa asas.",
      ],
      poin: [
        "Ius sanguinis: kewarganegaraan ditentukan keturunan orang tuanya. Inilah asas utama yang dipakai Indonesia.",
        "Ius soli terbatas: kewarganegaraan ditentukan tempat kelahiran, tetapi hanya untuk hal tertentu, misalnya anak yang baru lahir dan tidak jelas status orang tuanya.",
        "Kewarganegaraan tunggal: setiap orang hanya memiliki satu kewarganegaraan.",
        "Kewarganegaraan ganda terbatas: diberikan kepada anak dari perkawinan campuran sampai batas usia tertentu, lalu ia harus memilih.",
      ],
    },
    {
      judul: "Dua masalah yang bisa timbul",
      isi: [
        "Karena negara memakai asas yang berbeda-beda, dua keadaan dapat terjadi dan keduanya sering ditanyakan.",
      ],
      poin: [
        "Apatride: seseorang tidak memiliki kewarganegaraan mana pun.",
        "Bipatride: seseorang memiliki dua kewarganegaraan sekaligus.",
        "Contoh bipatride: anak lahir di negara penganut ius soli dari orang tua warga negara penganut ius sanguinis.",
      ],
    },
    {
      judul: "Cara memperoleh kewarganegaraan Indonesia",
      isi: [],
      poin: [
        "Karena kelahiran, berdasarkan keturunan atau tempat lahir sesuai ketentuan.",
        "Karena pengangkatan anak oleh warga negara Indonesia, dengan batas usia tertentu.",
        "Karena dikabulkannya permohonan.",
        "Karena pewarganegaraan atau naturalisasi biasa.",
        "Karena perkawinan dengan warga negara Indonesia, melalui pernyataan.",
        "Karena pemberian oleh negara bagi orang asing yang berjasa, disebut naturalisasi istimewa.",
      ],
    },
    {
      judul: "Syarat pewarganegaraan biasa",
      isi: [
        "Soal sering menanyakan satu syarat yang tidak termasuk. Yang paling sering diuji adalah lama bertempat tinggal.",
      ],
      poin: [
        "Berusia delapan belas tahun atau sudah kawin.",
        "Bertempat tinggal di Indonesia paling singkat lima tahun berturut-turut, atau sepuluh tahun tidak berturut-turut.",
        "Sehat jasmani dan rohani.",
        "Dapat berbahasa Indonesia serta mengakui dasar negara Pancasila dan Undang-Undang Dasar 1945.",
        "Tidak pernah dijatuhi pidana karena tindak pidana dengan ancaman satu tahun atau lebih.",
        "Tidak menjadi berkewarganegaraan ganda bila permohonannya dikabulkan.",
        "Mempunyai pekerjaan atau penghasilan tetap, dan membayar uang pewarganegaraan.",
      ],
    },
    {
      judul: "Sebab kehilangan kewarganegaraan",
      isi: [],
      poin: [
        "Memperoleh kewarganegaraan lain atas kemauan sendiri.",
        "Tidak menolak kewarganegaraan lain padahal ada kesempatan menolaknya.",
        "Masuk dinas tentara asing tanpa izin presiden.",
        "Mengangkat sumpah atau menyatakan janji setia kepada negara asing.",
        "Bertempat tinggal di luar negeri lima tahun berturut-turut tanpa menyatakan keinginan tetap menjadi warga negara Indonesia.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Asas yang menentukan kewarganegaraan seseorang berdasarkan keturunan orang tuanya disebut",
      opsi: ["Ius soli", "Ius sanguinis", "Ius constitutum", "Ius cogens", "Ius civile"],
      kunci: 1,
      bahas: "Sanguinis berasal dari kata darah. Ius soli menentukan berdasarkan tempat kelahiran.",
    },
    {
      soal: "Keadaan ketika seseorang tidak memiliki kewarganegaraan mana pun disebut",
      opsi: ["Bipatride", "Apatride", "Multipatride", "Naturalisasi", "Repatriasi"],
      kunci: 1,
      bahas: "Awalan a berarti tidak, sedangkan bi berarti dua. Bipatride justru memiliki dua kewarganegaraan.",
    },
    {
      soal: "Lama bertempat tinggal di Indonesia yang disyaratkan untuk pewarganegaraan biasa secara berturut-turut adalah",
      opsi: ["Tiga tahun", "Lima tahun", "Tujuh tahun", "Sepuluh tahun", "Lima belas tahun"],
      kunci: 1,
      bahas: "Lima tahun berturut-turut atau sepuluh tahun tidak berturut-turut. Dua angka ini sering tertukar di pilihan jawaban.",
    },
    {
      soal: "Pemberian kewarganegaraan kepada orang asing yang telah berjasa bagi negara disebut",
      opsi: ["Naturalisasi biasa", "Naturalisasi istimewa", "Repatriasi", "Ius soli", "Opsi"],
      kunci: 1,
      bahas: "Naturalisasi istimewa diberikan negara dengan persetujuan DPR, tanpa melalui syarat permohonan biasa.",
    },
  ],
  rujukan: ["Undang-undang tentang Kewarganegaraan Republik Indonesia"],
};

export const TWK_KALIMAT: SubMateri = {
  id: "TWK-KALIMAT",
  bank: "TWK-BHS",
  slug: "kalimat-efektif-dan-paragraf",
  judul: "Kalimat efektif dan paragraf",
  ringkas: "Enam ciri kalimat efektif, empat kesalahan yang paling sering diuji, dan cara memeriksa kepaduan paragraf.",
  menit: 12,
  bagian: [
    {
      judul: "Enam ciri kalimat efektif",
      isi: [
        "Kalimat efektif menyampaikan maksud dengan tepat dan tanpa kata yang tidak perlu. Enam ciri berikut adalah yang dipakai soal untuk menilai.",
      ],
      poin: [
        "Kesepadanan: subjek dan predikatnya jelas, tidak tertutup kata depan.",
        "Keparalelan: bentuk kata pada rincian seragam, semuanya kata benda atau semuanya kata kerja.",
        "Kehematan: tidak mengulang makna yang sama.",
        "Kecermatan: tidak menimbulkan tafsir ganda.",
        "Kepaduan: urutan kata tidak membuat hubungan antarbagian kabur.",
        "Kelogisan: maksudnya dapat diterima akal.",
      ],
    },
    {
      judul: "Empat kesalahan yang paling sering diuji",
      isi: [],
      poin: [
        "Subjek tertutup kata depan: Dalam rapat itu membahas anggaran. Perbaikannya: Rapat itu membahas anggaran.",
        "Pemborosan atau pleonasme: naik ke atas, para hadirin sekalian, saling tolong-menolong, agar supaya. Pilih salah satu saja.",
        "Rincian tidak paralel: Kegiatannya meliputi pendataan, menyusun laporan, dan evaluasi. Samakan bentuknya menjadi pendataan, penyusunan laporan, dan evaluasi.",
        "Kalimat tidak logis: Waktu dan tempat kami persilakan. Yang dipersilakan orangnya, bukan waktunya.",
      ],
    },
    {
      judul: "Kesatuan dan kepaduan paragraf",
      isi: [
        "Paragraf yang baik memenuhi dua syarat. Kesatuan berarti seluruh kalimat membicarakan satu gagasan. Kepaduan berarti kalimat-kalimatnya tersambung secara urut dan masuk akal.",
      ],
      poin: [
        "Kalimat sumbang adalah kalimat yang keluar dari gagasan paragraf. Soal sering meminta Anda menunjuknya.",
        "Penanda hubungan membantu kepaduan: oleh sebab itu, sebaliknya, selain itu, namun, dengan demikian.",
        "Satu paragraf memuat satu kalimat utama. Bila ada dua gagasan, paragrafnya seharusnya dipecah.",
      ],
    },
    {
      judul: "Memeriksa dengan cepat saat ujian",
      isi: [
        "Tiga langkah ini menyelesaikan sebagian besar soal kalimat efektif tanpa perlu menghafal istilahnya.",
      ],
      poin: [
        "Cari subjeknya. Bila kalimat diawali di, dalam, pada, kepada, atau untuk, curigai subjeknya hilang.",
        "Cari kata yang maknanya diulang. Hapus salah satu.",
        "Baca rinciannya berurutan. Bila bentuknya tidak seragam, kalimat itu tidak efektif.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Kalimat berikut yang efektif adalah",
      opsi: [
        "Dalam pertemuan itu memutuskan perubahan jadwal",
        "Pertemuan itu memutuskan perubahan jadwal",
        "Pada pertemuan itu memutuskan tentang perubahan jadwal",
        "Di dalam pertemuan itu telah memutuskan perubahan jadwal",
        "Pertemuan itu telah memutuskan akan tentang perubahan jadwal",
      ],
      kunci: 1,
      bahas: "Empat pilihan lain diawali kata depan sehingga subjeknya hilang, atau memuat kata yang berlebih.",
    },
    {
      soal: "Kalimat berikut yang mengandung pemborosan kata adalah",
      opsi: [
        "Peserta diminta naik ke atas panggung",
        "Peserta diminta naik ke panggung",
        "Peserta menaiki panggung",
        "Peserta berdiri di panggung",
        "Peserta diminta ke panggung",
      ],
      kunci: 0,
      bahas: "Naik sudah mengandung arti ke atas, sehingga ke atas tidak diperlukan.",
    },
    {
      soal: "Rincian berikut yang paralel adalah",
      opsi: [
        "Tugasnya mencakup pendataan, menyusun laporan, dan evaluasi",
        "Tugasnya mencakup pendataan, penyusunan laporan, dan evaluasi",
        "Tugasnya mencakup mendata, penyusunan laporan, dan evaluasi",
        "Tugasnya mencakup pendataan, menyusun laporan, dan mengevaluasi",
        "Tugasnya mencakup mendata, menyusun laporan, dan evaluasi",
      ],
      kunci: 1,
      bahas: "Ketiga unsurnya berbentuk kata benda. Pilihan lain mencampur kata benda dengan kata kerja.",
    },
  ],
  rujukan: ["Pedoman Umum Ejaan Bahasa Indonesia dan kaidah kalimat efektif"],
};
