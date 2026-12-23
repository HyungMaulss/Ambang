"use client";

import { useEffect, useRef } from "react";
import { Icon } from "./ui";

/** Dua penanda yang bergantung pada posisi gulir: garis aksen di atas halaman, dan tombol naik ke atas.
    Keduanya satu komponen supaya cukup satu pendengar scroll untuk halaman. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  const atas = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    // tinggi halaman hanya dibaca saat berubah: membacanya tiap frame gulir memaksa hitung ulang tata letak
    let raf = 0;
    let max = 0;
    const on = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        ref.current?.style.setProperty("--p", String(max > 0 ? scrollY / max : 0));
        // kelas, bukan state: menggambar ulang React di setiap frame gulir terlalu mahal
        atas.current?.classList.toggle("tampil", scrollY > innerHeight * 0.8);
      });
    };
    const ukur = () => {
      max = document.documentElement.scrollHeight - innerHeight;
      on();
    };
    const tinggi = new ResizeObserver(ukur); // langsung melapor sekali saat dipasang
    tinggi.observe(document.body);
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", ukur);
    return () => (tinggi.disconnect(), removeEventListener("scroll", on), removeEventListener("resize", ukur), cancelAnimationFrame(raf));
  }, []);
  return (
    <>
      <div ref={ref} aria-hidden className="scroll-bar fixed inset-x-0 top-0 z-50 h-[3px] bg-accent" />
      <button
        ref={atas}
        type="button"
        aria-label="Naik ke atas halaman"
        onClick={() => scrollTo({ top: 0, behavior: "smooth" })}
        className="ke-atas icon-btn fixed right-5 bottom-5 z-40 size-12 rounded-full border-line bg-surface/80 shadow-[0_10px_30px_-12px_rgb(6_14_28/0.5)] backdrop-blur-lg md:right-8 md:bottom-8"
      >
        <Icon.Arrow className="-rotate-90" />
      </button>
    </>
  );
}
