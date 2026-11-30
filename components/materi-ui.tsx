import type { Entry } from "@/lib/progress-core";
import { Icon } from "./ui";

/** Hijau = lulus latihan; kuning = sedang berjalan (dibaca, dilewati, atau belum lulus); kosong = belum dimulai. */
export function StatusIcon({ entry, size = "md" }: { entry?: Entry; size?: "sm" | "md" }) {
  const box = size === "sm" ? "size-5" : "size-6";
  if (entry?.status === "selesai")
    return (
      <span className={`${box} flex shrink-0 items-center justify-center bg-ok text-on-ok [&_svg]:size-3.5`} aria-label="Selesai">
        <Icon.Check strokeWidth={3} />
      </span>
    );
  if (entry)
    return (
      <span className={`${box} flex shrink-0 items-center justify-center border-2 border-accent`} aria-label="Sedang berjalan">
        <span className="size-2 bg-accent" />
      </span>
    );
  return <span className={`${box} shrink-0 border border-edge`} aria-label="Belum dimulai" />;
}

export function statusText(e?: Entry) {
  if (!e) return "Belum dimulai";
  const pct = e.score !== undefined ? ` · nilai ${Math.round(e.score)}%` : "";
  return { selesai: `Selesai${pct}`, kurang: `Belum lulus latihan${pct}`, lewati: "Latihan dilewati", baca: "Sedang dipelajari" }[e.status];
}

/** Bar progres bertumpuk: hijau = selesai, kuning = berjalan. */
export function ProgressBar({ done, going, total, thick = false }: { done: number; going: number; total: number; thick?: boolean }) {
  const pct = (n: number) => `${total ? (n / total) * 100 : 0}%`;
  return (
    <div
      className={`flex w-full overflow-hidden bg-line ${thick ? "h-3" : "h-2"}`}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={done}
      aria-label={`${done} dari ${total} selesai, ${going} sedang berjalan`}
    >
      <span className="h-full bg-ok transition-[width] duration-700" style={{ width: pct(done) }} />
      <span className="h-full bg-accent transition-[width] duration-700" style={{ width: pct(going) }} />
    </div>
  );
}
