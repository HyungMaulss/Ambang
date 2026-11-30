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
