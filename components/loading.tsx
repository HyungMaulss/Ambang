"use client";

import { useEffect, useState } from "react";
import { Spinner } from "./ui";

/** Lapisan blur di tengah layar selama data dimuat. Setelah 8 detik muncul keterangan koneksi lambat agar tidak terkesan macet. */
export function LoadingOverlay({ label, hint }: { label: string; hint?: string }) {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setSlow(true), 8000);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="anim-fade-in fixed inset-0 z-40 grid place-items-center bg-bg/55 px-5 backdrop-blur-md" role="status" aria-live="polite">
      <div className="flex max-w-[340px] flex-col items-center gap-3 rounded-2xl border border-line bg-surface px-8 py-7 text-center shadow-[0_24px_60px_-30px_rgb(6_14_28/0.45)]">
        <span className="text-accent-ink [&>span]:size-7">
          <Spinner />
        </span>
        <p className="font-display text-[19px] leading-tight">{label}</p>
        <p className="text-[14px] leading-[1.5] text-muted">
          {slow ? "Masih memuat. Koneksi sepertinya lambat, mohon tunggu sebentar lagi." : (hint ?? "Mohon tunggu sebentar.")}
        </p>
      </div>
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
