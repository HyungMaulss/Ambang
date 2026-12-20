"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { logEvent } from "@/lib/supabase";

/** Catat tiap menu yang dibuka, termasuk oleh tamu (dikenali lewat IP dan lokasinya di sisi server). */
export function JejakMenu() {
  const path = usePathname();
  const terakhir = useRef("");
  useEffect(() => {
    // halaman yang sama berturut-turut tidak dicatat dua kali (mis. saat hanya query-nya berubah)
    if (!path || path === terakhir.current) return;
    terakhir.current = path;
    logEvent("menu.buka", { path });
  }, [path]);
  return null;
}
