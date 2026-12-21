"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Skeleton, SkeletonRows } from "./skeleton";
import { Icon } from "./ui";
import { supabase, useRole, useUser } from "@/lib/supabase";

const TABS = [
  { href: "/admin", label: "Master akun", hint: "Akun & riwayat skor" },
  { href: "/admin/role", label: "Master role", hint: "Hak akses menu" },
  { href: "/admin/menu", label: "Master menu", hint: "Navigasi situs" },
  { href: "/admin/formasi", label: "Data formasi", hint: "Impor CSV formasi" },
  { href: "/admin/log", label: "Log aktivitas", hint: "Jejak aksi pengguna" },
];

export function Gate({ title, body, children }: { title: string; body: string; children?: React.ReactNode }) {
  return (
    <div className="anim-fade-up mx-auto flex max-w-[560px] flex-col gap-4 px-5 py-20">
      <h1 className="font-display text-[36px] leading-[1.1] tracking-[-0.03em]">{title}</h1>
      <p className="text-[16px] text-muted">{body}</p>
      {children}
    </div>
  );
}

/** Gerbang superadmin + tab master untuk semua halaman /admin. API tetap memeriksa ulang di server. */
export function AdminShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const user = useUser();
  const role = useRole(user);

  if (!supabase)
    return <Gate title="Superadmin butuh Supabase." body="Isi env Supabase di .env.local, jalankan supabase/schema.sql, lalu buat superadmin dengan npm run create-superadmin." />;
  if (user === undefined)
    return (
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 pt-4 pb-20 md:px-10 md:pt-8 xl:px-20">
        <Skeleton className="h-9 w-[min(60%,280px)]" />
        <SkeletonRows rows={5} label="Memeriksa akses" />
      </div>
    );
  if (!user)
    return (
      <Gate title="Masuk sebagai superadmin." body="Halaman ini untuk mengelola akun, role, dan menu.">
        <Link href="/masuk" className="btn btn-primary self-start">
          Masuk <Icon.Arrow />
        </Link>
      </Gate>
    );
  // role === null berarti perannya masih dimuat: halaman tetap dirender agar permintaan datanya mulai sekarang,
  // tidak menunggu satu perjalanan jaringan lagi. Server tetap memeriksa ulang di setiap route /api/admin/*.
  if (role !== null && role !== "superadmin") return <Gate title="Khusus superadmin." body={`Akun ${user.email} tidak punya akses ke halaman ini.`} />;

  // Desktop: sidebar kiri yang menempel. Ponsel: tab horizontal yang bisa digeser.
  return (
    <div className="mx-auto max-w-[1440px] px-5 pt-4 pb-20 md:px-10 md:pt-8 lg:grid lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-12 xl:px-20">
      <aside className="mb-6 lg:mb-0">
        <div className="lg:sticky lg:top-[calc(var(--nav)+1rem)]">
          <p className="eyebrow mb-3 hidden lg:block">Superadmin</p>
          <nav aria-label="Menu admin" className="-mx-5 flex gap-1 overflow-x-auto border-y border-line px-5 py-2 lg:mx-0 lg:flex-col lg:gap-0 lg:border-0 lg:p-0">
            {TABS.map((t) => {
              const on = t.href === "/admin" ? path === "/admin" : path.startsWith(t.href);
              return (
                <Link
                  key={t.href}
                  href={t.href}
                  aria-current={on ? "page" : undefined}
                  className={`group shrink-0 rounded-lg px-3 py-2.5 text-[14px] font-medium whitespace-nowrap transition-colors lg:px-4 lg:py-3 ${
                    on ? "bg-fg text-bg lg:bg-select lg:text-fg" : "text-muted hover:bg-surface hover:text-fg"
                  }`}
                >
                  {t.label}
                  <span className="hidden text-[12px] font-normal text-muted lg:block">{t.hint}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>
      <div className="flex min-w-0 flex-col gap-6">{children}</div>
    </div>
  );
}
