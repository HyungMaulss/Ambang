# Kementan 2026 (Pengumuman B-3728/KP.110/A2/11/2026)

- Sumber tabel: https://casn.pertanian.go.id/2026/formasi (43 halaman `?page=1..43`, data JSON Inertia di tiap halaman, diambil 30-11-2026).
- Total resmi di situs: 1.013 baris penempatan, kuota 2.364 (Umum 2.274; Cumlaude 31; Disabilitas 48; Putra/Putri Papua 11), 73 jabatan, 169 unit.
- Total CSV: 103 baris, kebutuhan 2.364 (cocok).

PDF pengumuman tidak memuat tabel formasi; Bagian II merujuk ke laman di atas.

Cara konversi: satu baris per jabatan × jenis formasi, penempatan digabung (lokasi = jumlah unit + eselon I, atau nama unit bila ≤3 unit). Pendidikan = gabungan semua prodi dari seluruh penempatan jabatan itu.

Keraguan:
- Kualifikasi pendidikan berbeda antar-unit untuk jabatan yang sama (mis. Penelaah Teknis Kebijakan punya 55 variasi). Kolom pendidikan berisi gabungan semuanya, jadi tidak semua prodi berlaku di setiap unit. Cek per unit di situs.
- Analis Kebijakan Ahli Pertama dipisah jadi dua baris (S-1/D-IV dan S-2) karena sebagian unit hanya menerima S-2.
- Nama prodi disalin apa adanya, termasuk salah ketik dari situs (mis. "S-1 Manajamen", "D-III Adminis Bisnis/Manajemen Perkantoran").
- Kolom `lokasi` dan `sscasn` di situs kosong untuk semua baris; lokasi diambil dari nama unit.
- syarat = syarat umum dari PDF (IPK min 3,00, S-2 3,25; rata-rata ijazah SLTA 7,50; STR nakes; Sertifikat Pendidik guru; Cumlaude: PT/prodi akreditasi A/Unggul), sama untuk semua baris.
- tes_tambahan "Belum diumumkan": jadwal menyebut SKB non-CAT tetapi jenis tesnya tidak dijelaskan.
