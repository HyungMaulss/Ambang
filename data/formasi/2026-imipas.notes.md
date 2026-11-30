# IMIPAS 2026 (Formasi KEMENIMIPAS.pdf, local copy at d:\Ambang\Formasi KEMENIMIPAS.pdf)

- Document: Keputusan MenPAN-RB Nomor 648 Tahun 2026 tentang Penetapan Kebutuhan PNS di Lingkungan Kementerian Imigrasi dan Pemasyarakatan TA 2026 (11 November 2026), 513 scanned pages with no text layer. Read visually after rendering the pages to images.
- Official total: 10.629 = section header "TENAGA KESEHATAN 1122" + "TENAGA TEKNIS 9507" in the lampiran. The document has no separate grand-total line.
- CSV total: 10.629 (64 rows, one per jabatan). Kesehatan rows sum to 1.122 and Teknis rows to 9.507, so both section headers match.

What the document does NOT contain (it is the KepmenPAN quota decision, not the instansi announcement):
- No split by jenis formasi (only one "ALOKASI CPNS" column). Every row is "Umum". Disabilitas, Putra/Putri Papua and Cumlaude quotas, if any, are not in this file.
- No requirements section and no SKB section. `syarat` is "-" except for health jobs, which get the STR rule from diktum KEDUA (SE Dirjen SDM Kesehatan HK.02.02/F/4023/2026). `tes_tambahan` is "-" everywhere because the document says nothing about SKB. Treat "-" as unknown, not as "CAT only". Pengaman Pemasyarakatan, Pemeriksa Keimigrasian and Pembina Keamanan likely have physical tests per the official announcement, which still needs to be added from that announcement.
- `lokasi` gives the number of placement rows per jabatan. Placement units were not read.

Doubts:
- Quotas were read by eye from 5.096 + 1.116 numbered rows. Long runs of identical "1" values were checked page by page, and both section sums match the headers exactly. A misread that cancels out within a section is still possible, but unlikely.
- Programme lists (`pendidikan`) are the union of the lists on the pages I opened (the first rows of each jabatan plus a few more). Lists differ slightly between placement rows, so rows I did not open could add a programme. Examples: Penelaah Teknis Kebijakan has both "S-1 Ilmu Ekonomi" and "S-1 Ekonomi"; Pranata SDM Aparatur Terampil has 9 programmes from 6 sampled rows.
- Administrator Kesehatan Ahli Pertama: most rows list only S-1 Kesehatan Masyarakat and S-1 Administrasi Rumah Sakit, but some rows list about 70 health programmes (S-1, D-IV and Profesi). The CSV uses the long union, with jenjang "S-1/D-IV".
- Tenaga Sanitasi Lingkungan Ahli Pertama: the document lists only "D-IV Promosi Kesehatan" (looks like a copy error in the source). Kept as written.
- Psikolog Klinis: "S-1 Psikologi + Profesi Peminatan Psikologi Klinis" is counted as one programme, jenjang Profesi.
- "Dokumentalis Hukum", "Penelaah Teknis Kebijakan", "Pengadministrasi Perkantoran" and "Pengolah Data dan Informasi" are written without a jenjang level in the document; their names are kept as is.
