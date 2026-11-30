# Ambang

Latihan SKD & Excel sampai lewat ambang batas. Next.js 15 + Supabase + Gemini, dirancang untuk biaya Rp0 (free tier) dan < 50 pengguna.

## Jalankan

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # tes skor, parser, rumus Excel, validitas bank soal & 15 latihan Excel
```

Tanpa `.env.local`, aplikasi berjalan dalam **mode demo**: 146 soal orisinal (`data/soal-*.json`: 37 TWK, 45 TIU, 51 TKP, 13 psikotes, cukup untuk tryout penuh 110 soal), riwayat di localStorage, tanpa login dan tanpa AI. Excel Lab dan unggah "latihan sekali pakai" berfungsi penuh.

## Aktifkan Supabase + AI

1. Buat proyek di Supabase, buka **SQL Editor**, jalankan `supabase/schema.sql`, lalu `supabase/rbac.sql` (tabel master role & menu) `supabase/logs.sql` (log aktivitas), dan `supabase/progress.sql` (progres materi ikut akun; tanpa tabel ini progres tersimpan di perangkat), dan `supabase/formasi.sql` (data Cek Formasi, diisi lewat Admin → Data formasi dengan CSV).
2. Salin `.env.example` menjadi `.env.local`, lalu isi URL, anon key, service role key, dan `GEMINI_API_KEY` (dari Google AI Studio).
3. Impor kategori dan semua soal bawaan: `npm run import-soal` (file CSV/JSON lain: `npm run import-soal -- soal.csv`; formatnya ada di kepala `scripts/import-soal.mjs`).
4. Buat superadmin: `npm run create-superadmin -- email@anda.com "SandiKuat123" "Nama Anda"`. Masuk di `/masuk` (tab Kata sandi), lalu buka `/admin`: **Master akun** (buat, ubah role, atur ulang kata sandi, nonaktifkan, hapus, lihat riwayat skor), **Master role** (role dan menu yang boleh diakses), **Master menu** (menu navigasi, urutan, aktif/nonaktif), dan **Log aktivitas** (masuk/keluar, perubahan akun/role/menu, latihan, tryout, dan nilai Excel). Bila email sudah terdaftar, tambahkan `--reset-sandi` untuk sekaligus mengganti kata sandinya; di PowerShell jalankan langsung `node --env-file=.env.local scripts/create-superadmin.mjs <email> "<sandi>" "<nama>" --reset-sandi` karena PowerShell membuang `--` sebelum argumen npm.
5. Di Supabase **Authentication → URL Configuration**, isi *Site URL* dengan domain situs dan tambahkan `https://domain-anda/**` ke *Redirect URLs* (untuk tautan masuk via email).
6. Di Vercel, isi env yang sama. `SUPABASE_SERVICE_ROLE_KEY` dan `GEMINI_API_KEY` **jangan** diberi awalan `NEXT_PUBLIC_`.

## Keputusan desain penting

- **Formasi (`/formasi`)**: BKN menolak akses otomatis ke API formasinya ("bot access not allowed"), jadi data tidak ditarik dari SSCASN. Superadmin mengimpor CSV dari SSCASN/pengumuman resmi di Admin → Data formasi. "Saring pilihanku" mengadaptasi cara saring dari panduan Pilih Formasi CPNS @asn.motion (rasio = kuota ÷ jumlah prodi, tiga pertanyaan, peringkat); rasio hanya alat bantu.

- **Materi (LMS) di `/latihan`**: 4 modul (TWK, TIU, TKP, Psikotes) dengan 15 sub-materi di `lib/materi/`. Tiap sub-materi berisi penjelasan, contoh soal interaktif, dan latihan 5 soal dari bank soal. Lulus latihan (nilai ≥ 60%) = ceklis hijau; dibuka, dilewati, atau belum lulus = kuning. Sertifikat per modul dan sertifikat lengkap terbuka setelah semua sub-materi hijau, bisa dicetak atau disimpan PDF. Latihan bebas per kategori pindah ke `/latihan/bebas`.
- **Sumber materi**: ditulis orisinal dari sumber resmi publik (UUD 1945, undang-undang, kisi-kisi SKD). Peraturan perundang-undangan bukan ciptaan yang dilindungi (UU 28/2014 Pasal 42); modul bimbel dan PDF pihak lain tidak disalin.

- **Kunci jawaban tidak bisa dibaca dari API.** Kolom `question_options.score` tidak di-grant ke klien. Skor hanya keluar lewat RPC `check_answer` (latihan; ditolak bila soal ada di tryout aktif Anda) dan `submit_tryout` (dihitung di server dari `exam_configs`).
- **`ai_explanations` tidak publik**, berbeda dari BRD, agar pembahasan tidak bocor saat tryout. Cache dibaca lewat `/api/explain`.
- **Konfigurasi SKD** (jumlah soal, durasi, ambang) ada di tabel `exam_configs`, tidak ditulis mati di kode. Perbarui saat seleksi baru dibuka.
- **Unggah Word/PDF** diproses penuh di browser (mammoth, pdf.js legacy). File tidak pernah dikirim. Yang tersimpan hanya teks soal, dan hanya jika pengguna memilih "Simpan ke akun".
- **Materi Excel** (15 topik) statis di `lib/excel-lessons.ts` dan `lib/excel-lessons-2.ts`. Nilai harapan dihitung dari rumus solusi, bukan ditulis manual. Tabel `excel_lessons`/`excel_exercises` di BRD sengaja tidak dibuat.
- **Peran**: `superadmin` mengelola akun, role, dan menu di `/admin`, lewat route server `/api/admin/*` yang memeriksa peran dengan service role. Menu yang tidak diberikan ke sebuah role hilang dari navigasi dan halamannya tertutup; tamu diperlakukan sebagai role `user`. Data tetap dijaga RLS, jadi penutupan menu adalah pengaturan tampilan, bukan satu-satunya pengaman. `admin` dan `superadmin` sama-sama bisa memoderasi soal (draft → review → published) lewat Supabase Table Editor.
- **Identitas**: Sistem logo v1. Tema default navy (#0F1D33) dengan teks putih (#F4F7FB) dan aksen emas lembut (#F2C14E); tema terang putih kebiruan dengan tinta navy. Teks beraksen memakai token `accent-ink` agar tetap terbaca di latar terang. Kontras teks ≥ 5,5:1 (navy ≥ 7:1). Wordmark & judul Bricolage Grotesque 600, teks Plus Jakarta Sans, sudut 0 px.
- **Excel Lab** meniru Excel: Kotak Nama + bilah rumus, klik/seret sel saat menulis rumus untuk menyisipkan alamat, mode Tunjuk dengan panah, sorotan warna referensi, saran fungsi + petunjuk argumen, isi otomatis (fill handle, Ctrl+D), salin/tempel dengan referensi relatif, urungkan/ulangi, bilah status Jumlah/Rata-rata/Hitung.

## Lisensi pihak ketiga

HyperFormula dipakai dengan lisensi **GPLv3** (`licenseKey: "gpl-v3"`). Jika repo ini dipublikasikan, ikuti GPLv3, atau ganti ke formula.js (MIT) yang fungsinya lebih sedikit.

## Sebelum rilis

- Cek ulang batas free tier Supabase, Vercel, dan Gemini di halaman resmi.
- Supabase Free menjeda proyek setelah 7 hari tidak aktif, dan tidak punya backup harian. Ekspor CSV/pg_dump tiap minggu.
- Gerbang Tahap 1 BRD: 300 soal tervalidasi. Bank bawaan saat ini 146 soal.
