"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { InlineLoader, LoadError } from "@/components/loading";
import { Mascot } from "@/components/mascot";
import { ProgressBar } from "@/components/materi-ui";
import { Icon, Spinner } from "@/components/ui";
import { listAttempts, storage } from "@/lib/bank";
import {
  fmtGaji,
  fmtRasio,
  guessJenjang,
  hanyaCat,
  instansiInfo,
  kesiapan,
  matchJurusan,
  rasio,
  rekomendasi,
  saring,
  tanpaLampiran,
  type Formasi,
  type Jawab,
  type Kandidat,
} from "@/lib/formasi";
import { ALL_SUBS } from "@/lib/materi";
import { useProgress } from "@/lib/progress";
import { stats } from "@/lib/progress-core";
import { supabase } from "@/lib/supabase";

const PAGE = 20;
const JENJANG = ["", "SMA", "D-III", "D-IV", "S-1", "S-2", "S-3"];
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
          Cari formasi sesuai jurusanmu, saring, lalu cek kesiapanmu.
        </p>
      </header>

      {/* Jurusan dipakai di semua tab */}
      <section className="grid gap-3 rounded-3xl border border-line bg-surface p-5 sm:grid-cols-[1fr_160px] md:p-6">
        <ProdiCombobox
          value={jurusan}
          onChange={(v) => (setJurusan(v), storage.set("ambang:jurusan", v))}
          onPick={(p) => {
            const j = guessJenjang(p);
            setJurusan(p);
            storage.set("ambang:jurusan", p);
            if (JENJANG.includes(j)) (setJenjang(j), storage.set("ambang:jenjang", j));
          }}
        />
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
    </div>
  );
}

/* ---------- Pilih jurusan ---------- */

/** Kotak jurusan dengan saran dari seluruh prodi di data formasi. Tetap boleh mengetik bebas. */
function ProdiCombobox({ value, onChange, onPick }: { value: string; onChange: (v: string) => void; onPick: (p: string) => void }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [opsi, setOpsi] = useState<string[]>([]);
  const [aktif, setAktif] = useState(-1);
  const k = kataKunci(value).replace(/[%,()*]/g, "");

  useEffect(() => {
    if (!supabase || k.length < 2) return setOpsi([]);
    const t = setTimeout(async () => {
      const { data } = await supabase!.from("formasi_prodi").select("prodi").ilike("prodi", `%${k}%`).order("prodi").limit(40);
      setOpsi(((data as { prodi: string }[]) ?? []).map((d) => d.prodi));
      setAktif(-1);
    }, 200);
    return () => clearTimeout(t);
  }, [k]);

  const pick = (p: string) => (onPick(p), setOpen(false));
  const show = open && opsi.length > 0;
  return (
    <div className="relative flex flex-col gap-1.5 text-[14px] font-medium">
      <label htmlFor={id}>Jurusan di ijazahmu</label>
      <div className="relative">
        <Icon.Search className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted" />
        <input
          id={id}
          role="combobox"
          aria-expanded={show}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={aktif >= 0 ? `${id}-${aktif}` : undefined}
          autoComplete="off"
          className="field pl-9 font-normal"
          placeholder="Ketik jurusan, mis. Akuntansi"
          value={value}
          onChange={(e) => (onChange(e.target.value), setOpen(true))}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={(e) => {
            if (!show) return;
            if (e.key === "ArrowDown") (e.preventDefault(), setAktif((a) => Math.min(opsi.length - 1, a + 1)));
            else if (e.key === "ArrowUp") (e.preventDefault(), setAktif((a) => Math.max(0, a - 1)));
            else if (e.key === "Enter" && aktif >= 0) (e.preventDefault(), pick(opsi[aktif]));
            else if (e.key === "Escape") setOpen(false);
          }}
        />
      </div>
      {show && (
        <ul id={`${id}-list`} role="listbox" className="absolute top-full right-0 left-0 z-30 mt-1.5 max-h-[300px] overflow-y-auto rounded-2xl border border-edge bg-surface p-1.5 shadow-xl">
          {opsi.map((p, i) => {
            const j = guessJenjang(p);
            return (
              <li
                key={p}
                id={`${id}-${i}`}
                role="option"
                aria-selected={i === aktif}
                onMouseDown={(e) => (e.preventDefault(), pick(p))}
                onMouseEnter={() => setAktif(i)}
                className={`flex cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-[14px] font-normal ${i === aktif ? "bg-select" : ""}`}
              >
                {j && <span className="w-12 shrink-0 rounded-md border border-edge py-0.5 text-center text-[11px] font-semibold text-muted">{j}</span>}
                <span>{j ? p.replace(/^\S+\s+/, "") : p}</span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/* ---------- Cek formasi ---------- */

type Urut = "kuota" | "gaji" | "rasio" | "az";
const URUT: [Urut, string][] = [
  ["kuota", "Kuota terbanyak"],
  ["gaji", "Gaji tertinggi"],
  ["rasio", "Rasio kursi/prodi terbaik"],
  ["az", "Instansi A–Z"],
];
const BELUM = "Belum diumumkan";

function CekFormasi({ jurusan, jenjang, onAdd, added }: { jurusan: string; jenjang: string; onAdd: (f: Formasi) => void; added: Set<string> }) {
  const [tes, setTes] = useState<"" | "cat" | "tambahan">("");
  const [q, setQ] = useState("");
  const [instansi, setInstansi] = useState("");
  const [urut, setUrut] = useState<Urut>("kuota");
  const [daftarInstansi, setDaftarInstansi] = useState<{ instansi: string; kuota: number }[]>([]);
  const [rows, setRows] = useState<Formasi[] | null>(null);
  const [count, setCount] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const req = useRef(0);
  const sentinel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    supabase
      ?.from("formasi_instansi")
      .select("instansi,kuota")
      .order("instansi")
      .then(({ data }) => setDaftarInstansi((data as { instansi: string; kuota: number }[]) ?? []));
  }, []);

  const fetchPage = useCallback(
    async (from: number) => {
      if (!supabase) return setRows([]);
      const id = ++req.current;
      setBusy(true);
      setError("");
      let query = supabase.from("formasi").select("*", { count: "exact" });
      const k = kataKunci(jurusan).replace(/[%,()]/g, "");
      if (k) query = query.ilike("pendidikan", `%${k}%`);
      if (jenjang) query = query.ilike("jenjang", `%${jenjang}%`); // "S-1/D-IV" muncul di filter S-1 dan D-IV
      if (instansi) query = query.eq("instansi", instansi);
      if (tes === "cat") query = query.eq("tes_tambahan", "");
      if (tes === "tambahan") query = query.neq("tes_tambahan", "").neq("tes_tambahan", BELUM);
      const s = q.trim().replace(/[%,()*]/g, "");
      if (s) query = query.or(`instansi.ilike.*${s}*,lokasi.ilike.*${s}*,jabatan.ilike.*${s}*`);
      if (urut === "gaji") query = query.order("gaji_max", { ascending: false, nullsFirst: false });
      if (urut === "rasio") query = query.order("rasio", { ascending: false, nullsFirst: false });
      if (urut === "az") query = query.order("instansi").order("jabatan");
      const { data, count: c, error: e } = await query.order("kebutuhan", { ascending: false }).order("id").range(from, from + PAGE - 1);
      if (id !== req.current) return; // filter sudah berganti, hasil lama dibuang
      setBusy(false);
      if (e)
        return setError(
          /gaji_max|rasio/.test(e.message)
            ? "Urutan ini butuh pembaruan tabel. Admin perlu menjalankan ulang supabase/formasi.sql."
            : /formasi/.test(e.message) && /exist|schema cache/i.test(e.message)
              ? "Data formasi belum disiapkan admin."
              : e.message,
        );
      setCount(c ?? 0);
      setRows((prev) => (from ? [...(prev ?? []), ...(data as Formasi[])] : (data as Formasi[])));
    },
    [jurusan, jenjang, instansi, tes, q, urut],
  );
  useEffect(() => {
    const t = setTimeout(() => fetchPage(0), 300);
    return () => clearTimeout(t);
  }, [fetchPage]);

  // infinite scroll: muat halaman berikutnya saat penanda di bawah daftar mendekati layar
  const more = rows !== null && rows.length < count;
  useEffect(() => {
    const el = sentinel.current;
    if (!el || !more || busy || error) return;
    const io = new IntersectionObserver((e) => e[0].isIntersecting && fetchPage(rows!.length), { rootMargin: "600px" });
    io.observe(el);
    return () => io.disconnect();
  }, [more, busy, error, rows, fetchPage]);

  return (
    <section className="flex flex-col gap-4">
      <div className="grid gap-2.5 rounded-3xl border border-line bg-surface p-3 md:grid-cols-[1fr_260px_220px]">
        <label className="relative">
          <span className="sr-only">Cari jabatan, instansi, atau lokasi</span>
          <Icon.Search className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted" />
          <input className="field pl-9" placeholder="Cari jabatan, instansi, lokasi" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <label>
          <span className="sr-only">Kementerian atau lembaga</span>
          <select className="field" value={instansi} onChange={(e) => setInstansi(e.target.value)}>
            <option value="">Semua kementerian/lembaga</option>
            {daftarInstansi.map((d) => (
              <option key={d.instansi} value={d.instansi}>
                {instansiInfo(d.instansi).singkat} · {d.instansi}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="sr-only">Urutkan</span>
          <select className="field" value={urut} onChange={(e) => setUrut(e.target.value as Urut)}>
            {URUT.map(([k, label]) => (
              <option key={k} value={k}>
                Urut: {label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="-mx-5 flex gap-1.5 overflow-x-auto px-5 md:mx-0 md:px-0" role="group" aria-label="Saring jenis tes">
          {(
            [
              ["", "Semua tes"],
              ["cat", "Hanya CAT"],
              ["tambahan", "Ada tes tambahan"],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              aria-pressed={tes === k}
              onClick={() => setTes(k)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors ${tes === k ? "border-select-ring bg-select text-fg" : "border-line text-muted hover:text-fg"}`}
            >
              {label}
            </button>
          ))}
        </div>
        {rows && rows.length > 0 && <p className="text-[14px] text-muted">{count.toLocaleString("id-ID")} formasi</p>}
      </div>

      {error && <LoadError message={error} onRetry={() => fetchPage(0)} />}
      {!rows && !error && <InlineLoader label="Mencari formasi…" />}
      {rows && !rows.length && !error && (
        <div className="rounded-3xl border border-dashed border-line p-8 text-center">
          <p className="font-medium">{supabase ? "Belum ada formasi yang cocok." : "Data formasi belum tersedia di mode demo."}</p>
          <p className="mt-1 text-[14px] text-muted">Coba jurusan yang lebih singkat, ganti jenjang, atau longgarkan filter.</p>
        </div>
      )}
      {rows && rows.length > 0 && (
        <>
          <ul className="grid gap-3 md:grid-cols-2">
            {rows.map((f) => (
              <FormasiCard key={f.id} f={f} jurusan={jurusan} onAdd={onAdd} added={added.has(`f${f.id}`)} />
            ))}
          </ul>
          <div ref={sentinel} className="flex min-h-12 items-center justify-center text-[14px] text-muted">
            {busy && more && (
              <>
                <Spinner /> <span className="ml-2">Memuat formasi berikutnya…</span>
              </>
            )}
            {!more && rows.length > PAGE && "Sudah semua."}
          </div>
        </>
      )}
    </section>
  );
}

/** Logo instansi dari public/logo bila ada; kalau tidak, monogram singkatan berwarna tetap. */
function InstansiBadge({ nama }: { nama: string }) {
  const { singkat, slug } = instansiInfo(nama);
  const [noLogo, setNoLogo] = useState(!slug);
  if (!noLogo)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={`/logo/${slug}.png`} alt="" width={44} height={44} loading="lazy" onError={() => setNoLogo(true)} className="size-11 shrink-0 rounded-xl bg-white object-contain p-1" />;
  const hue = [...nama].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);
  return (
    <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-xl text-[10px] leading-none font-bold tracking-tight text-white" style={{ background: `oklch(0.48 0.11 ${hue})` }}>
      {singkat.slice(0, 6)}
    </span>
  );
}

function FormasiCard({ f, jurusan, onAdd, added, alasan }: { f: Formasi; jurusan: string; onAdd: (f: Formasi) => void; added: boolean; alasan?: string[] }) {
  const cocok = jurusan ? matchJurusan(f.pendidikan, jurusan) : 0;
  const kunci = kataKunci(jurusan).toLowerCase();
  const prodi = [...new Set(f.pendidikan.split(/[;\n]+/).map((x) => x.trim()).filter(Boolean))];
  const lokasi = tanpaLampiran(f.lokasi);
  const belum = f.tes_tambahan === BELUM;
  return (
    <li className="flex flex-col gap-4 rounded-3xl border border-line bg-surface p-5 transition-colors hover:border-edge">
      <div className="flex items-start gap-3">
        <InstansiBadge nama={f.instansi} />
        <div className="min-w-0">
          <p className="truncate text-[13px] text-muted" title={f.instansi}>
            {f.instansi}
          </p>
          <h3 className="font-display text-[18px] leading-snug">{f.jabatan}</h3>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 text-[12px] font-semibold">
        <span className={`rounded-full px-2.5 py-1 ${f.jenis_formasi === "Umum" ? "border border-edge text-muted" : "bg-select text-fg"}`}>Formasi {f.jenis_formasi}</span>
        {f.jenjang && <span className="rounded-full border border-edge px-2.5 py-1 text-muted">{f.jenjang}</span>}
        <span className={`rounded-full px-2.5 py-1 ${hanyaCat(f) ? "bg-ok text-on-ok" : belum ? "border border-dashed border-edge text-muted" : "border border-accent text-accent-ink"}`}>
          {hanyaCat(f) ? "Hanya CAT" : belum ? "Tes belum diumumkan" : "Ada tes tambahan"}
        </span>
      </div>

      <dl className="grid grid-cols-3 gap-2">
        {(
          [
            ["Kuota", f.kebutuhan ? f.kebutuhan.toLocaleString("id-ID") : "-", ""],
            ["Gaji/bulan", fmtGaji(f.gaji_min, f.gaji_max), ""],
            ["Rasio", fmtRasio(rasio(f.kebutuhan, f.jml_prodi)), f.jml_prodi ? `${f.jml_prodi} prodi` : ""],
          ] as const
        ).map(([k, v, sub]) => (
          <div key={k} className="min-w-0 rounded-2xl bg-bg px-3 py-2.5">
            <dt className="text-[11px] font-medium text-muted">{k}</dt>
            <dd className={`font-display tabular-nums ${v.length > 8 ? "text-[14px] leading-tight" : "text-[20px]"}`}>{v}</dd>
            {sub && <dd className="text-[11px] text-muted">{sub}</dd>}
          </div>
        ))}
      </dl>

      {lokasi && (
        <p className="flex items-start gap-2 text-[13px] leading-[1.5]">
          <Icon.Pin className="mt-0.5 shrink-0 text-muted" />
          <span>{lokasi}</span>
        </p>
      )}

      <details className="group rounded-2xl border border-line">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-3.5 py-2.5 text-[13px] font-medium">
          <span>
            Kualifikasi pendidikan <span className="text-muted">· {prodi.length} prodi</span>
          </span>
          <span className="flex items-center gap-2">
            {jurusan && cocok > 0 && (
              <span className={`rounded-full px-2 py-0.5 text-[11px] ${cocok === 2 ? "bg-ok text-on-ok" : "border border-accent text-accent-ink"}`}>{cocok === 2 ? "Jurusanmu ada" : "Mirip"}</span>
            )}
            <Icon.Chevron className="text-muted transition-transform group-open:rotate-180" />
          </span>
        </summary>
        <ul className="flex max-h-[220px] flex-wrap gap-1.5 overflow-y-auto px-3.5 pb-3.5">
          {prodi.map((p) => (
            <li key={p} className={`rounded-lg px-2 py-1 text-[12px] ${kunci && p.toLowerCase().includes(kunci) ? "bg-ok text-on-ok" : "bg-bg"}`}>
              {p}
            </li>
          ))}
        </ul>
      </details>

      {(f.syarat || (f.tes_tambahan && !belum)) && (
        <dl className="grid gap-1.5 text-[13px] leading-[1.5]">
          {f.syarat && (
            <div className="grid grid-cols-[92px_1fr] gap-2">
              <dt className="text-muted">Syarat</dt>
              <dd>{f.syarat}</dd>
            </div>
          )}
          {f.tes_tambahan && !belum && (
            <div className="grid grid-cols-[92px_1fr] gap-2">
              <dt className="text-muted">Tes tambahan</dt>
              <dd>{f.tes_tambahan}</dd>
            </div>
          )}
        </dl>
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
        Masukkan formasi yang cocok dengan ijazahmu, lalu jawab tiga pertanyaan. Satu jawaban &quot;Tidak&quot; mencoret formasinya.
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
    let q = supabase.from("formasi").select("*").ilike("pendidikan", `%${k}%`).limit(300);
    if (jenjang) q = q.ilike("jenjang", `%${jenjang}%`);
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
        <p className="text-[14px] text-muted">Jurusan yang cocok persis tampil duluan, lalu rasio dan kuota terbesar.</p>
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
