"use client";

import { useCallback, useEffect, useState } from "react";
import { AdminHeader, Notice } from "@/components/admin-ui";
import { InlineLoader, LoadError } from "@/components/loading";
import { Spinner } from "@/components/ui";
import { fmtRasio, parseCsv, rasio, TEMPLATE_HEADER, toFormasi, type Formasi } from "@/lib/formasi";
import { authedFetch } from "@/lib/supabase";

const BATCH = 500;
const TEMPLATE = `${TEMPLATE_HEADER}\n2026,Kementerian Contoh,Analis Keuangan,Pusat,Jakarta,"S-1 Akuntansi; S-1 Manajemen",S-1,Umum,12,2,-,-\n`;

export default function AdminFormasiPage() {
  const [years, setYears] = useState<{ tahun: number; rows: number; kebutuhan: number }[] | null>(null);
  const [error, setError] = useState("");
  const [tahun, setTahun] = useState(new Date().getFullYear());
  const [replace, setReplace] = useState(true);
  const [parsed, setParsed] = useState<{ name: string; items: Formasi[]; errors: string[] } | null>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const load = useCallback(() => {
    setError("");
    authedFetch("/api/admin/formasi")
      .then((r) => setYears(r.years))
      .catch((e) => setError(e.message));
  }, []);
  useEffect(load, [load]);

  const onFile = async (file?: File) => {
    setMsg(null);
    if (!file) return setParsed(null);
    if (!/\.csv$/i.test(file.name)) return setMsg({ ok: false, text: "Pakai file .csv. Dari Excel: File, Simpan sebagai, CSV." });
    const { items, errors } = toFormasi(parseCsv(await file.text()), tahun);
    setParsed({ name: file.name, items, errors });
  };

  const importNow = async () => {
    if (!parsed?.items.length) return;
    setMsg(null);
    setProgress(0);
    try {
      for (let i = 0; i < parsed.items.length; i += BATCH) {
        const rows = parsed.items.slice(i, i + BATCH);
        await authedFetch("/api/admin/formasi", {
          method: "POST",
          body: JSON.stringify({ tahun, rows, replace: replace && i === 0, replaced: replace, last: i + BATCH >= parsed.items.length, total: parsed.items.length }),
        });
        setProgress(Math.min(parsed.items.length, i + BATCH));
      }
      setMsg({ ok: true, text: `${parsed.items.length} baris formasi tahun ${tahun} berhasil diimpor.` });
      setParsed(null);
      load();
    } catch (e) {
      setMsg({ ok: false, text: `Berhenti di baris ke-${(progress ?? 0) + 1}: ${(e as Error).message}` });
    } finally {
      setProgress(null);
    }
  };

  const remove = async (t: number) => {
    if (!confirm(`Hapus semua data formasi tahun ${t}?`)) return;
    try {
      await authedFetch(`/api/admin/formasi?tahun=${t}`, { method: "DELETE" });
      load();
    } catch (e) {
      setMsg({ ok: false, text: (e as Error).message });
    }
  };

  return (
    <>
      <AdminHeader title="Data formasi" desc="Isi data untuk halaman Cek Formasi. Ambil dari SSCASN dan pengumuman resmi instansi, simpan sebagai CSV, lalu impor di sini.">
        <a className="btn btn-secondary" href={`data:text/csv;charset=utf-8,${encodeURIComponent(TEMPLATE)}`} download="template-formasi.csv">
          Unduh template CSV
        </a>
      </AdminHeader>

      <section className="flex flex-col gap-4 rounded-3xl border border-line bg-surface p-5 md:p-6">
        <h2 className="font-display text-[20px]">Impor CSV</h2>
        <div className="grid gap-4 sm:grid-cols-[160px_1fr]">
          <label className="flex flex-col gap-1.5 text-[14px] font-medium">
            Tahun formasi
            <input className="field font-normal" type="number" min={2000} max={2100} value={tahun} onChange={(e) => setTahun(Number(e.target.value))} />
          </label>
          <label className="flex flex-col gap-1.5 text-[14px] font-medium">
            File CSV
            <input className="field font-normal file:mr-3 file:rounded-md file:border-0 file:bg-select file:px-3 file:py-1.5" type="file" accept=".csv,text/csv" onChange={(e) => onFile(e.target.files?.[0])} />
          </label>
        </div>
        <p className="text-[13px] text-muted">
          Kolom wajib: instansi, jabatan, pendidikan. Kolom lain opsional: lokasi, pusat_daerah, jenjang, jenis_formasi, kebutuhan (kuota), jml_prodi, syarat, tes_tambahan. Nama
          kolom ala Excel Pilih Formasi (Nama Jabatan, Kuota, Jml Prodi Boleh Daftar, Syarat Tambahan) juga dikenali. Pemisah koma atau titik koma sama-sama bisa.
        </p>
        <label className="flex cursor-pointer items-center gap-3 text-[14px]">
          <input type="checkbox" className="size-4 accent-[var(--accent)]" checked={replace} onChange={(e) => setReplace(e.target.checked)} />
          Ganti seluruh data tahun {tahun} dengan isi file ini
        </label>

        {parsed && (
          <div className="flex flex-col gap-3 rounded-2xl bg-bg p-4">
            <p className="text-[14px]">
              <strong>{parsed.name}</strong>: {parsed.items.length} baris siap diimpor
              {parsed.errors.length ? `, ${parsed.errors.length} baris dilewati` : ""}.
            </p>
            {parsed.errors.length > 0 && (
              <ul className="list-disc pl-5 text-[13px] text-danger">
                {parsed.errors.slice(0, 5).map((e) => (
                  <li key={e}>{e}</li>
                ))}
                {parsed.errors.length > 5 && <li>dan {parsed.errors.length - 5} lainnya</li>}
              </ul>
            )}
            {parsed.items.length > 0 && (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-[13px]">
                  <thead className="text-muted">
                    <tr>
                      {["Jabatan", "Instansi", "Lokasi", "Kuota", "Prodi", "Rasio", "Tes tambahan"].map((h) => (
                        <th key={h} className="py-1.5 pr-3 font-medium">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {parsed.items.slice(0, 5).map((f, i) => (
                      <tr key={i} className="border-t border-line">
                        <td className="py-1.5 pr-3">{f.jabatan}</td>
                        <td className="py-1.5 pr-3">{f.instansi}</td>
                        <td className="py-1.5 pr-3">{f.lokasi || "-"}</td>
                        <td className="py-1.5 pr-3">{f.kebutuhan}</td>
                        <td className="py-1.5 pr-3">{f.jml_prodi || "-"}</td>
                        <td className="py-1.5 pr-3">{fmtRasio(rasio(f.kebutuhan, f.jml_prodi))}</td>
                        <td className="py-1.5 pr-3">{f.tes_tambahan || "Hanya CAT"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <button type="button" className="btn btn-primary self-start" disabled={!parsed.items.length || progress !== null} onClick={importNow}>
              {progress !== null && <Spinner />}
              {progress !== null ? `Mengimpor ${progress}/${parsed.items.length}…` : `Impor ${parsed.items.length} baris`}
            </button>
          </div>
        )}
        <Notice msg={msg} />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-display text-[20px]">Data tersimpan</h2>
        {error && <LoadError message={error} onRetry={load} />}
        {!years && !error && <InlineLoader label="Memuat data formasi…" minHeight={160} />}
        {years && !years.length && <p className="rounded-2xl border border-dashed border-line p-6 text-[14px] text-muted">Belum ada data formasi. Impor CSV pertama di atas.</p>}
        {years && years.length > 0 && (
          <ul className="overflow-hidden rounded-2xl border border-line">
            {years.map((y) => (
              <li key={y.tahun} className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 last:border-b-0">
                <span>
                  <span className="font-display text-[18px]">{y.tahun}</span>
                  <span className="ml-3 text-[14px] text-muted">
                    {y.rows.toLocaleString("id-ID")} baris · kuota total {y.kebutuhan.toLocaleString("id-ID")}
                  </span>
                </span>
                <button type="button" className="link text-[14px] text-danger" onClick={() => remove(y.tahun)}>
                  Hapus
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
