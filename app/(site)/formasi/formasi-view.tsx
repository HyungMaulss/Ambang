"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { LoadError } from "@/components/loading";
import { SkeletonCards } from "@/components/skeleton";
import { Ambi } from "@/components/ambi";
import { ProgressBar } from "@/components/materi-ui";
import { Icon, Spinner } from "@/components/ui";
import { listAttempts, storage } from "@/lib/bank";
import {
  cocokProdi,
  fmtGaji,
  fmtJuta,
  fmtRasio,
  guessJenjang,
  JENIS,
  jenisUtama,
  varianJenis,
  hanyaCat,
  instansiInfo,
  kesiapan,
  matchJurusan,
  polaLokasi,
  polaProdi,
  saranLokasi,
  prodiSama,
  prodiSepadan,
  tanpaJenjang,
  rasio,
  rekomendasi,
  saring,
  tanpaLampiran,
  type Formasi,
  type Jawab,
  type Kandidat,
} from "@/lib/formasi";
import { CPNS_PERSEN, gajiPokokAwal, pangkatAwal } from "@/lib/gaji-pokok";
import { useProgress } from "@/lib/progress";
import { stats } from "@/lib/progress-core";
import { supabase } from "@/lib/supabase";

const PAGE = 20;
const JENJANG = ["", "SMA", "D-III", "D-IV", "S-1", "S-2", "S-3"];
type Tab = "cek" | "saring" | "rekomendasi";

/** Kata kunci jurusan tanpa jenjang, mis. "S-1 Akuntansi" → "Akuntansi", untuk pencarian ilike. */
const kataKunci = (j: string) => j.replace(/^(s|d)\s*-?\s*[0-9iv]+\s*/i, "").trim();

export function FormasiView({ subIds }: { subIds: string[] }) {
  const [tab, setTab] = useState<Tab>("cek");
  const [jurusan, setJurusan] = useState("");
  const [jenjang, setJenjang] = useState("");
  const [lokasi, setLokasi] = useState("");
  const [list, setList] = useState<Kandidat[]>([]);
  // Padanan pendidikan: nama prodi berbeda untuk program yang sama (lihat lib/padanan.ts). Bisa dimatikan.
  const [padanan, setPadanan] = useState(true);
  useEffect(() => {
    setJurusan(storage.get("ambang:jurusan", ""));
    setJenjang(storage.get("ambang:jenjang", ""));
    setLokasi(storage.get("ambang:lokasi", ""));
    setPadanan(storage.get("ambang:padanan", true));
    setList(storage.get<Kandidat[]>("ambang:saring", []));
  }, []);
  // Jenjang yang dipilih ikut menentukan prodi: S-1 + "Informatika" → hanya "S-1 Informatika", bukan "D-IV Informatika".
  const cari = jurusan.trim() && /^[SD]-/.test(jenjang) ? `${jenjang} ${tanpaJenjang(jurusan)}` : jurusan;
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
        jurusan: matchJurusan(f.pendidikan, cari) === 2 ? "ya" : "",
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
      <section className="grid gap-3 rounded-3xl border border-line bg-surface p-5 md:grid-cols-[1.3fr_1fr_160px] md:p-6">
        <Saran
          label="Jurusan di ijazahmu"
          placeholder="Ketik jurusan, mis. Akuntansi"
          load={saranProdi}
          value={jurusan}
          onChange={(v) => (setJurusan(v), storage.set("ambang:jurusan", v))}
          onPick={(p) => {
            const j = guessJenjang(p);
            setJurusan(p);
            storage.set("ambang:jurusan", p);
            if (JENJANG.includes(j)) (setJenjang(j), storage.set("ambang:jenjang", j));
          }}
        />
        <Saran
          label="Lokasi penempatan"
          placeholder="Provinsi, pulau, atau kota"
          load={opsiLokasi}
          minChars={0}
          value={lokasi}
          onChange={(v) => (setLokasi(v), storage.set("ambang:lokasi", v))}
          onPick={(v) => (setLokasi(v), storage.set("ambang:lokasi", v))}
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
        <label className="flex items-start gap-2.5 text-[14px] md:col-span-3">
          <input
            type="checkbox"
            className="mt-0.5 size-4 shrink-0 accent-[var(--accent)]"
            checked={padanan}
            onChange={(e) => (setPadanan(e.target.checked), storage.set("ambang:padanan", e.target.checked))}
          />
          <span>
            Ikutkan padanan nama jurusan
            <span className="block text-[13px] text-muted">
              Nama lain untuk program yang sama ikut dicari, mis. Hukum juga mencari Ilmu Hukum. Hasilnya diberi tanda dan ditaruh setelah yang namanya persis.
            </span>
          </span>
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

      {tab === "cek" && <CekFormasi jurusan={cari} jenjang={jenjang} lokasi={lokasi} padanan={padanan} onAdd={addFromFormasi} added={new Set(list.map((k) => k.id))} />}
      {tab === "saring" && <SaringPilihan list={list} save={saveList} />}
      {tab === "rekomendasi" && <Rekomendasi subIds={subIds} jurusan={cari} jenjang={jenjang} lokasi={lokasi} padanan={padanan} onAdd={addFromFormasi} />}
    </div>
  );
}

/* ---------- Kotak isian dengan saran (jurusan, lokasi) ---------- */

type Opsi = { value: string; label: string; badge?: string; hint?: string };

/** Kotak isian dengan daftar saran yang bisa dipilih pakai klik atau keyboard. Tetap boleh mengetik bebas. */
function Saran({
  label,
  placeholder,
  value,
  onChange,
  onPick,
  load,
  minChars = 2,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  onPick: (v: string) => void;
  load: (q: string) => Promise<Opsi[]> | Opsi[];
  minChars?: number;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [opsi, setOpsi] = useState<Opsi[]>([]);
  const [aktif, setAktif] = useState(-1);
  const [cari, setCari] = useState(false);
  const loadRef = useRef(load);
  loadRef.current = load;

  useEffect(() => {
    if (value.trim().length < minChars) return setOpsi([]);
    setCari(true);
    let batal = false;
    const t = setTimeout(async () => {
      const hasil = await loadRef.current(value);
      if (batal) return;
      setOpsi(hasil);
      setAktif(-1);
      setCari(false);
    }, 200);
    return () => ((batal = true), clearTimeout(t), setCari(false));
  }, [value, minChars]);

  const pick = (v: string) => (onPick(v), setOpen(false));
  const show = open && opsi.length > 0;
  return (
    <div className="relative flex min-w-0 flex-col gap-1.5 text-[14px] font-medium">
      <label htmlFor={id}>{label}</label>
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
          className="field pr-10 pl-9 font-normal"
          placeholder={placeholder}
          value={value}
          onChange={(e) => (onChange(e.target.value), setOpen(true))}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={(e) => {
            if (e.key === "Escape") return setOpen(false);
            if (!show) return;
            if (e.key === "ArrowDown") (e.preventDefault(), setAktif((a) => Math.min(opsi.length - 1, a + 1)));
            else if (e.key === "ArrowUp") (e.preventDefault(), setAktif((a) => Math.max(0, a - 1)));
            else if (e.key === "Enter" && aktif >= 0) (e.preventDefault(), pick(opsi[aktif].value));
          }}
        />
        <span className="absolute top-1/2 right-2 flex -translate-y-1/2 items-center text-muted">
          {cari ? (
            <span className="px-1.5" aria-label="Mencari saran">
              <Spinner />
            </span>
          ) : (
            value && (
              <button type="button" aria-label={`Kosongkan ${label.toLowerCase()}`} className="grid size-7 place-items-center rounded-lg hover:bg-select hover:text-fg" onClick={() => onPick("")}>
                <Icon.Close width={14} height={14} />
              </button>
            )
          )}
        </span>
      </div>
      {show && (
        <ul id={`${id}-list`} role="listbox" className="absolute top-full right-0 left-0 z-30 mt-1.5 max-h-[320px] overflow-y-auto rounded-2xl border border-edge bg-surface p-1.5 shadow-xl">
          {opsi.map((o, i) => (
            <li
              key={o.value}
              id={`${id}-${i}`}
              role="option"
              aria-selected={i === aktif}
              onMouseDown={(e) => (e.preventDefault(), pick(o.value))}
              onMouseEnter={() => setAktif(i)}
              className={`flex cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-[14px] font-normal ${i === aktif ? "bg-select" : ""}`}
            >
              {o.badge && <span className="w-16 shrink-0 rounded-md border border-edge px-1 py-0.5 text-center text-[11px] font-semibold text-muted">{o.badge}</span>}
              <span className="min-w-0 flex-1">{o.label}</span>
              {o.hint && <span className="shrink-0 text-[12px] text-muted">{o.hint}</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

async function saranProdi(q: string): Promise<Opsi[]> {
  const k = kataKunci(q).replace(/[%,()*]/g, "");
  if (!supabase || k.length < 2) return [];
  const { data } = await supabase.from("formasi_prodi").select("prodi").ilike("prodi", `%${k}%`).order("prodi").limit(40);
  return ((data as { prodi: string }[]) ?? []).map(({ prodi }) => {
    const j = guessJenjang(prodi);
    return { value: prodi, label: j ? prodi.replace(/^\S+\s+/, "") : prodi, badge: j || undefined };
  });
}

const opsiLokasi = (q: string): Opsi[] =>
  saranLokasi(q).map((o) => ({
    value: o.label,
    label: o.label,
    badge: o.jenis,
    hint: o.jenis === "Provinsi" || o.jenis === "Wilayah" ? "+ seluruh Indonesia" : undefined,
  }));

/* ---------- Cek formasi ---------- */

type Urut = "kuota" | "gaji" | "rasio" | "az";
const URUT: [Urut, string][] = [
  ["kuota", "Kuota terbanyak"],
  ["gaji", "Gaji tertinggi"],
  ["rasio", "Rasio kursi/prodi terbaik"],
  ["az", "Instansi A–Z"],
];
const BELUM = "Belum diumumkan";

function CekFormasi({ jurusan, jenjang, lokasi, padanan, onAdd, added }: { jurusan: string; jenjang: string; lokasi: string; padanan: boolean; onAdd: (f: Formasi) => void; added: Set<string> }) {
  const [tes, setTes] = useState<"" | "cat" | "tambahan">("");
  const [jenis, setJenis] = useState("");
  // jumlah hasil yang namanya persis; sisanya hasil padanan yang ditaruh sesudahnya
  const persisCount = useRef(0);
  const [adaGaji, setAdaGaji] = useState(true);
  const [q, setQ] = useState("");
  const [instansi, setInstansi] = useState("");
  const [urut, setUrut] = useState<Urut>("kuota");
  const [daftarInstansi, setDaftarInstansi] = useState<{ instansi: string; kuota: number }[]>([]);
  const [rows, setRows] = useState<Formasi[] | null>(null);
  const [count, setCount] = useState(0);
  const [busy, setBusy] = useState(false);
  const [reload, setReload] = useState(false); // halaman pertama sedang dimuat ulang karena filter berubah
  const [error, setError] = useState("");
  const req = useRef(0);
  const sentinel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    supabase
      ?.from("formasi_instansi")
      .select("instansi,kuota")
      .order("instansi")
      .then(({ data }) => setDaftarInstansi((data as { instansi: string; kuota: number }[]) ?? []));
    // Urutan gaji hanya berguna kalau instansi memang mencantumkannya; di data 2026 sebagian besar kosong.
    if (!supabase) return;
    Promise.all([
      supabase.from("formasi").select("*", { count: "exact", head: true }),
      supabase.from("formasi").select("*", { count: "exact", head: true }).not("gaji_max", "is", null),
    ]).then(([all, gaji]) => setAdaGaji((gaji.count ?? 0) >= (all.count ?? 0) * 0.3));
  }, []);

  const fetchPage = useCallback(
    async (from: number) => {
      if (!supabase) return (setReload(false), setRows([]));
      const id = ++req.current;
      setBusy(true);
      if (!from) setReload(true);
      setError("");
      // Filter yang sama untuk kedua segmen; hanya syarat prodinya yang berbeda.
      const db = supabase;
      const dasar = () => {
        let query = db.from("formasi").select("*", { count: "exact" });
        if (jenjang) query = query.ilike("jenjang", `%${jenjang}%`); // "S-1/D-IV" muncul di filter S-1 dan D-IV
        if (instansi) query = query.eq("instansi", instansi);
        if (jenis) query = query.in("jenis_formasi", varianJenis(jenis));
        if (lokasi.trim()) query = query.filter("lokasi", "imatch", polaLokasi(lokasi));
        if (tes === "cat") query = query.eq("tes_tambahan", "");
        if (tes === "tambahan") query = query.neq("tes_tambahan", "").neq("tes_tambahan", BELUM);
        const s = q.trim().replace(/[%,()*]/g, "");
        if (s) query = query.or(`instansi.ilike.*${s}*,lokasi.ilike.*${s}*,jabatan.ilike.*${s}*`);
        if (urut === "gaji") query = query.order("gaji_max", { ascending: false, nullsFirst: false });
        if (urut === "rasio") query = query.order("rasio", { ascending: false, nullsFirst: false });
        if (urut === "az") query = query.order("instansi").order("jabatan");
        return query.order("kebutuhan", { ascending: false }).order("id");
      };
      const persis = polaProdi(jurusan, false);
      const luas = polaProdi(jurusan, true);
      // Dua segmen hanya perlu saat padanan menambah sesuatu; kalau tidak, satu query seperti biasa.
      const bertingkat = !!jurusan.trim() && padanan && luas !== persis;
      const segA = () => (jurusan.trim() ? dasar().filter("pendidikan", "imatch", persis) : dasar());
      // segmen padanan: cocok dengan pola luas TAPI bukan yang sudah tampil di segmen persis
      const segB = () => dasar().filter("pendidikan", "imatch", luas).not("pendidikan", "imatch", persis);

      let data: Formasi[] = [];
      let c = 0;
      let e: { message: string } | null = null;
      if (!bertingkat) {
        const r = await segA().range(from, from + PAGE - 1);
        (data = (r.data as Formasi[]) ?? []), (c = r.count ?? 0), (e = r.error);
      } else {
        if (!from) {
          // halaman pertama: hitung kedua segmen sekaligus supaya gulir tak berujung tahu batasnya
          const [a, b] = await Promise.all([segA().range(0, PAGE - 1), segB().range(0, 0)]);
          persisCount.current = a.count ?? 0;
          data = (a.data as Formasi[]) ?? [];
          c = (a.count ?? 0) + (b.count ?? 0);
          e = a.error ?? b.error;
          // segmen persis lebih pendek dari satu halaman: sambung dengan awal segmen padanan
          if (!e && data.length < PAGE) {
            const sisa = await segB().range(0, PAGE - data.length - 1);
            (data = [...data, ...((sisa.data as Formasi[]) ?? [])]), (e = sisa.error);
          }
        } else {
          const a = persisCount.current;
          const r = from < a ? await segA().range(from, Math.min(from + PAGE, a) - 1) : await segB().range(from - a, from - a + PAGE - 1);
          (data = (r.data as Formasi[]) ?? []), (e = r.error);
          c = count;
        }
      }
      if (id !== req.current) return; // filter sudah berganti, hasil lama dibuang
      setBusy(false);
      setReload(false);
      if (e)
        return setError(
          /gaji_max|rasio/.test(e.message)
            ? "Urutan ini butuh pembaruan tabel. Admin perlu menjalankan ulang supabase/formasi.sql."
            : /formasi/.test(e.message) && /exist|schema cache/i.test(e.message)
              ? "Data formasi belum disiapkan admin."
              : e.message,
        );
      setCount(c);
      setRows((prev) => (from ? [...(prev ?? []), ...data] : data));
    },
    // count sengaja tidak ikut: ia hanya dibaca untuk halaman lanjutan dan tidak boleh memicu muat ulang
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [jurusan, jenjang, lokasi, instansi, jenis, tes, q, urut, padanan],
  );
  useEffect(() => {
    setReload(true); // tampilkan "Memuat" segera, termasuk selama jeda ketik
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
          <input className="field pl-9" placeholder="Cari jabatan atau instansi" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <label>
          <span className="sr-only">Kementerian atau lembaga</span>
          <select className="field" value={instansi} onChange={(e) => setInstansi(e.target.value)}>
            <option value="">Semua instansi</option>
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
            {URUT.filter(([k]) => k !== "gaji" || adaGaji).map(([k, label]) => (
              <option key={k} value={k}>
                Urut: {label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="-mx-5 flex gap-1.5 overflow-x-auto px-5 md:mx-0 md:px-0" role="group" aria-label="Saring jenis formasi">
        {["", ...JENIS].map((k) => (
          <button
            key={k || "semua"}
            type="button"
            aria-pressed={jenis === k}
            onClick={() => setJenis(k)}
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors ${jenis === k ? "border-select-ring bg-select text-fg" : "border-line text-muted hover:text-fg"}`}
          >
            {k || "Semua jenis"}
          </button>
        ))}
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
        {!reload && rows && rows.length > 0 && <p className="text-[14px] text-muted">{count.toLocaleString("id-ID")} formasi</p>}
      </div>

      {error && <LoadError message={error} onRetry={() => fetchPage(0)} />}
      {!rows && !error && <SkeletonCards cards={6} label="Mencari formasi" />}
      {reload && rows && !error && <SkeletonCards cards={6} label="Mencari formasi" />}
      {rows && !reload && !rows.length && !error && (
        <div className="rounded-3xl border border-dashed border-line p-8 text-center">
          <p className="font-medium">{supabase ? "Belum ada formasi yang cocok." : "Data formasi belum tersedia di mode demo."}</p>
          <p className="mt-1 text-[14px] text-muted">Coba jurusan yang lebih singkat, ganti jenjang, atau longgarkan filter.</p>
        </div>
      )}
      {rows && rows.length > 0 && !reload && (
        <>
          <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {rows.map((f) => (
              <FormasiCard key={f.id} f={f} jurusan={jurusan} onAdd={onAdd} added={added.has(`f${f.id}`)} />
            ))}
          </ul>
          {busy && more && <SkeletonCards cards={2} lines={2} label="Memuat formasi berikutnya" />}
          <div ref={sentinel} className="flex min-h-12 items-center justify-center text-[14px] text-muted">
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

function Chips({ f, cocok, lewat }: { f: Formasi; cocok?: boolean; lewat?: string }) {
  const belum = f.tes_tambahan === BELUM;
  const jenis = jenisUtama(f.jenis_formasi);
  return (
    <div className="flex flex-wrap gap-1.5 text-[12px] font-semibold">
      {cocok && <span className="rounded-full bg-ok px-2.5 py-1 text-on-ok">Jurusanmu ada</span>}
      {/* nama di pengumuman berbeda dari ijazah, tapi programnya sama: sebutkan namanya supaya bisa dicek sendiri */}
      {lewat && <span className="rounded-full border border-accent px-2.5 py-1 text-accent-ink">Padanan · {lewat}</span>}
      <span className={`rounded-full px-2.5 py-1 ${jenis === "Umum" ? "border border-edge text-muted" : "bg-select text-fg"}`}>Formasi {jenis}</span>
      {f.jenjang && <span className="rounded-full border border-edge px-2.5 py-1 text-muted">{f.jenjang}</span>}
      <span className={`rounded-full px-2.5 py-1 ${hanyaCat(f) ? "bg-ok text-on-ok" : belum ? "border border-dashed border-edge text-muted" : "border border-accent text-accent-ink"}`}>
        {hanyaCat(f) ? "Hanya CAT" : belum ? "Tes belum diumumkan" : "Ada tes tambahan"}
      </span>
    </div>
  );
}

/** Angka utama dengan bentuk seragam: label, nilai (ukuran sama), satuan. */
function Angka({ f, besar }: { f: Formasi; besar?: boolean }) {
  const gaji = fmtJuta(f.gaji_min, f.gaji_max);
  const pokok = gajiPokokAwal(f.jenjang);
  // Dua hal yang berbeda, jadi labelnya dibedakan: penghasilan dari pengumuman instansi
  // sudah termasuk tunjangan, sedangkan gaji pokok belum.
  const uang: [string, string, string] =
    gaji !== "–"
      ? ["Penghasilan", gaji, "juta/bulan"]
      : pokok
        ? // satuan dibuat sependek kolom lain supaya tidak terpotong di HP; kata "pokok" di labelnya yang menandai angka ini belum lengkap
          ["Gaji pokok", fmtJuta(pokok, null), "juta/bulan"]
        : ["Gaji", "–", "belum diumumkan"];
  const items: [string, string, string][] = [
    ["Kuota", f.kebutuhan ? f.kebutuhan.toLocaleString("id-ID") : "–", "kursi"],
    uang,
    ["Rasio", fmtRasio(rasio(f.kebutuhan, f.jml_prodi)).replace("-", "–"), "kursi/prodi"],
  ];
  if (besar) items.push(["Prodi", f.jml_prodi ? String(f.jml_prodi) : "–", "boleh melamar"]);
  return (
    <dl className={`grid gap-2 ${besar ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3"}`}>
      {items.map(([k, v, unit]) => (
        <div key={k} className={`flex min-w-0 flex-col rounded-2xl px-3 py-3 ${besar ? "bg-surface" : "bg-bg"}`}>
          <dt className="text-[12px] font-medium text-muted">{k}</dt>
          <dd className="mt-0.5 font-display text-[18px] leading-tight whitespace-nowrap tabular-nums sm:text-[20px]">{v}</dd>
          <dd className="mt-0.5 truncate text-[11px] text-muted">{unit}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Kartu ringkas; klik di mana saja (atau tombol Detail) membuka modal berisi semua informasi. */
function FormasiCard({ f, jurusan, onAdd, added, alasan }: { f: Formasi; jurusan: string; onAdd: (f: Formasi) => void; added: boolean; alasan?: string[] }) {
  const [open, setOpen] = useState(false);
  const cocok = cocokProdi(f.pendidikan, jurusan);
  const lokasi = tanpaLampiran(f.lokasi);
  return (
    <li
      onClick={() => setOpen(true)}
      className="group/card flex min-w-0 cursor-pointer flex-col gap-4 rounded-3xl border border-line bg-surface p-5 transition duration-200 hover:-translate-y-0.5 hover:border-edge hover:shadow-xl"
    >
      <div className="flex items-start gap-3">
        <InstansiBadge nama={f.instansi} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] text-muted" title={f.instansi}>
            {f.instansi}
          </p>
          <h3 className="font-display text-[18px] leading-snug">{f.jabatan}</h3>
        </div>
      </div>

      <Chips f={f} cocok={cocok.level === 2} lewat={cocok.level === 1 ? cocok.lewat : undefined} />
      <Angka f={f} />

      {lokasi && (
        <p className="flex items-start gap-2 text-[13px] leading-[1.5]">
          <Icon.Pin className="mt-0.5 shrink-0 text-muted" />
          <span className="line-clamp-2">{lokasi}</span>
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

      <div className="mt-auto grid grid-cols-[auto_1fr] gap-2" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="btn btn-secondary px-5 py-2.5 text-[14px]" onClick={() => setOpen(true)} aria-haspopup="dialog">
          Detail
        </button>
        <button type="button" className="btn btn-secondary justify-between py-2.5 text-[14px]" disabled={added} onClick={() => onAdd(f)}>
          {added ? "Sudah disaring" : "Tambah ke saringan"} {!added && <Icon.Arrow />}
        </button>
      </div>

      {open && <FormasiModal f={f} jurusan={jurusan} added={added} onAdd={onAdd} onClose={() => setOpen(false)} />}
    </li>
  );
}

function Bagian({ judul, children }: { judul: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <h3 className="text-[12px] font-semibold tracking-[0.08em] text-muted uppercase">{judul}</h3>
      {children}
    </section>
  );
}

function FormasiModal({ f, jurusan, added, onAdd, onClose }: { f: Formasi; jurusan: string; added: boolean; onAdd: (f: Formasi) => void; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  const prodi = [...new Set(f.pendidikan.split(/[;\n]+/).map((x) => x.trim()).filter(Boolean))];
  const cocok = prodi.filter((p) => jurusan && prodiSama(p, jurusan));
  // nama lain untuk program yang sama, supaya kartu hasil padanan tidak bilang "tidak tercantum"
  const setara = cocok.length ? [] : prodi.filter((p) => jurusan && prodiSepadan(p, jurusan));
  const lokasi = tanpaLampiran(f.lokasi);
  const belum = f.tes_tambahan === BELUM;
  return (
    // klik di luar kotak (backdrop) menutup; klik di dalam tidak diteruskan ke kartu
    <dialog
      ref={ref}
      aria-label={`Detail ${f.jabatan}`}
      onClose={onClose}
      onClick={(e) => (e.stopPropagation(), e.target === ref.current && onClose())}
      className="m-auto max-h-[92dvh] w-[min(720px,calc(100vw-24px))] cursor-auto overflow-hidden rounded-3xl border border-line bg-bg p-0 text-fg backdrop:bg-black/50 backdrop:backdrop-blur-sm"
    >
      <div className="flex max-h-[92dvh] flex-col">
        <header className="flex items-start gap-3 border-b border-line px-5 py-4 md:px-6">
          <InstansiBadge nama={f.instansi} />
          <div className="min-w-0 flex-1">
            <p className="text-[13px] text-muted">{f.instansi}</p>
            <h2 className="font-display text-[22px] leading-snug">{f.jabatan}</h2>
          </div>
          <button type="button" aria-label="Tutup detail" className="icon-btn shrink-0" onClick={onClose}>
            <Icon.Close />
          </button>
        </header>

        <div className="flex flex-col gap-6 overflow-y-auto px-5 py-5 md:px-6">
          <Chips f={f} />
          <Angka f={f} besar />

          <Bagian judul="Penghasilan per bulan">
            {f.gaji_min || f.gaji_max ? (
              <>
                <p className="font-display text-[22px] leading-tight">{fmtGaji(f.gaji_min, f.gaji_max)}</p>
                <p className="text-[14px] leading-[1.55] text-muted">
                  Rentang penghasilan dari pengumuman instansi: gaji pokok ditambah tunjangan kinerja. Rentang ini membentang sepanjang karier di golongan tersebut,
                  jadi pelamar baru mulai dari ujung bawahnya, bukan tengah atau atasnya. Selama setahun pertama sebagai CPNS dibayar {Math.round(CPNS_PERSEN * 100)}%
                  {f.gaji_min ? `, jadi sekitar ${fmtGaji(Math.round(f.gaji_min * CPNS_PERSEN), null)} per bulan` : ""}.
                </p>
              </>
            ) : (
              <>
                {(() => {
                  const p = pangkatAwal(f.jenjang);
                  if (!p) return null;
                  return (
                    <>
                      <p className="font-display text-[22px] leading-tight">{fmtGaji(p.pokok, null)}</p>
                      <p className="text-[14px] leading-[1.55] text-muted">
                        Gaji pokok golongan {p.golongan} menurut PP 5/2024, jenjang {f.jenjang}. Selama setahun pertama sebagai CPNS dibayar{" "}
                        {Math.round(CPNS_PERSEN * 100)}%, yaitu sekitar {fmtGaji(Math.round(p.pokok * CPNS_PERSEN), null)}.
                      </p>
                      <p className="text-[14px] leading-[1.55] text-muted">
                        Belum termasuk tunjangan kinerja. Di 123 formasi yang instansinya mencantumkan angka, penghasilannya 2–4 kali gaji pokok, jadi untuk jabatan
                        ini kira-kira{" "}
                        <strong className="font-semibold text-fg">
                          {fmtGaji(p.pokok * 2, null)}–{fmtGaji(p.pokok * 4, null)}
                        </strong>
                        . Angka pastinya bergantung tunjangan kinerja instansi ini.
                      </p>
                    </>
                  );
                })()}
                <p className="text-[14px] leading-[1.55] text-muted">
                  Angka lengkapnya ada di{" "}
                  <a href="https://sscasn.bkn.go.id/daftar-formasi/" target="_blank" rel="noopener noreferrer" className="link text-fg">
                    daftar formasi SSCASN
                  </a>
                  : cari &quot;{f.jabatan}&quot;, lalu pilih instansinya.
                </p>
              </>
            )}
          </Bagian>

          <Bagian judul="Lokasi penempatan">
            <p className="flex items-start gap-2 text-[15px] leading-[1.55]">
              <Icon.Pin className="mt-1 shrink-0 text-muted" />
              {lokasi || "Tidak dicantumkan"}
            </p>
          </Bagian>

          <Bagian judul={`Kualifikasi pendidikan · ${prodi.length} prodi`}>
            {jurusan && (
              <p className={`text-[14px] ${cocok.length ? "text-ok" : setara.length ? "text-accent-ink" : "text-muted"}`}>
                {cocok.length
                  ? `Jurusanmu tercantum: ${cocok.join(", ")}`
                  : setara.length
                    ? `Tercantum sebagai padanan: ${setara.join(", ")}. Pastikan nama di ijazahmu diterima instansi.`
                    : `"${jurusan}" tidak tercantum persis di daftar ini.`}
              </p>
            )}
            <ul className="flex max-h-[260px] flex-wrap gap-1.5 overflow-y-auto">
              {prodi.map((p) => (
                <li key={p} className={`rounded-lg px-2 py-1 text-[13px] ${cocok.includes(p) ? "bg-ok font-semibold text-on-ok" : setara.includes(p) ? "border border-accent font-semibold text-accent-ink" : "bg-surface"}`}>
                  {p}
                </li>
              ))}
            </ul>
          </Bagian>

          <div className="grid gap-6 sm:grid-cols-2">
            <Bagian judul="Syarat tambahan">
              <p className="text-[15px] leading-[1.55]">{f.syarat || "Tidak ada syarat khusus selain syarat umum CPNS."}</p>
            </Bagian>
            <Bagian judul="Tahap seleksi">
              <p className="text-[15px] leading-[1.55]">
                {hanyaCat(f) ? "SKD dan SKB berbasis CAT saja." : belum ? "Tes tambahan belum diumumkan instansi." : `SKD, SKB, lalu ${f.tes_tambahan}.`}
              </p>
            </Bagian>
          </div>

          <dl className="grid grid-cols-3 gap-2 text-[13px]">
            {(
              [
                ["Tahun", String(f.tahun || "-")],
                ["Jenjang", f.jenjang || "-"],
                ["Instansi", f.pusat_daerah || "-"],
              ] as const
            ).map(([k, v]) => (
              <div key={k} className="rounded-xl border border-line px-3 py-2">
                <dt className="text-muted">{k}</dt>
                <dd className="font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <footer className="flex flex-col-reverse gap-2 border-t border-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:px-6">
          <a className="link text-[14px]" href="https://sscasn.bkn.go.id/daftar-formasi/" target="_blank" rel="noopener noreferrer">
            Cek di SSCASN
          </a>
          <button type="button" className="btn btn-primary justify-between py-2.5 text-[14px]" disabled={added} onClick={() => onAdd(f)}>
            {added ? "Sudah di daftar saringan" : "Tambah ke saringan"} {!added && <Icon.Arrow />}
          </button>
        </footer>
      </div>
    </dialog>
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

function Rekomendasi({ subIds, jurusan, jenjang, lokasi, padanan, onAdd }: { subIds: string[]; jurusan: string; jenjang: string; lokasi: string; padanan: boolean; onAdd: (f: Formasi) => void }) {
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
    if (!supabase || !jurusan.trim()) return setRows([]);
    setRows(null);
    let q = supabase.from("formasi").select("*").filter("pendidikan", "imatch", polaProdi(jurusan, padanan)).limit(300);
    if (jenjang) q = q.ilike("jenjang", `%${jenjang}%`);
    if (lokasi.trim()) q = q.filter("lokasi", "imatch", polaLokasi(lokasi));
    q.then(({ data, error: e }) => (e ? setError(e.message) : setRows(data as Formasi[])));
  }, [jurusan, jenjang, lokasi, padanan]);

  const tryouts = (attempts ?? []).filter((a) => a.mode === "tryout" && a.score_breakdown);
  const best = tryouts.map((a) => a.score_breakdown!).sort((a, b) => b.total - a.total)[0] ?? null;
  const materi = stats(subIds, progress);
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
        <Ambi size={130} kata={siap.pct >= 80 ? "Kamu hampir siap." : "Pilih satu angka, naikkan minggu ini."} suasana={siap.pct >= 80 ? "bangga" : "senang"} gelembung="atas" className="hidden self-center md:flex" />
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="font-display text-[24px]">Rekomendasi formasi untukmu</h2>
        <p className="text-[14px] text-muted">Jurusan yang cocok persis tampil duluan, lalu rasio dan kuota terbesar.</p>
        {!jurusan.trim() && <p className="rounded-2xl border border-dashed border-line p-6 text-[14px] text-muted">Isi jurusan di atas dulu untuk melihat rekomendasi.</p>}
        {jurusan.trim() && error && <p className="text-[14px] text-danger">{error}</p>}
        {jurusan.trim() && !rows && !error && <SkeletonCards cards={3} lines={2} label="Mencari rekomendasi" />}
        {jurusan.trim() && rows && !rek.length && (
          <p className="rounded-2xl border border-dashed border-line p-6 text-[14px] text-muted">
            {supabase ? "Belum ada formasi yang cocok dengan jurusan ini di data Ambang." : "Data formasi belum tersedia di mode demo."}
          </p>
        )}
        {rek.length > 0 && (
          <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {rek.map(({ f, alasan }) => (
              <FormasiCard key={f.id} f={f} jurusan={jurusan} onAdd={onAdd} added={false} alasan={alasan} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
