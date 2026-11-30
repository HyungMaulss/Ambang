"use client";

import { usePathname } from "next/navigation";

// Halaman padat (dasbor materi, admin) tanpa bentuk latar agar tidak bertabrakan dengan ikon dan kartu.
const QUIET = [/^\/latihan\/?$/, /^\/admin/];

/** Satu pasang cincin "ambang batas" di pojok kanan atas, sebagian besar di luar layar, dan satu titik emas. */
export function BgShapes() {
  const path = usePathname();
  if (QUIET.some((r) => r.test(path))) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-float-a absolute -top-72 -right-64 size-[560px] rounded-full border border-line/50" />
      <div className="bg-float-a absolute -top-40 -right-36 size-[300px] rounded-full border border-line/40" />
      <span className="bg-float-b absolute top-[110px] right-[7%] size-2.5 rounded-full bg-accent/50" />
    </div>
  );
}
