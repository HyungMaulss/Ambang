import type { SubMateri } from "./types.ts";

export const SKB_KEBIJAKAN: SubMateri = {
  id: "SKB-KEBIJAKAN",
  bank: "SKB-ASN",
  slug: "kebijakan-publik-dan-perencanaan",
  judul: "Kebijakan publik dan perencanaan pembangunan",
  ringkas: "Daur kebijakan, jenjang dokumen perencanaan dari RPJPN sampai Renja, serta cara kinerja instansi diukur.",
  menit: 13,
  bagian: [
    {
      judul: "Daur kebijakan publik",
      isi: [
        "Kebijakan tidak berhenti pada saat ditetapkan. Soal SKB sering menanyakan tahap mana yang sedang berlangsung dalam sebuah kasus.",
      ],
      poin: [
        "Penyusunan agenda: masalah masuk ke perhatian pembuat kebijakan.",
        "Perumusan: menyiapkan pilihan tindakan beserta akibatnya.",
        "Penetapan: pilihan dijadikan keputusan resmi.",
        "Pelaksanaan: kebijakan dijalankan oleh instansi yang berwenang.",
        "Evaluasi: menilai apakah sasarannya tercapai dan apa yang perlu diperbaiki.",
      ],
    },
    {
      judul: "Jenjang dokumen perencanaan",
      isi: [
        "Dokumen perencanaan tersusun berjenjang dari yang paling panjang jangkauannya ke yang paling rinci. Hubungannya perlu dihafal berurutan.",
      ],
      poin: [
        "RPJPN: rencana pembangunan jangka panjang nasional, dua puluh tahun, ditetapkan dengan undang-undang.",
        "RPJMN: rencana pembangunan jangka menengah nasional, lima tahun, ditetapkan dengan peraturan presiden dan memuat penjabaran visi misi presiden terpilih.",
        "RKP: rencana kerja pemerintah, satu tahun, menjadi dasar penyusunan anggaran.",
        "Renstra: rencana strategis kementerian atau lembaga, lima tahun, berpedoman pada RPJMN.",
        "Renja: rencana kerja kementerian atau lembaga, satu tahun, berpedoman pada Renstra dan RKP.",
        "Di daerah urutannya sejajar: RPJPD, RPJMD, RKPD, serta Renstra dan Renja perangkat daerah.",
      ],
    },
    {
      judul: "Musrenbang",
      isi: [
        "Musyawarah perencanaan pembangunan adalah forum menyusun rencana secara berjenjang, dari desa, kecamatan, kabupaten atau kota, provinsi, sampai nasional.",
        "Fungsinya memastikan rencana tidak hanya disusun dari atas. Usulan yang masuk lewat musrenbang berpadu dengan perencanaan teknokratik yang disusun perangkat daerah.",
      ],
    },
    {
      judul: "Mengukur kinerja instansi",
      isi: [],
      poin: [
        "Perjanjian kinerja: kesepakatan tertulis antara pejabat dan atasannya tentang sasaran yang akan dicapai pada satu tahun.",
        "Indikator kinerja utama: ukuran keberhasilan yang mencerminkan tugas pokok instansi.",
        "Laporan kinerja disusun pada akhir tahun dan membandingkan capaian dengan perjanjian kinerja.",
        "Sistem akuntabilitas kinerja instansi pemerintah dievaluasi berkala dan menghasilkan nilai bagi tiap instansi.",
        "Perbedaan keluaran dan hasil sering diuji: keluaran adalah barang atau jasa yang dihasilkan, sedangkan hasil adalah perubahan yang dirasakan penerima manfaat.",
      ],
    },
    {
      judul: "Pendekatan perencanaan",
      isi: [],
      poin: [
        "Politik: rencana berasal dari janji dan program kepala pemerintahan terpilih.",
        "Teknokratik: rencana disusun dengan metode dan kerangka ilmiah oleh lembaga yang berwenang.",
        "Partisipatif: rencana melibatkan pemangku kepentingan, antara lain lewat musrenbang.",
        "Atas bawah dan bawah atas: rencana diselaraskan antara tingkat pusat dan daerah.",
      ],
    },
  ],
  contoh: [
    {
      soal: "Dokumen perencanaan nasional berjangka lima tahun yang memuat penjabaran visi dan misi presiden terpilih adalah",
      opsi: ["RPJPN", "RPJMN", "RKP", "Renstra", "Renja"],
      kunci: 1,
      bahas: "RPJPN berjangka dua puluh tahun, RKP satu tahun, sedangkan Renstra dan Renja berlaku untuk kementerian atau lembaga.",
    },
    {
      soal: "Rencana kerja kementerian berpedoman pada",
      opsi: ["RPJPN dan RPJMD", "Renstra dan RKP", "RPJMN saja", "Perjanjian kinerja", "Laporan kinerja tahun sebelumnya"],
      kunci: 1,
      bahas: "Renja menjabarkan Renstra lima tahunan dan diselaraskan dengan RKP tahunan.",
    },
    {
      soal: "Jumlah pelatihan yang diselenggarakan sebuah instansi merupakan contoh",
      opsi: ["Hasil", "Keluaran", "Dampak", "Masukan", "Manfaat"],
      kunci: 1,
      bahas: "Keluaran adalah apa yang dihasilkan, sedangkan hasil adalah perubahan pada penerima manfaat, misalnya meningkatnya kemampuan peserta.",
    },
    {
      soal: "Kesepakatan tertulis antara pejabat dan atasannya tentang sasaran kinerja satu tahun disebut",
      opsi: ["Renstra", "Perjanjian kinerja", "Laporan kinerja", "Indikator kinerja utama", "Rencana aksi"],
      kunci: 1,
      bahas: "Perjanjian kinerja menjadi dasar penilaian pada laporan kinerja akhir tahun.",
    },
  ],
  rujukan: ["Undang-undang tentang Sistem Perencanaan Pembangunan Nasional dan peraturan tentang akuntabilitas kinerja instansi pemerintah"],
};
