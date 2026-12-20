-- Ambang: log aktivitas (dibaca superadmin di /admin/log). Jalankan sekali di SQL Editor SETELAH schema.sql. Aman diulang.
-- Tanpa policy: klien tidak bisa membaca atau menulis; hanya route server (service role) yang mencatat dan menampilkan log.

create table if not exists activity_logs (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  actor_id uuid references auth.users on delete set null,
  actor_email text,                 -- disimpan agar log tetap terbaca walau akunnya dihapus
  action text not null,             -- mis. auth.masuk, akun.buat, role.ubah, tryout.selesai
  target text,                      -- sasaran singkat: email akun, kode role/menu
  detail jsonb
);
create index if not exists activity_logs_created_idx on activity_logs (created_at desc);
create index if not exists activity_logs_action_idx on activity_logs (action, created_at desc);
alter table activity_logs enable row level security;

-- 2026-12: kunjungan halaman (termasuk tamu), lokasi, dan pencarian seluruh kolom. Aman diulang.
create extension if not exists pg_trgm;
alter table activity_logs add column if not exists ip text;        -- tamu dikenali lewat ini; kosong untuk peristiwa lama
alter table activity_logs add column if not exists lokasi text;    -- kota/provinsi/negara dari header Vercel, bukan koordinat
-- satu kolom untuk dicari: email, aksi, sasaran, ip, lokasi, dan seluruh isi detail sekaligus
alter table activity_logs add column if not exists cari text generated always as (
  coalesce(actor_email, '') || ' ' || action || ' ' || coalesce(target, '') || ' ' || coalesce(ip, '') || ' ' || coalesce(lokasi, '') || ' ' || coalesce(detail::text, '')
) stored;
create index if not exists activity_logs_cari_trgm on activity_logs using gin (cari gin_trgm_ops);
