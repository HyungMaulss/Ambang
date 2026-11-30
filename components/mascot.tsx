"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Ambi, maskot Ambang (SVG orisinal). Badan bulat emas dengan tiga "rambut" dari batang logo Ambang.
 * Mata mengikuti kursor/sentuhan, berkedip berkala, dan melambai saat disentuh atau di-hover.
 * Semua gerak mati bila pengguna memilih "kurangi gerak" di sistemnya.
 */
export function Mascot({ size = 150, mood = "senang", className = "" }: { size?: number; mood?: "senang" | "bangga"; className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);
  const [wave, setWave] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const follow = (cx: number, cy: number) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        const dx = cx - (r.left + r.width / 2);
        const dy = cy - (r.top + r.height * 0.48);
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / 220); // makin jauh kursor, makin ke tepi pupilnya
        setLook({ x: (dx / d) * 4.2 * k, y: (dy / d) * 3.6 * k });
      });
    };
    const onMove = (e: PointerEvent) => follow(e.clientX, e.clientY);
    addEventListener("pointermove", onMove, { passive: true });
    // kedip acak tiap 3–6 detik
    let t = 0;
    const loop = () => {
      t = window.setTimeout(() => {
        setBlink(true);
        window.setTimeout(() => setBlink(false), 140);
        loop();
      }, 3000 + Math.random() * 3000);
    };
    loop();
    return () => (removeEventListener("pointermove", onMove), cancelAnimationFrame(raf), clearTimeout(t));
  }, []);

  const hop = () => {
    setWave(true);
    window.setTimeout(() => setWave(false), 900);
  };

  const eye = (cx: number) => (
    <g>
      <ellipse cx={cx} cy="60" rx="10" ry={blink ? 1.2 : 11} fill="#fff" className="transition-[ry] duration-75" />
      {!blink && (
        <g style={{ transform: `translate(${look.x}px, ${look.y}px)` }} className="transition-transform duration-150 ease-out">
          <circle cx={cx} cy="61" r="5.4" fill="#0b1626" />
          <circle cx={cx + 1.8} cy="58.6" r="1.7" fill="#fff" />
        </g>
      )}
    </g>
  );

  return (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      role="img"
      aria-label="Ambi, maskot Ambang"
      onPointerEnter={hop}
      onClick={hop}
      className={`mascot overflow-visible ${wave ? "mascot-hop" : ""} ${className}`}
    >
      <ellipse cx="60" cy="112" rx="30" ry="4.5" fill="#0b1626" opacity="0.18" className="mascot-shadow" />
      <g className="mascot-body">
        {/* rambut: tiga batang logo Ambang */}
        <rect x="45" y="12" width="7" height="20" rx="3.5" fill="#c9871a" />
        <rect x="56.5" y="6" width="7" height="26" rx="3.5" fill="#c9871a" />
        <rect x="68" y="10" width="7" height="22" rx="3.5" fill="#c9871a" />
        {/* lengan */}
        <path d="M22 72 q-10 4 -12 14" stroke="#e0a92e" strokeWidth="7" strokeLinecap="round" fill="none" />
        <path d="M98 72 q10 4 12 14" stroke="#e0a92e" strokeWidth="7" strokeLinecap="round" fill="none" className={wave ? "mascot-wave" : ""} />
        {/* badan */}
        <rect x="18" y="26" width="84" height="80" rx="34" fill="#f2c14e" />
        <rect x="18" y="26" width="84" height="80" rx="34" fill="none" stroke="#e0a92e" strokeWidth="2" />
        {eye(47)}
        {eye(73)}
        {/* pipi */}
        <ellipse cx="36" cy="74" rx="6" ry="3.6" fill="#ff8f7a" opacity="0.45" />
        <ellipse cx="84" cy="74" rx="6" ry="3.6" fill="#ff8f7a" opacity="0.45" />
        {/* mulut */}
        {mood === "bangga" || wave ? (
          <path d="M47 76 q13 14 26 0 z" fill="#0b1626" />
        ) : (
          <path d="M48 77 q12 10 24 0" stroke="#0b1626" strokeWidth="3.4" strokeLinecap="round" fill="none" />
        )}
      </g>
    </svg>
  );
}
