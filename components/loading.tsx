"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

/** Logo Ambang yang "bernapas" (batang naik-turun) dengan tiga titik emas mengorbit. */
export function BrandSpinner({ size = 96 }: { size?: number }) {
  return (
    <span className="relative inline-block" style={{ width: size, height: size }} aria-hidden>
      <span className="loader-orbit absolute inset-0">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="absolute top-1/2 left-1/2 rounded-full bg-accent"
            style={{
              width: 8 - i * 2,
              height: 8 - i * 2,
              opacity: 1 - i * 0.28,
              transform: `translate(-50%, -50%) rotate(${-i * 26}deg) translateY(${-size / 2 + 6}px)`,
            }}
          />
        ))}
      </span>
      <span className="absolute inset-[22%] rounded-full border border-line/70" />
      <svg viewBox="0 0 68 64" className="loader-bars absolute inset-[34%] text-fg">
        <rect x="7" y="14" width="12" height="50" rx="2" fill="currentColor" />
        <rect x="28" y="0" width="12" height="64" rx="2" fill="currentColor" />
        <rect x="49" y="7" width="12" height="57" rx="2" fill="currentColor" />
        <rect x="0" y="24" width="68" height="5" rx="2.5" fill="var(--accent)" />
      </svg>
    </span>
  );
}

/** Lapisan blur penuh layar dengan loader di tengah. Setelah 8 detik muncul keterangan koneksi lambat agar tidak terkesan macet. */
export function LoadingOverlay({ label, hint }: { label: string; hint?: string }) {
  const [slow, setSlow] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    const t = setTimeout(() => setSlow(true), 8000);
    return () => clearTimeout(t);
  }, []);
  // dirender ke <body>: animasi transform pada wadah halaman membuat "fixed" ikut tergulir, sehingga loader tidak di tengah layar
  if (!mounted) return null;
  return createPortal(
    <div className="anim-fade-in fixed inset-0 z-40 grid place-items-center bg-bg/70 px-6 backdrop-blur-md" role="status" aria-live="polite">
      <div className="flex max-w-[320px] flex-col items-center gap-4 text-center">
        <BrandSpinner />
        <p className="font-display text-[18px] leading-tight">{label}</p>
        <p className="-mt-2 text-[14px] leading-[1.5] text-muted">
          {slow ? "Masih memuat. Koneksinya sepertinya lambat, sebentar lagi ya." : (hint ?? "Sebentar ya.")}
        </p>
        <p className="text-[11px] font-semibold tracking-[0.3em] text-muted uppercase">Ambang</p>
      </div>
    </div>,
    document.body,
  );
}

/** Loader di dalam panel atau kartu: selalu di tengah area yang tersedia. */
export function InlineLoader({ label, minHeight = 260 }: { label: string; minHeight?: number }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 text-center" style={{ minHeight }} role="status" aria-live="polite">
      <BrandSpinner size={64} />
      <p className="text-[14px] text-muted">{label}</p>
    </div>
  );
}

/** Pesan gagal memuat dengan tombol coba lagi. */
export function LoadError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-2xl border border-danger/50 p-5" role="alert">
      <p className="font-medium">Gagal memuat data.</p>
      <p className="text-[14px] text-muted">{message}</p>
      <button type="button" onClick={onRetry} className="btn btn-secondary py-2.5">
        Coba lagi
      </button>
    </div>
  );
}
