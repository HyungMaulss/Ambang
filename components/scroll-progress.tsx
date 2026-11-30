"use client";

import { useEffect, useRef } from "react";

/** Garis aksen tipis di atas halaman yang memanjang sesuai posisi gulir. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // paling banyak sekali per frame: membaca scrollHeight di setiap event scroll memaksa hitung ulang tata letak
    let raf = 0;
    const on = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const max = document.documentElement.scrollHeight - innerHeight;
        ref.current?.style.setProperty("--p", String(max > 0 ? scrollY / max : 0));
      });
    };
    on();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => (removeEventListener("scroll", on), removeEventListener("resize", on), cancelAnimationFrame(raf));
  }, []);
  return <div ref={ref} aria-hidden className="scroll-bar fixed inset-x-0 top-0 z-50 h-[3px] bg-accent" />;
}
