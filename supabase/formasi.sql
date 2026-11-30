-- Ambang: data formasi untuk Cek Formasi & Rekomendasi. Jalankan sekali di SQL Editor. Aman diulang.
-- Data diimpor superadmin dari pengumuman resmi (bukan ditarik otomatis dari BKN, yang menolak akses bot).
-- Baca: semua orang (data publik). Tulis: tanpa policy = hanya lewat /api/admin/formasi (service role, dicek superadmin).

create extension if not exists pg_trgm;

create table if not exists formasi (
  id bigint generated always as identity primary key,
  tahun int not null,
  instansi text not null,
  jabatan text not null,
  lokasi text not null default '',
  pendidikan text not null,
  jenjang text not null default '',
  jenis_formasi text not null default 'Umum',
  kebutuhan int not null default 0 check (kebutuhan >= 0),      -- kuota
  jml_prodi int not null default 0 check (jml_prodi >= 0),      -- prodi yang boleh melamar
  pusat_daerah text not null default '',
  syarat text not null default '',            -- syarat tambahan (TOEFL, STR, ...), kosong = tidak ada
  tes_tambahan text not null default '',      -- kosong = hanya tes CAT
  created_at timestamptz not null default now()
);
-- pencarian "mengandung kata" (ilike) tetap cepat walau datanya puluhan ribu baris
create index if not exists formasi_pendidikan_trgm on formasi using gin (pendidikan gin_trgm_ops);
create index if not exists formasi_instansi_trgm on formasi using gin (instansi gin_trgm_ops);
create index if not exists formasi_tahun_idx on formasi (tahun);
-- kolom yang ditambahkan belakangan, untuk tabel yang sudah dibuat versi sebelumnya
alter table formasi add column if not exists jml_prodi int not null default 0;
alter table formasi add column if not exists pusat_daerah text not null default '';
alter table formasi add column if not exists syarat text not null default '';

alter table formasi enable row level security;
drop policy if exists p_formasi_read on formasi;
create policy p_formasi_read on formasi for select using (true);

-- 2026-12: gaji, rasio untuk urutan, dan daftar instansi/prodi untuk filter. Aman diulang.
alter table formasi add column if not exists gaji_min int;          -- Rupiah per bulan, null = tidak dicantumkan instansi
alter table formasi add column if not exists gaji_max int;
alter table formasi add column if not exists rasio numeric
  generated always as (case when jml_prodi > 0 then kebutuhan::numeric / jml_prodi end) stored;
create index if not exists formasi_instansi_idx on formasi (instansi);

create or replace view formasi_instansi as
  select instansi, count(*)::int as baris, sum(kebutuhan)::int as kuota from formasi group by instansi;
create or replace view formasi_prodi as
  select distinct trim(p) as prodi from formasi, regexp_split_to_table(pendidikan, '[;\n]') as p where trim(p) <> '';
grant select on formasi_instansi, formasi_prodi to anon, authenticated;
