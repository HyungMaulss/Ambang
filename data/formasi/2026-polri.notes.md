# POLRI 2026 (Peng/33/XI/KEP/2026, 27 November 2026)

- Total resmi (rekap dan baris TOTAL Lampiran "A"): 750 = Cumlaude 9, Putra/Putri Papua 4, Disabilitas 15, Umum 722.
- Total CSV: 750 (54 baris, 40 jabatan). Rincian per jenis sama persis dengan dokumen.

## Cara ekstraksi
- Lampiran "A" punya 605 baris per unit penempatan (Polda/Mabes), jadi diringkas jadi satu baris per jabatan × jenis formasi. `lokasi` berisi daftar unit bila muat (<280 karakter), selain itu "N unit penempatan ... (lihat Lampiran A)".
- `pendidikan` = gabungan semua prodi dari seluruh unit untuk jabatan itu (tiap unit kadang memakai daftar prodi yang sedikit berbeda). Jadi satu unit tertentu bisa saja hanya menerima sebagian prodi dari daftar.
- Halaman 1–11 PDF (pengumuman dan Lampiran A hal. 1) serta halaman 124 (Lampiran A hal. 114) berupa gambar pindaian; baris 1–5 dan 603–605 disalin manual dari gambar halaman. Baris 6–602 dibaca dari lapisan teks PDF.

## Hal yang perlu dicek
- `jenjang`: jabatan dengan campuran S-1 dan D-IV diisi "S-1/D-IV"; prodi profesi (Profesi Dokter, Apoteker, Ners, Psikologi Klinis) diisi "Profesi"; Penata Anestesi = "Profesi/S-1/D-IV". Ikut konvensi file kejagung/kemlu, tapi filter jenjang di app (eq) tidak akan menemukan nilai gabungan ini.
- Ejaan prodi dibiarkan seperti dokumen, termasuk salah ketik "S-1 Manajamen" dan duplikat semacam "S-1 Statistik"/"S-1 Statistika".
- Batas usia: dokumen menyebut 35 tahun "atau 40 tahun sesuai ketentuan pada formasi jabatan tertentu" tanpa menyebut jabatannya; ditulis apa adanya di `syarat`.
- `tes_tambahan` sama untuk semua jabatan: Rikkes, PMK, tes psikologi Polri (SKB CAT 70% + psikologi 30%).
- STR ditambahkan pada jabatan tenaga kesehatan (perawat, dokter, dokter gigi, apoteker, bidan, nutrisionis, fisioterapis, pranata lab kesehatan, penata anestesi, psikolog klinis, fisikawan medis, teknisi elektromedis) berdasarkan syarat umum "kebutuhan/formasi tenaga kesehatan harus memiliki STR".
