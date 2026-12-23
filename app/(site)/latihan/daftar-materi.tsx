"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Ambi } from "@/components/ambi";
import { StatusIcon, statusText } from "@/components/materi-ui";
import { Skeleton } from "@/components/skeleton";
import { Icon, LogoMark } from "@/components/ui";
import { GRATIS, PASS_PCT, type ModulRingkas } from "@/lib/materi/aturan";
import { localDay, useActivity, useProgress, useProgressReady } from "@/lib/progress";
import { cheer, lastWeek, stats, streak } from "@/lib/progress-core";
import { supabase, useUser } from "@/lib/supabase";

const HARI = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

function sapaan(h: number) {
  if (h < 11) return "Selamat pagi";
  if (h < 15) return "Selamat siang";
  if (h < 18) return "Selamat sore";
  return "Selamat malam";
}

export function DaftarMateri({ modules }: { modules: ModulRingkas[] }) {
  const semua = modules.flatMap((modul) => modul.subs.map((sub) => ({ modul, sub })));
  const progress = useProgress();
  const ready = useProgressReady();
  const days = useActivity();
  const user = useUser();
  // user undefined berarti sesi belum terbaca: jangan pasang gembok dulu supaya daftarnya tidak berkedip
  const gembok = !!supabase && user === null;
  // jam & tanggal dihitung di browser agar sapaan sesuai zona waktu pengguna
  const [now, setNow] = useState<Date | null>(null);
  // null = belum dipilih, jadi yang tampil modul yang sedang dikerjakan
  const [pilih, setPilih] = useState<string | null>(null);
  const daftar = useRef<HTMLElement>(null);
  useEffect(() => {
    setNow(new Date());
    // tautan dari beranda membawa modulnya: /latihan#tiu
    const m = modules.find((x) => x.slug === location.hash.slice(1));
    if (!m) return;
    setPilih(m.id);
    daftar.current?.scrollIntoView({ block: "start" });
  }, [modules]);

  const all = stats(
    semua.map((x) => x.sub.id),
    progress,
  );
  const today = now ? localDay(now) : "";
  const run = today ? streak(days, today) : 0;
  const week = today ? lastWeek(days, today) : [];
  const next = semua.find((x) => progress[x.sub.id]?.status !== "selesai");
  const modul = modules.find((m) => m.id === (pilih ?? next?.modul.id)) ?? modules[0];
  const nama = (user?.user_metadata?.full_name as string | undefined)?.split(" ")[0];
  const memuat = !gembok && !ready;

  return (
    <div className="mx-auto flex max-w-[1320px] flex-col gap-14 px-5 pt-4 pb-20 md:gap-20 md:px-10 md:pt-8">
      {/* Satu hal utama per layar: materi berikutnya. Angka lain hanya pendamping. */}
      <section className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_360px]" aria-busy={memuat}>
        {memuat ? (
          <div className="flex flex-col gap-5" role="status" aria-label="Memuat progres belajar">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-28 w-full max-w-[620px] rounded-2xl" />
            <Skeleton className="h-12 w-44" />
          </div>
        ) : (
          <div className="flex min-w-0 flex-col items-start gap-6">
            {gembok ? (
              <>
                <h1 className="font-display text-[42px] leading-[1.02] tracking-[-0.04em] md:text-[68px]">Coba dulu, baru bikin akun.</h1>
                <p className="max-w-[44ch] text-[17px] leading-[1.6] text-muted">
                  {GRATIS} sub-materi pertama di tiap modul terbuka. Masuk untuk membuka semuanya dan menyimpan progres.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link href={`/latihan/${modules[0].slug}/${modules[0].subs[0].slug}`} className="btn btn-accent">
                    Baca materi pertama
                  </Link>
                  <Link href="/masuk" className="btn btn-secondary">
                    Masuk
                  </Link>
                </div>
              </>
            ) : (
              <>
                <p className="text-[17px] text-muted">
                  {now ? sapaan(now.getHours()) : "Halo"}
                  {nama ? `, ${nama}` : ""}.
                </p>
                <h1 className="font-display text-[36px] leading-[1.04] tracking-[-0.035em] md:text-[58px]">
                  {next ? next.sub.judul.split(":")[0] : "Semua materi selesai."}
                </h1>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                  <Link href={next ? `/latihan/${next.modul.slug}/${next.sub.slug}` : "/latihan/sertifikat/semua"} className="btn btn-accent">
                    {!next ? "Ambil sertifikat" : progress[next.sub.id] ? "Lanjutkan" : "Mulai baca"}
                  </Link>
                  <p className="text-[15px] text-muted">
                    <strong className="font-semibold text-fg">
                      {all.done} dari {all.total}
                    </strong>{" "}
                    selesai
                    {run > 0 && (
                      <>
                        , <strong className="font-semibold text-fg">{run} hari</strong> berturut-turut
                      </>
                    )}
                  </p>
                </div>
                <ol className="flex gap-2.5" aria-label="Hari belajar minggu ini">
                  {week.map((d) => (
                    <li key={d.day} className="flex flex-col items-center gap-1.5 text-[12px] text-muted">
                      <span className={`h-9 w-7 rounded-md transition-colors ${d.active ? (d.day === today ? "bg-accent" : "bg-fg") : "bg-surface"}`} />
                      <span className={d.day === today ? "font-semibold text-fg" : ""}>{HARI[new Date(`${d.day}T00:00:00`).getDay()]}</span>
                      <span className="sr-only">{d.active ? "belajar" : "tidak belajar"}</span>
                    </li>
                  ))}
                </ol>
              </>
            )}
          </div>
        )}
        <Ambi
          size={270}
          gelembung="atas"
          className="ambi-soal"
          kata={gembok || memuat ? "Pilih satu modul. Baca sebentar, lalu kerjakan lima soal." : cheer({ ...all, streak: run })}
          suasana={all.complete ? "bangga" : "senang"}
        />
      </section>

      {/* Modul: lima batang. Isi batang = bagian yang sudah selesai. */}
      <section ref={daftar} className="scroll-mt-[calc(var(--nav)+0.5rem)]">
        <h2 className="sr-only">Modul belajar</h2>
        <div className="-mx-5 flex snap-x scroll-px-5 gap-2.5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-5 md:gap-3 md:px-0">
          {modules.map((m, i) => {
            const s = stats(
              m.subs.map((x) => x.id),
              progress,
            );
            const aktif = m.id === modul.id;
            return (
              <button
                key={m.id}
                type="button"
                data-jelma={`batang-${i + 1}`}
                aria-pressed={aktif}
                onClick={() => setPilih(m.id)}
                className={`batang-modul relative flex h-[132px] w-[128px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl p-4 text-left md:h-[190px] md:w-auto md:p-5 ${aktif ? "bg-fg text-bg" : "bg-surface"}`}
              >
                {!gembok && ready && <span aria-hidden className={`absolute inset-x-0 bottom-0 origin-bottom transition-[height] duration-700 ${aktif ? "bg-accent" : "bg-select"}`} style={{ height: `${s.pct}%` }} />}
                <span className={`relative font-display text-[28px] leading-none tracking-[-0.04em] md:text-[42px] ${aktif && s.pct > 82 && !gembok ? "text-on-accent" : ""}`}>{m.id}</span>
                <span className={`relative text-[13px] md:text-[14px] ${aktif && s.pct > 14 && !gembok ? "text-on-accent" : aktif ? "" : "text-muted"}`}>
                  {gembok || !ready ? `${m.subs.length} materi` : `${s.done} / ${s.total}`}
                  <span className="sr-only">{gembok || !ready ? "" : " selesai"}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div key={modul.id} className="mt-8 md:mt-10">
          <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
            <h3 className="anim-fade-up font-display text-[26px] tracking-[-0.03em] md:text-[34px]">{modul.judul}</h3>
            {!gembok && <p className="text-[14px] text-muted">Nilai latihan {PASS_PCT}% ke atas dapat tanda hijau.</p>}
          </div>
          <ol
            className="nanti mt-4 grid gap-x-10 [--tinggi:calc(var(--n)*67px)] lg:grid-cols-2 lg:[--tinggi:calc(var(--n)*33px)]"
            style={{ "--n": modul.subs.length } as React.CSSProperties}
          >
            {modul.subs.map((sub, i) => {
              const e = progress[sub.id];
              const kunci = gembok && i >= GRATIS;
              const lanjut = !gembok && ready && next?.sub.id === sub.id;
              return (
                <li key={sub.id} className="baris-tumbuh border-b border-line" style={{ animationDelay: `${Math.min(i, 14) * 24}ms` }}>
                  <Link
                    href={`/latihan/${modul.slug}/${sub.slug}`}
                    className={`group flex min-h-[60px] items-center gap-4 py-3 transition-[padding,color] duration-300 hover:pl-2 ${kunci ? "text-muted" : ""}`}
                  >
                    <span className="grid size-7 shrink-0 place-items-center">{kunci ? <Icon.Gembok /> : <StatusIcon entry={e} />}</span>
                    <span className="min-w-0 flex-1">
                      <span data-morph className="block w-fit text-[16px] leading-[1.4] font-medium">
                        {sub.judul}
                      </span>
                      {lanjut && <span className="text-[13px] font-medium text-accent-ink">Lanjut dari sini</span>}
                      <span className="sr-only">{kunci ? "Terkunci, perlu masuk" : statusText(e)}</span>
                    </span>
                    <span className="shrink-0 text-[13px] text-muted tabular-nums">{sub.menit} mnt</span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Tanpa akun tidak ada yang bisa tuntas, jadi sertifikat tidak ditampilkan */}
      {!gembok && ready && (
        <section>
          <h2 className="font-display text-[26px] tracking-[-0.03em] md:text-[34px]">Sertifikat</h2>
          <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
            {[...modules.map((m) => ({ slug: m.slug, kode: m.id, ids: m.subs.map((x) => x.id) })), { slug: "semua", kode: "Lengkap", ids: semua.map((x) => x.sub.id) }].map((c) => {
              const s = stats(c.ids, progress);
              return (
                <li key={c.slug}>
                  <Link href={`/latihan/sertifikat/${c.slug}`} className="kertas-3d block">
                    <span className={`flex aspect-[297/210] flex-col items-center justify-center gap-1.5 rounded-lg ${s.complete ? "bg-[#fbf8f1] text-[#0b1626] ring-2 ring-accent" : "bg-surface text-muted"}`}>
                      <LogoMark size={16} />
                      <span className="font-display text-[18px] font-semibold">{c.kode}</span>
                    </span>
                    <span className={`mt-2.5 block text-[14px] ${s.complete ? "font-medium text-ok" : "text-muted"}`}>{s.complete ? "Siap diunduh" : `${s.done} / ${s.total}`}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <Link href="/latihan/bebas" className="group flex items-center justify-between gap-6 rounded-2xl bg-surface p-6 transition-colors hover:bg-select md:p-8">
        <span>
          <span data-morph className="block w-fit font-display text-[24px] tracking-[-0.03em] md:text-[30px]">
            Latihan bebas
          </span>
          <span className="text-[15px] text-muted">Pilih sendiri kategori dan jumlah soalnya.</span>
        </span>
        <Icon.ArrowLg className="shrink-0 transition-transform duration-300 group-hover:translate-x-1.5" />
      </Link>
    </div>
  );
}
