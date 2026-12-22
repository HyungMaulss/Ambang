// Bacaan dan contoh bergambar untuk dua sub figural. Bentuknya ditulis dengan penanda [gbr:...],
// kisi persegi berisi "0" dan "1" per baris, yang digambar ulang sebagai SVG di peramban.
// Terpisah dari perluasan-tiu.ts karena isinya satu topik dan semua contohnya memakai gambar.
import type { Bagian, Contoh } from "./types.ts";

export const BAGIAN_FIGURAL: Record<string, Bagian[]> = {
  "TIU-FIGURAL": [
    {
      judul: "Membaca bentuk pada kisi",
      isi: [
        "Soal figural yang memakai gambar sungguhan lebih mudah diperiksa bila bentuknya dibayangkan duduk di atas kisi. Setiap petak hanya punya dua keadaan, terisi atau kosong, dan seluruh pertanyaan tentang putar, cermin, maupun sambung sebenarnya menanyakan ke petak mana isi itu berpindah.",
        "Jangan membandingkan dua gambar secara keseluruhan. Pilih satu petak yang paling mudah dikenali, biasanya yang menjorok sendirian, lalu telusuri ke mana petak itu pergi. Bila satu petak penanda sudah cocok, bentuk selebihnya hampir selalu ikut cocok.",
      ],
      poin: [
        "Putar sembilan puluh derajat searah jarum jam: petak di baris atas pindah ke kolom kanan.",
        "Putar dua ratus tujuh puluh derajat sama dengan sembilan puluh derajat berlawanan arah jarum jam.",
        "Cermin sumbu tegak: nomor kolom dibalik, nomor baris tetap.",
        "Cermin sumbu datar: nomor baris dibalik, nomor kolom tetap.",
      ],
    },
    {
      judul: "Cermin dan putar pada bentuk yang sama",
      isi: [
        "Inilah pasangan yang paling sering tertukar, dan pembuat soal tahu itu. Bentuk yang dicerminkan dan bentuk yang diputar sering terlihat sama-sama 'miring ke arah lain', padahal keduanya berbeda.",
        "Pembedanya satu: pada perputaran, urutan petak searah jarum jam tetap searah jarum jam. Pada pencerminan, urutan itu berbalik. Bentuk yang tidak setangkup pasti memberi hasil berbeda untuk kedua perlakuan, dan bentuk seperti itulah yang dipakai di soal.",
      ],
      poin: [
        "Perputaran tidak pernah mengubah 'tangan' sebuah bentuk; pencerminan selalu mengubahnya.",
        "Bila sebuah pilihan dapat dicapai dengan memutar, ia bukan jawaban soal pencerminan.",
        "Bentuk setangkup tidak pernah dipakai di soal semacam ini karena jawabannya jadi lebih dari satu.",
      ],
    },
    {
      judul: "Menyambung potongan",
      isi: [
        "Soal sambung memberi satu potongan dan meminta pasangannya sehingga keduanya menutup persegi penuh tanpa saling menimpa. Cara tercepat bukan membayangkan sambungannya, melainkan membalik potongan yang diketahui: petak yang kosong pada potongan pertama harus terisi pada pasangannya, dan sebaliknya.",
        "Setelah pasangan itu terbayang, barulah pilihan diperiksa. Biasanya pilihan lain adalah pasangan yang benar tetapi sudah diputar atau dicerminkan, sehingga selalu ada petak yang bertabrakan atau tersisa kosong.",
      ],
      poin: [
        "Hitung dahulu banyak petak: dua potongan yang menutup persegi empat kali empat masing-masing harus berjumlah delapan bila sama besar.",
        "Periksa satu baris saja, biasanya baris paling atas: bila baris itu tidak genap menutup, pilihan tersebut gugur.",
      ],
    },
    {
      judul: "Deret yang berputar ke arah sebaliknya",
      isi: [
        "Tidak semua deret melangkah sembilan puluh derajat searah jarum jam. Ada yang melangkah dua ratus tujuh puluh derajat, dan itu sama saja dengan sembilan puluh derajat berlawanan arah jarum jam. Mata biasanya membaca deret semacam ini sebagai perputaran searah jarum jam yang kacau, lalu menyerah.",
        "Obatnya satu: tentukan arah dari gambar pertama ke gambar kedua saja, jangan dari keseluruhan deret. Setelah arahnya pasti, teruskan satu langkah dari gambar terakhir yang terlihat, bukan menghitung ulang dari gambar pertama.",
      ],
      poin: [
        "Dua ratus tujuh puluh derajat searah jarum jam sama dengan sembilan puluh derajat berlawanan arah.",
        "Deret empat gambar yang melangkah dua ratus tujuh puluh derajat berakhir pada posisi sembilan puluh derajat dari gambar pertama.",
        "Bila satu pilihan adalah gambar yang sudah tampak di deret, ia hampir selalu pengecoh.",
      ],
    },
  ],
  "TIU-FIG2": [
    {
      judul: "Matriks tiga kali tiga",
      isi: [
        "Bentuk soal yang di internet sering disebut sembilan kotak ini sebenarnya tidak menuntut Anda membaca seluruh matriks. Aturannya hampir selalu sama: tiap baris dan tiap kolom memuat setiap pilihan tepat satu kali, persis seperti teka-teki angka.",
        "Karena itu kotak kosong cukup dicari dari barisnya saja. Dua kotak lain di baris yang sama sudah menyebut dua nilai, sehingga nilai ketiga tinggal satu kemungkinan. Kolomnya dipakai untuk memeriksa ulang, bukan untuk menghitung dari awal.",
        "Bila ada dua sifat yang berjalan bersamaan, misalnya jumlah sisi ditentukan barisnya sementara isinya berputar, periksa kedua sifat itu terpisah. Menggabungkan keduanya sekaligus adalah cara tercepat untuk tersesat.",
      ],
      poin: [
        "Mulai dari baris atau kolom yang paling banyak terisi.",
        "Pilihan yang nilainya benar tetapi sifat lainnya berbeda adalah pengecoh yang paling sering memakan korban.",
        "Bila baris dan kolom memberi jawaban berbeda, berarti pembacaan aturannya keliru, bukan soalnya yang salah.",
      ],
    },
    {
      judul: "Deret yang berputar",
      isi: [
        "Deret figural paling umum memutar satu bentuk dengan besar sudut yang tetap pada tiap langkah. Yang perlu dicari hanyalah besar sudut itu, dan cara mencarinya adalah membandingkan gambar pertama dengan gambar kedua, bukan gambar pertama dengan gambar terakhir.",
        "Setelah besar sudutnya diketahui, gambar yang ditanyakan dihitung dari posisinya. Gambar keempat pada deret yang berputar sembilan puluh derajat berarti tiga langkah dari awal, yaitu dua ratus tujuh puluh derajat, bukan sembilan puluh.",
      ],
      poin: [
        "Pilihan yang berisi bentuk asli hampir selalu pengecoh untuk deret empat gambar yang berputar sembilan puluh derajat.",
        "Bila satu pilihan adalah bayangan cermin, ia dapat langsung dicoret pada deret yang hanya berputar.",
      ],
    },
    {
      judul: "Analogi bangun",
      isi: [
        "Soal analogi memberi sepasang bangun di kiri dan satu bangun di kanan, lalu meminta pasangannya. Kesalahan yang paling sering terjadi bukan salah hitung, melainkan terburu-buru melihat pilihan sebelum hubungan pasangan kirinya dirumuskan.",
        "Rumuskan dulu hubungan itu dengan satu kalimat pendek, misalnya banyak sisinya bertambah dua, atau ditambahkan segi empat di dalamnya. Baru setelah kalimat itu ada, lihat pilihannya. Keempat pengecoh biasanya adalah perlakuan lain yang sama-sama masuk akal, dan semuanya terasa benar bila hubungannya belum dirumuskan.",
      ],
      poin: [
        "Satu kalimat, satu perlakuan. Bila kalimat Anda memuat kata dan, berarti ada sifat yang sebenarnya tidak berubah.",
        "Sifat yang tidak disebut dalam kalimat itu harus tetap pada jawabannya.",
        "Perlakuan yang mengurangi sama lazimnya dengan yang menambah: jangan berasumsi arahnya selalu bertambah.",
      ],
    },
    {
      judul: "Mencari bangun yang menyimpang",
      isi: [
        "Soal ketidaksamaan menyodorkan lima bangun dan meminta satu yang tidak sekelompok. Yang membuat soal ini melelahkan adalah godaan membandingkan kelimanya sekaligus. Jangan. Periksa satu sifat pada satu waktu, dan hentikan pencarian begitu satu sifat memisahkan tepat satu bangun.",
        "Urutannya hampir selalu sama karena itulah urutan yang paling cepat terbaca: isi lebih dahulu, baru jumlah sisi dan ganjil genapnya, baru apa yang ada di dalam bangun. Sifat yang berbeda-beda pada kelima bangun justru bukan jawabannya, karena ia tidak memisahkan satu pun.",
      ],
      poin: [
        "Sifat yang nilainya berbeda pada kelima bangun tidak pernah menjadi pembedanya.",
        "Pembuat soal sering membuat jumlah sisi berbeda-beda supaya perhatian tertuju ke sana, padahal pembedanya ada di dalam bangun.",
        "Dua bangun luar yang kebetulan sama bukan petunjuk; yang dicari adalah sifat yang dimiliki empat bangun dan tidak dimiliki satu bangun.",
      ],
    },
  ],
};

export const CONTOH_FIGURAL: Record<string, Contoh[]> = {
  "TIU-FIGURAL": [
    {
      soal: "Bayangan bentuk [gbr:0111/1100/0100/0000] pada cermin dengan sumbu tegak adalah",
      opsi: ["[gbr:1110/0011/0010/0000]", "[gbr:0010/0111/0001/0001]", "[gbr:0000/0010/0011/1110]", "[gbr:1000/1000/1110/0100]", "[gbr:0000/0100/1100/0111]"],
      kunci: 0,
      bahas:
        "Cermin sumbu tegak membalik nomor kolom dan membiarkan nomor baris. Baris paling atas semula terisi pada kolom dua sampai empat, jadi setelah dicerminkan ia terisi pada kolom satu sampai tiga. Pilihan lain adalah hasil perputaran, yang tidak membalik arah bentuknya.",
    },
    {
      soal: "Bentuk [gbr:1100/0100/0111/0000] diputar sembilan puluh derajat searah jarum jam. Hasilnya adalah",
      opsi: ["[gbr:0001/0111/0100/0100]", "[gbr:0000/1110/0010/0011]", "[gbr:0010/0010/1110/1000]", "[gbr:0011/0010/1110/0000]", "[gbr:0000/0111/0100/1100]"],
      kunci: 0,
      bahas:
        "Telusuri satu petak saja. Petak kiri atas pada putaran sembilan puluh derajat searah jarum jam selalu berpindah ke kanan atas, dan baris paling atas menjadi kolom paling kanan. Pilihan pertama adalah hasil putar seratus delapan puluh derajat.",
    },
    {
      soal: "Potongan [gbr:1100/1110/1100/1000] akan disambung dengan satu potongan lain sehingga menjadi persegi penuh [gbr:1111/1111/1111/1111] tanpa ada bagian yang bertumpuk. Potongan pasangannya adalah",
      opsi: ["[gbr:0011/0001/0011/0111]", "[gbr:0000/1000/1101/1111]", "[gbr:1110/1100/1000/1100]", "[gbr:1111/1011/0001/0000]", "[gbr:1100/1000/1100/1110]"],
      kunci: 0,
      bahas:
        "Pasangannya adalah kebalikan potongan pertama, petak demi petak. Baris paling atas potongan pertama terisi dua petak di kiri, jadi pasangannya harus terisi dua petak di kanan. Pilihan lain adalah pasangan yang sudah diputar atau dicerminkan, sehingga ada petak yang bertabrakan.",
    },
    {
      soal: "Perhatikan deret berikut.\n\n[gbr:1000/1110/0010/0000|0011/0010/0110/0000|0000/0100/0111/0001|?]\n\nBentuk yang tepat untuk melanjutkannya adalah",
      opsi: ["[gbr:0000/0110/0100/1100]", "[gbr:1000/1110/0010/0000]", "[gbr:0011/0010/0110/0000]", "[gbr:0001/0111/0100/0000]", "[gbr:0000/0010/1110/1000]"],
      kunci: 0,
      bahas:
        "Dari gambar pertama ke kedua bentuknya berputar sembilan puluh derajat searah jarum jam, dan langkah itu berulang pada gambar ketiga. Gambar keempat berarti tiga langkah dari gambar pertama, yaitu dua ratus tujuh puluh derajat. Dua pilihan berisi gambar yang sudah muncul di deret, sehingga dapat langsung dicoret.",
    },
    {
      soal: "Bayangan bentuk [gbr:0111/1100/1000/0000] pada cermin dengan sumbu datar adalah",
      opsi: ["[gbr:0110/0011/0001/0001]", "[gbr:0000/1000/1100/0111]", "[gbr:0000/0001/0011/1110]", "[gbr:1110/0011/0001/0000]", "[gbr:1000/1000/1100/0110]"],
      kunci: 1,
      bahas:
        "Sumbu datar membalik nomor baris: baris pertama bertukar dengan baris keempat, baris kedua dengan baris ketiga. Kolomnya tidak berubah sama sekali, jadi sel yang semula berada di kolom paling kiri harus tetap di kolom paling kiri. Pilihan yang menggeser sel ke kolom lain pasti hasil perputaran, bukan bayangan.",
    },
    {
      soal: "Perhatikan deret berikut.\n\n[gbr:1111/1000/1000/0000|1000/1000/1000/1110|0000/0001/0001/1111|?]\n\nBentuk yang tepat untuk melanjutkannya adalah",
      opsi: ["[gbr:0000/0001/0001/1111]", "[gbr:0111/0001/0001/0001]", "[gbr:1111/1000/1000/0000]", "[gbr:1111/0001/0001/0000]", "[gbr:0001/0001/0001/0111]"],
      kunci: 1,
      bahas:
        "Bandingkan gambar pertama dengan gambar kedua saja. Sudut siku yang semula menghadap kiri atas berpindah ke kiri bawah, artinya langkahnya dua ratus tujuh puluh derajat searah jarum jam, sama saja dengan sembilan puluh derajat berlawanan arah. Teruskan satu langkah dari gambar ketiga, bukan menghitung ulang dari gambar pertama. Dua pilihan mengulang gambar yang sudah tampak di deret.",
    },
  ],
  "TIU-FIG2": [
    {
      soal:
        "Perhatikan matriks berikut. Tiap baris dan tiap kolom memuat setiap pilihan tepat satu kali.\n\n[gbr:m3:sisi=3|sisi=4|sisi=5|sisi=4|sisi=5|sisi=3|sisi=5|sisi=3|?]\n\nBangun yang tepat untuk mengisi kotak kosong adalah",
      opsi: ["[gbr:sisi=4]", "[gbr:sisi=3]", "[gbr:sisi=5]", "[gbr:sisi=4;isi=penuh]", "[gbr:sisi=4;dalam=3]"],
      kunci: 0,
      bahas:
        "Jangan membaca seluruh matriks. Lihat baris ketiga saja: sudah ada segi lima dan segitiga, jadi yang belum muncul tinggal segi empat. Kolom ketiga memberi jawaban yang sama, dan itulah cara memeriksa ulang. Dua pilihan memang segi empat tetapi isinya atau bagian dalamnya berbeda, padahal matriks ini hanya mengatur jumlah sisi.",
    },
    {
      soal: "Perhatikan deret berikut.\n\n[gbr:sisi=4|sisi=5|sisi=6|?]\n\nBangun yang tepat untuk melanjutkannya adalah",
      opsi: ["[gbr:sisi=7]", "[gbr:sisi=6]", "[gbr:sisi=5]", "[gbr:sisi=7;isi=penuh]", "[gbr:sisi=4]"],
      kunci: 0,
      bahas:
        "Banyak sisinya bertambah satu pada tiap langkah: empat, lima, enam, lalu tujuh. Tidak ada sifat lain yang berubah, sehingga pilihan yang isinya penuh gugur meski jumlah sisinya benar.",
    },
    {
      soal: "Perhatikan deret berikut.\n\n[gbr:panah=0|panah=90|panah=180|?]\n\nBangun yang tepat untuk melanjutkannya adalah",
      opsi: ["[gbr:panah=270]", "[gbr:panah=0]", "[gbr:panah=90]", "[gbr:panah=180]", "[gbr:sisi=3;panah=270]"],
      kunci: 0,
      bahas:
        "Panahnya berputar sembilan puluh derajat searah jarum jam pada tiap langkah, sedangkan bingkainya tetap persegi. Tiga pilihan mengulang arah yang sudah muncul di deret, dan satu pilihan mengganti bingkainya menjadi segitiga.",
    },
    {
      soal: "[gbr:sisi=3] berpasangan dengan [gbr:sisi=3;isi=penuh] seperti [gbr:sisi=6] berpasangan dengan",
      opsi: ["[gbr:sisi=6;isi=penuh]", "[gbr:sisi=6;isi=arsir]", "[gbr:sisi=7;isi=penuh]", "[gbr:sisi=6;dalam=3]", "[gbr:sisi=6]"],
      kunci: 0,
      bahas:
        "Rumuskan hubungan pasangan kiri dengan kalimat: isinya berubah dari polos menjadi penuh, dan jumlah sisinya tidak berubah. Terapkan kalimat yang sama pada segi enam, tanpa menambah sisi dan tanpa menambah bangun di dalamnya.",
    },
    {
      soal: "Empat dari lima bangun berikut memiliki satu sifat yang sama. Bangun yang tidak memilikinya adalah",
      opsi: ["[gbr:sisi=7;isi=penuh]", "[gbr:sisi=3;isi=arsir]", "[gbr:isi=arsir]", "[gbr:sisi=5;isi=arsir]", "[gbr:sisi=6;isi=arsir]"],
      kunci: 0,
      bahas:
        "Periksa satu sifat pada satu waktu. Jumlah sisinya berbeda-beda pada kelimanya, jadi bukan itu pembedanya. Isinya yang menentukan: empat bangun diarsir, satu bangun terisi penuh.",
    },
    {
      soal: "Bayangan bentuk [gbr:1110/0010/0011/0001] pada cermin dengan sumbu tegak adalah",
      opsi: ["[gbr:0111/0100/1100/1000]", "[gbr:0001/0001/0111/1100]", "[gbr:1000/1100/0100/0111]", "[gbr:0011/1110/1000/1000]", "[gbr:0001/0011/0010/1110]"],
      kunci: 0,
      bahas:
        "Bayangan pada sumbu tegak membalik nomor kolom: baris paling atas yang semula terisi di kolom satu sampai tiga menjadi terisi di kolom dua sampai empat. Perputaran tidak pernah mengubah arah bentuknya, sehingga pilihan yang dapat dicapai dengan memutar pasti bukan jawabannya.",
    },
    {
      soal: "Perhatikan deret berikut.\n\n[gbr:0100/1110/1000/0000|0110/0011/0010/0000|0000/0001/0111/0010|?]\n\nBentuk yang tepat untuk melanjutkannya adalah",
      opsi: ["[gbr:0000/0100/1100/0110]", "[gbr:0100/1110/1000/0000]", "[gbr:0110/0011/0010/0000]", "[gbr:0000/0001/0111/0010]", "[gbr:0010/0111/0001/0000]"],
      kunci: 0,
      bahas:
        "Tiap langkah bentuknya berputar sembilan puluh derajat searah jarum jam. Gambar keempat berarti tiga langkah dari gambar pertama, yaitu dua ratus tujuh puluh derajat. Tiga pilihan lain adalah gambar yang sudah muncul di deret, sehingga dapat langsung dicoret.",
    },
    {
      soal:
        "Perhatikan matriks berikut. Tiap baris dan tiap kolom memuat setiap pilihan tepat satu kali.\n\n[gbr:m3:sisi=0;dalam=3|sisi=0;dalam=4|sisi=0;dalam=6|sisi=0;dalam=4|sisi=0;dalam=6|sisi=0;dalam=3|sisi=0;dalam=6|sisi=0;dalam=3|?]\n\nBangun yang tepat untuk mengisi kotak kosong adalah",
      opsi: ["[gbr:sisi=0;dalam=3]", "[gbr:sisi=0;dalam=4]", "[gbr:sisi=0;dalam=6]", "[gbr:dalam=4]", "[gbr:sisi=0;isi=arsir;dalam=4]"],
      kunci: 1,
      bahas:
        "Bangun luarnya lingkaran di kesembilan kotak, jadi ia tidak mengatur apa pun. Yang berputar adalah bangun di dalamnya. Baris ketiga sudah memuat segi enam dan segitiga, sehingga yang belum muncul tinggal segi empat. Kolom ketiga memberi jawaban yang sama. Dua pilihan terakhir bagian dalamnya benar tetapi bangun luar atau isinya ikut berubah, dan itulah pengecoh yang paling sering terambil.",
    },
    {
      soal: "Perhatikan deret berikut.\n\n[gbr:sisi=4|sisi=4;putar=18|sisi=4;putar=36|?]\n\nBangun yang tepat untuk melanjutkannya adalah",
      opsi: ["[gbr:sisi=4;putar=36]", "[gbr:sisi=4;putar=72]", "[gbr:sisi=4;putar=54]", "[gbr:sisi=4;putar=18]", "[gbr:isi=penuh;putar=54]"],
      kunci: 2,
      bahas:
        "Bangunnya tetap segi empat dan isinya tetap polos; yang berubah hanya kemiringannya, delapan belas derajat tiap langkah. Gambar keempat berarti tiga langkah dari gambar pertama, yaitu lima puluh empat derajat. Satu pilihan kemiringannya benar tetapi isinya berubah menjadi penuh, dan satu pilihan melompat ke tujuh puluh dua derajat, yaitu satu langkah terlalu jauh.",
    },
    {
      soal: "Dari kelima bangun di bawah ini, empat di antaranya berbagi satu ciri. Bangun yang tidak berbagi ciri itu adalah",
      opsi: ["[gbr:sisi=3;titik=2]", "[gbr:titik=2]", "[gbr:sisi=7]", "[gbr:sisi=5;titik=2]", "[gbr:sisi=6;titik=2]"],
      kunci: 2,
      bahas:
        "Jumlah sisinya tiga, empat, tujuh, lima, dan enam: berbeda-beda, jadi sifat itu tidak memisahkan satu bangun pun dan bukan jawabannya. Pindah ke isi bangunnya. Empat bangun memuat dua titik, satu bangun kosong. Berhenti di situ, jangan teruskan memeriksa sifat lain.",
    },
  ],
};
