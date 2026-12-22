"use client";

import { useEffect, useState } from "react";
import { LogoMark } from "./ui";

// Ditulis saat ajakan pertama kali muncul, jadi ia hanya tampil sekali sampai pengguna menghapus data situs.
const KUNCI = "ambang:ajakan-pasang";

type AcaraPasang = Event & { prompt: () => Promise<void> };

/** Ajakan memasang Ambang ke layar utama. Peramban hanya memicu beforeinstallprompt
 *  kalau aplikasinya belum terpasang, jadi tidak perlu diperiksa lagi di sini. */
export function Pasang() {
  const [acara, setAcara] = useState<AcaraPasang | null>(null);

  useEffect(() => {
    if (localStorage.getItem(KUNCI)) return;
    const tangkap = (e: Event) => {
      e.preventDefault(); // tahan ajakan bawaan peramban agar bisa ditampilkan dengan gaya Ambang
      localStorage.setItem(KUNCI, "1");
      setAcara(e as AcaraPasang);
    };
    addEventListener("beforeinstallprompt", tangkap);
    return () => removeEventListener("beforeinstallprompt", tangkap);
  }, []);

  if (!acara) return null;
  return (
    <section
      aria-label="Pasang Ambang"
      className="anim-fade-up fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-[460px] flex-col gap-3 rounded-2xl border border-line bg-surface p-5 shadow-lg"
    >
      <div className="flex items-center gap-3">
        <LogoMark size={26} />
        <p className="font-display text-[19px] leading-tight tracking-[-0.02em]">Pasang Ambang di perangkat Anda</p>
      </div>
      <p className="text-[14px] text-muted">
        Terbuka langsung dari layar utama, dan materi yang pernah dibuka tetap terbaca saat tanpa internet.
      </p>
      <div className="flex gap-2">
        <button type="button" className="btn btn-primary" onClick={() => acara.prompt().finally(() => setAcara(null))}>
          Pasang
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => setAcara(null)}>
          Nanti saja
        </button>
      </div>
    </section>
  );
}
