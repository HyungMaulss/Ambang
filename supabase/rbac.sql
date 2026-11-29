-- Ambang: master role & menu (dikelola superadmin di /admin). Jalankan sekali di SQL Editor SETELAH schema.sql. Aman diulang.
-- Baca: semua orang (navigasi perlu tahu menu per role). Tulis: tanpa policy = hanya lewat /api/admin/* (service role, dicek superadmin).

create table if not exists roles (
  id text primary key check (id ~ '^[a-z0-9-]{2,32}$'),
  name text not null,
  description text,
  is_system boolean not null default false,   -- superadmin/admin/user: tidak bisa dihapus
  created_at timestamptz not null default now()
);
insert into roles (id, name, description, is_system) values
  ('superadmin', 'Superadmin', 'Akses penuh, termasuk master akun, role, dan menu.', true),
  ('admin', 'Admin', 'Moderasi soal dan kategori.', true),
  ('user', 'Pengguna', 'Peserta latihan dan tryout.', true)
on conflict (id) do nothing;

-- Peran akun kini mengacu ke tabel roles (menggantikan daftar tetap superadmin/admin/user)
alter table profiles drop constraint if exists profiles_role_check;
alter table profiles drop constraint if exists profiles_role_fkey;
alter table profiles add constraint profiles_role_fkey foreign key (role) references roles (id) on update cascade;

create table if not exists menus (
  id text primary key check (id ~ '^[a-z0-9-]{2,32}$'),
  label text not null,
  path text not null unique,
  sort int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);
insert into menus (id, label, path, sort) values
  ('beranda', 'Beranda', '/', 10),
  ('latihan', 'Latihan', '/latihan', 20),
  ('tryout', 'Tryout', '/tryout', 30),
  ('excel', 'Excel Lab', '/excel', 40),
  ('statistik', 'Statistik', '/statistik', 50),
  ('unggah', 'Unggah soal', '/unggah', 60)
on conflict (id) do nothing;

create table if not exists role_menus (
  role_id text not null references roles on delete cascade on update cascade,
  menu_id text not null references menus on delete cascade on update cascade,
  primary key (role_id, menu_id)
);
-- Isi awal hanya bila masih kosong, agar pengaturan superadmin tidak tertimpa saat file ini diulang
insert into role_menus (role_id, menu_id)
select r.id, m.id from roles r cross join menus m
where r.id in ('admin', 'user') and not exists (select 1 from role_menus);

alter table roles enable row level security;
alter table menus enable row level security;
alter table role_menus enable row level security;
drop policy if exists p_roles_read on roles;
create policy p_roles_read on roles for select using (true);
drop policy if exists p_menus_read on menus;
create policy p_menus_read on menus for select using (true);
drop policy if exists p_role_menus_read on role_menus;
create policy p_role_menus_read on role_menus for select using (true);
