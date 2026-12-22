"use client";

import { useMemo, useState } from "react";
import type { Question } from "@/lib/bank";
import { AiPanel, ExplainButton, ReportButton } from "./explain";
import { Isi } from "./gambar";

export type ReviewItem = { q: Question; picked?: string; scores: Record<string, number>; explanation: string };
type Status = "benar" | "salah" | "kosong";

/** Status satu soal. TKP: nilai penuh dihitung "benar", di bawahnya "salah" (belum maksimal). */
function judge(it: ReviewItem) {
  const max = Math.max(0, ...Object.values(it.scores));
  const label = it.q.options.find((o) => o.id === it.picked)?.label;
  const got = label ? (it.scores[label] ?? 0) : 0;
  const status: Status = !label ? "kosong" : got === max ? "benar" : "salah";
  return { status, got, max, label };
}

const FILTERS: { id: "" | Status; label: string }[] = [
  { id: "", label: "Semua" },
  { id: "salah", label: "Salah" },
  { id: "kosong", label: "Kosong" },
  { id: "benar", label: "Benar" },
];

/**
 * Ringkasan pembahasan semua soal sekaligus. Pembahasan singkat tampil di setiap soal secara bawaan;
 * penjelasan AI diminta per soal. onOpen (opsional) membuka soal itu di tampilan satu soal.
 */
export function ReviewList({ items, aiDisabledReason, onOpen }: { items: ReviewItem[]; aiDisabledReason?: string; onOpen?: (index: number) => void }) {
  const [filter, setFilter] = useState<"" | Status>("");
  const [group, setGroup] = useState("");
  const [showExpl, setShowExpl] = useState(true);
  const [ai, setAi] = useState<Record<string, { content?: string; error?: string }>>({});

  const judged = useMemo(() => items.map((it, i) => ({ it, i, ...judge(it) })), [items]);
  const groups = useMemo(() => [...new Set(items.map((x) => x.q.group))], [items]);
  const inGroup = judged.filter((x) => !group || x.it.q.group === group);
  const shown = inGroup.filter((x) => !filter || x.status === filter);
  const count = (s: Status) => inGroup.filter((x) => x.status === s).length;
  const tkp = inGroup.filter((x) => x.it.q.type === "weighted" && x.label);

  return (
    <div className="flex flex-col gap-6">
      {/* Ringkasan */}
      <div className="grid grid-cols-3 overflow-hidden rounded-2xl border border-line bg-surface">
        {(
          [
            ["Benar", count("benar"), "text-fg"],
            ["Salah", count("salah"), "text-danger"],
            ["Kosong", count("kosong"), "text-muted"],
          ] as const
        ).map(([k, v, cls], i) => (
          <div key={k} className={`px-4 py-3 ${i ? "border-l border-edge" : ""}`}>
            <p className="text-[13px] font-medium text-muted">{k}</p>
            <p className={`font-display text-[28px] leading-tight tabular-nums ${cls}`}>{v}</p>
          </div>
        ))}
      </div>
      {tkp.length > 0 && (
        <p className="-mt-3 text-[14px] text-muted">
          TKP dihitung &quot;benar&quot; bila memilih opsi bernilai tertinggi (5). Rata-rata nilai TKP Anda:{" "}
          <strong className="text-fg">{(tkp.reduce((s, x) => s + x.got, 0) / tkp.length).toFixed(1)}</strong> dari 5.
        </p>
      )}

      {/* Filter */}
      <div className="flex flex-col gap-3">
        <div className="-mx-5 flex gap-1.5 overflow-x-auto px-5 md:mx-0 md:px-0" role="tablist" aria-label="Saring menurut hasil">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`shrink-0 rounded-lg border px-3.5 py-2 text-[14px] font-medium transition-colors ${filter === f.id ? "border-fg bg-fg text-bg" : "border-edge text-muted hover:text-fg"}`}
            >
              {f.label}
              <span className="ml-1.5 tabular-nums opacity-70">{f.id ? count(f.id) : inGroup.length}</span>
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          {groups.length > 1 ? (
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Saring menurut subtes">
              {["", ...groups].map((g) => (
                <button
                  key={g || "semua"}
                  type="button"
                  aria-pressed={group === g}
                  onClick={() => setGroup(g)}
                  className={`rounded-lg border px-3 py-1.5 text-[13px] font-medium transition-colors ${group === g ? "border-select-ring bg-select text-fg" : "border-edge text-muted hover:text-fg"}`}
                >
                  {g || "Semua subtes"}
                </button>
              ))}
            </div>
          ) : (
            <span />
          )}
          <label className="flex cursor-pointer items-center gap-2 text-[14px]">
            <input type="checkbox" className="size-4 accent-[var(--accent)]" checked={showExpl} onChange={(e) => setShowExpl(e.target.checked)} />
            Tampilkan pembahasan singkat
          </label>
        </div>
      </div>

      {/* Daftar soal */}
      {/* kunci berubah saat saringan diganti, sehingga daftar baru masuk dengan halus */}
      <ol key={`${filter}-${group}`} className="anim-fade-up flex flex-col gap-4">
        {shown.map(({ it, i, status, got, max, label }) => {
          const { q } = it;
          const badge =
            q.type === "weighted"
              ? status === "kosong"
                ? { text: "Tidak dijawab · 0", cls: "border-edge text-muted" }
                : { text: `Nilai ${got} dari ${max}`, cls: got === max ? "border-accent bg-accent text-on-accent" : "border-edge text-fg" }
              : {
                  benar: { text: "Benar · +5", cls: "border-accent bg-accent text-on-accent" },
                  salah: { text: "Salah · 0", cls: "border-danger text-danger" },
                  kosong: { text: "Tidak dijawab · 0", cls: "border-edge text-muted" },
                }[status];
          return (
            <li key={q.id} className={`flex flex-col gap-4 rounded-2xl border bg-surface p-4 md:p-6 ${status === "salah" && q.type !== "weighted" ? "border-danger/60" : "border-edge"}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[14px] text-muted">
                  <span className="font-display text-[16px] font-semibold text-fg">No. {i + 1}</span> · {q.categoryName}
                </p>
                <span className={`rounded-md border px-2.5 py-1 text-[13px] font-semibold ${badge.cls}`}>{badge.text}</span>
              </div>

              <p className="text-[17px] leading-[1.55] font-medium [text-wrap:pretty]">
                <Isi teks={q.body} ukuran={64} />
              </p>

              <ul className="flex flex-col gap-1.5">
                {q.options.map((o) => {
                  const isPick = o.id === it.picked;
                  const isKey = (it.scores[o.label] ?? 0) === max;
                  const wrongPick = isPick && !isKey;
                  return (
                    <li
                      key={o.id}
                      className={`flex items-start gap-3 rounded-xl border px-3 py-2.5 text-[15px] leading-[1.5] ${
                        isKey ? "border-accent bg-accent/10" : wrongPick ? "border-danger bg-danger/10" : "border-edge/60"
                      }`}
                    >
                      <span
                        className={`flex size-7 shrink-0 items-center justify-center rounded-md border font-display text-[13px] font-semibold ${
                          isKey ? "border-accent bg-accent text-on-accent" : wrongPick ? "border-danger text-danger" : "border-edge text-muted"
                        }`}
                      >
                        {o.label}
                      </span>
                      <span className={`flex-1 pt-0.5 ${wrongPick ? "line-through decoration-danger/70" : ""} ${!isKey && !isPick ? "text-muted" : ""}`}>{o.body}</span>
                      <span className="flex shrink-0 flex-wrap justify-end gap-1 pt-0.5">
                        {isPick && <span className="rounded border border-current px-1.5 py-0.5 text-[11px] font-semibold">Jawaban Anda</span>}
                        {isKey && q.type !== "weighted" && <span className="rounded border border-accent px-1.5 py-0.5 text-[11px] font-semibold text-accent-ink">Kunci</span>}
                        {q.type === "weighted" && <span className="px-1 text-[12px] font-semibold tabular-nums text-muted">+{it.scores[o.label] ?? 0}</span>}
                      </span>
                    </li>
                  );
                })}
              </ul>
              {!label && <p className="-mt-2 text-[13px] text-muted">Anda tidak menjawab soal ini.</p>}

              {showExpl && (
                <div className="rounded-xl bg-bg p-4">
                  <p className="text-[13px] font-semibold text-accent-ink">Pembahasan singkat</p>
                  <p className="mt-1 text-[15px] leading-[1.6] whitespace-pre-line">{it.explanation || "Belum ada pembahasan singkat untuk soal ini. Coba penjelasan AI."}</p>
                </div>
              )}

              <AiPanel questionId={q.id} {...ai[q.id]} />

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-3">
                  <ExplainButton questionId={q.id} disabledReason={aiDisabledReason} onResult={(r) => setAi((x) => ({ ...x, [q.id]: r }))} />
                  {onOpen && (
                    <button type="button" className="link text-[14px] text-muted hover:text-fg" onClick={() => onOpen(i)}>
                      Buka di tampilan soal
                    </button>
                  )}
                </div>
                <ReportButton questionId={q.id} kind="soal" />
              </div>
            </li>
          );
        })}
        {!shown.length && <li className="rounded-2xl border border-dashed border-edge p-8 text-center text-[15px] text-muted">Tidak ada soal untuk saringan ini.</li>}
      </ol>
    </div>
  );
}
