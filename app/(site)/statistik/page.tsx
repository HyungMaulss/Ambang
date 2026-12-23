"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Ambi } from "@/components/ambi";
import { Pilar } from "@/components/pilar";
import { Skeleton } from "@/components/skeleton";
import { Tip } from "@/components/ui";
import { listAttempts, type Attempt } from "@/lib/bank";
import { supabase, useUser } from "@/lib/supabase";
import { UCAPAN } from "@/lib/ucapan";

const date = (s: string) => new Date(s).toLocaleDateString("id-ID", { day: "numeric", month: "short" });
const JUDUL = "font-display text-[26px] tracking-[-0.03em] md:text-[34px]";

/** Riwayat terakhir per akun, supaya membuka halaman ini lagi langsung menampilkan grafiknya sambil memuat yang terbaru. */
let ingatan: { uid?: string; rows: Attempt[] } | null = null;

export default function StatistikPage() {
  const user = useUser();
  const uid = user?.id;
  const [rows, setRows] = useState<Attempt[] | null>(() => (ingatan && ingatan.uid === uid ? ingatan.rows : null));
  const [error, setError] = useState("");

  useEffect(() => {
    if (supabase && !user) return;
    listAttempts()
      .then((r) => ((ingatan = { uid, rows: r }), setRows(r)))
      .catch((e) => setError(e.message));
  }, [user, uid]);

  const tryouts = useMemo(() => (rows ?? []).filter((r) => r.mode === "tryout" && r.score_breakdown).reverse(), [rows]);
  const weakest = useMemo(() => {
    const agg = new Map<string, { score: number; max: number; n: number }>();
    for (const r of rows ?? []) {
      if (r.mode !== "practice") continue;
      for (const g of r.score_breakdown?.groups ?? []) {
        const a = agg.get(g.code) ?? { score: 0, max: 0, n: 0 };
        agg.set(g.code, { score: a.score + g.score, max: a.max + g.max, n: a.n + g.total });
      }
    }
    return [...agg.entries()].map(([code, a]) => ({ code, pct: a.max ? a.score / a.max : 0, n: a.n })).sort((a, b) => a.pct - b.pct);
  }, [rows]);
  const latest = tryouts[tryouts.length - 1]?.score_breakdown;
  const maxTotal = Math.max(1, ...tryouts.map((t) => t.score_breakdown!.total));

  if (supabase && user === null)
    return (
      <Kosong judul="Masuk untuk melihat statistikmu." kata="Skormu kusimpan di akunmu. Masuk dulu, ya.">
        <Link href="/masuk" className="btn btn-accent">
          Masuk
        </Link>
      </Kosong>
    );
  if (error)
    return (
      <Kosong judul="Statistik gagal dimuat." kata="Coba muat ulang. Kalau masih sama, periksa internetmu." isi={error}>
        <button type="button" className="btn btn-secondary" onClick={() => location.reload()}>
          Muat ulang
        </button>
      </Kosong>
    );
  if (!rows)
    return (
      <div className="mx-auto flex max-w-[1320px] flex-col gap-10 px-5 pt-8 pb-20 md:px-10 md:pt-14" role="status" aria-label="Memuat statistik">
        <Skeleton className="h-16 w-[min(80%,560px)] rounded-xl" />
        <Skeleton className="h-[380px] w-full rounded-3xl" />
      </div>
    );
  if (!rows.length)
    return (
      <Kosong judul="Belum ada skor." kata="Kerjakan satu latihan dulu, nanti grafiknya kubuatkan.">
        <Link href="/latihan" className="btn btn-accent">
          Mulai latihan
        </Link>
      </Kosong>
    );

  const kurang = latest?.groups.filter((g) => g.score < (g.passing ?? 0)) ?? [];

  return (
    <div className="mx-auto flex max-w-[1320px] flex-col gap-16 px-5 pt-8 pb-20 md:gap-24 md:px-10 md:pt-14">
      {latest ? (
        <section className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div className="flex flex-col items-start gap-8">
            <h1 className="font-display text-[44px] leading-[1] tracking-[-0.045em] md:text-[76px]">
              {!kurang.length ? "Semua lewat ambang." : kurang.length === latest.groups.length ? "Belum ada yang lewat." : `${kurang.map((g) => g.code).join(" dan ")} belum lewat.`}
            </h1>
            <Ambi size={190} kata={kurang.length ? `Fokus ${kurang[0].code} dulu minggu ini.` : "Lihat, semua batangmu lewat garis!"} daftar={UCAPAN.tryout} suasana={kurang.length ? "semangat" : "bangga"} />
          </div>
          <div>
            <Pilar className="h-[360px] md:h-[500px]" nilai={latest.groups.map((g) => ({ kode: g.code, skor: g.score, maks: g.max, ambang: g.passing }))} />
            <p className="mt-4 text-center text-[14px] text-muted">Tryout terakhir, total {latest.total}. Garis emas = ambang batas.</p>
          </div>
        </section>
      ) : (
        <section className="flex flex-col items-start gap-6">
          <h1 className="font-display text-[44px] leading-[1] tracking-[-0.045em] md:text-[76px]">Belum pernah tryout.</h1>
          <Link className="btn btn-accent" href="/tryout">
            Coba tryout
          </Link>
        </section>
      )}

      {tryouts.length > 1 && (
        <section>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h2 className={JUDUL}>Dari tryout ke tryout</h2>
            <p className="flex items-center gap-2 text-[14px] text-muted">
              <span className="size-3 rounded-xs bg-accent" /> lolos ambang
            </p>
          </div>
          <div className="mt-8 flex h-60 items-end gap-2 md:gap-3" role="list" aria-label="Total skor per tryout">
            {tryouts.slice(-20).map((t, i) => {
              const b = t.score_breakdown!;
              return (
                <Tip key={t.id} label={`${date(t.started_at)}: ${b.total}, ${b.passed ? "lolos ambang" : "belum lolos"}`}>
                  <div role="listitem" tabIndex={0} className="group flex h-full max-w-20 flex-1 flex-col items-center justify-end gap-2">
                    <span className="text-[13px] font-medium tabular-nums">{b.total}</span>
                    <div
                      className={`anim-rise w-full rounded-t-sm transition-colors ${b.passed ? "bg-accent" : "bg-fg group-hover:bg-muted"}`}
                      style={{ height: `${(b.total / maxTotal) * 84}%`, animationDelay: `${i * 50}ms` }}
                    />
                  </div>
                </Tip>
              );
            })}
          </div>
        </section>
      )}

      {weakest.length > 0 && (
        <section>
          <h2 className={JUDUL}>Paling perlu dilatih</h2>
          <ol className="mt-6 grid gap-x-14 gap-y-5 md:grid-cols-2">
            {weakest.slice(0, 8).map((w, i) => (
              <li key={w.code} className="flex flex-col gap-2">
                <p className="flex justify-between gap-4 text-[16px]">
                  <span className={i === 0 ? "font-semibold" : ""}>{w.code}</span>
                  <span className="text-muted tabular-nums">
                    {Math.round(w.pct * 100)}%<span className="sr-only"> dari {w.n} soal</span>
                  </span>
                </p>
                <div className="h-2.5 overflow-hidden rounded-xs bg-surface">
                  <div className={`anim-draw h-full ${i === 0 ? "bg-accent" : "bg-fg"}`} style={{ width: `${w.pct * 100}%`, animationDelay: `${i * 70}ms` }} />
                </div>
              </li>
            ))}
          </ol>
          <Link href="/latihan/bebas" className="btn btn-secondary mt-8">
            Latih sekarang
          </Link>
        </section>
      )}
    </div>
  );
}

function Kosong({ judul, kata, isi, children }: { judul: string; kata: string; isi?: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto grid max-w-[1320px] items-center gap-10 px-5 pt-8 pb-16 md:px-10 md:pt-20 lg:grid-cols-[1fr_360px]">
      <div className="flex flex-col items-start gap-6">
        <h1 className="max-w-[14ch] font-display text-[44px] leading-[1] tracking-[-0.045em] md:text-[76px]">{judul}</h1>
        {isi && <p className="text-[15px] text-muted">{isi}</p>}
        {children}
      </div>
      <Ambi size={280} kata={kata} gelembung="atas" className="ambi-soal" />
    </section>
  );
}
