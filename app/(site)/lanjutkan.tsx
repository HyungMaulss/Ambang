"use client";

import Link from "next/link";
import { ProgressRing } from "@/components/materi-ui";
import { Icon } from "@/components/ui";
import { ALL_SUBS } from "@/lib/materi";
import { localDay, useActivity, useProgress, useProgressReady } from "@/lib/progress";
import { stats, streak } from "@/lib/progress-core";
import { useUser } from "@/lib/supabase";

/**
 * Sambutan untuk yang sudah mulai belajar: lanjut dari sub-materi terakhir tanpa mampir ke daftar modul.
 * Pengunjung baru tidak melihat apa pun di sini, jadi beranda tetap seperti aslinya bagi mereka.
 */
export function Lanjutkan() {
  const progress = useProgress();
  const ready = useProgressReady();
  const days = useActivity();
  const user = useUser();

  if (!ready || !Object.keys(progress).length) return null;

  const all = stats(
    ALL_SUBS.map((x) => x.sub.id),
    progress,
  );
  const run = streak(days, localDay());
  const next = ALL_SUBS.find((x) => progress[x.sub.id]?.status !== "selesai");

  return (
    <section className="q-in mx-auto max-w-[1440px] px-5 pt-6 md:px-10 md:pt-8 xl:px-20">
      <div className="flex flex-col gap-5 rounded-3xl border border-line bg-surface p-5 md:flex-row md:items-center md:gap-7 md:p-6">
        <ProgressRing pct={all.pct} size={72} />

        <div className="min-w-0 flex-1">
          <p className="eyebrow">
            {all.done ? "Lanjutkan belajar" : "Mulai belajar"} · {all.done}/{all.total} selesai
            {run > 0 && ` · beruntun ${run} hari`}
          </p>
          {next ? (
            <p className="mt-1.5 font-display text-[22px] leading-tight tracking-[-0.02em] md:text-[26px]">
              {/* nama pendek seperti di navigasi materi: panel tetap satu baris, jadi hero tidak terdorong jauh */}
              <span className="text-accent-ink">{next.modul.id} · </span>
              {next.sub.judul.split(":")[0]}
            </p>
          ) : (
            <p className="mt-1.5 font-display text-[22px] leading-tight tracking-[-0.02em] md:text-[26px]">Semua materi beres. Sekarang uji di tryout.</p>
          )}
          {/* tanpa akun, progres ini milik peramban ini saja: tanpa keterangan, orang mengira akunnya yang menyimpan */}
          {user === null && <p className="mt-2 text-[13px] text-muted">Progres ini tersimpan di perangkat ini. Masuk supaya ikut ke akunmu.</p>}
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row md:shrink-0">
          {next ? (
            <Link href={`/latihan/${next.modul.slug}/${next.sub.slug}`} className="btn btn-primary justify-between sm:justify-center">
              {progress[next.sub.id] ? "Lanjutkan" : "Mulai"} <Icon.Arrow />
            </Link>
          ) : (
            <Link href="/latihan/sertifikat/semua" className="btn btn-accent justify-between sm:justify-center">
              Sertifikat lengkap <Icon.Arrow />
            </Link>
          )}
          <Link href="/latihan" className="btn btn-secondary justify-between sm:justify-center">
            Dasbor belajar <Icon.Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
