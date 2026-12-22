"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Mascot } from "@/components/mascot";
import {
  ProgressBar,
  ProgressRing,
  StatusIcon,
  statusText,
} from "@/components/materi-ui";
import { Skeleton } from "@/components/skeleton";
import { Icon, LogoMark } from "@/components/ui";
import { ALL_SUBS, GRATIS, MODULES, PASS_PCT } from "@/lib/materi";
import {
  localDay,
  useActivity,
  useProgress,
  useProgressReady,
} from "@/lib/progress";
import { cheer, lastWeek, stats, streak } from "@/lib/progress-core";
import { supabase, useUser } from "@/lib/supabase";

const DAY = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

/** Membuka dan menutup isi panel dengan tinggi yang dianimasikan.
    Tinggi hanya diatur dari efek, tidak lewat prop style: bila React ikut menuliskannya,
    render yang tidak berhubungan (misalnya progres selesai dimuat) akan memotong animasi
    yang sedang berjalan. useLayoutEffect dipakai agar panel tertutup tidak sempat terlihat. */
function Lipatan({
  terbuka,
  id,
  children,
}: {
  terbuka: boolean;
  id: string;
  children: React.ReactNode;
}) {
  const kotak = useRef<HTMLDivElement>(null);
  const isi = useRef<HTMLDivElement>(null);
  const awal = useRef(true);

  useLayoutEffect(() => {
    const luar = kotak.current;
    const dalam = isi.current;
    if (!luar || !dalam) return;
    if (awal.current) {
      awal.current = false;
      luar.style.height = terbuka ? "auto" : "0px";
      return;
    }
    const dari = luar.getBoundingClientRect().height;
    const ke = terbuka ? dalam.scrollHeight : 0;
    luar.style.height = `${ke}px`;
    const anim = luar.animate(
      [{ height: `${dari}px` }, { height: `${ke}px` }],
      {
        duration: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? 0
          : 320,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    );
    const selesai = () => {
      if (terbuka) luar.style.height = "auto";
    };
    anim.onfinish = selesai;
    // jaring pengaman: bila tab disembunyikan di tengah animasi, onfinish tidak terpanggil
    const t = setTimeout(selesai, 420);
    return () => {
      clearTimeout(t);
      anim.cancel();
    };
  }, [terbuka]);

  return (
    <div id={id} ref={kotak} className="overflow-hidden">
      <div ref={isi} inert={!terbuka}>
        {children}
      </div>
    </div>
  );
}

function greeting(h: number) {
  if (h < 11) return "Selamat pagi";
  if (h < 15) return "Selamat siang";
  if (h < 18) return "Selamat sore";
  return "Selamat malam";
}

export default function MateriPage() {
  const progress = useProgress();
  const ready = useProgressReady();
  const days = useActivity();
  const user = useUser();
  // user undefined berarti sesi belum terbaca: jangan pasang gembok dulu supaya daftarnya tidak berkedip
  const gembok = !!supabase && user === null;
  // jam & tanggal dihitung di browser agar sapaan sesuai zona waktu pengguna
  const [now, setNow] = useState<Date | null>(null);
  // null = belum disentuh, pakai modul yang sedang dikerjakan; "" = semua ditutup sendiri oleh pengguna
  const [buka, setBuka] = useState<string | null>(null);
  useEffect(() => setNow(new Date()), []);

  const all = stats(
    ALL_SUBS.map((x) => x.sub.id),
    progress,
  );
  const today = now ? localDay(now) : "";
  const run = today ? streak(days, today) : 0;
  const week = today ? lastWeek(days, today) : [];
  const peak = Math.max(1, ...week.map((d) => d.count));
  const scores = Object.values(progress)
    .map((e) => e.score)
    .filter((v): v is number => v !== undefined);
  const avg = scores.length
    ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
    : null;
  const next = ALL_SUBS.find((x) => progress[x.sub.id]?.status !== "selesai");
  const terbuka = buka ?? next?.modul.id ?? MODULES[0].id;
  const firstName = (
    user?.user_metadata?.full_name as string | undefined
  )?.split(" ")[0];
  const certs = [
    ...MODULES.map((m) => ({
      id: m.slug,
      code: m.id,
      title: m.judul,
      s: stats(
        m.subs.map((x) => x.id),
        progress,
      ),
    })),
    { id: "semua", code: "Lengkap", title: "Seluruh materi", s: all },
  ];

  return (
    <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-5 pt-6 pb-20 md:px-10 md:pt-10 xl:px-20">
      {/* Tanpa akun tidak ada progres, jadi dasbor angkanya diganti ajakan: yang bisa ditampilkan
          hanyalah nol dari materi yang memang terkunci baginya. */}
      {gembok && (
        <section className="inverse anim-fade-up relative flex min-w-0 flex-col gap-5 overflow-hidden rounded-3xl p-6 md:flex-row md:items-center md:gap-8 md:p-8">
          <Mascot size={118} mood="senang" className="shrink-0" />
          <div className="flex min-w-0 flex-col gap-3">
            <h1 className="font-display text-[30px] leading-[1.1] tracking-[-0.03em] md:text-[34px]">
              Coba dulu, baru bikin akun.
            </h1>
            <p className="max-w-[60ch] text-[15px] leading-[1.6] text-muted">
              {GRATIS} sub-materi pertama tiap modul terbuka penuh, berikut
              latihan soalnya. Masuk untuk membuka{" "}
              {ALL_SUBS.length - GRATIS * MODULES.length} sisanya, menyimpan
              progres dan rantai hari belajar, serta mengambil sertifikat tiap
              modul yang tuntas.
            </p>
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <Link
                href="/masuk"
                className="btn btn-accent justify-between sm:justify-center"
              >
                Masuk <Icon.Arrow />
              </Link>
              <Link
                href={`/latihan/${MODULES[0].slug}/${MODULES[0].subs[0].slug}`}
                className="btn btn-secondary justify-between sm:justify-center"
              >
                Mulai dari {MODULES[0].id} <Icon.Arrow />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Dasbor atas. Selagi progres dibaca, tampilkan skeleton: angka nol di sini terbaca sebagai "belum belajar apa pun". */}
      {!gembok && !ready && (
        <div
          className="grid gap-5 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)]"
          role="status"
          aria-live="polite"
          aria-label="Memuat progres belajar"
        >
          <Skeleton className="h-[340px] rounded-3xl" />
          <div className="grid min-w-0 gap-5 md:grid-cols-2">
            <Skeleton className="h-[340px] rounded-3xl" />
            <Skeleton className="h-[340px] rounded-3xl" />
          </div>
        </div>
      )}
      <div
        className={`grid gap-5 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)] ${ready && !gembok ? "" : "hidden"}`}
      >
        {/* Panel sapaan dengan maskot */}
        <section className="inverse anim-fade-up relative flex min-w-0 flex-col gap-5 overflow-hidden rounded-3xl p-6 md:p-7">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[14px] text-muted">
                {now ? greeting(now.getHours()) : "Halo"}
              </p>
              <h1 className="mt-1 font-display text-[30px] leading-[1.1] tracking-[-0.03em] md:text-[34px]">
                {firstName ? `Halo, ${firstName}!` : "Halo, pejuang NIP!"}
              </h1>
            </div>
            <Mascot
              size={118}
              mood={all.complete ? "bangga" : "senang"}
              className="-mt-2 -mr-2 shrink-0"
            />
          </div>
          {/* gelembung ucapan Ambi */}
          <p className="relative rounded-2xl bg-surface px-4 py-3 text-[15px] leading-[1.55] before:absolute before:-top-2 before:right-12 before:size-4 before:rotate-45 before:bg-surface">
            {cheer({ ...all, streak: run })}
          </p>
          <dl className="grid grid-cols-2 gap-2.5">
            {(
              [
                ["Selesai", `${all.done}/${all.total}`],
                ["Sedang berjalan", String(all.going)],
                ["Rata-rata latihan", avg === null ? "-" : `${avg}%`],
                ["Hari beruntun", `${run} hari`],
              ] as const
            ).map(([k, v]) => (
              <div key={k} className="rounded-2xl bg-surface px-4 py-3">
                <dt className="text-[12px] text-muted">{k}</dt>
                <dd className="font-display text-[22px] leading-tight tabular-nums">
                  {v}
                </dd>
              </div>
            ))}
          </dl>
          {supabase && user === null && (
            <p className="text-[13px] text-muted">
              Progres tersimpan di perangkat ini. Masuk supaya ikut ke akunmu.
            </p>
          )}
        </section>

        <div className="grid min-w-0 gap-5 md:grid-cols-2">
          {/* Lanjutkan */}
          <section
            className="anim-fade-up flex min-w-0 flex-col gap-4 rounded-3xl border border-line bg-surface p-6"
            style={{ animationDelay: "60ms" }}
          >
            <div className="flex items-center gap-4">
              <ProgressRing pct={all.pct} size={72} />
              <div className="min-w-0">
                <p className="text-[13px] text-muted">Progres keseluruhan</p>
                <p className="font-display text-[19px] leading-tight">
                  {all.done
                    ? `${all.done} sub-materi beres`
                    : "Belum ada yang selesai"}
                </p>
              </div>
            </div>
            <ProgressBar done={all.done} going={all.going} total={all.total} />
            {next ? (
              <div className="mt-auto flex flex-col gap-3 rounded-2xl bg-select p-4">
                <p className="text-[13px] text-muted">
                  {all.done || all.going
                    ? "Lanjutkan dari sini"
                    : "Rekomendasi pertama"}
                </p>
                <p className="font-medium leading-snug">
                  <span className="text-accent-ink">{next.modul.id} · </span>
                  {next.sub.judul}
                </p>
                <Link
                  href={`/latihan/${next.modul.slug}/${next.sub.slug}`}
                  className="btn btn-primary justify-between"
                >
                  {progress[next.sub.id] ? "Lanjutkan" : "Mulai belajar"}{" "}
                  <Icon.Arrow />
                </Link>
              </div>
            ) : (
              <Link
                href="/latihan/sertifikat/semua"
                className="btn btn-accent mt-auto justify-between"
              >
                Ambil sertifikat lengkap <Icon.Arrow />
              </Link>
            )}
          </section>

          {/* Aktivitas 7 hari */}
          <section
            className="anim-fade-up flex min-w-0 flex-col gap-4 rounded-3xl border border-line bg-surface p-6"
            style={{ animationDelay: "120ms" }}
          >
            <div>
              <p className="font-display text-[19px]">Aktivitas minggu ini</p>
              <p className="text-[13px] text-muted">
                Materi yang dibuka atau dikerjakan per hari, di perangkat ini.
              </p>
            </div>
            <div
              className="flex h-36 items-end gap-2"
              role="img"
              aria-label={`Aktivitas 7 hari: ${week.map((d) => d.count).join(", ")}`}
            >
              {week.map((d) => {
                const isToday = d.day === today;
                const label = DAY[new Date(`${d.day}T00:00:00`).getDay()];
                return (
                  <div
                    key={d.day}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                  >
                    <span className="text-[11px] tabular-nums text-muted">
                      {d.count || ""}
                    </span>
                    <span
                      className={`w-full max-w-9 rounded-lg transition-[height] duration-700 ${d.active ? (isToday ? "bg-accent" : "bg-fg/80") : "bg-line"}`}
                      style={{
                        height: `${d.active ? Math.max(12, (d.count / peak) * 100) : 8}%`,
                      }}
                    />
                    <span
                      className={`text-[12px] ${isToday ? "font-semibold text-fg" : "text-muted"}`}
                    >
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="mt-auto text-[13px] text-muted">
              {run
                ? `Beruntun ${run} hari. Jangan putus hari ini.`
                : "Belajar hari ini untuk memulai rantai hari beruntun."}
            </p>
          </section>
        </div>
      </div>

      {/* Modul */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-[28px] tracking-[-0.02em]">
              Modul belajar
            </h2>
            <p className="mt-1 text-[15px] text-muted">
              {gembok
                ? `${GRATIS} sub-materi pertama tiap modul terbuka tanpa akun.`
                : `Lulus latihan sub-materi (nilai minimal ${PASS_PCT}%) untuk tanda hijau.`}
            </p>
          </div>
          <ul
            className={`flex-wrap gap-x-5 gap-y-1.5 text-[13px] text-muted ${gembok ? "hidden" : "flex"}`}
            aria-label="Keterangan status"
          >
            <li className="flex items-center gap-1.5">
              <StatusIcon size="sm" entry={{ status: "selesai", at: "" }} />{" "}
              Selesai
            </li>
            <li className="flex items-center gap-1.5">
              <StatusIcon size="sm" entry={{ status: "baca", at: "" }} />{" "}
              Berjalan
            </li>
            <li className="flex items-center gap-1.5">
              <StatusIcon size="sm" /> Belum mulai
            </li>
          </ul>
        </div>
        {/* Satu panel per modul. Yang sedang dikerjakan terbuka, sisanya tertutup:
            96 sub-materi yang terbuka sekaligus membuat halaman ini mustahil dipindai. */}
        <div className="flex flex-col gap-4">
          {MODULES.map((m, mi) => {
            const s = stats(
              m.subs.map((x) => x.id),
              progress,
            );
            const aktif = terbuka === m.id;
            return (
              <article
                key={m.id}
                className="anim-fade-up min-w-0 overflow-hidden rounded-3xl border border-line bg-surface"
                style={{ animationDelay: `${mi * 60}ms` }}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setBuka(aktif ? "" : m.id)}
                    aria-expanded={aktif}
                    aria-controls={`modul-${m.id}`}
                    className="flex w-full items-center gap-4 p-4 text-left transition-colors hover:bg-bg md:p-5"
                  >
                    {gembok ? (
                      <span className="flex size-16 shrink-0 items-center justify-center rounded-full border border-line text-muted">
                        <Icon.Gembok />
                      </span>
                    ) : ready ? (
                      <ProgressRing pct={s.pct} />
                    ) : (
                      <Skeleton className="size-16 shrink-0 rounded-full" />
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block text-[13px] font-semibold text-accent-ink">
                        {m.id}
                        {gembok
                          ? ` · ${GRATIS} dari ${m.subs.length} terbuka`
                          : ready
                            ? ` · ${s.done}/${s.total} selesai`
                            : ""}
                      </span>
                      <span className="block font-display text-[22px] leading-tight tracking-[-0.02em]">
                        {m.judul}
                      </span>
                      <span className="mt-1 block text-[14px] leading-[1.5] text-muted">
                        {m.ringkas}
                      </span>
                    </span>
                    <span
                      aria-hidden
                      className={`shrink-0 text-muted transition-transform duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${aktif ? "-rotate-90" : "rotate-90"}`}
                    >
                      <Icon.Arrow />
                    </span>
                  </button>
                </h3>
                <Lipatan terbuka={aktif} id={`modul-${m.id}`}>
                  <ol className="grid gap-0.5 border-t border-line p-2 lg:grid-cols-2">
                    {m.subs.map((sub, i) => {
                      const e = progress[sub.id];
                      const lanjut = next?.sub.id === sub.id;
                      const kunci = gembok && i >= GRATIS;
                      return (
                        <li key={sub.id}>
                          <Link
                            href={`/latihan/${m.slug}/${sub.slug}`}
                            style={
                              aktif
                                ? {
                                    animationDelay: `${Math.min(i, 12) * 22}ms`,
                                  }
                                : undefined
                            }
                            className={`group flex h-full items-center gap-3.5 rounded-2xl px-3 py-3 transition-colors hover:bg-bg md:px-4 ${lanjut ? "bg-select" : ""} ${aktif ? "anim-fade-up" : ""}`}
                          >
                            {kunci ? (
                              <span className="flex size-7 shrink-0 items-center justify-center text-muted">
                                <Icon.Gembok />
                              </span>
                            ) : (
                              <StatusIcon entry={e} />
                            )}
                            <span className="min-w-0 flex-1">
                              <span
                                className={`block font-medium ${kunci ? "text-muted" : ""}`}
                              >
                                {i + 1}. {sub.judul}
                              </span>
                              {ready ? (
                                <span
                                  className={`block text-[13px] ${kunci ? "text-muted" : e?.status === "selesai" ? "text-ok" : e ? "text-accent-ink" : "text-muted"}`}
                                >
                                  {kunci
                                    ? `Terkunci · masuk untuk membuka · ±${sub.menit} menit`
                                    : gembok
                                      ? `${lanjut ? "Mulai dari sini · " : ""}Terbuka · ±${sub.menit} menit`
                                      : `${lanjut ? "Lanjutkan dari sini · " : ""}${statusText(e)} · ±${sub.menit} menit`}
                                </span>
                              ) : (
                                <Skeleton className="mt-1 h-3 w-40" />
                              )}
                            </span>
                            <span className="shrink-0 text-muted transition-transform group-hover:translate-x-0.5">
                              <Icon.Arrow />
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ol>
                </Lipatan>
              </article>
            );
          })}
        </div>
      </section>

      {/* Sertifikat per kategori + lengkap; tanpa akun tidak ada yang bisa tuntas, jadi tidak ditampilkan */}
      <section className={`flex flex-col gap-5 ${gembok ? "hidden" : ""}`}>
        <div>
          <h2 className="font-display text-[28px] tracking-[-0.02em]">
            Sertifikat
          </h2>
          <p className="mt-1 text-[15px] text-muted">
            Satu sertifikat untuk tiap kategori yang tuntas, plus satu
            sertifikat lengkap.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4">
          {certs.map((c) => (
            <Link
              key={c.id}
              href={`/latihan/sertifikat/${c.id}`}
              className={`group flex min-w-0 flex-col gap-3 rounded-3xl border p-3 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 md:p-4 ${
                c.s.complete ? "border-accent bg-surface" : "border-line"
              }`}
            >
              <div
                className={`mx-auto flex aspect-[297/210] w-full max-w-[260px] flex-col items-center justify-center gap-1 rounded-xl border px-2 text-center ${
                  c.s.complete
                    ? "border-[#c9962b] bg-[#fbf8f1] text-[#0b1626]"
                    : "border-dashed border-edge text-muted"
                }`}
              >
                <LogoMark
                  size={14}
                  className={c.s.complete ? "text-[#0b1626]" : "text-muted"}
                />
                <span className="text-[9px] font-semibold tracking-[0.25em] uppercase">
                  Sertifikat
                </span>
                <span className="font-display text-[15px] leading-tight font-semibold">
                  {c.code}
                </span>
              </div>
              <div className="min-w-0">
                <p className="truncate font-medium">{c.title}</p>
                <p
                  className={`text-[13px] ${c.s.complete ? "text-ok" : "text-muted"}`}
                >
                  {c.s.complete
                    ? "Terbuka, siap diunduh"
                    : `${c.s.done}/${c.s.total} · ${c.s.pct}%`}
                </p>
              </div>
              {!c.s.complete && (
                <ProgressBar
                  done={c.s.done}
                  going={c.s.going}
                  total={c.s.total}
                />
              )}
            </Link>
          ))}
        </div>
      </section>

      <Link
        href="/latihan/bebas"
        className="group flex items-center justify-between gap-4 rounded-3xl border border-line p-5 transition-colors hover:bg-surface md:p-6"
      >
        <span className="min-w-0">
          <span className="block font-display text-[20px]">Latihan bebas</span>
          <span className="text-[14px] text-muted">
            Pilih kategori dan jumlah soal sendiri. Tidak mengubah progres
            modul.
          </span>
        </span>
        <span className="shrink-0 transition-transform group-hover:translate-x-1">
          <Icon.Arrow />
        </span>
      </Link>
    </div>
  );
}
