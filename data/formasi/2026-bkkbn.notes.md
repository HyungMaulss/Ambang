# BKKBN 2026: catatan konversi

Instansi: Kementerian Kependudukan dan Pembangunan Keluarga/Badan Kependudukan dan Keluarga Berencana Nasional (Kemendukbangga/BKKBN). Ketiga file berasal dari instansi ini, bukan Kementerian Imigrasi dan Pemasyarakatan. Naskah pengumumannya sama, Nomor 7608/KP.02.02/B4/2026.

Sumber (folder Drive `15-2re6LTyPW8zK66i5WAYCc0ODKVo4Ob`):
- `16vghfpMNV28EVDYqUoXYeTKtnNchx04m`: pengumuman (syarat, jadwal, total)
- `1v5o5ofdBn6IKtWKwJy-zWHlFjxkWZmxV`: Lampiran I, berisi formasi jabatan dan kualifikasi pendidikan per lokasi (28 halaman)
- `1dAtZnDYgfrlaJWmmw-PpoEnRevzA-LFN`: Lampiran II, berisi rincian formasi per lokasi × jabatan × jenis kebutuhan (4 halaman, 135 baris + baris Total)

## Total
- Total resmi: **1.049** (938 PKB/PLKB + 111 non-PKB/PLKB). Baris Total di Lampiran II: Umum 966, Disabilitas 21, Cum Laude 52, Putra/Putri Papua 10.
- Total CSV: **1.049** dalam 25 baris, dengan rincian per jenis yang sama: Umum 966, Disabilitas 21, Cumlaude 52, Putra/Putri Papua 10.
  - Penyuluh KB Ahli Pertama 438 + PLKB Terampil 500 = 938, sesuai dengan pengumuman.
- Setiap baris di Lampiran II sudah dicek: Umum + Disabilitas + Cum Laude + Papua = Total.

## Cara konversi
- Ada 135 baris lokasi × jabatan (lebih dari 60), jadi kuota digabung per jabatan × jenis formasi. Lokasi berasal dari Pusat, Perwakilan BKKBN di 28 provinsi, dan 6 UPT Balai Pendidikan dan Pelatihan KKB (Widyaiswara).
  - `lokasi` mencantumkan provinsi, dengan jumlah kuota dalam kurung bila lebih dari 1.
  - Jika daftar lokasi melebihi 300 karakter, `lokasi` diringkas menjadi "Perwakilan BKKBN di N provinsi (lihat Lampiran II)".
- Lokasi setiap baris ditentukan dari posisi label lokasi di PDF, karena sel lokasi digabung dan teksnya berada di tengah sel. Pengecekannya: di setiap lokasi, urutan jabatan alfabetis, dan jumlah per jenis sama dengan baris Total.
- `pendidikan` adalah gabungan prodi dari Lampiran I untuk semua lokasi jabatan itu. Daftar prodi per jabatan praktis sama di semua lokasi.
  - Teks asli berhuruf kapital, lalu diubah ke Title Case. Singkatan PAUD, MIPA, dan ASN tetap kapital.
- `jenjang` = "S-1/D-IV" bila daftar prodi memuat S-1 dan D-IV sekaligus. Selain itu S-1, S-2 (Widyaiswara), atau D-III (jabatan Terampil).
- `syarat` mengikuti pengumuman:
  - Semua jenis: IPK min 3,00 dan TOEFL ITP/prediction 450 atau IELTS 5.0
  - Cum Laude: IPK min 3,51, PT dan prodi A/Unggul
  - Putra/Putri Papua: IPK min 2,75, tanpa syarat TOEFL
  - Disabilitas: surat keterangan dokter dan video aktivitas
  - Tidak ada syarat khusus per jabatan.
- `tes_tambahan` = "-", karena SKB memakai CAT (bobot 60%) dan tidak ada tes non-CAT.

## Yang kurang pasti
- Di Lampiran I halaman 25, sel prodi PLKB Terampil dan Pranata Komputer Terampil (Sumatera Utara) menempel tanpa jarak. Keduanya dipisah secara manual: 8 prodi D-III TI untuk Pranata Komputer Terampil, sama dengan 5 lokasi lainnya.
- Di 3 dari 23 lokasi, Penata Kelola Pemerintahan tertulis "ILMU PEMERINTAH" (terpotong). Ini disamakan menjadi "Ilmu Pemerintahan".
- Prodi yang tampak janggal tetap ditulis apa adanya, mis. "S-1 Kedokteran" di tengah daftar D-IV Penyuluh KB, "S-1 Administrasi Publisistik/Jurnalistik", dan "S-1 Institut Ilmu Pemerintahan".
- Lampiran tidak memuat syarat per jabatan, jadi `syarat` hanya berisi syarat umum per jenis formasi dari pengumuman.

## Gaji
- Pengumuman angka A.2 menyebut "rentang penghasilan masing-masing jabatan" tercantum dalam lampiran. Lampiran I (formasi dan kualifikasi) dan Lampiran II (rincian per lokasi) di folder Drive tidak memuat angka penghasilan atau deskripsi pekerjaan. Lampiran yang memuatnya tidak ada di folder, jadi `gaji_min`/`gaji_max` dikosongkan.
