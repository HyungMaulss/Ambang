"use client";

import { useEffect, useRef } from "react";
import { Icon } from "./ui";

/** Judul halaman admin: ringkas, satu baris aksi di kanan (turun ke bawah di ponsel). */
export function AdminHeader({ title, desc, children }: { title: string; desc: string; children?: React.ReactNode }) {
  return (
    <div className="anim-fade-up flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="font-display text-[30px] leading-[1.1] tracking-[-0.03em] md:text-[36px]">{title}</h1>
        <p className="mt-2 max-w-[560px] text-[15px] text-muted">{desc}</p>
      </div>
      {children && <div className="flex shrink-0 flex-wrap gap-2">{children}</div>}
    </div>
  );
}

/** Angka ringkas di atas daftar. */
export function Stats({ items }: { items: [string, number | string][] }) {
  return (
    <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-surface sm:grid-cols-4">
      {items.map(([k, v], i) => (
        <div key={k} className={`px-4 py-3 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t sm:border-t-0" : ""} ${i > 0 && i % 2 === 0 ? "sm:border-l" : ""} border-line`}>
          <dt className="text-[12px] font-medium text-muted">{k}</dt>
          <dd className="font-display text-[24px] leading-tight tabular-nums">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Badge({ children, tone = "line" }: { children: React.ReactNode; tone?: "line" | "accent" | "danger" }) {
  const cls = { line: "border-line text-muted", accent: "border-accent bg-accent text-on-accent", danger: "border-danger/60 text-danger" }[tone];
  return <span className={`inline-flex max-w-full items-center rounded border px-1.5 py-0.5 text-[11px] leading-tight font-medium break-words ${cls}`}>{children}</span>;
}

/** Panel samping untuk form tambah/ubah/detail. Penuh layar di ponsel, 520 px di desktop. Esc dan klik latar menutup. */
export function Drawer({ open, title, onClose, children }: { open: boolean; title: string; onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="drawer m-0 ml-auto h-dvh max-h-none w-full max-w-none border-l border-line bg-bg p-0 text-fg sm:w-[min(560px,92vw)] sm:rounded-l-2xl"
    >
      {open && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
            <h2 className="truncate font-display text-[20px]">{title}</h2>
            <button type="button" aria-label="Tutup panel" className="icon-btn shrink-0" onClick={onClose}>
              <Icon.Close />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-5">{children}</div>
        </div>
      )}
    </dialog>
  );
}

/** Pesan sukses/gagal di bawah form. */
export function Notice({ msg }: { msg: { ok: boolean; text: string } | null }) {
  if (!msg) return null;
  return (
    <p role="status" className={`anim-fade-up rounded-lg border-l-4 bg-surface px-3 py-2 text-[14px] break-words ${msg.ok ? "border-ok" : "border-danger text-danger"}`}>
      {msg.text}
    </p>
  );
}

/** Tombol hapus dua langkah (klik sekali = minta konfirmasi). */
export function DangerZone({ label, question, busy, confirm, setConfirm, onConfirm }: {
  label: string;
  question: string;
  busy: boolean;
  confirm: boolean;
  setConfirm: (v: boolean) => void;
  onConfirm: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 border-t border-line pt-4">
      {confirm ? (
        <>
          <span className="w-full text-[13px] text-danger sm:w-auto">{question}</span>
          <button type="button" className="btn btn-secondary border-danger py-2.5 text-danger" disabled={busy} onClick={onConfirm}>
            Ya, hapus
          </button>
          <button type="button" className="btn btn-secondary py-2.5" onClick={() => setConfirm(false)}>
            Batal
          </button>
        </>
      ) : (
        <button type="button" className="link text-[14px] text-danger" onClick={() => setConfirm(true)}>
          {label}
        </button>
      )}
    </div>
  );
}
