"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Ambi } from "@/components/ambi";
import { CountUp } from "@/components/count-up";
import { AiPanel, ExplainButton, ReportButton } from "@/components/explain";
import { Isi } from "@/components/gambar";
import { ThemeToggle } from "@/components/header";
import { reviewState } from "@/components/practice";
import { LoadingOverlay } from "@/components/loading";
import { Skeleton } from "@/components/skeleton";
import { Pilar } from "@/components/pilar";
import { ReviewList, type ReviewItem } from "@/components/review-list";
import { Icon, Logo, LogoMark, OptionButton, Spinner, TextSize, Tip } from "@/components/ui";
import { DEMO, getConfig, startTryout, storage, submitTryout, type ExamConfig, type Review, type TryoutSession } from "@/lib/bank";
import type { Breakdown } from "@/lib/scoring";
import { supabase, useUser } from "@/lib/supabase";
import { useTextScale } from "@/lib/text-scale";
import { UCAPAN } from "@/lib/ucapan";

type Saved = { session: TryoutSession; answers: Record<string, string>; flags: Record<string, boolean>; idx: number };
type Phase = "intro" | "exam" | "result" | "review" | "summary";
const KEY = "ambang:tryout"; // C4: jawaban tersimpan lokal sampai berhasil dikumpulkan
const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

export default function TryoutPage() {
  const user = useUser();
  const router = useRouter();
  const [config, setConfig] = useState<ExamConfig | null>(null);
  const [phase, setPhase] = useState<Phase>("intro");
  const [state, setState] = useState<Saved | null>(null);
  const [result, setResult] = useState<{ breakdown: Breakdown; review: Review } | null>(null);
  const [leftRaw, setLeft] = useState<number | null>(null); // null = timer belum dihitung
  const left = leftRaw ?? 0;
  const [busy, setBusy] = useState(false);
  // Ukuran teks soal & opsi pilihan peserta (A− / A+), diingat di perangkat dan dipakai juga di latihan dan materi
  const { scale, resize } = useTextScale();
  const [error, setError] = useState("");
  const [view, setView] = useState<string>("");
  const [ai, setAi] = useState<Record<string, { content?: string; error?: string }>>({});
  const confirmRef = useRef<HTMLDialogElement>(null);
  const listRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    getConfig().then(setConfig).catch((e) => setError(e.message));
    const saved = storage.get<Saved | null>(KEY, null);
    if (saved?.session?.questions?.length) {
      setState(saved);
      setPhase("exam");
    }
  }, []);

  useEffect(() => {
    if (state && phase === "exam") storage.set(KEY, state);
  }, [state, phase]);

  const session = state?.session;
  const q = session?.questions[state!.idx];
  const groups = useMemo(() => [...new Set(session?.questions.map((x) => x.group) ?? [])], [session]);
  useEffect(() => {
    if (q) setView(q.group);
  }, [q]);

  const submit = useCallback(async () => {
    if (!state || !config) return;
    confirmRef.current?.close();
    setBusy(true);
    setError("");
    try {
      const r = await submitTryout(state.session, state.answers, state.flags, config.passing_grade);
      setResult(r);
      setPhase("result");
      try {
        localStorage.removeItem(KEY);
      } catch {}
    } catch (e) {
      setError(`Gagal mengumpulkan: ${(e as Error).message}. Jawabanmu masih aman di perangkat ini, coba lagi.`);
    } finally {
      setBusy(false);
    }
  }, [state, config]);

  // Timer dihitung dari waktu mulai, jadi tetap benar setelah reload.
  useEffect(() => {
    if (phase !== "exam" || !session) return;
    const end = new Date(session.startedAt).getTime() + session.durationMin * 60_000;
    const tick = () => setLeft(Math.max(0, Math.round((end - Date.now()) / 1000)));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [phase, session]);
  const expired = phase === "exam" && leftRaw === 0;
  useEffect(() => {
    if (expired && !busy && !error) submit();
  }, [expired, busy, error, submit]);

  const go = useCallback((i: number) => setState((s) => (s && i >= 0 && i < s.session.questions.length ? { ...s, idx: i } : s)), []);
  const answer = useCallback(
    (optionId: string) => setState((s) => (s && phase === "exam" ? { ...s, answers: { ...s.answers, [s.session.questions[s.idx].id]: optionId } } : s)),
    [phase],
  );
  const flag = useCallback(
    () =>
      setState((s) => {
        if (!s || phase !== "exam") return s;
        const id = s.session.questions[s.idx].id;
        return { ...s, flags: { ...s.flags, [id]: !s.flags[id] } };
      }),
    [phase],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!state || !(phase === "exam" || phase === "review") || (e.target as HTMLElement).closest("input,textarea,dialog[open]")) return;
      const k = e.key.toLowerCase();
      const i = "abcde".indexOf(k);
      if (i >= 0 && q?.options[i]) answer(q.options[i].id);
      else if (e.key === "ArrowRight") go(state.idx + 1);
      else if (e.key === "ArrowLeft") go(state.idx - 1);
      else if (k === "r") flag();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [state, phase, q, answer, go, flag]);

  const begin = async () => {
    if (!config) return;
    setBusy(true);
    setError("");
    try {
      const s = await startTryout(config);
      if (!s.questions.length) throw new Error("Bank soal publik masih kosong.");
      setLeft(null);
      setState({ session: s, answers: {}, flags: {}, idx: 0 });
      setResult(null);
      setAi({});
      setPhase("exam");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const counts = useMemo(() => {
    const qs = session?.questions ?? [];
    const flagged = qs.filter((x) => state?.flags[x.id]).length;
    const answered = qs.filter((x) => state?.answers[x.id] && !state?.flags[x.id]).length;
    return { answered, flagged, empty: qs.length - answered - flagged, unanswered: qs.filter((x) => !state?.answers[x.id]).length };
  }, [session, state]);

  /* ---------- Intro ---------- */
  if (phase === "intro" || !state || !session || !q) {
    const needLogin = !!supabase && user === null;
    return (
      <Shell right={<ThemeToggle size={44} />}>
        {busy && (
          <LoadingOverlay
            label="Menyiapkan tryout"
            hint="Waktu baru berjalan setelah soal tampil."
          />
        )}
        <div className="mx-auto max-w-[1320px] px-5 pt-6 pb-16 md:px-10 md:pt-10">
          {/* Kembali hanya ada sebelum tryout dimulai; setelah mulai, keluar lewat tombol Selesai/Kumpulkan */}
          <button type="button" onClick={() => (history.length > 1 ? router.back() : router.push("/"))} className="link text-[14px] text-muted hover:text-fg">
            ← Kembali
          </button>
          <div className="mt-6 grid items-center gap-10 md:mt-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-16">
            <div className="flex flex-col items-start gap-8">
              {config ? (
                <h1 className="font-display text-[56px] leading-[0.96] tracking-[-0.05em] md:text-[104px]">
                  {config.per_category_count.reduce((t, p) => t + p.count, 0)} soal.
                  <br />
                  {config.duration_min} menit.
                </h1>
              ) : (
                <>
                  <h1 className="sr-only">Tryout SKD</h1>
                  {!error && <Skeleton className="h-[108px] w-full max-w-[520px] rounded-2xl md:h-[200px]" />}
                </>
              )}
              {config && (
                <dl className="grid w-full max-w-[560px] grid-cols-3 gap-6">
                  {config.per_category_count.map((p, i) => (
                    <div key={p.category} className="baris-tumbuh border-t-2 border-fg pt-3" style={{ animationDelay: `${i * 90}ms` }}>
                      <dt className="text-[15px] font-semibold">{p.category}</dt>
                      <dd className="text-[15px] leading-[1.5] text-muted">
                        {p.count} soal
                        <br />
                        ambang {config.passing_grade[p.category as keyof typeof config.passing_grade]}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
              <p className="max-w-[48ch] text-[16px] leading-[1.6] text-muted">
                Waktu terus berjalan walau halaman ditutup. Jawabanmu tersimpan di perangkat ini, dan pembahasannya terbuka setelah dikumpulkan.
              </p>
              {needLogin ? (
                <Link href="/masuk" className="btn btn-accent">
                  Masuk untuk mulai
                </Link>
              ) : (
                <button type="button" onClick={begin} disabled={busy || !config || user === undefined} className="btn btn-accent">
                  {busy && <Spinner />} Mulai sekarang
                </button>
              )}
              {DEMO && <p className="text-[14px] text-muted">Mode demo: soal contoh, riwayat hanya di browser ini.</p>}
              {error && (
                <p role="alert" className="text-[14px] text-danger">
                  {error}
                </p>
              )}
            </div>
            <Ambi size={300} kata={UCAPAN.tryout[0]} daftar={UCAPAN.tryout} gelembung="atas" className="ambi-soal" />
          </div>
        </div>
      </Shell>
    );
  }

  /* ---------- Hasil ---------- */
  if (phase === "result" && result) {
    const b = result.breakdown;
    return (
      <Shell right={<ThemeToggle size={44} />}>
        <div className="mx-auto max-w-[1320px] px-5 pt-8 pb-16 md:px-10 md:pt-12">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div className="flex flex-col items-start gap-7">
              <h1 className="flex flex-col gap-3">
                <span className="text-[17px] text-muted">Skor totalmu</span>
                <span className="font-display text-[104px] leading-[0.85] tracking-[-0.06em] md:text-[190px]">
                  <CountUp value={b.total} duration={1400} />
                </span>
              </h1>
              <Ambi
                size={170}
                kata={b.passed ? "Lewat ambang di semua subtes. Hebat!" : b.groups.every((g) => g.score < (g.passing ?? 0)) ? "Ini titik awalmu. Pilih satu subtes, kita kejar bareng." : `${b.groups.filter((g) => g.score < (g.passing ?? 0)).map((g) => g.code).join(" dan ")} belum lewat garis. Kita kejar, ya.`}
                daftar={UCAPAN.umum}
                suasana={b.passed ? "bangga" : "semangat"}
              />
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={() => (setPhase("summary"), window.scrollTo({ top: 0 }))} className="btn btn-accent">
                  Lihat pembahasan
                </button>
                <button type="button" onClick={begin} disabled={busy} className="btn btn-secondary">
                  {busy && <Spinner />} Tryout lagi
                </button>
              </div>
              <p className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-muted">
                <button type="button" onClick={() => (setPhase("review"), go(0))} className="link hover:text-fg">
                  Tinjau per soal
                </button>
                <Link href="/statistik" className="link hover:text-fg">
                  Buka statistik
                </Link>
              </p>
              {error && (
                <p role="alert" className="text-[14px] text-danger">
                  {error}
                </p>
              )}
            </div>
            <div>
              <Pilar className="h-[380px] md:h-[540px]" nilai={b.groups.map((g) => ({ kode: g.code, skor: g.score, maks: g.max, ambang: g.passing }))} />
              <p className="mt-4 text-center text-[14px] text-muted">Garis emas = ambang batas tiap subtes.</p>
            </div>
          </div>
        </div>
      </Shell>
    );
  }

  /* ---------- Ringkasan & pembahasan semua soal ---------- */
  if (phase === "summary" && result) {
    const items: ReviewItem[] = session.questions.map((x) => ({
      q: x,
      picked: state.answers[x.id],
      scores: result.review[x.id]?.scores ?? {},
      explanation: result.review[x.id]?.explanation ?? "",
    }));
    return (
      <Shell right={<ThemeToggle size={44} />}>
        <div className="mx-auto flex max-w-[860px] flex-col gap-6 px-5 py-8 md:py-12">
          <button type="button" onClick={() => setPhase("result")} className="link self-start text-[14px] text-muted hover:text-fg">
            ← Kembali ke hasil
          </button>
          <div className="anim-fade-up">
            <h1 className="font-display text-[40px] leading-[1.02] tracking-[-0.04em] md:text-[64px]">Pembahasan</h1>
            <p className="mt-3 text-[16px] text-muted">Mulai dari yang salah.</p>
          </div>
          <ReviewList items={items} onOpen={(i) => (setPhase("review"), go(i))} />
        </div>
      </Shell>
    );
  }

  /* ---------- Ujian / tinjau ---------- */
  const review = phase === "review" && result ? result.review[q.id] : null;
  const picked = state.answers[q.id];
  const flagged = !!state.flags[q.id];
  const last = state.idx === session.questions.length - 1;
  const low = phase === "exam" && leftRaw !== null && left <= 300;
  const explainReason = phase === "exam" ? "Terbuka setelah tryout dikumpulkan." : undefined;

  const timer = (
    <div
      role="timer"
      aria-label={`Sisa waktu ${fmt(left)}`}
      // 5 menit terakhir: berubah merah tanpa berkedip (kedipan melelahkan mata dan menambah panik)
      className={`flex items-center gap-2.5 rounded-md px-3 py-2 md:px-3.5 ${low ? "bg-danger text-bg" : "bg-accent text-on-accent"}`}
    >
      <span className="hidden text-[13px] font-medium md:inline">Sisa waktu</span>
      <span className="font-display text-[20px] font-semibold tracking-[-0.02em] tabular-nums md:text-[24px]">{fmt(left)}</span>
    </div>
  );

  const panel = (
    <QuestionPanel
      groups={groups}
      view={view}
      setView={setView}
      state={state}
      result={phase === "review" ? result : null}
      counts={counts}
      onPick={(i) => {
        go(i);
        listRef.current?.close();
      }}
    />
  );

  return (
    <div className="flex min-h-dvh flex-col">
      {busy && <LoadingOverlay label="Mengumpulkan jawaban" hint="Jangan tutup halaman ini dulu." />}
      {/* Topbar */}
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-bg px-5 py-3.5 md:px-10 md:py-[18px]">
        <div className="flex items-center gap-3 md:gap-5">
          <Link href="/" aria-label="Ambang, ke beranda" className="hidden md:block">
            <Logo />
          </Link>
          <LogoMark size={26} className="text-fg md:hidden" />
          <span className="hidden h-5 w-px bg-line md:block" />
          <span className="hidden text-[14px] font-medium text-muted md:inline">{config?.name ?? "Tryout SKD"}</span>
          <span className="font-display text-[16px] font-medium md:hidden">
            Soal {state.idx + 1}/{session.questions.length}
          </span>
        </div>
        <div className="flex items-center gap-2 md:gap-3">
          <TextSize scale={scale} resize={resize} size={40} />
          {phase === "exam" ? timer :<span className="rounded-md bg-accent px-3 py-2 font-display text-[19px] font-medium text-on-accent">{result?.breakdown.total}</span>}
          <span className="hidden md:inline-flex">
            {phase === "exam" ? (
              <button type="button" className="btn btn-secondary" onClick={() => confirmRef.current?.showModal()} disabled={busy}>
                {busy ? <Spinner /> : null} Selesai
              </button>
            ) : (
              <button type="button" className="btn btn-secondary" onClick={() => setPhase("result")}>
                Kembali ke hasil
              </button>
            )}
          </span>
        </div>
      </header>
      {/* Progres (mobile) */}
      <div className="h-[3px] bg-line md:hidden" aria-hidden>
        <div className="h-full bg-accent transition-[width] duration-500" style={{ width: `${((state.idx + 1) / session.questions.length) * 100}%` }} />
      </div>

      <div className="flex flex-1">
        <main
          className="flex min-w-0 flex-1 flex-col gap-5 px-5 pt-6 pb-32 md:gap-7 md:px-16 md:pt-12 md:pb-10"
          style={{ "--qs": scale } as React.CSSProperties}
        >
          <div className="flex items-center gap-3.5">
            <span className="hidden font-display text-[14px] font-medium text-accent-ink md:inline">
              Soal {state.idx + 1} dari {session.questions.length}
            </span>
            <span className="tag text-muted">{q.categoryName}</span>
            {phase === "review" && !picked && <span className="tag text-danger">Tidak dijawab</span>}
          </div>
          {/* Huruf baca (bukan huruf judul yang rapat) agar soal panjang nyaman dibaca selama 100 menit */}
          {/* Satu pembungkus berkunci: soal dan pilihannya masuk bersama saat berpindah nomor */}
          <div key={q.id} className="q-in flex flex-col gap-5 md:gap-7">
            <h1 className="max-w-[720px] text-[calc(1.25rem*var(--qs,1))] leading-[1.55] font-medium [text-wrap:pretty] md:text-[calc(1.5rem*var(--qs,1))]">
              <Isi teks={q.body} ukuran={72} />
            </h1>
            <div className="flex max-w-[720px] flex-col gap-2 md:gap-2.5" role="group" aria-label="Pilihan jawaban">
              {q.options.map((o) => (
                <OptionButton
                  key={o.id}
                  label={o.label}
                  body={o.body}
                  onClick={() => answer(o.id)}
                  disabled={phase !== "exam"}
                  state={review ? reviewState(q, o.label, picked, review.scores) : picked === o.id ? "selected" : "default"}
                  score={review && q.type === "weighted" ? review.scores[o.label] : undefined}
                />
              ))}
            </div>
          </div>

          {review && (
            <div className="anim-fade-up flex max-w-[720px] flex-col gap-3">
              <div className="card p-4 md:p-5">
                <p className="eyebrow">Pembahasan</p>
                <p className="mt-2 text-[calc(1rem*var(--qs,1))] leading-[1.6]">{review.explanation || "Belum ada pembahasan singkat."}</p>
              </div>
              <AiPanel questionId={q.id} {...ai[q.id]} />
              <ReportButton questionId={q.id} kind="soal" />
            </div>
          )}

          {/* Jelaskan (mobile) */}
          <div className={`flex max-w-[720px] flex-col gap-3 md:hidden ${phase === "exam" ? "hidden" : ""}`}>
            <ExplainButton full questionId={q.id} disabledReason={explainReason} onResult={(r) => setAi((x) => ({ ...x, [q.id]: r }))} />
            <p className="text-[12px] text-muted">{explainReason ?? "Penjelasan dibuat AI dan bisa keliru."}</p>
          </div>

          {error && <p className="max-w-[720px] text-[14px] text-danger">{error}</p>}

          <div className="hidden flex-1 md:block" />
          {/* Aksi (desktop) */}
          <div className="hidden max-w-[720px] items-center gap-3 md:flex">
            <button type="button" className="btn btn-secondary" onClick={() => go(state.idx - 1)} disabled={state.idx === 0}>
              Sebelumnya
            </button>
            {phase === "exam" && (
              <button type="button" aria-pressed={flagged} onClick={flag} className="btn btn-secondary py-3.5 pr-[18px] pl-4">
                <span className={`size-3.5 rounded-[4px] border-[1.5px] border-accent transition-colors ${flagged ? "bg-accent" : ""}`} />
                Ragu-ragu
              </button>
            )}
            <div className="flex-1" />
            {phase !== "exam" && <ExplainButton questionId={q.id} disabledReason={explainReason} onResult={(r) => setAi((x) => ({ ...x, [q.id]: r }))} />}
            <NextButton last={last} phase={phase} onNext={() => go(state.idx + 1)} onFinish={() => (phase === "exam" ? confirmRef.current?.showModal() : setPhase("result"))} />
          </div>
        </main>

        <aside className="hidden w-[380px] shrink-0 border-l border-line md:block">
          <div className="sticky top-[85px] flex h-[calc(100dvh-85px)] flex-col gap-[22px] overflow-y-auto p-10">{panel}</div>
        </aside>
      </div>

      {/* Bottom bar (mobile) */}
      <nav aria-label="Navigasi soal" className="fixed inset-x-0 bottom-0 z-20 flex items-center gap-2 border-t border-line bg-bg px-5 pt-3.5 pb-[max(14px,env(safe-area-inset-bottom))] md:hidden">
        <button type="button" aria-label="Daftar soal" className="icon-btn size-12" onClick={() => listRef.current?.showModal()}>
          <Icon.Grid />
        </button>
        <button type="button" aria-label="Soal sebelumnya" className="icon-btn size-12" onClick={() => go(state.idx - 1)} disabled={state.idx === 0}>
          <Icon.Back />
        </button>
        {phase === "exam" && (
          <button type="button" aria-label={flagged ? "Hapus tanda ragu-ragu" : "Tandai ragu-ragu"} aria-pressed={flagged} className="icon-btn size-12" onClick={flag}>
            <span className={`size-4 rounded-[4px] border-[1.5px] border-accent transition-colors ${flagged ? "bg-accent" : ""}`} />
          </button>
        )}
        <div className="flex-1">
          <NextButton full last={last} phase={phase} onNext={() => go(state.idx + 1)} onFinish={() => (phase === "exam" ? confirmRef.current?.showModal() : setPhase("result"))} />
        </div>
      </nav>

      {/* Daftar soal (mobile) */}
      <dialog ref={listRef} aria-label="Daftar soal" className="m-auto mb-0 w-full max-w-none rounded-t-2xl border border-line bg-bg p-5 text-fg" onClick={(e) => e.target === listRef.current && listRef.current?.close()}>
        <div className="mb-4 flex justify-end">
          <button type="button" aria-label="Tutup" className="icon-btn" onClick={() => listRef.current?.close()}>
            <Icon.Close />
          </button>
        </div>
        <div className="flex flex-col gap-5">{panel}</div>
        {phase === "exam" && (
          <button type="button" className="btn btn-primary mt-6 w-full" onClick={() => (listRef.current?.close(), confirmRef.current?.showModal())}>
            Kumpulkan tryout
          </button>
        )}
      </dialog>

      {/* Konfirmasi kumpulkan */}
      <dialog ref={confirmRef} aria-label="Kumpulkan tryout" className="m-auto w-[min(440px,calc(100vw-32px))] rounded-2xl border border-line bg-bg p-6 text-fg">
        <h2 className="font-display text-[26px] tracking-[-0.02em]">Kumpulkan sekarang?</h2>
        <p className="mt-3 text-[15px] leading-[1.55] text-muted">
          {counts.unanswered ? `${counts.unanswered} soal belum dijawab dan akan bernilai 0. ` : "Semua soal sudah dijawab. "}
          {counts.flagged ? `${counts.flagged} soal masih ditandai ragu-ragu. ` : ""}Sisa waktu {fmt(left)}.
        </p>
        <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <button type="button" className="btn btn-secondary" onClick={() => confirmRef.current?.close()}>
            Kembali
          </button>
          <button type="button" className="btn btn-accent" onClick={submit}>
            Kumpulkan
          </button>
        </div>
      </dialog>
    </div>
  );
}

function NextButton({ last, phase, onNext, onFinish, full }: { last: boolean; phase: Phase; onNext: () => void; onFinish: () => void; full?: boolean }) {
  return (
    <button type="button" onClick={last ? onFinish : onNext} className={`btn btn-accent ${full ? "w-full justify-between" : ""}`}>
      {last ? (phase === "exam" ? "Kumpulkan" : "Ke hasil") : "Berikutnya"} <Icon.Arrow />
    </button>
  );
}

function QuestionPanel({
  groups,
  view,
  setView,
  state,
  result,
  counts,
  onPick,
}: {
  groups: string[];
  view: string;
  setView: (g: string) => void;
  state: Saved;
  result: { review: Review } | null;
  counts: { answered: number; flagged: number; empty: number };
  onPick: (i: number) => void;
}) {
  const qs = state.session.questions;
  return (
    <>
      <h2 className="font-display text-[20px] tracking-[-0.02em]">Daftar soal</h2>
      <div className="flex rounded-lg border border-edge p-1" role="tablist" aria-label="Subtes">
        {groups.map((g) => (
          <button
            key={g}
            role="tab"
            type="button"
            aria-selected={view === g}
            onClick={() => setView(g)}
            className={`flex-1 rounded-md p-2 text-[14px] font-medium transition-colors duration-200 ${view === g ? "bg-fg text-bg" : "text-muted hover:text-fg"}`}
          >
            {g}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-2" role="tabpanel">
        {qs.map((x, i) => {
          if (x.group !== view) return null;
          const current = i === state.idx;
          const answered = !!state.answers[x.id];
          const flagged = !!state.flags[x.id];
          let cls = "border border-edge text-fg hover:border-fg hover:bg-select/40";
          if (result) {
            const sc = result.review[x.id]?.scores ?? {};
            const pickedLabel = x.options.find((o) => o.id === state.answers[x.id])?.label;
            const got = pickedLabel ? sc[pickedLabel] : 0;
            cls = !answered ? "border border-dashed border-edge text-muted" : got === Math.max(...Object.values(sc)) ? "bg-fg text-bg" : "bg-surface border border-edge text-fg";
          } else if (flagged) cls = "bg-accent text-on-accent";
          else if (answered) cls = "bg-fg text-bg";
          if (current) cls += answered || flagged ? " outline-2 outline-offset-2 outline-select-ring" : " !border-2 !border-select-ring bg-select";
          return (
            <button
              key={x.id}
              type="button"
              onClick={() => onPick(i)}
              aria-label={`Soal ${i + 1}${answered ? ", terjawab" : ""}${flagged ? ", ragu-ragu" : ""}`}
              aria-current={current ? "step" : undefined}
              className={`flex aspect-square items-center justify-center rounded-md text-[14px] font-semibold tabular-nums transition-colors duration-150 ${cls}`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
      {result ? (
        <ul className="flex flex-col gap-2.5 text-[14px] text-muted">
          <li className="flex items-center gap-2.5"><span className="size-4 rounded-[5px] bg-fg" /> Nilai penuh</li>
          <li className="flex items-center gap-2.5"><span className="size-4 rounded-[5px] border border-edge bg-surface" /> Kurang tepat</li>
          <li className="flex items-center gap-2.5"><span className="size-4 rounded-[5px] border border-dashed border-edge" /> Tidak dijawab</li>
        </ul>
      ) : (
        <ul className="flex flex-col gap-2.5 text-[14px] text-muted">
          <li className="flex items-center gap-2.5"><span className="size-4 rounded-[5px] bg-fg" /> Terjawab · {counts.answered}</li>
          <li className="flex items-center gap-2.5"><span className="size-4 rounded-[5px] bg-accent" /> Ragu-ragu · {counts.flagged}</li>
          <li className="flex items-center gap-2.5"><span className="size-4 rounded-[5px] border border-edge" /> Belum · {counts.empty}</li>
        </ul>
      )}
      <div className="hidden flex-1 md:block" />
      <div className="hidden flex-col gap-1.5 border-t border-line pt-4 md:flex">
        <p className="text-[13px] leading-[1.6] text-muted">Keyboard: A sampai E memilih, ← → pindah soal, R tandai ragu.</p>
      </div>
    </>
  );
}

function Shell({ children, right }: { children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="flex items-center justify-between px-5 py-3.5 md:px-10 md:py-[18px]">
        <Link href="/" aria-label="Ambang, ke beranda">
          <Logo />
        </Link>
        {right}
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}
