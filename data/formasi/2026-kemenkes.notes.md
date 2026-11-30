# Kemenkes 2026 (KUALDIK): catatan konversi

Sumber: "KUALDIK Kemenkes 2026.pdf", Surat Edaran Dirjen SDM Kesehatan HK.02.02/F/4023/2026 (22 Oktober 2026) tentang Persyaratan Kualifikasi Pendidikan dan STR dalam rangka Pengadaan CASN Jabatan Fungsional Kesehatan Tahun 2026.

- Total resmi: **tidak ada**. Ini bukan tabel formasi. Dokumen ini acuan kualifikasi pendidikan dan STR untuk 30 jabatan fungsional kesehatan, berlaku bagi semua K/L dan pemda (CPNS dan PPPK). Isinya tidak memuat kuota, lokasi, maupun jenis formasi.
- Total CSV: **0** (72 baris, semua kebutuhan = 0, sesuai instruksi karena jabatan dan pendidikan tercantum jelas).

## Cara membaca
- Satu baris per jabatan × kategori (Keahlian/Keterampilan) × jenjang, karena satu kategori Keahlian bisa mencampur D-IV, S-1, S-2, S-3, dan Profesi. Nama jabatan diberi akhiran "(Keahlian)" atau "(Keterampilan)".
- **syarat** berisi status STR (kolom YA/TIDAK). Teks hasil ekstraksi tidak menunjukkan kolom mana yang dicentang, jadi posisi tanda √ diambil dari koordinat x di PDF asli (YA ≈ x 496, TIDAK ≈ x 536) dan dipetakan ke daftar prodinya.
- Kolom YA/TIDAK berganti di tengah daftar pada: Nutrisionis (D-IV/Profesi YA, S-1/S-2/S-3 tidak), Pranata Laboratorium Kesehatan (D-IV YA, S-1/S-2/S-3 tidak; Keterampilan: Analis Kesehatan dan TLM YA, Analis Farmasi dll. tidak), Promosi Kesehatan (hanya D-IV YA), Sanitarian (D-IV dan D-III YA, S-1/S-2/S-3 tidak), Epidemiolog Keterampilan (hanya D-III Pengawasan Epidemiologi YA).

## Yang perlu diketahui
- **instansi** diisi "Kementerian Kesehatan" sesuai instruksi, padahal Kemenkes di sini hanya instansi pembina. lokasi diisi keterangan bahwa ini acuan, bukan formasi. Pertimbangkan untuk tidak mengimpor file ini ke tabel formasi, atau tandai sebagai referensi.
- **jenjang "Profesi"** dipakai untuk Profesi/Ners Spesialis/Dokter Spesialis karena tidak ada padanannya di SMA/D-III/D-IV/S-1/S-2/S-3. "Akademi Kesehatan Lingkungan" dimasukkan ke D-III.
- **jenis_formasi** diisi "Umum" (tidak disebut di dokumen). **tes_tambahan** "-" karena dokumen tidak membahas SKB.
- Daftar D-III Perekam Medis menulis "Perekam Medis dan Informatika Kesehatan" dua kali (no. 10 dan 12). Duplikat dihapus, jadi jml_prodi = 16, bukan 17.
- Salah ketik: "Repraksionis Optisien" dibiarkan sesuai dokumen; yang diperbaiki: "Tekonologi" → "Teknologi", "Instusi" → "Institusi", "Imu" → "Ilmu".
- Pranata Laboratorium Kesehatan: catatan 5 dokumen mewajibkan STR bila ditempatkan di fasyankes dengan tugas pengambilan spesimen; ini ditambahkan di syarat.
