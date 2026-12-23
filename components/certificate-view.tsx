"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { storage } from "@/lib/bank";
import type { ModulRingkas } from "@/lib/materi/aturan";
import { useProgress, useProgressReady } from "@/lib/progress";
import { stats } from "@/lib/progress-core";
import { logEvent, useUser } from "@/lib/supabase";
import { ProgressBar, StatusIcon } from "./materi-ui";
import { Skeleton } from "./skeleton";
import { Icon, LogoMark } from "./ui";

/** Kode pendek yang stabil untuk sertifikat yang sama (FNV-1a), agar mudah dirujuk. */
function code(input: string) {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) h = Math.imul(h ^ input.charCodeAt(i), 0x01000193);
  return (h >>> 0).toString(36).toUpperCase().padStart(7, "0");
}

export function CertificateView({ scope, modules }: { scope: string; modules: ModulRingkas[] }) {
  const progress = useProgress();
  const ready = useProgressReady();
  const user = useUser();
  const modul = modules.find((m) => m.slug === scope);
  const items = (modul ? [modul] : modules).flatMap((m) => m.subs.map((sub) => ({ modul: m, sub })));
  const s = stats(
    items.map((x) => x.sub.id),
    progress,
  );
  const title = modul ? `${modul.judul} (${modul.id})` : "Seluruh materi SKD & Psikotes Ambang";

  const [name, setName] = useState("");
  useEffect(() => {
    if (user === undefined) return;
    setName(storage.get("ambang:cert-name", "") || user?.user_metadata?.full_name || "");
  }, [user]);
  const saveName = (v: string) => (setName(v), storage.set("ambang:cert-name", v));

  const entries = items.map((x) => progress[x.sub.id]).filter(Boolean);
  const finishedAt = entries.reduce((m, e) => (e!.at > m ? e!.at : m), "");
  const scores = entries.map((e) => e!.score).filter((v): v is number => v !== undefined);
  const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
  const date = finishedAt ? new Date(finishedAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) : "";
  const certCode = `AMB-${(modul?.id ?? "ALL").padEnd(3, "-")}-${code(`${scope}|${user?.id ?? "tamu"}|${name.trim()}|${finishedAt}`)}`;

  // catat sekali per sertifikat yang terbit
  useEffect(() => {
    if (!s.complete || !name.trim()) return;
    const key = `ambang:cert-logged:${certCode}`;
    if (storage.get(key, false)) return;
    storage.set(key, true);
    logEvent("sertifikat.terbit", { modul: modul?.id ?? "SEMUA", nilai: avg });
  }, [s.complete, certCode, name, modul, avg]);

  // Sebelum progres perangkat terbaca, s.complete selalu false: tanpa penjaga ini
  // orang yang sudah menyelesaikan semua materi sempat dibilang belum lengkap.
  if (!ready)
    return (
      <div className="mx-auto flex max-w-[760px] flex-col gap-6 px-5 py-12 md:py-16" role="status" aria-live="polite" aria-label="Memuat sertifikat">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-10 w-[min(70%,420px)]" />
        <Skeleton className="aspect-[1.414] w-full rounded-2xl" />
      </div>
    );

  if (!s.complete)
    return (
      <div className="mx-auto flex max-w-[760px] flex-col gap-6 px-5 py-12 md:py-16">
        <Link href="/latihan" className="link self-start text-[14px] text-muted hover:text-fg">
          ← Semua materi
        </Link>
        <div>
          <p className="eyebrow">Sertifikat terkunci</p>
          <h1 className="mt-3 font-display text-[34px] leading-[1.1] tracking-[-0.03em]">Selesaikan dulu semua sub-materi {modul?.id ?? ""}</h1>
          <p className="mt-3 text-[16px] text-muted">
            Sertifikat {title} terbuka setelah semua sub-materi mendapat ceklis hijau (lulus latihan). Saat ini {s.done} dari {s.total} selesai.
          </p>
        </div>
        <ProgressBar done={s.done} going={s.going} total={s.total} thick />
        <ul className="flex flex-col overflow-hidden rounded-2xl border border-line">
          {items
            .filter((x) => progress[x.sub.id]?.status !== "selesai")
            .map(({ modul: m, sub }) => (
              <li key={sub.id} className="border-b border-line last:border-b-0">
                <Link href={`/latihan/${m.slug}/${sub.slug}`} className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-surface">
                  <StatusIcon size="sm" entry={progress[sub.id]} />
                  <span className="flex-1 text-[15px]">
                    <span className="text-muted">{m.id} · </span>
                    {sub.judul}
                  </span>
                  <Icon.Arrow />
                </Link>
              </li>
            ))}
        </ul>
      </div>
    );

  return (
    <div className="mx-auto flex max-w-[1100px] flex-col gap-6 px-5 py-8 md:py-12">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <Link href="/latihan" className="link text-[14px] text-muted hover:text-fg">
            ← Semua materi
          </Link>
          <h1 className="mt-3 font-display text-[32px] leading-[1.1] tracking-[-0.03em] md:text-[40px]">Selamat, sertifikatmu siap.</h1>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
          <label className="flex flex-col gap-1.5 text-[14px] font-medium">
            Nama di sertifikat
            <input className="field font-normal sm:w-72" maxLength={60} value={name} onChange={(e) => saveName(e.target.value)} placeholder="Tulis nama lengkapmu" />
          </label>
          <button type="button" className="btn btn-accent justify-between" onClick={() => window.print()} disabled={!name.trim()}>
            Unduh / cetak PDF <Icon.Arrow />
          </button>
        </div>
      </div>
      <p className="-mt-2 text-[13px] text-muted">Pilih &quot;Simpan sebagai PDF&quot; di jendela cetak. Kertas otomatis A4 lanskap.</p>

      {/* Kertas sertifikat: warna tetap (tidak ikut tema) agar sama di layar dan saat dicetak */}
      <div className="print-area [container-type:inline-size]">
        <div className="relative aspect-[297/210] w-full overflow-hidden rounded-lg bg-[#fbf8f1] text-[#0b1626] shadow-[0_30px_80px_-40px_rgb(0_0_0/0.6)]">
          <div className="absolute inset-[2.2cqw] border-[0.35cqw] border-[#0b1626]" />
          <div className="absolute inset-[3cqw] border-[0.12cqw] border-[#c9962b]" />
          <div className="absolute top-[3cqw] left-[6cqw] h-[1.1cqw] w-[18cqw] bg-[#c9962b]" />
          <div className="relative flex h-full flex-col items-center justify-between px-[9cqw] pt-[7.5cqw] pb-[6.5cqw] text-center">
            <div className="flex flex-col items-center gap-[1.2cqw]">
              <span className="flex items-center gap-[1cqw]">
                <LogoMark size={28} className="h-[3.4cqw] w-auto text-[#0b1626] [&_.mark-line]:fill-[#c9962b]" />
                <span className="font-display text-[3.2cqw] leading-none font-semibold tracking-[-0.03em]">ambang</span>
              </span>
              <p className="text-[1.35cqw] font-semibold tracking-[0.35em] text-[#4b5a70] uppercase">Sertifikat penyelesaian</p>
            </div>
            <div className="flex flex-col items-center gap-[1.4cqw]">
              <p className="text-[1.6cqw] text-[#4b5a70]">Diberikan kepada</p>
              <p className="max-w-full font-display text-[5.4cqw] leading-[1.05] font-semibold tracking-[-0.03em] break-words">{name.trim() || "Namamu"}</p>
              <div className="h-[0.25cqw] w-[30cqw] bg-[#c9962b]" />
              <p className="max-w-[70cqw] text-[1.75cqw] leading-[1.5]">
                atas keberhasilan menyelesaikan seluruh materi dan latihan
                <br />
                <strong className="font-semibold">{title}</strong>
              </p>
              <p className="text-[1.45cqw] text-[#4b5a70]">
                {s.total} sub-materi lulus · rata-rata nilai latihan {avg}%
              </p>
            </div>
            <div className="flex w-full items-end justify-between text-left">
              <div>
                <p className="text-[1.2cqw] text-[#4b5a70]">Tanggal selesai</p>
                <p className="text-[1.55cqw] font-semibold">{date}</p>
              </div>
              <p className="max-w-[40cqw] text-center text-[1.05cqw] leading-[1.45] text-[#4b5a70]">
                Tanda penyelesaian belajar mandiri di Ambang.
                <br />
                Bukan dokumen resmi BKN atau instansi pemerintah.
              </p>
              <div className="text-right">
                <p className="text-[1.2cqw] text-[#4b5a70]">Kode sertifikat</p>
                <p className="font-mono text-[1.45cqw] font-semibold">{certCode}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
