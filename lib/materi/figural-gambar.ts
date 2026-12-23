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
    {
      judul: "Searah dan berlawanan arah jarum jam",
      isi: [
        "Sebagian soal menyebut arah putarnya berlawanan dengan jarum jam. Tidak perlu belajar aturan baru untuk itu. Ubah saja menjadi searah: berlawanan sembilan puluh derajat sama dengan searah dua ratus tujuh puluh derajat, dan berlawanan dua ratus tujuh puluh derajat sama dengan searah sembilan puluh derajat. Seratus delapan puluh derajat sama saja ke mana pun arahnya.",
        "Yang membuat soal ini memakan korban bukan hitungannya, melainkan kata berlawanan yang terlewat saat membaca. Pengecohnya hampir selalu hasil putar searah dengan sudut yang sama, jadi pilihan itu akan terasa benar bagi siapa pun yang membaca sekilas.",
      ],
      poin: [
        "Berlawanan sembilan puluh derajat sama dengan searah dua ratus tujuh puluh derajat.",
        "Seratus delapan puluh derajat tidak punya arah: hasilnya sama untuk kedua arah.",
        "Beri tanda pada kata arahnya sebelum mulai menghitung, bukan sesudah.",
      ],
    },
    {
      judul: "Kisi yang lebih besar",
      isi: [
        "Soal dapat memakai kisi lima kali lima, dan rasanya langsung jauh lebih berat. Padahal aturannya sama persis. Yang berubah hanya satu hal: sel penanda tidak lagi berada di tepi, sehingga membandingkan bentuk secara keseluruhan benar-benar tidak mungkin lagi.",
        "Di kisi sebesar ini, menelusuri satu sel adalah satu-satunya cara yang masuk akal. Pilih sel yang paling menonjol, catat nomor baris dan kolomnya, lalu hitung ke mana ia pergi. Bila sel itu cocok, periksa satu sel lagi sebagai pemeriksaan ulang, dan hentikan di situ.",
      ],
      poin: [
        "Pada kisi lima kali lima, kolom kesatu bertukar dengan kolom kelima saat dicerminkan tegak, dan kolom ketiga tetap di tempatnya.",
        "Sel di tengah kisi ganjil tidak pernah berpindah, baik diputar maupun dicerminkan, sehingga ia tidak berguna sebagai penanda.",
        "Dua sel yang cocok sudah cukup; memeriksa kesembilan sel hanya menghabiskan waktu.",
      ],
    },
    {
      judul: "Analogi dan ketidaksamaan pada bentuk kisi",
      isi: [
        "Dua jenis soal yang sama-sama bertumpu pada satu kemampuan: membedakan bentuk yang diputar dari bentuk yang dicerminkan. Pada soal analogi, hubungan pasangan kiri adalah satu perlakuan, entah diputar entah dicerminkan, dan perlakuan itulah yang diterapkan pada bentuk ketiga. Rumuskan dulu perlakuannya dengan satu kalimat sebelum melihat pilihan, karena keempat pengecohnya adalah perlakuan lain yang semuanya terasa masuk akal.",
        "Pada soal ketidaksamaan, empat bentuk adalah satu bentuk yang diputar-putar dan satu bentuk adalah bayangan cerminnya. Jangan mencari bentuk yang terlihat paling aneh; kelimanya memang terlihat berbeda karena posisinya berbeda. Yang dicari adalah bentuk yang tidak bisa dicapai dengan memutar yang lain.",
        "Alatnya satu dan selalu sama: pilih sel yang menjorok sendirian, lalu baca urutan sel di sekitarnya searah jarum jam. Pada bentuk yang sekelompok urutan itu tetap, berapa pun bentuknya diputar. Pada bayangan cermin urutannya terbalik, dan tidak ada perputaran yang bisa mengembalikannya.",
      ],
      poin: [
        "Perputaran mempertahankan urutan sel searah jarum jam; pencerminan membalikkannya.",
        "Pada analogi, tuliskan perlakuannya sebelum melihat pilihan, bukan sesudah.",
        "Pada ketidaksamaan, bentuk yang paling aneh posisinya biasanya justru bukan jawabannya.",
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
    {
      judul: "Deret yang mengubah dua sifat sekaligus",
      isi: [
        "Deret yang sulit jarang sulit karena langkahnya aneh. Ia sulit karena ada dua aturan berjalan bersamaan, misalnya jumlah sisinya bertambah satu sementara banyak titiknya justru berkurang satu. Kesalahan yang paling sering terjadi adalah berhenti setelah satu aturan ketemu, lalu memilih pilihan yang benar pada aturan itu saja.",
        "Obatnya sederhana dan membosankan: daftar dulu sifat apa saja yang berubah dari gambar pertama ke gambar kedua, baru cari langkahnya satu per satu. Sifat yang tidak berubah sama pentingnya, karena pilihan yang mengubahnya bisa langsung dicoret.",
        "Hal yang sama berlaku pada matriks tiga kali tiga yang kotak kosongnya bukan di sudut kanan bawah. Aturannya tidak berubah, hanya tempat membacanya yang bergeser, jadi tunjuk dulu baris dan kolom kotak itu sebelum menghitung apa pun.",
      ],
      poin: [
        "Hitung dulu berapa sifat yang berubah, baru cari langkah masing-masing.",
        "Pilihan yang benar pada satu aturan tetapi salah pada aturan lain adalah pengecoh yang paling sering terambil.",
        "Sifat yang tetap sepanjang deret adalah alat coret tercepat.",
        "Pada matriks, kotak kosong di tengah tetap ditentukan oleh baris dan kolomnya sendiri, bukan oleh urutan membaca.",
      ],
    },
    {
      judul: "Matriks yang menggabungkan dua gambar",
      isi: [
        "Tidak semua matriks tiga kali tiga memakai aturan persegi Latin. Ada bentuk lain yang sama seringnya muncul: pada tiap baris, gambar ketiga adalah gabungan gambar pertama dan gambar kedua. Petak yang terisi di salah satu gambar akan terisi di gambar hasil, dan tidak ada petak yang terisi di kedua gambar sekaligus.",
        "Bedakan kedua aturan ini sebelum menghitung apa pun. Pada persegi Latin, perhatian tertuju ke baris dan kolom. Pada matriks gabungan, kolom tidak berarti apa-apa; yang berlaku hanya baris. Cara tercepat mengenalinya adalah melihat baris yang sudah lengkap: bila gambar ketiga memuat semua petak dari dua gambar sebelumnya, aturannya gabungan.",
        "Bila yang kosong justru salah satu gambar yang digabungkan, bukan gambar hasilnya, caranya dibalik. Ambil gambar hasil, lalu buang petak yang sudah terisi oleh gambar pasangannya. Sisanya adalah jawabannya.",
      ],
      poin: [
        "Pastikan aturannya pada baris yang sudah lengkap sebelum menghitung baris yang kosong.",
        "Pada matriks gabungan, kolom tidak mengatur apa pun.",
        "Bila yang ditanyakan salah satu masukan, kurangkan: gambar hasil dikurangi gambar pasangannya.",
        "Petak yang terisi di kedua gambar sekaligus tidak pernah ada, jadi pilihan yang membuat tumpukan dapat langsung dicoret.",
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
    {
      soal: "Bentuk [gbr:0111/0110/0010/0000] diputar sembilan puluh derajat berlawanan arah jarum jam. Hasilnya adalah",
      opsi: ["[gbr:0000/0011/0111/0001]", "[gbr:1000/1110/1100/0000]", "[gbr:0000/0100/0110/1110]", "[gbr:1110/0110/0100/0000]", "[gbr:0000/0010/0110/0111]"],
      kunci: 1,
      bahas:
        "Ubah dulu arahnya: berlawanan sembilan puluh derajat sama dengan searah dua ratus tujuh puluh derajat. Setelah itu hitungannya seperti biasa, yaitu baris paling atas menjadi kolom paling kiri. Satu pilihan adalah hasil putar sembilan puluh derajat searah jarum jam, dan itulah yang terambil bila kata berlawanan terlewat saat membaca.",
    },
    {
      soal: "Bayangan bentuk [gbr:11100/00100/00110/00011/00010] pada cermin dengan sumbu tegak adalah",
      opsi: ["[gbr:01000/11000/01100/00100/00111]", "[gbr:00111/00100/01100/11000/01000]", "[gbr:00001/00001/00111/11100/01000]", "[gbr:00010/00011/00110/00100/11100]", "[gbr:00010/00111/11100/10000/10000]"],
      kunci: 1,
      bahas:
        "Kisi lima kali lima hanya terasa berat; aturannya tetap sama. Sumbu tegak membalik nomor kolom, jadi kolom kesatu bertukar dengan kolom kelima dan kolom ketiga tinggal di tempatnya. Telusuri satu sel saja, misalnya ujung kiri atas yang terisi tiga sel berderet: setelah dicerminkan ia harus berada di ujung kanan atas. Jangan memakai sel tengah sebagai penanda, karena sel itu tidak pernah berpindah.",
    },
    {
      soal: "Potongan [gbr:1111/0010/0010/0000] akan disambung dengan satu potongan lain sehingga menjadi persegi penuh [gbr:1111/1111/1111/1111] tanpa ada bagian yang bertumpuk. Potongan pasangannya adalah",
      opsi: ["[gbr:1110/1110/1000/1110]", "[gbr:1111/1011/1011/0000]", "[gbr:0000/1101/1101/1111]", "[gbr:0111/0001/0111/0111]", "[gbr:0000/1011/1011/1111]"],
      kunci: 2,
      bahas:
        "Kedua potongan di sini tidak sama besar, jadi patokan membagi delapan delapan tidak berlaku dan tidak perlu dicari. Yang berlaku tetap sama: tiap petak yang terisi pada potongan pertama harus kosong pada pasangannya. Baris paling atas potongan pertama terisi penuh, sehingga baris paling atas pasangannya harus kosong seluruhnya. Hanya dua pilihan yang memenuhi syarat itu, dan satu di antaranya tersaring pada baris berikutnya.",
    },
    {
      soal: "[gbr:0011/0111/1100/0000] berpasangan dengan [gbr:1100/1110/0011/0000] seperti [gbr:1100/0110/0011/0000] berpasangan dengan",
      opsi: ["[gbr:0001/0011/0110/0100]", "[gbr:0000/1100/0110/0011]", "[gbr:0011/0110/1100/0000]", "[gbr:0010/0110/1100/1000]", "[gbr:0000/0011/0110/1100]"],
      kunci: 2,
      bahas:
        "Rumuskan hubungan pasangan kiri lebih dahulu, sebelum melihat pilihan. Bentuk kedua bukan hasil memutar bentuk pertama: arah putar selnya terbalik, dan itu hanya terjadi pada pencerminan. Sumbunya tegak, karena nomor barisnya tidak berubah. Terapkan perlakuan yang sama pada bentuk ketiga. Keempat pengecoh adalah perputaran dan pencerminan pada sumbu yang lain, yang semuanya terasa masuk akal bila hubungannya belum dirumuskan.",
    },
    {
      soal: "Empat bentuk berikut sebenarnya satu bentuk yang diputar-putar. Bentuk kelima tidak. Bentuk kelima itu adalah",
      opsi: ["[gbr:0110/0100/1110/0000]", "[gbr:0100/0111/0101/0000]", "[gbr:0110/0010/0111/0000]", "[gbr:0000/0111/0010/0110]", "[gbr:0000/1010/1110/0010]"],
      kunci: 2,
      bahas:
        "Kelimanya terlihat berbeda karena posisinya berbeda, jadi mencari yang paling aneh tidak membantu. Pilih satu sel penanda, yaitu sel yang menjorok sendirian, lalu baca urutan sel di sekitarnya searah jarum jam. Pada empat bentuk urutan itu sama meski bentuknya diputar. Pada satu bentuk urutannya terbalik, dan tidak ada perputaran yang bisa mengembalikannya: itulah bayangan cerminnya.",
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
    {
      soal: "Perhatikan deret berikut.\n\n[gbr:titik=1|sisi=5;titik=2|sisi=6;titik=3|?]\n\nBangun yang tepat untuk melanjutkannya adalah",
      opsi: ["[gbr:sisi=7;titik=3]", "[gbr:sisi=6;titik=4]", "[gbr:sisi=7;titik=4]", "[gbr:sisi=6;titik=3]", "[gbr:sisi=7;titik=1]"],
      kunci: 2,
      bahas:
        "Ada dua aturan dan keduanya harus dipakai. Jumlah sisinya bertambah satu: empat, lima, enam, lalu tujuh. Banyak titiknya juga bertambah satu: satu, dua, tiga, lalu empat. Dua pilihan benar pada satu aturan saja, dan satu pilihan sekadar mengulang gambar ketiga. Berhenti setelah satu aturan ketemu sudah cukup untuk salah.",
    },
    {
      soal:
        "Perhatikan matriks berikut. Tiap baris dan tiap kolom memuat setiap pilihan tepat satu kali.\n\n[gbr:m3:sisi=4|sisi=6|sisi=8|sisi=6|?|sisi=4|sisi=8|sisi=4|sisi=6]\n\nBangun yang tepat untuk mengisi kotak kosong adalah",
      opsi: ["[gbr:sisi=4]", "[gbr:sisi=8]", "[gbr:sisi=6]", "[gbr:sisi=8;isi=arsir]", "[gbr:sisi=8;dalam=3]"],
      kunci: 1,
      bahas:
        "Kotak kosongnya ada di tengah, jadi membaca matriks berurutan dari kiri atas tidak membantu sama sekali. Tunjuk dulu baris dan kolomnya. Baris kedua sudah memuat segi enam dan segi empat, sehingga yang belum muncul tinggal segi delapan. Kolom kedua memberi jawaban yang sama, dan itulah cara memeriksa ulang. Dua pilihan jumlah sisinya benar tetapi isi atau bagian dalamnya ikut berubah.",
    },
    {
      soal:
        "Perhatikan matriks berikut. Pada tiap baris, gambar ketiga adalah gabungan gambar pertama dan gambar kedua.\n\n[gbr:m3:1010/0101/0010/0000|0100/0010/0000/0000|1110/0111/0010/0000|0001/0010/0101/0010|0000/0001/0010/0000|0001/0011/0111/0010|0000/0100/1010/0101|0000/0000/0100/0010|?]\n\nGambar yang tepat untuk mengisi kotak kosong adalah",
      opsi: ["[gbr:0100/1110/1100/1000]", "[gbr:0000/0100/1110/0111]", "[gbr:0000/0010/0111/1110]", "[gbr:1000/0100/1110/0111]", "[gbr:0100/0100/1110/0111]"],
      kunci: 1,
      bahas:
        "Aturannya bukan persegi Latin, jadi kolomnya tidak perlu dilihat sama sekali. Periksa dulu baris pertama: gambar ketiga memuat semua petak dari dua gambar sebelumnya, tidak lebih dan tidak kurang. Baris kedua memastikan aturan itu berlaku. Setelah itu tumpuk saja dua gambar di baris ketiga. Dua pengecoh berbeda satu petak saja dari jawabannya dan dua lagi hasil putaran serta cerminannya, jadi menghitung petak demi petak adalah satu-satunya cara, bukan melihat bentuk keseluruhan.",
    },
  ],
};
