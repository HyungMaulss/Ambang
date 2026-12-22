import * as Tooltip from "@radix-ui/react-tooltip";
import type { ReactNode, SVGProps } from "react";
import { SCALES } from "@/lib/text-scale";
import { Isi } from "./gambar";

/* Sistem logo v1: tiga batang (TWK, TIU, TKP) melewati garis ambang batas. Proporsi diukur dari lembar logo. */
export function LogoMark({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={(size * 68) / 64} height={size} viewBox="0 0 68 64" aria-hidden className={`logo-mark ${className}`}>
      <rect className="mark-bar" x="7" y="14" width="12" height="50" fill="currentColor" />
      <rect className="mark-bar" x="28" y="0" width="12" height="64" fill="currentColor" />
      <rect className="mark-bar" x="49" y="7" width="12" height="57" fill="currentColor" />
      <rect className="mark-line" x="0" y="24" width="68" height="4.5" fill="var(--accent)" />
    </svg>
  );
}

export function Logo({ tagline = false }: { tagline?: boolean }) {
  return (
    <span className="group inline-flex flex-col items-start gap-1 text-fg">
      <span className="inline-flex items-center gap-2.5">
        <LogoMark size={26} />
        <span className="font-display text-[25px] leading-none font-semibold tracking-[-0.035em]">ambang</span>
      </span>
      {tagline && <span className="text-[12px] text-muted">Latihan SKD & Excel sampai lewat ambang batas</span>}
    </span>
  );
}

type IconProps = SVGProps<SVGSVGElement>;
const stroke = { fill: "none", stroke: "currentColor", "aria-hidden": true } as const;

/* Path ikon diambil persis dari aset Figma; warnanya currentColor agar ikut tema. */
export const Icon = {
  Arrow: (p: IconProps) => (
    <svg width="16" height="16" viewBox="0 0 16 16" strokeWidth="1.5" className="arrow" {...stroke} {...p}>
      <path d="M2 8H13M9 12L13 8L9 4" />
    </svg>
  ),
  ArrowLg: (p: IconProps) => (
    <svg width="20" height="20" viewBox="0 0 20 20" strokeWidth="1.875" className="arrow" {...stroke} {...p}>
      <path d="M2.5 10H16.25M11.25 15L16.25 10L11.25 5" />
    </svg>
  ),
  Back: (p: IconProps) => (
    <svg width="18" height="18" viewBox="0 0 18 18" strokeWidth="1.5" {...stroke} {...p}>
      <path d="M15.5 9H3.5M7.5 4.5L3 9L7.5 13.5" />
    </svg>
  ),
  Moon: (p: IconProps) => (
    <svg width="18" height="18" viewBox="0 0 18 18" strokeWidth="1.125" {...stroke} {...p}>
      <path d="M15 10.125C14.7737 11.1799 14.2671 12.1543 13.5337 12.9455C12.8002 13.7368 11.8669 14.3156 10.8322 14.6211C9.7974 14.9265 8.69941 14.9473 7.65382 14.6812C6.60823 14.4152 5.65373 13.8721 4.89082 13.1092C4.12791 12.3463 3.58484 11.3918 3.31877 10.3462C3.0527 9.30059 3.07349 8.2026 3.37895 7.16784C3.68441 6.13307 4.26323 5.19981 5.05447 4.46633C5.84571 3.73285 6.82009 3.22629 7.875 3C6.93017 3.94483 6.39936 5.2263 6.39936 6.5625C6.39936 7.8987 6.93017 9.18017 7.875 10.125C8.81983 11.0698 10.1013 11.6006 11.4375 11.6006C12.7737 11.6006 14.0552 11.0698 15 10.125Z" />
    </svg>
  ),
  Sun: (p: IconProps) => (
    <svg width="18" height="18" viewBox="0 0 18 18" strokeWidth="1.125" {...stroke} {...p}>
      <circle cx="9" cy="9" r="3.25" />
      <path d="M9 1.5V3.5M9 14.5V16.5M1.5 9H3.5M14.5 9H16.5M3.7 3.7L5.1 5.1M12.9 12.9L14.3 14.3M3.7 14.3L5.1 12.9M12.9 5.1L14.3 3.7" />
    </svg>
  ),
  Menu: (p: IconProps) => (
    <svg width="18" height="18" viewBox="0 0 18 18" strokeWidth="1.125" {...stroke} {...p}>
      <path d="M2.25 5.25H15.75M2.25 9H15.75M2.25 12.75H15.75" />
    </svg>
  ),
  Close: (p: IconProps) => (
    <svg width="18" height="18" viewBox="0 0 18 18" strokeWidth="1.25" {...stroke} {...p}>
      <path d="M4 4L14 14M14 4L4 14" />
    </svg>
  ),
  Sparkle: (p: IconProps) => (
    <svg width="16" height="16" viewBox="0 0 16 16" strokeWidth="1.5" fill="none" stroke="var(--accent)" aria-hidden {...p}>
      <path d="M8 1V5M8 11V15M1 8H5M11 8H15" />
    </svg>
  ),
  Grid: (p: IconProps) => (
    <svg width="18" height="18" viewBox="0 0 18 18" strokeWidth="1.25" {...stroke} {...p}>
      <rect x="2.5" y="2.5" width="5" height="5" />
      <rect x="10.5" y="2.5" width="5" height="5" />
      <rect x="2.5" y="10.5" width="5" height="5" />
      <rect x="10.5" y="10.5" width="5" height="5" />
    </svg>
  ),
  Flag: (p: IconProps) => (
    <svg width="16" height="16" viewBox="0 0 16 16" strokeWidth="1.5" {...stroke} {...p}>
      <rect x="1.75" y="1.75" width="12.5" height="12.5" rx="1.5" stroke="var(--accent)" />
    </svg>
  ),
  Check: (p: IconProps) => (
    <svg width="16" height="16" viewBox="0 0 16 16" strokeWidth="1.75" {...stroke} {...p}>
      <path d="M3 8.5L6.5 12L13 4.5" />
    </svg>
  ),
  Pin: (p: IconProps) => (
    <svg width="16" height="16" viewBox="0 0 16 16" strokeWidth="1.5" {...stroke} {...p}>
      <path d="M8 14.5C8 14.5 13 10.2 13 6.5A5 5 0 0 0 3 6.5C3 10.2 8 14.5 8 14.5Z" />
      <circle cx="8" cy="6.5" r="1.75" />
    </svg>
  ),
  Search: (p: IconProps) => (
    <svg width="16" height="16" viewBox="0 0 16 16" strokeWidth="1.5" {...stroke} {...p}>
      <circle cx="7" cy="7" r="4.75" />
      <path d="M10.5 10.5L14 14" />
    </svg>
  ),
  Chevron: (p: IconProps) => (
    <svg width="16" height="16" viewBox="0 0 16 16" strokeWidth="1.5" {...stroke} {...p}>
      <path d="M4 6L8 10L12 6" />
    </svg>
  ),
  Home: (p: IconProps) => (
    <svg width="16" height="16" viewBox="0 0 16 16" strokeWidth="1.4" {...stroke} {...p}>
      <path d="M2.5 6.75L8 2.5l5.5 4.25V13a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5V6.75Z" />
      <path d="M6.25 13.5v-4h3.5v4" />
    </svg>
  ),
  Gembok: (p: IconProps) => (
    <svg width="16" height="16" viewBox="0 0 16 16" strokeWidth="1.5" {...stroke} {...p}>
      <rect x="2.75" y="6.75" width="10.5" height="7" rx="1.5" />
      <path d="M5.25 6.75V4.5a2.75 2.75 0 0 1 5.5 0v2.25" />
    </svg>
  ),
  Daftar: (p: IconProps) => (
    <svg width="16" height="16" viewBox="0 0 16 16" strokeWidth="1.4" {...stroke} {...p}>
      <path d="M6 4h7.5M6 8h7.5M6 12h7.5M2.5 4h.01M2.5 8h.01M2.5 12h.01" />
    </svg>
  ),
  Panel: (p: IconProps) => (
    <svg width="16" height="16" viewBox="0 0 16 16" strokeWidth="1.4" {...stroke} {...p}>
      <rect x="2" y="2.75" width="12" height="10.5" rx="1.5" />
      <path d="M6.25 2.75v10.5" />
    </svg>
  ),
  Unduh: (p: IconProps) => (
    <svg width="16" height="16" viewBox="0 0 16 16" strokeWidth="1.5" {...stroke} {...p}>
      <path d="M8 2.25v7.5M5 7l3 2.75L11 7M2.75 13.25h10.5" />
    </svg>
  ),
};

/* Tooltip aksesibel (Radix): muncul saat hover DAN fokus keyboard. Jangan jadikan satu-satunya sumber info (G3). */
export function Tip({ label, children, side = "top" }: { label: ReactNode; children: ReactNode; side?: "top" | "bottom" | "left" | "right" }) {
  return (
    <Tooltip.Root delayDuration={200}>
      <Tooltip.Trigger asChild>{children}</Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Content
          side={side}
          sideOffset={8}
          className="tooltip z-50 max-w-[300px] rounded-md bg-fg px-3 py-2 text-[12px] leading-snug font-medium text-bg"
        >
          {label}
        </Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}

/* Istilah dengan penjelasan: teks bergaris putus-putus, bisa difokus keyboard. */
export function Term({ children, tip }: { children: ReactNode; tip: string }) {
  return (
    <Tip label={tip}>
      <span tabIndex={0} className="cursor-help underline decoration-line decoration-dotted underline-offset-4 hover:decoration-fg">
        {children}
      </span>
    </Tip>
  );
}

export const LABELS = ["A", "B", "C", "D", "E"] as const;

export type OptionState = "default" | "selected" | "key" | "wrong" | "muted";

/* Option/Default & Option/Selected dari Figma, plus state review (kunci/salah). */
export function OptionButton({
  label,
  body,
  state,
  score,
  onClick,
  disabled,
}: {
  label: string;
  body: string;
  state: OptionState;
  score?: number;
  onClick?: () => void;
  disabled?: boolean;
}) {
  // Terpilih = latar biru lembut + cincin 2px (emas di navy, navy di terang): jelas tanpa blok emas yang menyilaukan.
  // Kunci (setelah dinilai) tetap emas penuh agar jawaban benar langsung terlihat saat meninjau.
  const box = {
    default: "border-edge bg-surface text-fg hover:border-fg hover:bg-select/40",
    selected: "border-select-ring bg-select text-fg shadow-[inset_0_0_0_1px_var(--select-ring)] anim-pop",
    key: "border-accent bg-accent text-on-accent",
    wrong: "border-danger bg-surface text-fg line-through decoration-danger/70",
    muted: "border-edge/50 bg-surface text-muted",
  }[state];
  const key = {
    default: "border-edge text-fg",
    selected: "border-select-ring bg-select-ring text-select",
    key: "border-on-accent bg-on-accent text-accent",
    wrong: "border-danger text-danger",
    muted: "border-edge/50 text-muted",
  }[state];
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={state === "selected"}
      className={`group flex w-full items-center gap-4 rounded-xl border py-3.5 pr-4 pl-3.5 text-left transition-[background-color,border-color,box-shadow] duration-200 disabled:cursor-default ${box}`}
    >
      <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg border font-display text-[15px] font-semibold no-underline transition-colors duration-200 ${key}`}>
        {label}
      </span>
      {/* --qs = skala teks pilihan peserta (A− / A+ di tryout); default 1 */}
      <span className="flex-1 text-[calc(1.0625rem*var(--qs,1))] leading-[1.5]">
        <Isi teks={body} ukuran={56} />
      </span>
      {state === "selected" && (
        <span className="shrink-0 text-select-ring [&_svg]:size-5" aria-hidden>
          <Icon.Check />
        </span>
      )}
      {score !== undefined && (
        <span className="rounded-sm border border-current/30 px-2 py-0.5 text-[12px] font-medium no-underline opacity-80">+{score}</span>
      )}
    </button>
  );
}

export function Spinner() {
  return <span className="inline-block size-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden />;
}

/** Pasangan tombol A− / A+ untuk mengatur ukuran teks baca. Dipakai di tryout, latihan, dan materi. */
export function TextSize({ scale, resize, size = 44 }: { scale: number; resize: (dir: 1 | -1) => void; size?: number }) {
  return (
    <div className="flex" role="group" aria-label={`Ukuran teks ${Math.round(scale * 100)}%`}>
      <button type="button" className="icon-btn text-[13px] font-semibold" style={{ width: size, height: size }} onClick={() => resize(-1)} disabled={scale === SCALES[0]} aria-label="Perkecil teks">
        A−
      </button>
      <button type="button" className="icon-btn -ml-px text-[16px] font-semibold" style={{ width: size, height: size }} onClick={() => resize(1)} disabled={scale === SCALES[SCALES.length - 1]} aria-label="Perbesar teks">
        A+
      </button>
    </div>
  );
}
