"use client";

import { useEffect, useState } from "react";
import { saatSenggang } from "@/lib/senggang";

/** True saat perangkat tidak punya jaringan. */
export function useLuring() {
  const [luring, setLuring] = useState(false);
  useEffect(() => {
    const ubah = () => setLuring(!navigator.onLine);
    ubah();
    addEventListener("online", ubah);
    addEventListener("offline", ubah);
    return () => (removeEventListener("online", ubah), removeEventListener("offline", ubah));
  }, []);
  return luring;
}

/** Mendaftarkan service worker, meminta unduhan materi sekali jalan, dan memberi tahu
 *  pengguna saat sedang mengunduh atau sedang luring. */
export function Luring() {
  const luring = useLuring();
  const [unduh, setUnduh] = useState<{ ke: number; total: number } | null>(null);

  useEffect(() => {
    // Service worker hanya didaftarkan di produksi; di dev ia menyimpan berkas yang berubah tiap kompilasi.
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    const pesan = (e: MessageEvent) => {
      if (e.data?.tipe === "unduh") setUnduh({ ke: e.data.ke, total: e.data.total });
      if (e.data?.tipe === "siap") setUnduh(null);
    };
    navigator.serviceWorker.addEventListener("message", pesan);
    // Unduhan luring besar, jadi ia menunggu halaman yang sedang dibuka selesai dan tidak berebut jaringan dengannya.
    const batal = saatSenggang(async () => {
      await navigator.serviceWorker.register("/sw.js").catch(() => {});
      const reg = await navigator.serviceWorker.ready;
      if (!navigator.onLine) return;
      reg.active?.postMessage("unduh");
      import("@/lib/bank").then((b) => b.unduhBankSoal()).catch(() => {});
    }, 5000);
    return () => (batal(), navigator.serviceWorker.removeEventListener("message", pesan));
  }, []);

  const teks = luring ? (
    <>
      <span className="font-medium text-fg">Kamu sedang luring.</span> Materi dan soal tetap bisa dibuka. Progres dan pembahasan AI butuh internet.
    </>
  ) : unduh ? (
    `Menyiapkan materi untuk dibaca tanpa internet… ${unduh.ke}/${unduh.total}`
  ) : null;

  if (!teks) return null;
  return (
    <p
      role="status"
      className={`${luring ? "" : "kabar-unduh "}pointer-events-none fixed inset-x-3 bottom-3 z-50 mx-auto max-w-[560px] rounded-2xl border border-line bg-surface px-4 py-3 text-center text-[14px] text-muted shadow-lg`}
    >
      {teks}
    </p>
  );
}
