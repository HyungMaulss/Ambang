import { TWK_LEMBAGA, TWK_SEJARAH } from "./tambahan.ts";
import { TWK_HAM } from "./tambahan-2.ts";
import { TWK_DEMOKRASI, TWK_NUSANTARA } from "./tambahan-4.ts";
import { TWK_IDEOLOGI, TWK_OTONOMI } from "./tambahan-5.ts";
import { TWK_ASN, TWK_LUARNEGERI, TWK_TANDABACA } from "./tambahan-8.ts";
import { TWK_EKONOMI, TWK_HIERARKI } from "./tambahan-10.ts";
import { TWK_KALIMAT, TWK_WARGANEGARA } from "./tambahan-12.ts";
import { TWK_ANTIKORUPSI, TWK_PERTAHANAN, TWK_SIMBOL } from "./tambahan-14.ts";
import { TWK_TOKOH } from "./tambahan-15.ts";
import { TWK_DESA, TWK_PERADILAN } from "./tambahan-17.ts";
import type { Modul } from "./types.ts";

export const TWK: Modul = {
  id: "TWK",
  slug: "twk",
  judul: "Tes Wawasan Kebangsaan",
  ringkas: "Pilar negara, nasionalisme, integritas, bela negara, dan bahasa Indonesia. 30 soal, benar 5, salah 0, ambang 65.",
  subs: [
    {
      id: "TWK-PILAR",
      slug: "pilar-negara",
      judul: "Pilar negara: Pancasila, UUD 1945, NKRI, Bhinneka Tunggal Ika",
      ringkas: "Empat konsensus dasar berbangsa, sejarah perumusan Pancasila, dan pasal-pasal UUD 1945 yang paling sering keluar.",
      menit: 12,
      bagian: [
        {
          judul: "Empat konsensus dasar",
          isi: [
            "MPR menyebut empat hal sebagai konsensus dasar berbangsa dan bernegara (dulu populer dengan istilah empat pilar). Keempatnya saling terkait: Pancasila menjadi dasar, UUD 1945 menjadi aturan main, NKRI menjadi bentuk wadahnya, dan Bhinneka Tunggal Ika menjadi semangat perekatnya.",
          ],
          poin: [
            "Pancasila: dasar negara, ideologi, dan pandangan hidup bangsa.",
            "UUD NRI Tahun 1945: konstitusi atau hukum dasar tertulis.",
            "NKRI: bentuk negara kesatuan berbentuk republik (Pasal 1 ayat 1).",
            "Bhinneka Tunggal Ika: semboyan negara yang tertulis pada lambang Garuda Pancasila (Pasal 36A).",
          ],
        },
        {
          judul: "Sejarah perumusan Pancasila",
          isi: [
            "Perumusan dasar negara dibahas dalam sidang pertama BPUPKI pada 29 Mei sampai 1 Juni 1945. Muhammad Yamin, Soepomo, dan Soekarno menyampaikan gagasan. Soekarno pada 1 Juni 1945 memperkenalkan nama Pancasila, sehingga tanggal itu diperingati sebagai Hari Lahir Pancasila.",
            "Panitia Sembilan kemudian menyusun Piagam Jakarta pada 22 Juni 1945. Pada 18 Agustus 1945, PPKI mengesahkan UUD 1945 dengan Pembukaan yang memuat Pancasila, dan rumusan sila pertama diubah menjadi \"Ketuhanan Yang Maha Esa\".",
          ],
          poin: [
            "29 Mei–1 Juni 1945: sidang pertama BPUPKI membahas dasar negara.",
            "22 Juni 1945: Piagam Jakarta oleh Panitia Sembilan.",
            "18 Agustus 1945: PPKI mengesahkan UUD 1945 dan Pancasila dalam Pembukaan.",
            "1 Oktober: Hari Kesaktian Pancasila.",
          ],
        },
        {
          judul: "UUD 1945 dan pasal yang sering keluar",
          isi: [
            "UUD 1945 diamandemen empat kali oleh MPR pada 1999, 2000, 2001, dan 2002. Pembukaan yang terdiri atas empat alinea tidak diubah; alinea keempat memuat tujuan negara dan rumusan Pancasila.",
          ],
          poin: [
            "Pasal 1 ayat (1): negara kesatuan berbentuk republik. Ayat (2): kedaulatan di tangan rakyat. Ayat (3): negara hukum.",
            "Pasal 27 ayat (2): hak atas pekerjaan dan penghidupan yang layak. Ayat (3): hak dan kewajiban membela negara.",
            "Pasal 28A–28J: hak asasi manusia.",
            "Pasal 29: kebebasan memeluk agama dan beribadat.",
            "Pasal 31 ayat (4): anggaran pendidikan sekurang-kurangnya 20 persen APBN dan APBD.",
            "Pasal 33 ayat (3): bumi, air, dan kekayaan alam dikuasai negara untuk sebesar-besar kemakmuran rakyat.",
            "Pasal 34 ayat (1): fakir miskin dan anak terlantar dipelihara oleh negara.",
            "Pasal 37 ayat (5): bentuk NKRI tidak dapat diubah.",
          ],
        },
        {
          judul: "Bhinneka Tunggal Ika",
          isi: [
            "Semboyan ini berasal dari Kakawin Sutasoma karya Mpu Tantular pada masa Majapahit. Maknanya: berbeda-beda tetapi tetap satu. Dalam soal, sikap yang sesuai biasanya menghargai perbedaan suku, agama, dan budaya tanpa menghilangkan identitas masing-masing.",
          ],
        },
      ],
      contoh: [
        {
          soal: "Ketentuan bahwa bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan terdapat dalam …",
          opsi: ["Pasal 1 ayat (1)", "Pasal 18 ayat (1)", "Pasal 33 ayat (3)", "Pasal 37 ayat (5)", "Pasal 36A"],
          kunci: 3,
          bahas: "Pasal 37 ayat (5) UUD 1945 menyatakan khusus mengenai bentuk NKRI tidak dapat dilakukan perubahan. Pasal 1 ayat (1) hanya menyebut bentuk negaranya.",
        },
        {
          soal: "Lembaga yang mengesahkan UUD 1945 pada 18 Agustus 1945 adalah …",
          opsi: ["BPUPKI", "Panitia Sembilan", "PPKI", "KNIP", "MPR"],
          kunci: 2,
          bahas: "PPKI (Panitia Persiapan Kemerdekaan Indonesia) mengesahkan UUD 1945 sehari setelah proklamasi. BPUPKI merumuskan, Panitia Sembilan menyusun Piagam Jakarta.",
        },
      ],
      rujukan: ["UUD NRI Tahun 1945 (naskah setelah amandemen keempat)", "Keppres No. 24 Tahun 2016 tentang Hari Lahir Pancasila", "Kisi-kisi SKD CPNS dalam KepmenPANRB tentang nilai ambang batas SKD"],
    },
    TWK_LEMBAGA,
    TWK_IDEOLOGI,
    TWK_HIERARKI,
    TWK_EKONOMI,
    TWK_PERADILAN,
    TWK_DESA,
    TWK_ASN,
    TWK_LUARNEGERI,
    TWK_TANDABACA,
    TWK_KALIMAT,
    TWK_OTONOMI,
    TWK_DEMOKRASI,
    TWK_NUSANTARA,
    TWK_HAM,
    TWK_WARGANEGARA,
    TWK_PERTAHANAN,
    TWK_ANTIKORUPSI,
    TWK_SIMBOL,
    TWK_TOKOH,
    {
      id: "TWK-NAS",
      slug: "nasionalisme",
      judul: "Nasionalisme dan sejarah pergerakan",
      ringkas: "Makna nasionalisme Pancasila, tonggak pergerakan nasional, dan sikap nasionalis dalam keseharian ASN.",
      menit: 9,
      bagian: [
        {
          judul: "Nasionalisme Pancasila",
          isi: [
            "Nasionalisme adalah paham yang menempatkan kesetiaan tertinggi pada bangsa dan negara. Nasionalisme Indonesia berdasar Pancasila, artinya cinta tanah air tanpa merendahkan bangsa lain dan tetap menghargai kemanusiaan.",
          ],
          poin: [
            "Chauvinisme: cinta bangsa secara berlebihan sampai merendahkan bangsa lain. Ini bukan sikap yang diharapkan.",
            "Primordialisme berlebihan: mengutamakan suku atau kelompok sendiri di atas kepentingan bangsa.",
            "Etnosentrisme: menilai budaya lain dengan ukuran budaya sendiri.",
          ],
        },
        {
          judul: "Tonggak pergerakan nasional",
          isi: ["Soal TWK sering menanyakan urutan dan makna peristiwa berikut. Hafalkan tahun dan pesan utamanya, bukan sekadar nama."],
          poin: [
            "20 Mei 1908: Budi Utomo berdiri, diperingati sebagai Hari Kebangkitan Nasional.",
            "1912: Indische Partij didirikan Tiga Serangkai (Douwes Dekker, Tjipto Mangoenkoesoemo, Ki Hajar Dewantara).",
            "28 Oktober 1928: Sumpah Pemuda pada Kongres Pemuda II: satu tanah air, satu bangsa, menjunjung bahasa persatuan, bahasa Indonesia.",
            "17 Agustus 1945: Proklamasi Kemerdekaan.",
          ],
        },
        {
          judul: "Sikap nasionalis dalam pekerjaan",
          isi: [
            "Bagi ASN, nasionalisme tampak dari tindakan sehari-hari: mengutamakan kepentingan negara di atas kepentingan pribadi, menghormati simbol negara, bangga memakai produk dalam negeri, dan melayani semua warga tanpa membedakan latar belakangnya.",
          ],
        },
      ],
      contoh: [
        {
          soal: "Sikap mencintai bangsa sendiri secara berlebihan hingga menganggap bangsa lain lebih rendah disebut …",
          opsi: ["Patriotisme", "Chauvinisme", "Kosmopolitanisme", "Pluralisme", "Liberalisme"],
          kunci: 1,
          bahas: "Chauvinisme adalah nasionalisme sempit yang merendahkan bangsa lain. Patriotisme adalah semangat rela berkorban untuk bangsa, dan itu sikap positif.",
        },
        {
          soal: "Ikrar \"menjunjung bahasa persatuan, bahasa Indonesia\" lahir pada peristiwa …",
          opsi: ["Kebangkitan Nasional 1908", "Kongres Pemuda II 1928", "Sidang BPUPKI 1945", "Proklamasi 1945", "Konferensi Meja Bundar 1949"],
          kunci: 1,
          bahas: "Ikrar itu bagian dari Sumpah Pemuda yang dibacakan pada Kongres Pemuda II, 28 Oktober 1928.",
        },
      ],
      rujukan: ["UUD NRI Tahun 1945", "Kisi-kisi SKD CPNS: nasionalisme"],
    },
    TWK_SEJARAH,
    {
      id: "TWK-INT",
      slug: "integritas",
      judul: "Integritas dan antikorupsi",
      ringkas: "Arti integritas, nilai dasar ASN BerAKHLAK, sembilan nilai antikorupsi, dan aturan gratifikasi.",
      menit: 9,
      bagian: [
        {
          judul: "Apa itu integritas",
          isi: [
            "Integritas berarti pikiran, perkataan, dan perbuatan selaras dengan nilai yang benar, termasuk ketika tidak ada yang mengawasi. Dalam soal, pilihan yang berintegritas biasanya jujur, tidak memanfaatkan jabatan, dan berani menolak hal yang melanggar aturan.",
          ],
        },
        {
          judul: "Nilai dasar ASN: BerAKHLAK",
          isi: ["Nilai dasar ASN yang ditetapkan pemerintah sejak 2021 disingkat BerAKHLAK:"],
          poin: ["Berorientasi Pelayanan", "Akuntabel", "Kompeten", "Harmonis", "Loyal", "Adaptif", "Kolaboratif"],
        },
        {
          judul: "Sembilan nilai antikorupsi",
          isi: ["KPK merumuskan sembilan nilai antikorupsi yang sering dijadikan dasar soal integritas:"],
          poin: ["Jujur", "Peduli", "Mandiri", "Disiplin", "Tanggung jawab", "Kerja keras", "Sederhana", "Berani", "Adil"],
        },
        {
          judul: "Gratifikasi dan konflik kepentingan",
          isi: [
            "Gratifikasi adalah pemberian dalam arti luas (uang, barang, diskon, fasilitas) kepada pegawai negeri. Gratifikasi yang berhubungan dengan jabatan wajib dilaporkan ke KPK paling lambat 30 hari kerja sejak diterima. Konflik kepentingan terjadi bila kepentingan pribadi bisa memengaruhi keputusan dinas; sikap yang benar adalah menyatakannya dan tidak ikut memutuskan.",
          ],
        },
      ],
      contoh: [
        {
          soal: "Seorang ASN menerima bingkisan dari rekanan proyek di unitnya. Tindakan yang paling tepat adalah …",
          opsi: [
            "Menerimanya karena hanya bingkisan kecil",
            "Membagikannya kepada rekan kerja",
            "Menolak, atau melaporkannya ke KPK paling lambat 30 hari kerja bila terlanjur diterima",
            "Menyimpannya sampai proyek selesai",
            "Mengembalikannya setelah proyek dibayar",
          ],
          kunci: 2,
          bahas: "Pemberian dari rekanan berhubungan dengan jabatan sehingga termasuk gratifikasi. Sikap yang benar adalah menolak, atau melaporkan bila sudah terlanjur diterima.",
        },
        {
          soal: "Berikut yang termasuk sembilan nilai antikorupsi, kecuali …",
          opsi: ["Jujur", "Sederhana", "Berani", "Loyal kepada atasan", "Adil"],
          kunci: 3,
          bahas: "Sembilan nilai antikorupsi: jujur, peduli, mandiri, disiplin, tanggung jawab, kerja keras, sederhana, berani, adil. Loyal adalah bagian dari BerAKHLAK, bukan sembilan nilai antikorupsi.",
        },
      ],
      rujukan: ["UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001 tentang Pemberantasan Tindak Pidana Korupsi (Pasal 12B–12C)", "Surat Edaran MenPANRB No. 20 Tahun 2021 tentang nilai dasar ASN BerAKHLAK", "Materi nilai antikorupsi KPK"],
    },
    {
      id: "TWK-BELA",
      slug: "bela-negara",
      judul: "Bela negara",
      ringkas: "Dasar hukum bela negara, lima nilai dasarnya, sistem pertahanan semesta, dan wujud bela negara bagi ASN.",
      menit: 8,
      bagian: [
        {
          judul: "Dasar hukum",
          isi: [
            "Pasal 27 ayat (3) UUD 1945 menyatakan setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara. Pasal 30 ayat (1) menyebut hak dan kewajiban ikut serta dalam usaha pertahanan dan keamanan negara. Aturan rincinya ada di UU No. 3 Tahun 2002 tentang Pertahanan Negara dan UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara.",
          ],
        },
        {
          judul: "Lima nilai dasar bela negara",
          isi: ["Menurut UU No. 23 Tahun 2019, nilai dasar bela negara meliputi:"],
          poin: ["Cinta tanah air", "Sadar berbangsa dan bernegara", "Setia pada Pancasila sebagai ideologi negara", "Rela berkorban untuk bangsa dan negara", "Kemampuan awal bela negara"],
        },
        {
          judul: "Pertahanan semesta dan ancaman",
          isi: [
            "Indonesia menganut sistem pertahanan dan keamanan rakyat semesta (Sishankamrata): TNI dan Polri sebagai kekuatan utama, rakyat sebagai kekuatan pendukung (Pasal 30 ayat 2). Ancaman tidak hanya militer; ada juga ancaman nonmiliter seperti narkoba, serangan siber, hoaks, dan terorisme.",
            "Bagi ASN, bela negara nonfisik berarti bekerja profesional, menjaga kerahasiaan data negara, dan ikut melawan hoaks serta paham yang memecah belah. Hari Bela Negara diperingati setiap 19 Desember.",
          ],
        },
      ],
      contoh: [
        {
          soal: "Hak dan kewajiban warga negara untuk ikut serta dalam upaya pembelaan negara diatur dalam UUD 1945 …",
          opsi: ["Pasal 27 ayat (3)", "Pasal 28E ayat (3)", "Pasal 29 ayat (2)", "Pasal 31 ayat (1)", "Pasal 34 ayat (1)"],
          kunci: 0,
          bahas: "Pasal 27 ayat (3) mengatur hak dan kewajiban ikut serta dalam upaya pembelaan negara. Pasal 30 ayat (1) mengatur usaha pertahanan dan keamanan.",
        },
        {
          soal: "Contoh bela negara nonfisik yang paling tepat bagi seorang ASN adalah …",
          opsi: ["Mengikuti wajib militer", "Menyebarkan berita viral tanpa memeriksa sumbernya", "Menjaga kerahasiaan data instansi dan bekerja sesuai standar", "Membentuk kelompok ronda bersenjata", "Menolak semua budaya asing"],
          kunci: 2,
          bahas: "Bela negara nonfisik diwujudkan lewat profesi: bekerja profesional dan menjaga data negara. Menolak semua budaya asing justru sikap yang sempit.",
        },
      ],
      rujukan: ["UUD NRI Tahun 1945 Pasal 27 dan 30", "UU No. 3 Tahun 2002 tentang Pertahanan Negara", "UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara", "Keppres No. 28 Tahun 2006 tentang Hari Bela Negara"],
    },
    {
      id: "TWK-BHS",
      slug: "bahasa-indonesia",
      judul: "Bahasa Indonesia",
      ringkas: "Ejaan (EYD Edisi V), huruf kapital, kata baku, penulisan di- dan di, kalimat efektif, serta ide pokok paragraf.",
      menit: 11,
      bagian: [
        {
          judul: "Ejaan dan huruf kapital",
          isi: [
            "Pedoman ejaan yang berlaku saat ini adalah EYD Edisi V (2022), menggantikan PUEBI. Huruf kapital dipakai pada awal kalimat, nama orang, nama agama dan kitab suci, nama hari, bulan, dan hari raya, nama geografi yang menjadi nama diri, serta setiap kata penting dalam judul (kecuali kata tugas seperti di, ke, dari, dan, yang).",
          ],
          poin: [
            "Benar: Kami berangkat ke Jawa Barat pada hari Senin.",
            "Kata \"hari\" ditulis kecil karena bukan nama diri; \"Senin\" kapital karena nama hari.",
            "Nama geografi: Sungai Musi (kapital karena nama diri), tetapi \"menyeberangi sungai\" ditulis kecil.",
          ],
        },
        {
          judul: "Kata baku yang sering keluar",
          isi: ["Hafalkan pasangan baku dan tidak baku berikut (baku di kiri):"],
          poin: ["aktivitas, bukan aktifitas", "apotek, bukan apotik", "praktik, bukan praktek", "risiko, bukan resiko", "nasihat, bukan nasehat", "jadwal, bukan jadual", "izin, bukan ijin", "objek, bukan obyek", "kualitas, bukan kwalitas", "teoretis, bukan teoritis"],
        },
        {
          judul: "di- (awalan) dan di (kata depan)",
          isi: [
            "Awalan di- membentuk kata kerja pasif dan ditulis serangkai: ditulis, dibaca, dipindahkan. Kata depan di menunjukkan tempat dan ditulis terpisah: di rumah, di atas, di mana. Cara cepat: bila bisa diganti \"ke\" atau \"dari\", berarti kata depan dan dipisah.",
          ],
        },
        {
          judul: "Kalimat efektif dan ide pokok",
          isi: [
            "Kalimat efektif punya subjek dan predikat yang jelas, hemat kata, tidak ambigu, dan bentuknya sejajar. Contoh tidak hemat: \"para hadirin-hadirin\" (cukup \"para hadirin\"); \"naik ke atas\" (cukup \"naik\").",
            "Ide pokok paragraf deduktif ada di awal, paragraf induktif di akhir, dan paragraf campuran di awal sekaligus diulang di akhir.",
          ],
        },
      ],
      contoh: [
        {
          soal: "Penulisan kata yang baku terdapat pada kalimat …",
          opsi: ["Resiko pekerjaan itu cukup besar.", "Ia membeli obat di apotik.", "Aktivitas kantor dimulai pukul 07.30.", "Kami minta ijin pulang awal.", "Nasehat ibu selalu saya ingat."],
          kunci: 2,
          bahas: "Bentuk baku: risiko, apotek, aktivitas, izin, nasihat. Hanya kalimat C yang seluruh katanya baku.",
        },
        {
          soal: "Penggunaan \"di\" yang tepat terdapat pada kalimat …",
          opsi: ["Surat itu di kirim kemarin.", "Buku diletakkan dimeja.", "Rapat diadakan di aula.", "Dimana kamu tinggal?", "Berkas itu sudah di tanda tangani."],
          kunci: 2,
          bahas: "\"diadakan\" kata kerja pasif (serangkai) dan \"di aula\" kata depan tempat (terpisah). Yang benar: dikirim, di meja, di mana, ditandatangani.",
        },
      ],
      rujukan: ["Ejaan Bahasa Indonesia yang Disempurnakan (EYD) Edisi V, Badan Pengembangan dan Pembinaan Bahasa, 2022", "Kamus Besar Bahasa Indonesia (KBBI) daring"],
    },
  ],
};
