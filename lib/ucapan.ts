/** Kalimat-kalimat Ambi. Pendek, konkret, dan tidak menjanjikan kelulusan. */
export const UCAPAN = {
  umum: [
    "Satu soal lagi, yuk.",
    "Salah di sini lebih murah daripada salah di ruang ujian.",
    "Lima belas menit hari ini sudah berarti.",
    "Pelan tidak apa-apa. Yang penting besok kembali.",
    "Capek? Minum dulu, soalnya tidak ke mana-mana.",
    "Hari ini kamu sudah datang. Itu bagian yang paling susah.",
    "Kalau buntu, lewati dulu. Nanti balik lagi.",
    "Bagian yang kamu hindari biasanya yang paling perlu dilatih.",
    "Aku berdiri di sini terus, lho. Kamu juga pasti kuat.",
    "Tarik napas. Baca soalnya sekali lagi.",
    "Kemarin sulit, sekarang biasa. Begitu terus.",
    "NIP-nya memang belum ada. Usahanya sudah.",
  ],
  tryout: [
    "Kerjakan yang yakin dulu, sisanya belakangan.",
    "Di TKP semua pilihan ada nilainya. Jangan dikosongkan.",
    "Ragu? Tandai, lanjut, lalu kembali.",
    "Skor pertama itu titik awal, bukan vonis.",
    "Sekitar 54 detik per soal. Jangan terpaku di satu nomor.",
  ],
  excel: [
    "Rumus selalu diawali tanda sama dengan.",
    "Salah rumus tidak merusak apa pun. Coba saja.",
    "Tanda $ mengunci sel saat rumusnya disalin.",
    "Hasilnya #NAME? Biasanya cuma salah ketik nama fungsi.",
  ],
  benar: ["Tepat!", "Nah, itu dia.", "Benar. Lanjut!", "Mantap, kena."],
  salah: ["Hampir. Lihat pembahasannya, ya.", "Belum tepat, tapi sekarang kamu tahu jebakannya.", "Tidak apa-apa. Ini gunanya latihan."],
};

/** Memilih kalimat acak yang berbeda dari kalimat sebelumnya. */
export function pilihUcapan(daftar: string[], sebelumnya = "", acak: () => number = Math.random) {
  const sisa = daftar.filter((u) => u !== sebelumnya);
  return sisa[Math.floor(acak() * sisa.length)] ?? sebelumnya;
}
