import { TKP_KARAKTER } from "./tambahan-2.ts";
import { TKP_NETRALITAS, TKP_TEKANAN } from "./tambahan-4.ts";
import { TKP_INISIATIF, TKP_WAKTU } from "./tambahan-9.ts";
import { TKP_KEPUTUSAN, TKP_KOMUNIKASI } from "./tambahan-11.ts";
import { TKP_PIMPIN } from "./tambahan-5.ts";
import { TKP_DIGITAL, TKP_PROVOKASI, TKP_RENTAN, TKP_TOLERANSI } from "./tambahan-13.ts";
import { TKP_KELUHAN } from "./tambahan-14.ts";
import { TKP_DATA, TKP_EMPATI, TKP_KEBANGSAAN } from "./tambahan-16.ts";
import type { Bagian, Modul } from "./types.ts";

// Bagian pembuka yang sama untuk setiap sub-materi TKP: cara penilaian berbobot.
const CARA: Bagian = {
  judul: "Cara penilaian TKP",
  isi: [
    "Tidak ada jawaban salah di TKP. Setiap opsi bernilai 1 sampai 5, dan nilai 5 diberikan pada sikap yang paling sesuai dengan karakter ASN yang diharapkan: proaktif, sesuai aturan, mengutamakan kepentingan publik, dan menyelesaikan masalah tanpa melempar tanggung jawab.",
  ],
  poin: [
    "Nilai rendah biasanya: menghindar, menunda, menyalahkan orang lain, atau melanggar aturan.",
    "Nilai tinggi biasanya: bertindak langsung sesuai kewenangan, solutif, dan tetap menjaga hubungan baik.",
  ],
};

export const TKP: Modul = {
  id: "TKP",
  slug: "tkp",
  judul: "Tes Karakteristik Pribadi",
  ringkas: "Pelayanan publik, jejaring kerja, sosial budaya, TIK, profesionalisme, dan anti radikalisme. 45 soal berbobot 1–5, ambang 166.",
  subs: [
    {
      id: "TKP-PEL",
      slug: "pelayanan-publik",
      judul: "Pelayanan publik",
      ringkas: "Sikap melayani yang ramah, cepat, tepat, dan adil sesuai standar pelayanan.",
      menit: 8,
      bagian: [
        CARA,
        {
          judul: "Ciri pelayanan yang diharapkan",
          isi: ["UU No. 25 Tahun 2009 menuntut pelayanan publik yang berkepastian hukum, adil, tidak diskriminatif, cepat, terjangkau, dan akuntabel."],
          poin: [
            "Melayani semua warga tanpa membedakan status sosial atau kedekatan pribadi.",
            "Tetap ramah walau warga marah, lalu mencari akar masalahnya.",
            "Memberi informasi prosedur yang jelas, bukan sekadar menolak.",
            "Mendahulukan kelompok rentan (lansia, disabilitas, ibu hamil) sesuai aturan.",
          ],
        },
      ],
      contoh: [
        {
          soal: "Seorang warga marah karena berkasnya ditolak, padahal ia tidak membawa dokumen yang disyaratkan. Sikap Anda …",
          opsi: [
            "Meminta satpam mengeluarkannya",
            "Diam saja sampai ia tenang sendiri",
            "Menerima berkasnya agar ia tidak marah",
            "Menenangkannya, menjelaskan syarat yang kurang, dan memberi daftar tertulis agar ia bisa melengkapinya",
            "Menyuruhnya bertanya ke loket lain",
          ],
          bobot: [1, 2, 4, 5, 3],
          bahas: "Nilai tertinggi: tetap melayani dengan tenang, sesuai aturan, dan memberi solusi konkret. Menerima berkas yang tidak lengkap melanggar prosedur.",
        },
      ],
      rujukan: ["UU No. 25 Tahun 2009 tentang Pelayanan Publik", "Kisi-kisi SKD CPNS: karakteristik pribadi (pelayanan publik)"],
    },
    {
      id: "TKP-JEJ",
      slug: "jejaring-kerja",
      judul: "Jejaring kerja",
      ringkas: "Membangun dan memanfaatkan relasi kerja secara positif untuk mencapai tujuan organisasi.",
      menit: 7,
      bagian: [
        CARA,
        {
          judul: "Indikator jejaring kerja",
          isi: ["Jejaring kerja adalah kemampuan membangun hubungan dan bekerja sama dengan orang atau unit lain demi tujuan bersama."],
          poin: [
            "Aktif berkenalan dan menjalin komunikasi lintas unit.",
            "Berbagi informasi dan sumber daya yang bermanfaat.",
            "Memelihara hubungan baik walau tidak sedang membutuhkan.",
            "Memanfaatkan relasi secara etis, bukan untuk kepentingan pribadi.",
          ],
        },
      ],
      contoh: [
        {
          soal: "Anda dipindahkan ke unit baru dan belum mengenal siapa pun. Yang Anda lakukan …",
          opsi: [
            "Menunggu rekan kerja menyapa lebih dulu",
            "Fokus bekerja tanpa perlu mengenal orang lain",
            "Memperkenalkan diri, mempelajari peran tiap rekan, dan menawarkan bantuan bila diperlukan",
            "Hanya berkenalan dengan atasan",
            "Mencari rekan dari daerah asal yang sama",
          ],
          bobot: [2, 1, 5, 3, 4],
          bahas: "Sikap proaktif membangun relasi dengan semua rekan bernilai tertinggi. Memilih rekan berdasarkan daerah asal bersifat eksklusif.",
        },
      ],
      rujukan: ["Kisi-kisi SKD CPNS: karakteristik pribadi (jejaring kerja)"],
    },
    {
      id: "TKP-SOS",
      slug: "sosial-budaya",
      judul: "Sosial budaya",
      ringkas: "Beradaptasi dan bekerja sama dengan orang dari latar belakang yang beragam.",
      menit: 7,
      bagian: [
        CARA,
        {
          judul: "Indikator sosial budaya",
          isi: ["Aspek ini menilai kemampuan menyesuaikan diri dan menghargai keberagaman suku, agama, budaya, dan pandangan."],
          poin: [
            "Menghormati kebiasaan dan keyakinan orang lain.",
            "Cepat beradaptasi di lingkungan baru tanpa kehilangan prinsip.",
            "Menjadi penengah ketika terjadi gesekan antarkelompok.",
            "Tidak memaksakan kebiasaan sendiri kepada orang lain.",
          ],
        },
      ],
      contoh: [
        {
          soal: "Anda ditugaskan di daerah dengan bahasa dan adat yang berbeda. Sikap Anda …",
          opsi: [
            "Meminta pindah tugas",
            "Mempelajari adat dan bahasa setempat sambil tetap menjalankan tugas dengan baik",
            "Hanya bergaul dengan sesama pendatang",
            "Mengikuti adat setempat hanya bila diminta",
            "Menjelaskan bahwa adat daerah asal Anda lebih baik",
          ],
          bobot: [2, 5, 3, 4, 1],
          bahas: "Adaptif dan menghargai budaya lain sambil tetap profesional bernilai tertinggi.",
        },
      ],
      rujukan: ["Kisi-kisi SKD CPNS: karakteristik pribadi (sosial budaya)"],
    },
    {
      id: "TKP-TIK",
      slug: "teknologi-informasi",
      judul: "Teknologi informasi dan komunikasi",
      ringkas: "Memanfaatkan TIK untuk kerja yang efisien, mau belajar teknologi baru, dan menjaga keamanan data.",
      menit: 7,
      bagian: [
        CARA,
        {
          judul: "Indikator TIK",
          isi: ["Aspek ini menilai kesediaan memanfaatkan teknologi untuk meningkatkan kinerja dan pelayanan."],
          poin: [
            "Antusias mempelajari aplikasi kerja baru, bukan menolaknya.",
            "Memakai TIK untuk mempercepat dan merapikan pekerjaan.",
            "Menjaga kata sandi dan data pribadi warga; tidak membagikan data tanpa hak.",
            "Memeriksa kebenaran informasi sebelum menyebarkannya.",
          ],
        },
      ],
      contoh: [
        {
          soal: "Kantor Anda mulai memakai aplikasi persuratan elektronik, tetapi Anda belum terbiasa. Sikap Anda …",
          opsi: [
            "Tetap memakai cara manual karena lebih cepat bagi Anda",
            "Meminta rekan mengerjakannya untuk Anda",
            "Mempelajari panduannya dan bertanya kepada admin sampai bisa memakainya",
            "Menunggu pelatihan resmi diadakan",
            "Memakai aplikasi hanya bila diawasi atasan",
          ],
          bobot: [1, 2, 5, 4, 3],
          bahas: "Belajar mandiri secara proaktif bernilai tertinggi. Menunggu pelatihan masih wajar tetapi kurang inisiatif.",
        },
      ],
      rujukan: ["Kisi-kisi SKD CPNS: karakteristik pribadi (teknologi informasi dan komunikasi)", "UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi"],
    },
    {
      id: "TKP-PRO",
      slug: "profesionalisme",
      judul: "Profesionalisme",
      ringkas: "Menyelesaikan tugas sesuai standar, tepat waktu, dan terus mengembangkan kompetensi.",
      menit: 7,
      bagian: [
        CARA,
        {
          judul: "Indikator profesionalisme",
          isi: ["Profesional berarti bekerja sesuai keahlian, standar, dan tanggung jawab, termasuk saat tekanan tinggi."],
          poin: [
            "Menyelesaikan tugas tepat waktu dengan kualitas sesuai standar.",
            "Memisahkan urusan pribadi dari urusan dinas.",
            "Mengakui kesalahan dan memperbaikinya.",
            "Terus belajar untuk meningkatkan kompetensi.",
          ],
        },
      ],
      contoh: [
        {
          soal: "Tenggat laporan tinggal satu hari, sementara Anda menemukan kesalahan data di bagian yang sudah Anda kirim ke atasan. Anda …",
          opsi: [
            "Membiarkannya karena atasan belum menyadari",
            "Segera memberi tahu atasan, memperbaiki datanya, dan mengirim versi yang benar sebelum tenggat",
            "Menyalahkan rekan yang memberi data",
            "Meminta perpanjangan waktu tanpa menjelaskan alasannya",
            "Memperbaikinya diam-diam setelah tenggat lewat",
          ],
          bobot: [1, 5, 2, 3, 4],
          bahas: "Jujur mengakui dan langsung memperbaiki bernilai tertinggi. Menyalahkan orang lain dan menutupi kesalahan bernilai terendah.",
        },
      ],
      rujukan: ["Kisi-kisi SKD CPNS: karakteristik pribadi (profesionalisme)"],
    },
    {
      id: "TKP-RAD",
      slug: "anti-radikalisme",
      judul: "Anti radikalisme",
      ringkas: "Mengenali paham radikal yang merusak persatuan dan menyikapinya dengan tepat.",
      menit: 8,
      bagian: [
        CARA,
        {
          judul: "Mengenali radikalisme",
          isi: ["Radikalisme yang dimaksud adalah paham yang ingin mengubah sistem sosial dan politik secara drastis dengan cara kekerasan atau menolak dasar negara."],
          poin: [
            "Intoleran: tidak mau menerima perbedaan.",
            "Fanatik: merasa paling benar dan menganggap pihak lain salah.",
            "Eksklusif: menutup diri dari masyarakat umum.",
            "Revolusioner: membenarkan kekerasan untuk mencapai tujuan.",
          ],
        },
        {
          judul: "Sikap yang diharapkan",
          isi: [
            "Setia pada Pancasila dan NKRI, menghargai keberagaman, menolak ajakan dan konten intoleran, serta melaporkan aktivitas yang mengarah pada kekerasan kepada pihak berwenang. Dalam keseharian, sikap ini juga berarti tidak ikut menyebarkan konten provokatif.",
          ],
        },
      ],
      contoh: [
        {
          soal: "Di grup percakapan kantor, seorang rekan membagikan ajakan bergabung dengan kelompok yang menolak Pancasila. Anda …",
          opsi: [
            "Mengabaikannya karena bukan urusan Anda",
            "Keluar dari grup",
            "Ikut membagikan agar orang lain tahu",
            "Mengingatkan rekan tersebut, tidak menyebarkannya, dan melaporkannya kepada atasan atau pihak berwenang",
            "Membalas dengan kata-kata kasar",
          ],
          bobot: [3, 4, 1, 5, 2],
          bahas: "Menolak, menghentikan penyebaran, dan melaporkan sesuai jalur bernilai tertinggi. Mengabaikan atau keluar grup tidak menyelesaikan masalah.",
        },
      ],
      rujukan: ["Kisi-kisi SKD CPNS: karakteristik pribadi (anti radikalisme)", "UUD NRI Tahun 1945"],
    },
    TKP_KOMUNIKASI,
    TKP_KEPUTUSAN,
    TKP_WAKTU,
    TKP_INISIATIF,
    TKP_PIMPIN,
    TKP_TEKANAN,
    TKP_NETRALITAS,
    TKP_KARAKTER,
    TKP_RENTAN,
    TKP_KELUHAN,
    TKP_TOLERANSI,
    TKP_EMPATI,
    TKP_DIGITAL,
    TKP_DATA,
    TKP_PROVOKASI,
    TKP_KEBANGSAAN,
  ],
};
