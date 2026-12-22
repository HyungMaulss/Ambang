"use client";

import { useEffect, useState } from "react";

/** Mendaftarkan service worker dan memasang penanda saat jaringan mati,
 *  supaya jelas kenapa latihan dan tryout tidak bisa dibuka. */
export function Luring() {
  const [luring, setLuring] = useState(false);

  useEffect(() => {
    // Service worker hanya didaftarkan di produksi; di dev ia menyimpan berkas yang berubah tiap kompilasi.
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator)
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    const ubah = () => setLuring(!navigator.onLine);
    ubah();
    addEventListener("online", ubah);
    addEventListener("offline", ubah);
    return () => (removeEventListener("online", ubah), removeEventListener("offline", ubah));
  }, []);

  if (!luring) return null;
  return (
    <p
      role="status"
      className="pointer-events-none fixed inset-x-3 bottom-3 z-50 mx-auto max-w-[560px] rounded-2xl border border-line bg-surface px-4 py-3 text-center text-[14px] text-muted shadow-lg"
    >
      <span className="font-medium text-fg">Anda sedang luring.</span> Materi yang pernah dibuka tetap terbaca; latihan dan tryout butuh internet.
    </p>
  );
}
