"use client";

import Link from "next/link";
import { ProgressRing } from "@/components/materi-ui";
import { useProgress, useProgressReady } from "@/lib/progress";
import { stats } from "@/lib/progress-core";

/** Jalan pintas untuk yang sudah mulai belajar. Pengunjung baru dan tamu tidak melihat apa pun di sini. */
export function Lanjutkan({ subs }: { subs: { id: string; href: string; judul: string }[] }) {
  const progress = useProgress();
  const ready = useProgressReady();
  if (!ready || !Object.keys(progress).length) return null;

  const all = stats(
    subs.map((x) => x.id),
    progress,
  );
  const next = subs.find((x) => progress[x.id]?.status !== "selesai");

  return (
    <Link href={next ? next.href : "/latihan/sertifikat/semua"} className="lanjutkan group flex w-full max-w-[420px] items-center gap-4 rounded-2xl bg-surface p-2.5 pr-5 transition-colors hover:bg-select">
      <ProgressRing pct={all.pct} size={52} />
      <span className="min-w-0 flex-1">
        <span className="block text-[13px] text-muted">{next ? "Lanjutkan" : "Semua materi selesai"}</span>
        <span data-morph className="block w-fit max-w-full truncate font-display text-[18px] tracking-[-0.02em]">
          {next ? next.judul : "Ambil sertifikat lengkap"}
        </span>
      </span>
      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}
