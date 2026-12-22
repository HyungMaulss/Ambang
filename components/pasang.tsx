"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Icon, LogoMark } from "./ui";

// Ditulis saat ajakan pertama kali muncul, jadi kartunya hanya tampil sekali sampai pengguna menghapus data situs.
const KUNCI = "ambang:ajakan-pasang";

type AcaraPasang = Event & { prompt: () => Promise<void> };

// Peramban mengirim beforeinstallprompt sekali saja ke window, jadi acaranya disimpan
// di modul agar kartu ajakan dan tombol di menu memakai acara yang sama.
let tersimpan: AcaraPasang | null = null;
const pendengar = new Set<() => void>();
const simpan = (acara: AcaraPasang | null) => {
  tersimpan = acara;
  for (const beri of pendengar) beri();
};

/** Fungsi pemasang, atau null kalau aplikasi tidak bisa dipasang (sudah terpasang, atau peramban tak mendukung). */
export function usePasang() {
  const acara = useSyncExternalStore(
    (beri) => (pendengar.add(beri), () => void pendengar.delete(beri)),
    () => tersimpan,
    () => null,
  );
  return acara && (() => acara.prompt().finally(() => simpan(null)));
}

/** Ajakan memasang Ambang ke layar utama, sekaligus penampung acara pasang untuk seluruh aplikasi. */
export function Pasang() {
  const pasang = usePasang();
  const [tampil, setTampil] = useState(false);

  useEffect(() => {
    const tangkap = (e: Event) => {
      e.preventDefault(); // tahan ajakan bawaan peramban agar bisa ditampilkan dengan gaya Ambang
      simpan(e as AcaraPasang);
      if (localStorage.getItem(KUNCI)) return;
      localStorage.setItem(KUNCI, "1");
      setTampil(true);
    };
    const terpasang = () => simpan(null);
    addEventListener("beforeinstallprompt", tangkap);
    addEventListener("appinstalled", terpasang);
    return () => (removeEventListener("beforeinstallprompt", tangkap), removeEventListener("appinstalled", terpasang));
  }, []);

  if (!tampil || !pasang) return null;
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
        <button type="button" className="btn btn-primary" onClick={pasang}>
          <Icon.Unduh /> Pasang
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => setTampil(false)}>
          Nanti saja
        </button>
      </div>
    </section>
  );
}
