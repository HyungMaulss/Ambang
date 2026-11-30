"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { InlineLoader, LoadError } from "@/components/loading";
import { Mascot } from "@/components/mascot";
import { ProgressBar } from "@/components/materi-ui";
import { Icon, Spinner } from "@/components/ui";
import { listAttempts, storage } from "@/lib/bank";
import { fmtRasio, hanyaCat, kesiapan, matchJurusan, rasio, rekomendasi, saring, type Formasi, type Jawab, type Kandidat } from "@/lib/formasi";
import { ALL_SUBS } from "@/lib/materi";
import { useProgress } from "@/lib/progress";
import { stats } from "@/lib/progress-core";
import { supabase } from "@/lib/supabase";

const PAGE = 20;
const JENJANG = ["", "SMA", "D-III", "D-IV", "S-1", "S-2", "S-3"];
const COLS = "id,tahun,instansi,jabatan,lokasi,pendidikan,jenjang,jenis_formasi,kebutuhan,jml_prodi,pusat_daerah,syarat,tes_tambahan";
type Tab = "cek" | "saring" | "rekomendasi";

/** Kata kunci jurusan tanpa jenjang, mis. "S-1 Akuntansi" → "Akuntansi", untuk pencarian ilike. */
const kataKunci = (j: string) => j.replace(/^(s|d)\s*-?\s*[0-9iv]+\s*/i, "").trim();

export default function FormasiPage() {
  const [tab, setTab] = useState<Tab>("cek");
  const [jurusan, setJurusan] = useState("");
  const [jenjang, setJenjang] = useState("");
  const [list, setList] = useState<Kandidat[]>([]);
  useEffect(() => {
    setJurusan(storage.get("ambang:jurusan", ""));
    setJenjang(storage.get("ambang:jenjang", ""));
    setList(storage.get<Kandidat[]>("ambang:saring", []));
  }, []);
  const saveList = (l: Kandidat[]) => (setList(l), storage.set("ambang:saring", l));
  const addFromFormasi = (f: Formasi) =>
    saveList([
      ...list,
      {
        id: `f${f.id ?? Date.now()}`,
        jabatan: f.jabatan,
        instansi: f.instansi,
        pusat_daerah: f.pusat_daerah,
        lokasi: f.lokasi,
        kuota: f.kebutuhan || null,
        prodi: f.jml_prodi || null,
        syarat: f.syarat,
        jurusan: matchJurusan(f.pendidikan, jurusan) === 2 ? "ya" : "",
        syaratSiap: f.syarat ? "" : "tidak-ada",
        lokasiSiap: "",
        catatan: "",
      },
    ]);

  return (
    <div className="mx-auto flex max-w-[1240px] flex-col gap-8 px-5 pt-6 pb-20 md:px-10 md:pt-10">
      <header className="anim-fade-up flex flex-col gap-3">
        <p className="eyebrow">Formasi CPNS</p>
        <h1 className="font-display text-[36px] leading-[1.05] tracking-[-0.03em] md:text-[52px]">Cari formasi yang pas untukmu.</h1>
        <p className="max-w-[640px] text-[16px] leading-[1.6] text-muted">
          Cek formasi sesuai jurusan, saring sampai tinggal satu yang paling masuk akal, lalu lihat seberapa siap kamu menuju ke sana.
        </p>
      </header>

      {/* Jurusan dipakai di semua tab */}
      <section className="grid gap-3 rounded-3xl border border-line bg-surface p-5 sm:grid-cols-[1fr_160px] md:p-6">
        <label className="flex flex-col gap-1.5 text-[14px] font-medium">
          Jurusan di ijazahmu
          <input
            className="field font-normal"
            placeholder="Tulis persis, mis. S-1 Kesehatan Masyarakat"
            value={jurusan}
            onChange={(e) => (setJurusan(e.target.value), storage.set("ambang:jurusan", e.target.value))}
          />
        </label>
        <label className="flex flex-col gap-1.5 text-[14px] font-medium">
          Jenjang
          <select className="field font-normal" value={jenjang} onChange={(e) => (setJenjang(e.target.value), storage.set("ambang:jenjang", e.target.value))}>
            {JENJANG.map((j) => (
              <option key={j} value={j}>
                {j || "Semua jenjang"}
              </option>
            ))}
          </select>
        </label>
      </section>

      <div className="-mx-5 flex gap-1.5 overflow-x-auto px-5 md:mx-0 md:px-0" role="tablist" aria-label="Bagian formasi">
        {(
          [
            ["cek", "Cek formasi"],
            ["saring", `Saring pilihanku${list.length ? ` (${list.length})` : ""}`],
            ["rekomendasi", "Rekomendasi & kesiapan"],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={tab === k}
            onClick={() => setTab(k)}
            className={`shrink-0 rounded-xl border px-4 py-2.5 text-[14px] font-medium transition-colors ${tab === k ? "border-fg bg-fg text-bg" : "border-line text-muted hover:text-fg"}`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "cek" && <CekFormasi jurusan={jurusan} jenjang={jenjang} onAdd={addFromFormasi} added={new Set(list.map((k) => k.id))} />}
      {tab === "saring" && <SaringPilihan list={list} save={saveList} />}
      {tab === "rekomendasi" && <Rekomendasi jurusan={jurusan} jenjang={jenjang} onAdd={addFromFormasi} />}

      <p className="text-[13px] leading-[1.6] text-muted">
        Data formasi diimpor admin Ambang dari SSCASN dan pengumuman resmi instansi, jadi bisa tertinggal dari yang terbaru. Selalu pastikan di{" "}
        <a className="underline" href="https://sscasn.bkn.go.id/daftar-formasi/" target="_blank" rel="noopener noreferrer">
          sscasn.bkn.go.id
        </a>
        . Cara saring dan rumus rasio diadaptasi dari panduan Pilih Formasi CPNS oleh @asn.motion; rasio adalah alat bantu, bukan aturan resmi dan bukan jaminan lolos.
      </p>
    </div>
  );
}

/* ---------- Cek formasi ---------- */

function CekFormasi({ jurusan, jenjang, onAdd, added }: { jurusan: string; jenjang: string; onAdd: (f: Formasi) => void; added: Set<string> }) {
  const [tes, setTes] = useState<"" | "cat" | "tambahan">("");
  const [q, setQ] = useState("");
  const [rows, setRows] = useState<Formasi[] | null>(null);
  const [count, setCount] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const fetchPage = useCallback(
    async (from: number) => {
      if (!supabase) return setRows([]);
      setBusy(true);
      setError("");
      let query = supabase.from("formasi").select(COLS, { count: "exact" }).order("kebutuhan", { ascending: false }).range(from, from + PAGE - 1);
      const k = kataKunci(jurusan).replace(/[%,()]/g, "");
      if (k) query = query.ilike("pendidikan", `%${k}%`);
      if (jenjang) query = query.eq("jenjang", jenjang);
      if (tes === "cat") query = query.eq("tes_tambahan", "");
      if (tes === "tambahan") query = query.neq("tes_tambahan", "");
      const s = q.trim().replace(/[%,()*]/g, "");
      if (s) query = query.or(`instansi.ilike.*${s}*,lokasi.ilike.*${s}*,jabatan.ilike.*${s}*`);
      const { data, count: c, error: e } = await query;
      setBusy(false);
      if (e) return setError(/formasi/.test(e.message) && /exist|schema cache/i.test(e.message) ? "Data formasi belum disiapkan admin." : e.message);
      setCount(c ?? 0);
      setRows((prev) => (from ? [...(prev ?? []), ...(data as Formasi[])] : (data as Formasi[])));
    },
    [jurusan, jenjang, tes, q],
  );
  useEffect(() => {
    const t = setTimeout(() => fetchPage(0), 350);
    return () => clearTimeout(t);
  }, [fetchPage]);

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="-mx-5 flex gap-1.5 overflow-x-auto px-5 md:mx-0 md:px-0" role="group" aria-label="Saring jenis tes">
          {(
            [
              ["", "Semua tes"],
              ["cat", "Hanya tes CAT"],
              ["tambahan", "Ada tes tambahan"],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              aria-pressed={tes === k}
              onClick={() => setTes(k)}
              className={`shrink-0 rounded-lg border px-3 py-2 text-[13px] font-medium transition-colors ${tes === k ? "border-select-ring bg-select text-fg" : "border-line text-muted hover:text-fg"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <input className="field md:max-w-[300px]" placeholder="Cari instansi, jabatan, lokasi…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Cari formasi" />
      </div>
      <p className="text-[13px] text-muted">
        &quot;Hanya tes CAT&quot; berarti seleksinya cukup SKD dan SKB berbasis komputer. &quot;Ada tes tambahan&quot; berarti ada tahap lain, misalnya wawancara, praktik, atau tes
        kesehatan.
      </p>

      {error && <LoadError message={error} onRetry={() => fetchPage(0)} />}
      {!rows && !error && <InlineLoader label="Mencari formasi…" />}
      {rows && !rows.length && !error && (
        <div className="rounded-3xl border border-dashed border-line p-8 text-center">
          <p className="font-medium">{supabase ? "Belum ada formasi yang cocok." : "Data formasi belum tersedia di mode demo."}</p>
          <p className="mt-1 text-[14px] text-muted">
            Coba tulis jurusan lebih singkat (mis. &quot;Akuntansi&quot;), ganti jenjang, atau tambahkan formasi secara manual di tab Saring pilihanku.
          </p>
        </div>
      )}
      {rows && rows.length > 0 && (
        <>
          <p className="text-[14px] text-muted">{count.toLocaleString("id-ID")} formasi ditemukan</p>
          <ul className="grid gap-3 md:grid-cols-2">
            {rows.map((f) => (
              <FormasiCard key={f.id} f={f} jurusan={jurusan} onAdd={onAdd} added={added.has(`f${f.id}`)} />
            ))}
          </ul>
          {rows.length < count && (
            <button type="button" className="btn btn-secondary self-center" disabled={busy} onClick={() => fetchPage(rows.length)}>
              {busy && <Spinner />} Muat lebih banyak
            </button>
          )}
        </>
      )}
    </section>
  );
}

function FormasiCard({ f, jurusan, onAdd, added, alasan }: { f: Formasi; jurusan: string; onAdd: (f: Formasi) => void; added: boolean; alasan?: string[] }) {
  const cocok = jurusan ? matchJurusan(f.pendidikan, jurusan) : 0;
  return (
    <li className="flex flex-col gap-3 rounded-3xl border border-line bg-surface p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-display text-[18px] leading-snug">{f.jabatan}</p>
          <p className="text-[14px] text-muted">
            {f.instansi}
            {f.pusat_daerah ? ` · ${f.pusat_daerah}` : ""}
          </p>
        </div>
        <span className={`shrink-0 rounded-lg px-2.5 py-1 text-[12px] font-semibold ${hanyaCat(f) ? "bg-ok text-on-ok" : "border border-accent text-accent-ink"}`}>
          {hanyaCat(f) ? "Hanya tes CAT" : "Ada tes tambahan"}
        </span>
      </div>
      <dl className="grid grid-cols-3 gap-2 text-center">
        {(
          [
            ["Kuota", f.kebutuhan || "-"],
            ["Prodi", f.jml_prodi || "-"],
            ["Rasio", fmtRasio(rasio(f.kebutuhan, f.jml_prodi))],
          ] as const
        ).map(([k, v]) => (
          <div key={k} className="rounded-xl bg-bg px-2 py-2">
            <dt className="text-[11px] text-muted">{k}</dt>
            <dd className="font-display text-[18px] tabular-nums">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="text-[13px] leading-[1.5] text-muted">
        <span className="font-medium text-fg">Lokasi:</span> {f.lokasi || "-"} · <span className="font-medium text-fg">{f.jenis_formasi}</span>
        {f.tahun ? ` · ${f.tahun}` : ""}
      </p>
      <details className="text-[13px] leading-[1.5]">
        <summary className="text-muted">
          Kualifikasi pendidikan{" "}
          {jurusan && <span className={cocok === 2 ? "text-ok" : cocok ? "text-accent-ink" : "text-muted"}>{cocok === 2 ? "(jurusanmu tercantum)" : cocok ? "(mirip, cek persis)" : ""}</span>}
        </summary>
        <p className="mt-1.5 whitespace-pre-line">{f.pendidikan}</p>
      </details>
      {(f.syarat || f.tes_tambahan) && (
        <p className="text-[13px] text-muted">
          {f.syarat && (
            <>
              <span className="font-medium text-fg">Syarat:</span> {f.syarat}.{" "}
            </>
          )}
          {f.tes_tambahan && (
            <>
              <span className="font-medium text-fg">Tes tambahan:</span> {f.tes_tambahan}.
            </>
          )}
        </p>
      )}
      {alasan && (
        <p className="flex flex-wrap gap-1.5">
          {alasan.map((a) => (
            <span key={a} className="rounded-md bg-select px-2 py-0.5 text-[12px] font-medium">
              {a}
            </span>
          ))}
        </p>
      )}
      <button type="button" className="btn btn-secondary mt-auto justify-between py-2.5 text-[14px]" disabled={added} onClick={() => onAdd(f)}>
        {added ? "Sudah di daftar saringan" : "Tambah ke saringan"} {!added && <Icon.Arrow />}
      </button>
    </li>
  );
}

/* ---------- Saring pilihanku ---------- */

const blank = (): Kandidat => ({ id: `m${Date.now()}`, jabatan: "", instansi: "", pusat_daerah: "", lokasi: "", kuota: null, prodi: null, syarat: "", jurusan: "", syaratSiap: "", lokasiSiap: "", catatan: "" });

function SaringPilihan({ list, save }: { list: Kandidat[]; save: (l: Kandidat[]) => void }) {
  const hasil = useMemo(() => saring(list), [list]);
  const top = hasil
    .map((h, i) => ({ h, k: list[i] }))
    .filter((x) => x.h.peringkat)
    .sort((a, b) => a.h.peringkat! - b.h.peringkat!)
    .slice(0, 3);
  const n = (s: string) => hasil.filter((h) => h.status === s).length;
  const update = (i: number, patch: Partial<Kandidat>) => save(list.map((k, j) => (j === i ? { ...k, ...patch } : k)));

  return (
    <section className="flex flex-col gap-5">
      <div className="grid gap-3 sm:grid-cols-3">
        {[0, 1, 2].map((r) => {
          const t = top[r];
          return (
            <div key={r} className={`rounded-3xl border p-4 ${r === 0 && t ? "border-accent bg-accent/10" : "border-line bg-surface"}`}>
              <p className="text-[12px] font-semibold text-muted">KANDIDAT #{r + 1}</p>
              <p className="mt-1 truncate font-display text-[18px]">{t ? t.k.jabatan || "(tanpa nama)" : "-"}</p>
              <p className="truncate text-[13px] text-muted">{t ? `Rasio ${fmtRasio(t.h.rasio)}${t.k.lokasi ? ` · ${t.k.lokasi}` : ""}` : "Belum ada yang lolos saringan"}</p>
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px]">
        <span>
          Ditulis <strong>{list.length}</strong>
        </span>
        <span className="text-ok">
          Lanjut <strong>{n("Lanjut")}</strong>
        </span>
        <span className="text-danger">
          Dicoret <strong>{n("Coret")}</strong>
        </span>
        <span className="text-accent-ink">
          Lengkapi dulu <strong>{n("Lengkapi dulu")}</strong>
        </span>
      </div>
      <p className="text-[14px] text-muted">
        Tulis semua formasi yang jurusannya cocok dengan ijazahmu, isi kuota dan jumlah prodi dari detail formasi, lalu jawab tiga pertanyaan dengan jujur. Satu jawaban
        &quot;Tidak&quot; langsung mencoret formasinya.
      </p>

      <ol className="flex flex-col gap-3">
        {list.map((k, i) => {
          const h = hasil[i];
          const coret = h.status === "Coret";
          return (
            <li
              key={k.id}
              className={`flex flex-col gap-3 rounded-3xl border p-4 md:p-5 ${h.peringkat === 1 ? "border-accent bg-accent/10" : coret ? "border-line opacity-70" : "border-line bg-surface"}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`rounded-lg px-2.5 py-1 text-[12px] font-semibold ${h.status === "Lanjut" ? "bg-ok text-on-ok" : coret ? "bg-danger text-bg" : "border border-accent text-accent-ink"}`}
                >
                  {h.status}
                  {h.peringkat ? ` · peringkat ${h.peringkat}` : ""}
                </span>
                <span className="text-[13px] text-muted">
                  Rasio <strong className="text-fg">{fmtRasio(h.rasio)}</strong> · {h.alasan}
                </span>
              </div>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                <input className={`field ${coret ? "line-through" : ""}`} placeholder="Nama jabatan" value={k.jabatan} onChange={(e) => update(i, { jabatan: e.target.value })} aria-label="Nama jabatan" />
                <input className="field" placeholder="Instansi" value={k.instansi} onChange={(e) => update(i, { instansi: e.target.value })} aria-label="Instansi" />
                <input className="field" placeholder="Lokasi penempatan" value={k.lokasi} onChange={(e) => update(i, { lokasi: e.target.value })} aria-label="Lokasi" />
                <div className="grid grid-cols-2 gap-2">
                  <input className="field" type="number" min={0} placeholder="Kuota" value={k.kuota ?? ""} onChange={(e) => update(i, { kuota: e.target.value === "" ? null : Number(e.target.value) })} aria-label="Kuota" />
                  <input className="field" type="number" min={1} placeholder="Jml prodi" value={k.prodi ?? ""} onChange={(e) => update(i, { prodi: e.target.value === "" ? null : Number(e.target.value) })} aria-label="Jumlah prodi boleh daftar" />
                </div>
              </div>
              <div className="grid gap-2 sm:grid-cols-3">
                <Pilih label="Jurusan persis sama?" value={k.jurusan} onChange={(v) => update(i, { jurusan: v })} opsi={["ya", "tidak"]} />
                <Pilih label="Syarat tambahan sudah siap?" value={k.syaratSiap} onChange={(v) => update(i, { syaratSiap: v })} opsi={["ya", "tidak", "tidak-ada"]} />
                <Pilih label="Siap tinggal di lokasinya?" value={k.lokasiSiap} onChange={(v) => update(i, { lokasiSiap: v })} opsi={["ya", "tidak"]} />
              </div>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <input className="field flex-1" placeholder="Catatan pribadimu (opsional)" value={k.catatan} onChange={(e) => update(i, { catatan: e.target.value })} aria-label="Catatan pribadi" />
                <button type="button" className="link text-[14px] text-danger" onClick={() => save(list.filter((_, j) => j !== i))}>
                  Hapus
                </button>
              </div>
            </li>
          );
        })}
      </ol>
      <button type="button" className="btn btn-secondary self-start" onClick={() => save([...list, blank()])}>
        Tambah formasi manual
      </button>
    </section>
  );
}

function Pilih({ label, value, onChange, opsi }: { label: string; value: Jawab; onChange: (v: Jawab) => void; opsi: Jawab[] }) {
  const nama: Record<string, string> = { ya: "Ya", tidak: "Tidak", "tidak-ada": "Tidak ada syarat" };
  return (
    <label className="flex flex-col gap-1 text-[13px] font-medium">
      {label}
      <select className={`field font-normal ${value === "tidak" ? "border-danger" : ""}`} value={value} onChange={(e) => onChange(e.target.value as Jawab)}>
        <option value="">Pilih…</option>
        {opsi.map((o) => (
          <option key={o} value={o}>
            {nama[o]}
          </option>
        ))}
      </select>
    </label>
  );
}

/* ---------- Rekomendasi & kesiapan ---------- */

function Rekomendasi({ jurusan, jenjang, onAdd }: { jurusan: string; jenjang: string; onAdd: (f: Formasi) => void }) {
  const progress = useProgress();
  const [attempts, setAttempts] = useState<Awaited<ReturnType<typeof listAttempts>> | null>(null);
  const [rows, setRows] = useState<Formasi[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    listAttempts()
      .then(setAttempts)
      .catch(() => setAttempts([]));
  }, []);
  useEffect(() => {
    const k = kataKunci(jurusan).replace(/[%,()]/g, "");
    if (!supabase || !k) return setRows([]);
    let q = supabase.from("formasi").select(COLS).ilike("pendidikan", `%${k}%`).limit(300);
    if (jenjang) q = q.eq("jenjang", jenjang);
    q.then(({ data, error: e }) => (e ? setError(e.message) : setRows(data as Formasi[])));
  }, [jurusan, jenjang]);

  const tryouts = (attempts ?? []).filter((a) => a.mode === "tryout" && a.score_breakdown);
  const best = tryouts.map((a) => a.score_breakdown!).sort((a, b) => b.total - a.total)[0] ?? null;
  const materi = stats(ALL_SUBS.map((x) => x.sub.id), progress);
  const siap = kesiapan({ best: best ? { total: best.total, passed: best.passed } : null, materiPct: materi.pct, tryoutCount: tryouts.length });
  const rek = rows ? rekomendasi(rows, jurusan) : [];

  return (
    <section className="flex flex-col gap-6">
      <div className="inverse grid gap-5 overflow-hidden rounded-3xl p-6 md:grid-cols-[1fr_auto] md:p-7">
        <div className="flex min-w-0 flex-col gap-3">
          <p className="text-[14px] text-muted">Kesiapanmu saat ini</p>
          <p className="font-display text-[30px] leading-tight">{siap.level}</p>
          <ProgressBar done={siap.pct} going={0} total={100} thick />
          <p className="rounded-2xl bg-surface px-4 py-3 text-[15px] leading-[1.55]">{siap.pesan}</p>
          <dl className="grid grid-cols-3 gap-2">
            {(
              [
                ["Tryout terbaik", best ? String(best.total) : "-"],
                ["Lewat ambang", best ? (best.passed ? "Ya" : "Belum") : "-"],
                ["Materi selesai", `${materi.pct}%`],
              ] as const
            ).map(([k, v]) => (
              <div key={k} className="rounded-2xl bg-surface px-3 py-2.5">
                <dt className="text-[12px] text-muted">{k}</dt>
                <dd className="font-display text-[20px]">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-2">
            <Link href="/latihan" className="btn btn-accent py-2.5 text-[14px]">
              Lanjut materi
            </Link>
            <Link href="/tryout" className="btn btn-secondary py-2.5 text-[14px]">
              Coba tryout
            </Link>
          </div>
        </div>
        <Mascot size={130} mood={siap.pct >= 80 ? "bangga" : "senang"} className="hidden self-center md:block" />
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="font-display text-[24px]">Rekomendasi formasi untukmu</h2>
        <p className="text-[14px] text-muted">Diurutkan dari jurusan yang tercantum persis, lalu rasio kursi per prodi terbesar, lalu kuota. Tetap cek syarat dan lokasinya.</p>
        {!jurusan.trim() && <p className="rounded-2xl border border-dashed border-line p-6 text-[14px] text-muted">Isi jurusan di atas dulu untuk melihat rekomendasi.</p>}
        {jurusan.trim() && error && <p className="text-[14px] text-danger">{error}</p>}
        {jurusan.trim() && !rows && !error && <InlineLoader label="Mencari rekomendasi…" minHeight={180} />}
        {jurusan.trim() && rows && !rek.length && (
          <p className="rounded-2xl border border-dashed border-line p-6 text-[14px] text-muted">
            {supabase ? "Belum ada formasi yang cocok dengan jurusan ini di data Ambang." : "Data formasi belum tersedia di mode demo."}
          </p>
        )}
        {rek.length > 0 && (
          <ul className="grid gap-3 md:grid-cols-2">
            {rek.map(({ f, alasan }) => (
              <FormasiCard key={f.id} f={f} jurusan={jurusan} onAdd={onAdd} added={false} alasan={alasan} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
