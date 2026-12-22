"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { practiceSet, storage, type Question } from "@/lib/bank";
import {
  findSub,
  GRATIS,
  nomorSub,
  PASS_PCT,
  terkunci,
  type Contoh,
  type Modul,
} from "@/lib/materi";
import {
  localDay,
  markProgress,
  useActivity,
  useProgress,
  useProgressReady,
} from "@/lib/progress";
import { cheer, quizStatus, stats, streak } from "@/lib/progress-core";
import type { Breakdown } from "@/lib/scoring";
import { supabase, useUser } from "@/lib/supabase";
import { useTextScale } from "@/lib/text-scale";
import { LoadingOverlay } from "./loading";
import { Mascot } from "./mascot";
import { Isi } from "./gambar";
import { MateriArt } from "./materi-art";
import { ProgressBar, StatusIcon, statusText } from "./materi-ui";
import { PracticeSession } from "./practice";
import { Skeleton } from "./skeleton";
import { Icon, TextSize } from "./ui";

const QUIZ_SIZE = 5;

/** Kartu penyemangat di kaki panel kiri. Kalimatnya dari cheer(), yang sama dengan
    gelembung ucapan Ambi di daftar materi, tapi dihitung atas modul ini saja. */
function Semangat({
  done,
  going,
  total,
  complete,
}: {
  done: number;
  going: number;
  total: number;
  complete: boolean;
}) {
  const hari = useActivity();
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-3">
      <Mascot
        size={52}
        mood={complete ? "bangga" : "senang"}
        className="shrink-0"
      />
      <p className="text-[13px] leading-[1.5] text-muted">
        {cheer({ done, going, total, streak: streak(hari, localDay()) })}
      </p>
    </div>
  );
}

/** Bagian mana yang sedang dibaca, untuk menyorotnya di outline kanan. */
function useBagianAktif(jumlah: number, kunci: string) {
  const [aktif, setAktif] = useState(0);
  useEffect(() => {
    const els = Array.from({ length: jumlah }, (_, i) =>
      document.getElementById(`bagian-${i}`),
    ).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const hitung = () => {
      let i = 0;
      els.forEach((el, k) => {
        if (el.getBoundingClientRect().top <= 140) i = k;
      });
      setAktif(i);
    };
    hitung();
    window.addEventListener("scroll", hitung, { passive: true });
    return () => window.removeEventListener("scroll", hitung);
  }, [jumlah, kunci]);
  return aktif;
}

/** Yang dilihat pengunjung tanpa akun pada sub-materi di luar jatah baca. */
function Terkunci({ modul, nomor }: { modul: Modul; nomor: number }) {
  return (
    <section className="anim-fade-up flex max-w-[720px] flex-col items-start gap-4 rounded-2xl border border-line bg-surface p-6 md:p-8">
      <span className="flex size-11 items-center justify-center rounded-full bg-select text-accent-ink">
        <Icon.Gembok />
      </span>
      <h2 className="font-display text-[24px] leading-tight tracking-[-0.02em] md:text-[28px]">
        Sub-materi ke-{nomor} terkunci
      </h2>
      <p className="text-[15px] leading-[1.6] text-muted">
        Tanpa akun, {GRATIS} sub-materi pertama tiap modul terbuka penuh. Masuk
        untuk membaca {modul.subs.length - GRATIS} sisanya di {modul.id},
        berikut latihan soal dan pembahasannya.
      </p>
      <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
        <Link
          href="/masuk"
          className="btn btn-primary justify-between sm:justify-center"
        >
          Masuk <Icon.Arrow />
        </Link>
        <Link
          href={`/latihan/${modul.slug}/${modul.subs[0].slug}`}
          className="btn btn-secondary justify-between sm:justify-center"
        >
          Baca yang terbuka <Icon.Arrow />
        </Link>
      </div>
    </section>
  );
}

export function MateriView({
  modulSlug,
  subSlug,
}: {
  modulSlug: string;
  subSlug: string;
}) {
  const found = findSub(modulSlug, subSlug)!;
  const { modul, sub, prev, next } = found;
  const progress = useProgress();
  const router = useRouter();
  const { scale, resize } = useTextScale();
  const ready = useProgressReady();
  const user = useUser();
  // user undefined berarti sesi belum terbaca: jangan kunci dulu, supaya isinya tidak berkedip
  const kunci = !!supabase && user === null && terkunci(modul, sub.id);
  // tanpa akun tidak ada progres sama sekali, jadi batang, status, dan kartu semangat tidak ditampilkan
  const tamu = !!supabase && user === null;
  const [quiz, setQuiz] = useState<Question[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [outcome, setOutcome] = useState<{ pct: number; pass: boolean } | null>(
    null,
  );
  // posisi panel kiri diingat antarhalaman; dibaca setelah hidrasi agar server dan klien tidak berbeda
  const [lipat, setLipat] = useState(false);
  useEffect(() => setLipat(storage.get("ambang:materi-lipat", false)), []);
  // panel kiri hanya dapat dilipat mulai lebar lg; di bawah itu ia pindah ke bawah dan tetap terpakai
  const [lebar, setLebar] = useState(false);
  useEffect(() => {
    const mq = matchMedia("(min-width: 1024px)");
    const on = () => setLebar(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const aturLipat = (v: boolean) => {
    setLipat(v);
    storage.set("ambang:materi-lipat", v);
  };
  const entry = progress[sub.id];
  const s = stats(
    modul.subs.map((x) => x.id),
    progress,
  );
  const nextHref = next ? `/latihan/${modul.slug}/${next.slug}` : "/latihan";
  const aktif = useBagianAktif(sub.bagian.length, sub.id);
  // perkiraan waktu baca tiap bagian pada 200 kata per menit, dibulatkan ke atas
  const menitBagian = sub.bagian.map((b) =>
    Math.max(
      1,
      Math.round(
        [b.judul, ...b.isi, ...(b.poin ?? [])].join(" ").split(/\s+/).length /
          200,
      ),
    ),
  );

  // membuka materi = kuning (sedang dipelajari); tidak menurunkan status yang sudah lebih tinggi
  useEffect(() => {
    // tunggu sesi terbaca dulu: kalau dicatat lebih awal, halaman terkunci telanjur jadi "sedang dipelajari"
    if (user !== undefined && !kunci) markProgress(sub.id, "baca");
    setQuiz(null);
    setOutcome(null);
  }, [sub.id, kunci, user]);

  const startQuiz = async () => {
    setLoading(true);
    setError("");
    try {
      const qs = await practiceSet(sub.bank ?? sub.id, QUIZ_SIZE);
      if (!qs.length)
        throw new Error("Belum ada soal latihan untuk sub-materi ini.");
      setOutcome(null);
      setQuiz(qs);
      document
        .getElementById("latihan")
        ?.scrollIntoView({ behavior: "smooth" });
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const onFinish = (b: Breakdown) => {
    const score = b.groups.reduce((t, g) => t + g.score, 0);
    const max = b.groups.reduce((t, g) => t + g.max, 0);
    const pct = max ? (score / max) * 100 : 0;
    markProgress(sub.id, quizStatus(pct, PASS_PCT), pct);
    setOutcome({ pct, pass: pct >= PASS_PCT });
  };

  const skip = () => {
    markProgress(sub.id, "lewati");
    router.push(nextHref);
  };

  return (
    <div
      className={`mx-auto grid max-w-[1440px] gap-x-0 gap-y-10 px-5 pt-6 pb-20 transition-[grid-template-columns] duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:px-10 md:pt-10 lg:grid-cols-[var(--kiri)_minmax(0,1fr)] xl:grid-cols-[var(--kiri)_minmax(0,1fr)_262px] xl:px-12 2xl:px-20`}
      style={{ "--kiri": lipat ? "0px" : undefined } as React.CSSProperties}
    >
      {loading && (
        <LoadingOverlay
          label="Menyiapkan latihan"
          hint={`Mengambil ${QUIZ_SIZE} soal ${sub.judul.split(":")[0]}.`}
        />
      )}

      {/* Daftar sub-materi modul ini */}
      <aside
        className="order-last min-w-0 overflow-hidden lg:order-first lg:sticky lg:top-[calc(var(--nav)+1rem)] lg:max-h-[calc(100dvh-var(--nav)-2rem)] lg:self-start"
        inert={lipat && lebar}
      >
        <div className="flex flex-col gap-4 lg:h-full lg:overflow-y-auto lg:pr-10 xl:pr-8">
          <Link
            href="/latihan"
            className="link self-start text-[14px] text-muted hover:text-fg"
          >
            ← Semua materi
          </Link>
          <div className="flex flex-col gap-2 rounded-2xl border border-line bg-surface p-4">
            <p className="font-display text-[14px] font-semibold text-accent-ink">
              {modul.id}
            </p>
            <p className="font-display text-[18px] leading-tight">
              {modul.judul}
            </p>
            {tamu ? (
              <p className="text-[13px] text-muted">
                {GRATIS} dari {modul.subs.length} terbuka tanpa akun
              </p>
            ) : ready ? (
              <>
                <ProgressBar done={s.done} going={s.going} total={s.total} />
                <p className="text-[13px] text-muted">
                  {s.pct}% · {s.done}/{s.total} selesai
                </p>
              </>
            ) : (
              <>
                <Skeleton className="h-2 w-full rounded-full" />
                <Skeleton className="h-3 w-28" />
              </>
            )}
          </div>
          <nav aria-label={`Sub-materi ${modul.id}`}>
            <ol className="flex flex-col">
              {modul.subs.map((x, i) => (
                <li key={x.id}>
                  <Link
                    href={`/latihan/${modul.slug}/${x.slug}`}
                    aria-current={x.id === sub.id ? "page" : undefined}
                    className={`flex items-start gap-3 rounded-lg px-3 py-2.5 text-[14px] transition-colors ${
                      x.id === sub.id
                        ? "bg-select font-medium text-fg"
                        : "text-muted hover:bg-surface hover:text-fg"
                    }`}
                  >
                    {tamu && i >= GRATIS ? (
                      <span className="mt-0.5 shrink-0">
                        <Icon.Gembok />
                      </span>
                    ) : (
                      <StatusIcon size="sm" entry={progress[x.id]} />
                    )}
                    <span>
                      {i + 1}. {x.judul.split(":")[0]}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
          {s.complete && (
            <Link
              href={`/latihan/sertifikat/${modul.slug}`}
              className="btn btn-accent justify-between"
            >
              Sertifikat {modul.id} <Icon.Arrow />
            </Link>
          )}
          {ready && !tamu && (
            <Semangat
              done={s.done}
              going={s.going}
              total={s.total}
              complete={s.complete}
            />
          )}
        </div>
      </aside>

      <article
        className="mx-auto flex w-full max-w-[880px] min-w-0 flex-col gap-6"
        style={{ "--qs": scale } as React.CSSProperties}
      >
        <header className="anim-fade-up flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3">
            <nav
              aria-label="Remah roti"
              className="flex min-w-0 items-center gap-2 text-[13px] text-muted"
            >
              <button
                type="button"
                onClick={() => aturLipat(!lipat)}
                aria-pressed={lipat}
                className="icon-btn hidden size-8 shrink-0 lg:inline-flex"
                title={
                  lipat
                    ? "Tampilkan daftar sub-materi"
                    : "Sembunyikan daftar sub-materi"
                }
              >
                <Icon.Panel />
                <span className="sr-only">
                  {lipat
                    ? "Tampilkan daftar sub-materi"
                    : "Sembunyikan daftar sub-materi"}
                </span>
              </button>
              <Link
                href="/latihan"
                className="shrink-0 rounded-md p-1 transition-colors hover:text-fg"
                aria-label="Semua materi"
              >
                <Icon.Home />
              </Link>
              <span aria-hidden className="text-line">
                /
              </span>
              <Link
                href="/latihan"
                className="truncate transition-colors hover:text-fg"
              >
                {modul.judul}
              </Link>
              <span aria-hidden className="hidden text-line sm:inline">
                /
              </span>
              <span className="hidden shrink-0 sm:inline">
                Sub-materi {modul.subs.indexOf(sub) + 1} dari{" "}
                {modul.subs.length} · ±{sub.menit} menit
              </span>
            </nav>
            <TextSize scale={scale} resize={resize} size={34} />
          </div>

          {/* Kepala sub-materi: satu bidang bernada aksen supaya tiap halaman punya pembuka, bukan langsung teks */}
          <div className="relative overflow-hidden rounded-3xl border border-line bg-select px-5 py-6 md:px-9 md:py-8">
            <MateriArt
              slug={sub.slug}
              modul={modul.id}
              className="pointer-events-none absolute right-2 bottom-0 w-[150px] text-fg opacity-20 select-none sm:right-5 sm:bottom-3 sm:w-[128px] sm:opacity-100 md:w-[150px] lg:w-[168px]"
            />
            <div className="relative flex flex-col gap-2.5 sm:pr-[140px] md:pr-[168px] lg:pr-[190px]">
              <span className="tag w-fit border-accent/60 text-[12px] font-semibold text-accent-ink">
                {modul.id}
              </span>
              <h1 className="font-display text-[27px] leading-[1.12] tracking-[-0.03em] md:text-[38px]">
                {sub.judul}
              </h1>
              <p className="max-w-[58ch] text-[calc(1rem*var(--qs,1))] leading-[1.6] text-muted">
                {sub.ringkas}
              </p>
            </div>
          </div>

          {tamu ? null : ready ? (
            <p
              className={`flex items-center gap-2 text-[14px] font-medium ${entry?.status === "selesai" ? "text-ok" : "text-accent-ink"}`}
            >
              <StatusIcon size="sm" entry={entry} /> {statusText(entry)}
            </p>
          ) : (
            <Skeleton className="h-4 w-36" />
          )}
          {sub.bagian.length > 2 && !kunci && (
            <nav
              aria-label="Isi halaman"
              className="flex flex-wrap gap-2 xl:hidden"
            >
              {sub.bagian.map((b, i) => (
                <a
                  key={b.judul}
                  href={`#bagian-${i}`}
                  className="tag text-[13px] transition-colors hover:border-fg"
                >
                  {i + 1}. {b.judul}
                </a>
              ))}
            </nav>
          )}
        </header>

        {kunci && (
          <Terkunci modul={modul} nomor={nomorSub(modul, sub.id) + 1} />
        )}
        {!kunci && (
          <>
            {/* Lembar bacaan: satu permukaan untuk seluruh bagian, supaya terbaca sebagai satu dokumen */}
            <div className="lembar bacaan anim-fade-up flex flex-col gap-10 md:gap-14">
              {sub.bagian.map((b, bi) => (
                <section
                  key={b.judul}
                  id={`bagian-${bi}`}
                  className="flex max-w-[66ch] scroll-mt-24 flex-col gap-4"
                >
                  <div className="flex flex-col gap-3">
                    <h2 className="flex items-baseline gap-3 font-display text-[calc(1.5rem*var(--qs,1))] leading-[1.2] tracking-[-0.02em]">
                      <span
                        aria-hidden
                        className="grid size-8 shrink-0 translate-y-0.5 place-items-center rounded-full bg-select font-sans text-[12px] font-semibold text-accent-ink tabular-nums"
                      >
                        {String(bi + 1).padStart(2, "0")}
                      </span>
                      <span>{b.judul}</span>
                    </h2>
                    <div aria-hidden className="h-px w-full bg-line">
                      <div className="h-px w-16 bg-accent" />
                    </div>
                  </div>
                  {b.isi.map((p, i) => (
                    <p
                      key={i}
                      className={`leading-[1.8] [text-wrap:pretty] ${bi === 0 && i === 0 ? "lede" : "text-[calc(1.0625rem*var(--qs,1))]"}`}
                    >
                      {p}
                    </p>
                  ))}
                  {b.poin && (
                    <ul className="mt-1 flex flex-col gap-2.5 rounded-xl border border-line bg-bg px-5 py-4 [&>li]:relative [&>li]:pl-5 [&>li]:before:absolute [&>li]:before:top-[0.68em] [&>li]:before:left-0 [&>li]:before:size-1.5 [&>li]:before:rounded-full [&>li]:before:bg-accent">
                      {b.poin.map((p) => {
                        // sebagian poin berbentuk "Istilah: penjelasan"; istilahnya ditebalkan agar daftar bisa dipindai
                        const n = p.indexOf(": ");
                        const label =
                          n > 2 && n < 42 && !p.slice(0, n).includes(",")
                            ? p.slice(0, n)
                            : null;
                        return (
                          <li
                            key={p}
                            className="text-[calc(1rem*var(--qs,1))] leading-[1.7] [text-wrap:pretty]"
                          >
                            {label ? (
                              <>
                                <strong className="font-sans font-semibold">
                                  {label}
                                </strong>
                                {p.slice(n + 1)}
                              </>
                            ) : (
                              p
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            <section className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 md:p-7">
              <h2 className="font-display text-[calc(1.375rem*var(--qs,1))] tracking-[-0.02em]">
                Contoh soal
              </h2>
              <p className="-mt-2 text-[15px] text-muted">
                Pilih jawaban untuk melihat pembahasannya. Contoh soal tidak
                dinilai.
              </p>
              {sub.contoh.map((c, i) => (
                <ContohSoal key={`${sub.id}-${i}`} c={c} n={i + 1} />
              ))}
            </section>

            {/* Latihan: wajib lulus untuk ceklis hijau, boleh dilewati (kuning) */}
            <section
              id="latihan"
              className="flex scroll-mt-6 flex-col gap-4 rounded-2xl border border-line bg-surface p-5 md:p-7"
            >
              {quiz && !outcome ? (
                <PracticeSession
                  key={quiz.map((q) => q.id).join()}
                  questions={quiz}
                  onFinish={onFinish}
                  onExit={() => setQuiz(null)}
                  exitLabel="Kembali ke materi"
                />
              ) : (
                <>
                  <div>
                    <p className="eyebrow">Latihan sub-materi</p>
                    <h2 className="mt-2 font-display text-[24px] leading-tight">
                      {QUIZ_SIZE} soal untuk mengunci pemahaman
                    </h2>
                    <p className="mt-2 max-w-[620px] text-[15px] leading-[1.6] text-muted">
                      {tamu
                        ? `Nilai minimal ${PASS_PCT}% untuk lulus. Tanpa akun, hasilnya tidak disimpan: soalnya boleh diulang sesering yang kamu mau, tapi tidak dihitung untuk sertifikat.`
                        : `Nilai minimal ${PASS_PCT}% untuk ceklis hijau. Kalau dilewati, statusnya kuning dan tidak dihitung untuk sertifikat.`}
                    </p>
                  </div>
                  {outcome && (
                    <div
                      className={`anim-fade-up flex flex-col gap-1 rounded-xl border-l-4 bg-bg py-3 pr-4 pl-4 ${outcome.pass ? "border-ok" : "border-accent"}`}
                      role="status"
                    >
                      <p
                        className={`font-display text-[20px] ${outcome.pass ? "text-ok" : "text-accent-ink"}`}
                      >
                        {outcome.pass
                          ? `Lulus! Nilai ${Math.round(outcome.pct)}%`
                          : `Nilai ${Math.round(outcome.pct)}%, butuh ${PASS_PCT}%`}
                      </p>
                      <p className="text-[15px] text-muted">
                        {!outcome.pass
                          ? "Baca ulang bagian yang belum dikuasai, lalu ulangi latihan dengan soal yang diacak ulang."
                          : tamu
                            ? "Masuk supaya hasil seperti ini tersimpan dan dihitung untuk sertifikat."
                            : "Sub-materi ini mendapat ceklis hijau."}
                      </p>
                    </div>
                  )}
                  {entry?.status === "selesai" && !outcome && (
                    <p className="text-[15px] font-medium text-ok">
                      Sudah lulus dengan nilai terbaik{" "}
                      {Math.round(entry.score ?? 0)}%. Anda boleh mengulang
                      untuk berlatih.
                    </p>
                  )}
                  {error && <p className="text-[14px] text-danger">{error}</p>}
                  <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                    {outcome?.pass ? (
                      <Link
                        href={nextHref}
                        className="btn btn-accent justify-between"
                      >
                        {next
                          ? `Lanjut: ${next.judul.split(":")[0]}`
                          : "Kembali ke semua materi"}{" "}
                        <Icon.Arrow />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={startQuiz}
                        disabled={loading}
                        className="btn btn-accent justify-between"
                      >
                        {outcome || entry?.status === "kurang"
                          ? "Ulangi latihan"
                          : entry?.status === "selesai"
                            ? "Latihan lagi"
                            : "Mulai latihan"}{" "}
                        <Icon.Arrow />
                      </button>
                    )}
                    {outcome?.pass && (
                      <button
                        type="button"
                        onClick={startQuiz}
                        disabled={loading}
                        className="btn btn-secondary"
                      >
                        Latihan lagi
                      </button>
                    )}
                    {entry?.status !== "selesai" && !outcome?.pass && (
                      <button
                        type="button"
                        onClick={skip}
                        className="btn btn-secondary"
                      >
                        Lewati latihan{next ? "" : " dan kembali"}
                      </button>
                    )}
                  </div>
                </>
              )}
            </section>

            <nav
              className="flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:justify-between"
              aria-label="Navigasi sub-materi"
            >
              {prev ? (
                <Link
                  href={`/latihan/${modul.slug}/${prev.slug}`}
                  className="btn btn-secondary justify-start"
                >
                  ← {prev.judul.split(":")[0]}
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link
                  href={nextHref}
                  className="btn btn-secondary justify-between"
                >
                  {next.judul.split(":")[0]} <Icon.Arrow />
                </Link>
              )}
            </nav>

            <section className="max-w-[720px] text-[13px] leading-[1.6] text-muted">
              <p className="font-medium text-fg">Rujukan</p>
              <ul className="mt-1 list-disc pl-5">
                {sub.rujukan.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
              <p className="mt-2">
                Disusun ulang dari sumber di atas. Cek kisi-kisi terbaru dari
                panitia.
              </p>
            </section>
          </>
        )}
      </article>

      {/* Outline bacaan: linimasa ringkas, bukan daftar penuh, agar hanya jadi penunjuk posisi */}
      <aside className={`${kunci ? "hidden" : "hidden xl:block"} xl:pl-8`}>
        <nav
          aria-label="Outline bacaan"
          className="sticky top-[calc(var(--nav)+1rem)] flex flex-col gap-2 rounded-2xl border border-line bg-surface p-3"
        >
          <p className="flex items-center gap-2 px-1 text-[12px] font-semibold tracking-[0.08em] text-muted uppercase">
            <Icon.Daftar /> Isi bacaan
          </p>
          <ol className="relative flex flex-col before:absolute before:top-3 before:bottom-3 before:left-[11px] before:w-px before:bg-line">
            {sub.bagian.map((b, i) => (
              <li key={b.judul}>
                <a
                  href={`#bagian-${i}`}
                  aria-current={i === aktif ? "true" : undefined}
                  className={`relative flex gap-2.5 rounded-lg px-1 py-1.5 transition-colors ${i === aktif ? "bg-select" : "hover:bg-bg"}`}
                >
                  <span
                    aria-hidden
                    className={`mt-[5px] size-2.5 shrink-0 rounded-full border-2 transition-colors ${
                      i === aktif
                        ? "border-accent bg-accent"
                        : "border-line bg-surface"
                    }`}
                  />
                  <span className="min-w-0">
                    <span
                      className={`block text-[12.5px] leading-[1.35] ${i === aktif ? "font-medium text-fg" : "text-muted"}`}
                    >
                      {b.judul}
                    </span>
                    <span className="block text-[11px] text-muted">
                      {menitBagian[i]} menit
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
          <a
            href="#latihan"
            className="mt-1 flex items-center gap-1.5 px-1 py-1 text-[12.5px] font-medium text-accent-ink transition-opacity hover:opacity-80"
          >
            Langsung ke latihan <Icon.Arrow />
          </a>
        </nav>
      </aside>
    </div>
  );
}

/** Contoh soal interaktif: pilih jawaban untuk membuka pembahasan. TKP menampilkan bobot tiap opsi. */
function ContohSoal({ c, n }: { c: Contoh; n: number }) {
  const [picked, setPicked] = useState<number | null>(null);
  const done = picked !== null;
  const max = c.bobot ? Math.max(...c.bobot) : 0;
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4 md:p-5">
      <p className="text-[13px] font-medium text-muted">Contoh {n}</p>
      <p className="text-[17px] leading-[1.55] font-medium [text-wrap:pretty]">
        <Isi teks={c.soal} ukuran={64} />
      </p>
      <div
        className="flex flex-col gap-1.5"
        role="group"
        aria-label={`Pilihan contoh ${n}`}
      >
        {c.opsi.map((o, i) => {
          const isKey = c.bobot ? c.bobot[i] === max : c.kunci === i;
          const isPick = picked === i;
          const tone = !done
            ? "border-edge hover:border-fg hover:bg-select/40"
            : isKey
              ? "border-accent bg-accent/10"
              : isPick
                ? "border-danger bg-danger/10"
                : "border-edge/50 text-muted";
          return (
            <button
              key={i}
              type="button"
              disabled={done}
              onClick={() => setPicked(i)}
              className={`flex items-start gap-3 rounded-xl border px-3 py-2.5 text-left text-[15px] leading-[1.5] transition-colors disabled:cursor-default ${tone}`}
            >
              <span className="w-5 shrink-0 font-display font-semibold">
                {"ABCDE"[i]}
              </span>
              <span className="flex-1">
                <Isi teks={o} ukuran={52} />
              </span>
              {done && c.bobot && (
                <span className="shrink-0 text-[13px] font-semibold tabular-nums">
                  +{c.bobot[i]}
                </span>
              )}
            </button>
          );
        })}
      </div>
      {done && (
        <div
          className="anim-fade-up flex flex-col gap-2 rounded-xl bg-bg p-4"
          aria-live="polite"
        >
          <p className="text-[14px] font-semibold">
            {c.bobot
              ? `Nilai pilihan Anda: ${c.bobot[picked]} dari ${max}`
              : picked === c.kunci
                ? "Benar."
                : `Belum tepat. Jawaban: ${"ABCDE"[c.kunci ?? 0]}.`}
          </p>
          <p className="text-[15px] leading-[1.6]">
            <Isi teks={c.bahas} ukuran={52} />
          </p>
          <button
            type="button"
            className="link self-start text-[13px] text-muted hover:text-fg"
            onClick={() => setPicked(null)}
          >
            Coba lagi
          </button>
        </div>
      )}
    </div>
  );
}
