# Kementerian Koperasi 2026 (Pengumuman 12/Pum/SM.KOP/2026)

- Total resmi: 986 (bagian B, Tabel 1, dan baris JUMLAH TOTAL Lampiran I). Rinciannya: Umum 936, Lulusan Terbaik 10, Disabilitas 20, Putra/Putri Papua 20.
- Total CSV: 986 (49 baris, 33 jabatan). Rincian per jenis dan total per jabatan sama persis dengan Tabel 1.

## Cara ekstraksi
- Lampiran I punya 239 baris per unit kerja, jadi diringkas jadi satu baris per jabatan × jenis. `lokasi` berisi nama unit kalau muat, selain itu "N unit kerja Kementerian Koperasi, Jakarta (lihat Lampiran I)". Semua unit ada di kantor pusat.
- Teks dibaca dari koordinat PDF (bukan teks Drive yang urutannya acak). Sel yang terpotong ke halaman berikutnya digabung ke baris sebelumnya.
- "Lulusan Terbaik" ditulis sebagai `Cumlaude`.

## Hal yang perlu dicek
- `pendidikan` adalah gabungan prodi dari semua unit. Beberapa unit memakai daftar yang berbeda (misalnya Pengolah Data dan Informasi punya dua set prodi D-III, dan di Bagian Umum dan Keuangan Sekretariat Deputi Kelembagaan ada dua sub-baris dengan prodi berbeda dalam satu unit). Jadi satu unit tertentu bisa saja hanya menerima sebagian prodi dari daftar.
- Nama jabatan mengikuti Tabel 1 bila Lampiran I memotongnya ("PENATA KEPROTOKOLA N" ditulis Penata Keprotokolan; "Penerjemah" ditulis Penerjemah Bahasa Inggris Ahli Pertama). Jabatan Pelaksana (Penata Keprotokolan, Penelaah Teknis Kebijakan, Pengolah Data dan Informasi) ditulis tanpa akhiran "Pelaksana", seperti contoh MA.
- `jenjang`: campuran S-1 dan D-IV ditulis "S-1/D-IV". Dokter memakai "Profesi/S-1" karena prodinya "Profesi Dokter; Pendidikan Dokter". Apoteker dan Dokter Gigi memakai "Profesi".
- Prodi ditulis apa adanya dari dokumen, termasuk "S-1 Administrasi" (Analis Anggaran) dan daftar panjang Pranata Humas Ahli Pertama (30 prodi, termasuk teknik sipil/mesin/pertanian). Daftar ini sudah dicek ulang lewat koordinat.
- `tes_tambahan` = "-": SKB seluruhnya CAT. Dokumen juga menyebut bonus 10% nilai SKB bagi peserta seleksi SDM KDKMP/KNMP dengan TPK ≥ 120. Ini tidak dimasukkan ke CSV.
- `syarat`: IPK min 2,75 dan usia 18-35 berlaku umum. Untuk Disabilitas ditambahkan bahwa disabilitas netra, rungu, wicara, mental, intelektual, dan ganda dikecualikan (sesuai bagian D). STR ditambahkan untuk dokter, dokter gigi, apoteker, dan terapis gigi. Dokumen hanya menyebut "sertifikasi keahlian ... untuk jabatan yang mempersyaratkan", jadi STR ini hasil penafsiran.
