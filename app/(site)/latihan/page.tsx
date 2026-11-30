"use client";

import Link from "next/link";
import { ProgressBar, StatusIcon, statusText } from "@/components/materi-ui";
import { Icon } from "@/components/ui";
import { ALL_SUBS, MODULES, PASS_PCT } from "@/lib/materi";
import { useProgress } from "@/lib/progress";
import { stats } from "@/lib/progress-core";
import { supabase, useUser } from "@/lib/supabase";

export default function MateriPage() {
  const progress = useProgress();
  const user = useUser();
  const all = stats(ALL_SUBS.map((x) => x.sub.id), progress);
  // sub-materi pertama yang belum hijau, untuk tombol "Lanjutkan belajar"
  const next = ALL_SUBS.find((x) => progress[x.sub.id]?.status !== "selesai");

  return (
    <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-5 pt-6 pb-20 md:px-10 md:pt-10 xl:px-20">
      <div className="anim-fade-up grid gap-8 lg:grid-cols-[1fr_420px] lg:items-end">
        <div>
          <p className="eyebrow">Materi &amp; latihan</p>
          <h1 className="mt-3 font-display text-[40px] leading-[1.05] tracking-[-0.03em] md:text-[56px]">Belajar per materi.</h1>
          <p className="mt-4 max-w-[560px] text-[16px] leading-[1.6] text-muted">
            Baca materi dan contoh soal, lalu kerjakan latihan singkat di setiap sub-materi. Lulus latihan (nilai ≥ {PASS_PCT}%) memberi ceklis hijau.
            Selesaikan satu modul untuk membuka sertifikatnya.
          </p>
        </div>
        <div className="flex flex-col gap-3 border border-edge bg-surface p-5">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-[13px] font-medium text-muted">Progres keseluruhan</p>
              <p className="font-display text-[44px] leading-none tabular-nums">{all.pct}%</p>
            </div>
            <p className="text-right text-[13px] text-muted">
              {all.done} dari {all.total} selesai
              <br />
              {all.going} sedang berjalan
            </p>
          </div>
          <ProgressBar done={all.done} going={all.going} total={all.total} thick />
          {next ? (
            <Link href={`/latihan/${next.modul.slug}/${next.sub.slug}`} className="btn btn-primary mt-1 justify-between">
              <span className="truncate">{all.done || all.going ? "Lanjutkan" : "Mulai"}: {next.sub.judul.split(":")[0]}</span>
              <Icon.Arrow />
            </Link>
          ) : (
            <Link href="/latihan/sertifikat/semua" className="btn btn-accent mt-1 justify-between">
              Lihat sertifikat lengkap <Icon.Arrow />
            </Link>
          )}
          {supabase && user === null && <p className="text-[13px] text-muted">Progres tersimpan di perangkat ini. Masuk agar progres ikut akun Anda.</p>}
        </div>
      </div>

      <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-muted" aria-label="Keterangan status">
        <li className="flex items-center gap-2">
          <StatusIcon size="sm" entry={{ status: "selesai", at: "" }} /> Selesai: lulus latihan
        </li>
        <li className="flex items-center gap-2">
          <StatusIcon size="sm" entry={{ status: "baca", at: "" }} /> Berjalan: dibaca, latihan dilewati, atau belum lulus
        </li>
        <li className="flex items-center gap-2">
          <StatusIcon size="sm" /> Belum dimulai
        </li>
      </ul>

      <div className="grid gap-6 xl:grid-cols-2">
        {MODULES.map((m, mi) => {
          const s = stats(
            m.subs.map((x) => x.id),
            progress,
          );
          return (
            <section key={m.id} className="anim-fade-up flex flex-col border border-edge" style={{ animationDelay: `${mi * 60}ms` }}>
              <div className="flex flex-col gap-3 border-b border-edge p-5 md:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-[14px] font-semibold text-accent-ink">{m.id}</p>
                    <h2 className="font-display text-[24px] leading-tight tracking-[-0.02em]">{m.judul}</h2>
                  </div>
                  <span className="font-display text-[24px] tabular-nums">{s.pct}%</span>
                </div>
                <p className="text-[14px] leading-[1.55] text-muted">{m.ringkas}</p>
                <ProgressBar done={s.done} going={s.going} total={s.total} />
                <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-muted">
                  <span>
                    {s.done}/{s.total} sub-materi selesai
                  </span>
                  {s.complete ? (
                    <Link href={`/latihan/sertifikat/${m.slug}`} className="btn btn-accent py-2 text-[13px]">
                      Sertifikat {m.id} <Icon.Arrow />
                    </Link>
                  ) : (
                    <span>Sertifikat terbuka setelah semua ceklis hijau</span>
                  )}
                </div>
              </div>
              <ol>
                {m.subs.map((sub, i) => {
                  const e = progress[sub.id];
                  return (
                    <li key={sub.id} className="border-b border-line last:border-b-0">
                      <Link href={`/latihan/${m.slug}/${sub.slug}`} className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-surface md:px-6">
                        <StatusIcon entry={e} />
                        <span className="min-w-0 flex-1">
                          <span className="block font-medium group-hover:underline">
                            {i + 1}. {sub.judul}
                          </span>
                          <span className={`block text-[13px] ${e?.status === "selesai" ? "text-ok" : e ? "text-accent-ink" : "text-muted"}`}>
                            {statusText(e)} · ±{sub.menit} menit
                          </span>
                        </span>
                        <span className="shrink-0 text-muted transition-transform group-hover:translate-x-1">
                          <Icon.Arrow />
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Link href="/latihan/bebas" className="group flex flex-col gap-2 border border-edge p-5 transition-colors hover:bg-surface md:p-6">
          <span className="font-display text-[20px]">Latihan bebas per kategori</span>
          <span className="text-[14px] text-muted">Pilih kategori dan jumlah soal sendiri, tanpa memengaruhi progres materi.</span>
        </Link>
        <Link
          href="/latihan/sertifikat/semua"
          className={`group flex flex-col gap-2 border p-5 transition-colors md:p-6 ${all.complete ? "border-accent hover:bg-surface" : "border-edge hover:bg-surface"}`}
        >
          <span className="font-display text-[20px]">Sertifikat lengkap</span>
          <span className="text-[14px] text-muted">
            {all.complete ? "Semua materi selesai. Buka dan unduh sertifikat Anda." : `Selesaikan semua ${all.total} sub-materi untuk membukanya (${all.pct}% tercapai).`}
          </span>
        </Link>
      </div>
    </div>
  );
}
