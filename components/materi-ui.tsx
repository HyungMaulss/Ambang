import type { Entry } from "@/lib/progress-core";

/**
 * Status sub-materi berbentuk lingkaran:
 * selesai = lingkaran hijau penuh dengan centang; berjalan = cincin emas setengah terisi; belum = cincin tipis kosong.
 */
export function StatusIcon({ entry, size = "md" }: { entry?: Entry; size?: "sm" | "md" }) {
  const px = size === "sm" ? 20 : 26;
  if (entry?.status === "selesai")
    return (
      <svg width={px} height={px} viewBox="0 0 24 24" className="shrink-0" role="img" aria-label="Selesai">
        <circle cx="12" cy="12" r="11" fill="var(--ok)" />
        <path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="var(--on-ok)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  if (entry)
    return (
      <svg width={px} height={px} viewBox="0 0 24 24" className="shrink-0 -rotate-90" role="img" aria-label="Sedang berjalan">
        <circle cx="12" cy="12" r="9.5" fill="none" stroke="var(--line)" strokeWidth="3" />
        {/* busur ±60% keliling: "sudah dimulai, belum tuntas" */}
        <circle cx="12" cy="12" r="9.5" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeDasharray="36 60" />
      </svg>
    );
  return (
    <svg width={px} height={px} viewBox="0 0 24 24" className="shrink-0" role="img" aria-label="Belum dimulai">
      <circle cx="12" cy="12" r="9.5" fill="none" stroke="var(--edge)" strokeWidth="2" />
    </svg>
  );
}

export function statusText(e?: Entry) {
  if (!e) return "Belum dimulai";
  const pct = e.score !== undefined ? ` · nilai ${Math.round(e.score)}%` : "";
  return { selesai: `Selesai${pct}`, kurang: `Belum lulus latihan${pct}`, lewati: "Latihan dilewati", baca: "Sedang dipelajari" }[e.status];
}

/** Bar progres bertumpuk dengan ujung membulat: hijau = selesai, emas = berjalan. */
export function ProgressBar({ done, going, total, thick = false }: { done: number; going: number; total: number; thick?: boolean }) {
  const pct = (n: number) => `${total ? (n / total) * 100 : 0}%`;
  return (
    <div
      className={`flex w-full gap-0.5 overflow-hidden rounded-full bg-line/70 ${thick ? "h-3" : "h-2"}`}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={done}
      aria-label={`${done} dari ${total} selesai, ${going} sedang berjalan`}
    >
      {done > 0 && <span className="h-full rounded-full bg-ok transition-[width] duration-700" style={{ width: pct(done) }} />}
      {going > 0 && <span className="h-full rounded-full bg-accent transition-[width] duration-700" style={{ width: pct(going) }} />}
    </div>
  );
}

/** Cincin persentase untuk kartu modul. */
export function ProgressRing({ pct, size = 64 }: { pct: number; size?: number }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 64 64" className="-rotate-90" aria-hidden>
        <circle cx="32" cy="32" r={r} fill="none" stroke="var(--line)" strokeWidth="6" />
        {pct > 0 && (<circle
          cx="32"
          cy="32"
          r={r}
          fill="none"
          stroke={pct >= 100 ? "var(--ok)" : "var(--accent)"}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={`${(pct / 100) * c} ${c}`}
          className="transition-[stroke-dasharray] duration-700"
        />)}
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-display text-[15px] font-semibold tabular-nums">{pct}%</span>
    </div>
  );
}
