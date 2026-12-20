import type { SubMateri } from "./types.ts";

export const TKP_WAKTU: SubMateri = {
  id: "TKP-WAKTU",
  bank: "TKP-PRO",
  slug: "mengelola-waktu-dan-prioritas",
  judul: "Mengelola waktu dan prioritas",
  ringkas: "Membedakan mendesak dari penting, menyusun urutan kerja, dan menjawab soal ketika semuanya terasa genting.",
  menit: 11,
  bagian: [
    {
      judul: "Mendesak tidak sama dengan penting",
      isi: [
        "Mendesak berarti batas waktunya dekat. Penting berarti akibatnya besar bila tidak dikerjakan. Pekerjaan yang mendesak sering terasa lebih menuntut, padahal belum tentu lebih penting, dan di situlah waktu banyak terbuang.",
        "Pada soal TKP, pilihan bernilai tinggi biasanya mengerjakan yang mendesak sekaligus penting lebih dahulu, lalu menjadwalkan yang penting tetapi belum mendesak agar tidak menumpuk nanti.",
      ],
    },
    {
      judul: "Empat kelompok pekerjaan",
      isi: [],
      poin: [
        "Mendesak dan penting: kerjakan sekarang, misalnya laporan yang jatuh tempo hari ini.",
        "Penting tetapi belum mendesak: jadwalkan, misalnya menyiapkan bahan rapat pekan depan. Kelompok inilah yang paling sering terlantar sampai berubah menjadi genting.",
        "Mendesak tetapi tidak penting: delegasikan atau selesaikan cepat, misalnya permintaan data yang sudah ada berkasnya.",
        "Tidak mendesak dan tidak penting: tunda atau tinggalkan.",
      ],
    },
    {
      judul: "Ketika dua pekerjaan jatuh tempo bersamaan",
      isi: [
        "Pola yang dinilai baik bukan memilih diam-diam salah satu, melainkan menyampaikan keadaan kepada yang memberi tugas dan meminta urutan prioritasnya. Orang yang memberi tugas sering tidak tahu beban Anda yang lain.",
        "Mengerjakan keduanya seadanya agar sama-sama selesai justru bernilai rendah, karena merugikan dua pekerjaan sekaligus. Begitu pula menerima semuanya tanpa berkata apa-apa lalu gagal di akhir.",
      ],
    },
    {
      judul: "Kebiasaan yang membuat waktu cukup",
      isi: [],
      poin: [
        "Menuliskan pekerjaan, karena yang hanya diingat mudah terlewat.",
        "Memecah pekerjaan besar menjadi langkah kecil yang jelas selesainya.",
        "Menyelesaikan pekerjaan yang hanya butuh dua menit saat itu juga, daripada mencatatnya.",
        "Menyediakan waktu kosong untuk hal mendadak, karena hari kerja jarang berjalan persis seperti rencana.",
        "Memberi tahu lebih awal bila tenggat tidak akan tercapai, bukan pada hari terakhir.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Anda sedang menyelesaikan laporan yang jatuh tempo sore ini ketika atasan meminta data untuk rapat besok pagi. Tindakan Anda",
      opsi: [
        "Menghentikan laporan dan mengerjakan permintaan atasan lebih dahulu",
        "Menyampaikan bahwa laporan jatuh tempo sore ini, lalu menanyakan mana yang beliau dahulukan",
        "Melanjutkan laporan dan mengerjakan permintaan atasan setelah jam kerja",
        "Mengerjakan keduanya bergantian agar sama-sama selesai",
        "Meminta rekan mengerjakan permintaan atasan",
      ],
      bobot: [3, 5, 2, 1, 4],
      bahas: "Atasan belum tentu tahu ada tenggat lain hari ini, sehingga menyampaikannya memungkinkan beliau menentukan urutan dengan keterangan lengkap. Mengerjakan keduanya bergantian paling rendah karena membuat dua pekerjaan sama-sama terburu-buru.",
    },
    {
      soal: "Anda menyadari sejak pagi bahwa sebuah pekerjaan tidak akan selesai pada tenggatnya. Sikap Anda",
      opsi: [
        "Menyampaikannya kepada atasan pagi itu juga beserta perkiraan waktu selesai dan bantuan yang diperlukan",
        "Berusaha sekuat tenaga dan melapor bila benar-benar gagal di akhir",
        "Menyerahkan hasil seadanya tepat pada tenggat",
        "Menunggu atasan menanyakannya",
        "Meminta perpanjangan tenggat tanpa menjelaskan sebabnya",
      ],
      bobot: [5, 3, 2, 1, 4],
      bahas: "Kabar yang datang pagi masih menyisakan pilihan bagi atasan, sedangkan kabar di akhir hanya menyisakan kegagalan. Menunggu ditanya adalah yang terendah karena menghilangkan seluruh kesempatan memperbaiki keadaan.",
    },
  ],
  rujukan: ["Kisi-kisi aspek profesionalisme pada tes karakteristik pribadi"],
};

export const TKP_INISIATIF: SubMateri = {
  id: "TKP-INISIATIF",
  bank: "TKP-PRO",
  slug: "inisiatif-dan-kemauan-belajar",
  judul: "Inisiatif dan kemauan belajar",
  ringkas: "Batas antara inisiatif dan melangkahi wewenang, cara menanggapi hal baru, dan sikap terhadap kritik.",
  menit: 11,
  bagian: [
    {
      judul: "Inisiatif yang dinilai tinggi",
      isi: [
        "Inisiatif berarti bertindak sebelum diminta, pada hal yang memang menjadi lingkup Anda. Melihat berkas menumpuk lalu merapikannya adalah inisiatif. Mengubah prosedur unit tanpa persetujuan siapa pun bukan inisiatif, melainkan melangkahi wewenang.",
        "Pembedanya satu pertanyaan: apakah tindakan ini masih dapat saya pertanggungjawabkan sendiri. Bila jawabannya tidak, bentuk inisiatif yang tepat adalah mengusulkan, bukan melakukan.",
      ],
    },
    {
      judul: "Menghadapi sesuatu yang belum pernah dikerjakan",
      isi: ["Urutan yang hampir selalu bernilai tinggi dalam soal."],
      poin: [
        "Pelajari acuan yang sudah ada, misalnya pedoman, contoh pekerjaan terdahulu, atau catatan unit.",
        "Tanyakan kepada orang yang pernah menanganinya, dengan pertanyaan yang sudah spesifik.",
        "Mulai dari bagian yang sudah Anda pahami, jangan menunggu paham seluruhnya.",
        "Tunjukkan hasil sementara lebih awal untuk memastikan arahnya benar.",
        "Pola yang bernilai rendah: menebak-nebak, atau meminta pekerjaan itu dialihkan kepada orang lain.",
      ],
    },
    {
      judul: "Belajar bukan hanya saat ada pelatihan",
      isi: [
        "Soal sering membandingkan dua sikap: menunggu pelatihan resmi, atau mulai mempelajari sendiri sambil menunggu. Yang kedua hampir selalu bernilai lebih tinggi, karena pelatihan resmi menjadi pelengkap, bukan syarat untuk mulai.",
        "Berbagi apa yang sudah Anda kuasai juga bernilai tinggi, karena manfaatnya melampaui diri sendiri. Menyimpan keahlian agar tetap dibutuhkan adalah pola yang dinilai rendah.",
      ],
    },
    {
      judul: "Menanggapi kritik dan kesalahan",
      isi: [
        "Kritik yang disampaikan atas pekerjaan adalah keterangan, bukan serangan. Pola bernilai tinggi adalah mendengarkan, memisahkan isi kritik dari cara penyampaiannya, lalu memperbaiki.",
        "Terhadap kesalahan sendiri, menyampaikannya lebih dahulu selalu lebih baik daripada menunggu ketahuan. Memperbaiki diam-diam terlihat rapi, tetapi membuat orang lain memegang keterangan yang sudah tidak berlaku.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Anda melihat cara kerja di unit Anda dapat dipersingkat, tetapi perubahannya menyangkut unit lain. Tindakan Anda",
      opsi: [
        "Menerapkannya lebih dahulu di unit Anda agar terlihat hasilnya",
        "Menyusun usulan berisi cara baru beserta manfaatnya, lalu mengajukannya melalui atasan",
        "Membicarakannya dengan rekan unit lain secara tidak resmi",
        "Membiarkannya karena menyangkut unit lain",
        "Mencatatnya dan menunggu ada rapat yang membahas hal itu",
      ],
      bobot: [2, 5, 4, 1, 3],
      bahas: "Perubahan yang menyangkut unit lain perlu diusulkan, bukan diterapkan sendiri, karena dampaknya di luar tanggung jawab Anda. Membiarkannya bernilai terendah sebab gagasan yang berguna hilang begitu saja.",
    },
    {
      soal: "Kantor akan memakai aturan baru yang belum Anda pahami, dan pelatihannya baru diadakan bulan depan. Sikap Anda",
      opsi: [
        "Menunggu pelatihan resmi karena di sanalah penjelasannya diberikan",
        "Mulai membaca aturan barunya sendiri dan mencatat bagian yang perlu ditanyakan saat pelatihan",
        "Bekerja dengan aturan lama sampai pelatihan selesai",
        "Bertanya kepada rekan yang sudah membacanya",
        "Meminta pelatihan dimajukan",
      ],
      bobot: [3, 5, 1, 4, 2],
      bahas: "Membaca sendiri lebih dahulu membuat pelatihan jauh lebih berguna, karena Anda datang dengan pertanyaan yang sudah terarah. Tetap memakai aturan lama bernilai terendah sebab berisiko menyalahi ketentuan yang sudah berlaku.",
    },
  ],
  rujukan: ["Kisi-kisi aspek profesionalisme pada tes karakteristik pribadi"],
};

export const PSI_KRAEPELIN: SubMateri = {
  id: "PSI-KRAEPELIN",
  bank: "PSI-UMUM",
  slug: "tes-kraepelin-dan-pauli",
  judul: "Tes Kraepelin dan Pauli",
  ringkas: "Tes hitung cepat berlajur: cara mengerjakan, apa yang sebenarnya dinilai, dan kesalahan yang merusak grafik.",
  menit: 10,
  bagian: [
    {
      judul: "Bentuk tesnya",
      isi: [
        "Anda menerima lembar penuh angka yang tersusun dalam lajur-lajur panjang. Tugasnya menjumlahkan dua angka yang berdampingan secara menurun, lalu menuliskan hasilnya di antara keduanya. Bila hasilnya dua angka, tulis satuannya saja, sehingga 7 ditambah 8 ditulis 5.",
        "Setiap beberapa waktu penguji memberi aba-aba, dan Anda harus segera pindah ke lajur berikutnya meski lajur yang sedang dikerjakan belum selesai. Pada tes Pauli aba-aba itu berupa perintah menggaris.",
      ],
    },
    {
      judul: "Beda Kraepelin dan Pauli",
      isi: [],
      poin: [
        "Kraepelin dikerjakan dari bawah ke atas, dengan lembar yang lebih pendek dan waktu lebih singkat.",
        "Pauli dikerjakan dari atas ke bawah, dengan lembar jauh lebih panjang dan waktu lebih lama, sehingga ketahanan lebih terasa.",
        "Keduanya memakai cara hitung yang sama, dan yang perlu dipastikan sebelum mulai hanyalah arah pengerjaannya.",
      ],
    },
    {
      judul: "Yang sebenarnya dinilai",
      isi: [
        "Hasil tes ini dibaca sebagai grafik dari jumlah pekerjaan di tiap lajur, bukan sekadar jumlah jawaban benar. Yang dilihat adalah kecepatan, ketelitian, ketahanan terhadap pekerjaan yang membosankan, dan kestabilan dari lajur ke lajur.",
        "Grafik yang naik turun tajam dibaca sebagai suasana kerja yang mudah berubah. Grafik yang datar dan sedikit naik dibaca paling baik.",
      ],
    },
    {
      judul: "Kesalahan yang paling merugikan",
      isi: [],
      poin: [
        "Memaksakan kecepatan tertinggi di lajur pertama, sehingga lajur berikutnya anjlok dan grafiknya jatuh.",
        "Melompati soal yang terasa sulit, karena jumlah jawaban per lajur menjadi tidak dapat dibandingkan.",
        "Menulis hasil dua angka secara utuh, padahal hanya satuannya yang diminta.",
        "Terus mengerjakan lajur lama setelah aba-aba, yang membuat seluruh perhitungan grafik melesat.",
        "Memperbaiki jawaban berulang kali, karena waktunya habis sedangkan nilainya tidak bertambah banyak.",
      ],
    },
    {
      judul: "Cara berlatih",
      isi: [
        "Latih penjumlahan satu angka sampai menjadi gerak reflek, terutama pasangan yang hasilnya melewati sepuluh, karena di situlah kesalahan satuan terjadi. Berlatihlah dengan waktu yang dibatasi agar terbiasa dengan tekanannya.",
        "Sasarannya bukan secepat mungkin, melainkan kecepatan yang sanggup Anda pertahankan sampai lembar terakhir.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Pada tes Kraepelin, bila dua angka yang berdampingan adalah 7 dan 8, yang dituliskan adalah",
      opsi: ["5", "15", "1", "78", "7"],
      kunci: 0,
      bahas: "Hasil penjumlahannya 15, tetapi yang dituliskan hanya angka satuannya, yaitu 5. Menuliskan 15 secara utuh termasuk kesalahan yang paling sering terjadi di awal pengerjaan.",
    },
    {
      soal: "Hasil tes Kraepelin yang dinilai paling baik adalah grafik yang",
      opsi: [
        "Sangat tinggi di awal lalu menurun tajam",
        "Datar dengan kecenderungan sedikit naik",
        "Naik turun tajam dari lajur ke lajur",
        "Rendah di awal lalu melonjak di akhir",
        "Menurun perlahan sepanjang lembar"
      ],
      kunci: 1,
      bahas: "Grafik yang datar dan sedikit naik menunjukkan kecepatan yang stabil serta ketahanan yang terjaga. Awal yang sangat tinggi lalu anjlok justru menandakan kecepatan yang dipaksakan dan tidak dapat dipertahankan.",
    },
  ],
  rujukan: ["Pengumuman seleksi kompetensi bidang instansi yang memakai psikotes"],
};

export const PSI_GAMBAR: SubMateri = {
  id: "PSI-GAMBAR",
  bank: "PSI-UMUM",
  slug: "tes-menggambar",
  judul: "Tes menggambar",
  ringkas: "Gambar orang, pohon, dan Wartegg: yang diminta, yang sering salah, dan cara menyiapkannya.",
  menit: 10,
  bagian: [
    {
      judul: "Tiga tes yang paling sering dipakai",
      isi: [],
      poin: [
        "Gambar orang: diminta menggambar satu orang utuh, lalu menuliskan perkiraan usia, jenis kelamin, dan kegiatan yang sedang dilakukannya.",
        "Gambar pohon: diminta menggambar pohon berkayu yang bercabang dan berbuah, lalu menuliskan namanya.",
        "Wartegh atau Wartegg: delapan kotak berisi rangsang kecil berupa titik, garis, atau bentuk, yang harus dilanjutkan menjadi gambar bermakna.",
      ],
    },
    {
      judul: "Gambar orang",
      isi: [
        "Yang diminta adalah orang utuh dari kepala sampai kaki, bukan wajah saja, bukan tokoh kartun, dan bukan gambar lidi. Lengkapi bagian tubuhnya dan beri kegiatan yang jelas, misalnya sedang menyapu atau membaca.",
        "Gambar yang terlalu kecil di sudut kertas, atau yang berulang kali dihapus sampai kertasnya kotor, memberi kesan yang tidak diinginkan. Gambarlah dengan ukuran sedang di tengah kertas dan selesaikan dalam sekali jalan.",
      ],
    },
    {
      judul: "Gambar pohon",
      isi: [
        "Yang diminta pohon berkayu dan bercabang, misalnya mangga, jambu, atau rambutan. Pohon yang biasanya tidak diterima adalah kelapa, pisang, bambu, pinus, dan beringin, karena tidak memenuhi syarat berkayu dan bercabang sebagaimana dimaksud.",
        "Gambarlah bagian-bagiannya lengkap: akar atau pangkal batang, batang, cabang, ranting, daun, dan buah. Jangan lupa menuliskan nama pohonnya bila diminta, karena bagian itu sering terlewat.",
      ],
    },
    {
      judul: "Wartegg",
      isi: [
        "Setiap kotak sudah berisi rangsang kecil yang harus menjadi bagian gambar Anda, bukan ditutupi atau diabaikan. Gambarlah sesuatu yang bermakna, bukan sekadar coretan.",
        "Anda boleh mengerjakan kotak tidak berurutan, tetapi tuliskan urutan pengerjaannya bila diminta. Rangsang yang bergaris lurus dan bersudut umumnya cocok menjadi benda, sedangkan rangsang yang melengkung cocok menjadi makhluk hidup; kesesuaian ini dibaca sebagai kepekaan terhadap bentuk.",
      ],
    },
    {
      judul: "Cara menyiapkan diri",
      isi: [
        "Tidak ada gambar yang benar atau salah, tetapi ada gambar yang tidak memenuhi perintah, dan itulah yang merugikan. Berlatihlah dua sampai tiga kali agar terbiasa dengan waktunya, dan siapkan satu pohon serta satu kegiatan orang yang sudah Anda kuasai.",
        "Kemampuan menggambar tidak dinilai. Yang dinilai adalah kelengkapan, kejelasan, dan kesesuaian dengan perintah.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Pada tes gambar pohon, jenis pohon yang umumnya tidak sesuai dengan perintah adalah",
      opsi: ["Pohon mangga", "Pohon kelapa", "Pohon jambu", "Pohon rambutan", "Pohon nangka"],
      kunci: 1,
      bahas: "Yang diminta adalah pohon berkayu dan bercabang. Kelapa berbatang tunggal tanpa cabang, sehingga tidak memenuhi perintah, berbeda dengan mangga, jambu, rambutan, dan nangka.",
    },
    {
      soal: "Pada tes Wartegg, rangsang kecil yang sudah tercetak di tiap kotak sebaiknya",
      opsi: [
        "Dibiarkan dan digambar di sekitarnya",
        "Dijadikan bagian dari gambar yang Anda buat",
        "Ditutup agar gambarnya rapi",
        "Dihapus lebih dahulu",
        "Ditebalkan tanpa ditambah apa pun",
      ],
      kunci: 1,
      bahas: "Rangsang itu adalah titik mulai yang harus menyatu dengan gambar Anda. Menutupinya atau menggambar di sekitarnya tanpa memakainya dianggap tidak mengikuti perintah.",
    },
  ],
  rujukan: ["Pengumuman seleksi kompetensi bidang instansi yang memakai psikotes"],
};
