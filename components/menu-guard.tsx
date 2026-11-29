"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { menuForPath } from "@/lib/pages";
import { useAccess } from "@/lib/supabase";

/** Tutup halaman yang menunya nonaktif atau tidak diberikan ke role pengguna.
 *  Halaman tetap tampil selama hak akses dimuat agar navigasi tidak terasa lambat; keamanan data tetap dijaga RLS & server. */
export function MenuGuard({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const { all, allowed, ready } = useAccess();
  const menu = menuForPath(all, path);
  if (!ready || !menu || allowed.some((m) => m.id === menu.id)) return children;
  return (
    <div className="anim-fade-up mx-auto flex max-w-[560px] flex-col items-start gap-4 px-5 py-24">
      <p className="eyebrow">Akses dibatasi</p>
      <h1 className="font-display text-[36px] leading-[1.1] tracking-[-0.03em]">Menu {menu.label} tidak tersedia untuk akun Anda.</h1>
      <p className="text-[16px] text-muted">{menu.is_active ? "Superadmin belum memberi role Anda akses ke menu ini." : "Menu ini sedang dinonaktifkan oleh superadmin."}</p>
      <Link href="/" className="btn btn-primary">
        Kembali ke beranda
      </Link>
    </div>
  );
}
