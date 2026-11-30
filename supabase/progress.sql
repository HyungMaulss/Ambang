-- Ambang: progres belajar materi (LMS di /latihan). Jalankan sekali di SQL Editor SETELAH schema.sql. Aman diulang.
-- Tanpa tabel ini progres tetap tersimpan di perangkat pengguna; dengan tabel ini progres ikut akun dan bisa dibuka di perangkat lain.

create table if not exists learning_progress (
  user_id uuid not null references auth.users on delete cascade default auth.uid(),
  lesson_id text not null,                -- id sub-materi, mis. TWK-PILAR
  status text not null check (status in ('baca', 'lewati', 'kurang', 'selesai')),
  score numeric check (score between 0 and 100),   -- persen nilai latihan terbaik
  updated_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);
alter table learning_progress enable row level security;

drop policy if exists p_progress_select on learning_progress;
create policy p_progress_select on learning_progress for select using (user_id = auth.uid() or is_admin());
drop policy if exists p_progress_insert on learning_progress;
create policy p_progress_insert on learning_progress for insert with check (user_id = auth.uid());
drop policy if exists p_progress_update on learning_progress;
create policy p_progress_update on learning_progress for update using (user_id = auth.uid()) with check (user_id = auth.uid());
