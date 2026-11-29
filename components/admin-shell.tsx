"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LoadingOverlay } from "./loading";
import { Icon } from "./ui";
import { supabase, useRole, useUser } from "@/lib/supabase";

const TABS = [
  { href: "/admin", label: "Master akun" },
  { href: "/admin/role", label: "Master role" },
  { href: "/admin/menu", label: "Master menu" },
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
  if (user === undefined || (user && role === null)) return <LoadingOverlay label="Memeriksa akses" hint="Memastikan akun Anda superadmin." />;
  if (!user)
    return (
      <Gate title="Masuk sebagai superadmin." body="Halaman ini untuk mengelola akun, role, dan menu.">
        <Link href="/masuk" className="btn btn-primary self-start">
          Masuk <Icon.Arrow />
        </Link>
      </Gate>
    );
  if (role !== "superadmin") return <Gate title="Khusus superadmin." body={`Akun ${user.email} tidak punya akses ke halaman ini.`} />;

  return (
    <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 pt-6 pb-20 md:px-10 md:pt-10 xl:px-20">
      <nav aria-label="Master data" className="flex self-start overflow-x-auto border border-line p-1">
        {TABS.map((t) => {
          const on = t.href === "/admin" ? path === "/admin" : path.startsWith(t.href);
          return (
            <Link
              key={t.href}
              href={t.href}
              aria-current={on ? "page" : undefined}
              className={`px-4 py-2.5 text-[14px] font-medium whitespace-nowrap transition-colors ${on ? "bg-fg text-bg" : "text-muted hover:text-fg"}`}
            >
              {t.label}
            </Link>
          );
        })}
      </nav>
      {children}
    </div>
  );
}
