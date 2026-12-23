"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

/** Seksi utama sebuah alamat: /latihan/twk/pancasila dan /latihan berada di seksi yang sama. */
const seksi = (p: string) => p.split("/")[1] ?? "";

/**
 * Perpindahan halaman yang menjelma, memakai View Transitions bawaan peramban.
 *  - Pindah menu: halaman baru terbuka lewat tiga batang logo yang melebar (gaya di globals.css).
 *  - Masuk ke isi menu yang sama: elemen ber-`data-morph` di dalam tautan berubah menjadi elemen
 *    ber-`data-morph-tujuan` di halaman baru, misalnya judul baris menjadi judul halaman.
 * Peramban tanpa fitur ini, dan pengguna yang mengurangi gerak, berpindah halaman seperti biasa.
 */
export function Morph() {
  const router = useRouter();
  const path = usePathname();
  const tiba = useRef<(() => void) | null>(null);
  useLayoutEffect(() => {
    tiba.current?.();
    tiba.current = null;
  }, [path]);

  useEffect(() => {
    if (!document.startViewTransition) return;
    const klik = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.<HTMLAnchorElement>("a[href]");
      if (!a || a.target || a.hasAttribute("download") || a.origin !== location.origin || a.pathname === location.pathname) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault(); // Link milik Next melihat ini dan tidak ikut berpindah; onClick-nya tetap jalan

      const html = document.documentElement;
      const asal = a.querySelector<HTMLElement>("[data-morph]");
      if (asal) {
        // satu nama hanya boleh dipakai satu elemen, jadi judul halaman lama melepaskannya dulu
        document.querySelectorAll<HTMLElement>("[data-morph-tujuan]").forEach((x) => (x.style.viewTransitionName = "none"));
        asal.style.viewTransitionName = "morph-judul";
      }
      html.dataset.morph = seksi(a.pathname) === seksi(location.pathname) ? "dalam" : "batang";
      const t = document.startViewTransition(
        () =>
          new Promise<void>((selesai) => {
            tiba.current = selesai;
            // layar dibekukan selama menunggu; kalau halaman belum datang, lepaskan dan biarkan ia menyusul
            setTimeout(selesai, 900);
            router.push(a.pathname + a.search + a.hash);
          }),
      );
      t.finished
        .catch(() => {})
        .finally(() => {
          delete html.dataset.morph;
          if (asal) asal.style.viewTransitionName = "";
          document.querySelectorAll<HTMLElement>("[data-morph-tujuan]").forEach((x) => (x.style.viewTransitionName = ""));
        });
    };
    // fase tangkap di window: harus lebih dulu daripada onClick milik Link
    addEventListener("click", klik, true);
    return () => removeEventListener("click", klik, true);
  }, [router]);
  return null;
}
