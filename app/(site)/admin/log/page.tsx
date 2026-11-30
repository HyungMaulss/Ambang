"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AdminHeader, Badge } from "@/components/admin-ui";
import { InlineLoader, LoadError } from "@/components/loading";
import { Spinner } from "@/components/ui";
import { authedFetch } from "@/lib/supabase";

type Log = { id: number; created_at: string; actor_email: string | null; action: string; target: string | null; detail: Record<string, unknown> | null };

const GROUPS = [
  { id: "", label: "Semua" },
  { id: "login", label: "Masuk & keluar" },
  { id: "akun", label: "Akun" },
  { id: "akses", label: "Role & menu" },
  { id: "belajar", label: "Latihan & tryout" },
];

const LABELS: Record<string, string> = {
  "auth.masuk": "Masuk",
  "auth.keluar": "Keluar",
  "akun.buat": "Membuat akun",
  "akun.ubah": "Mengubah akun",
  "akun.sandi": "Mengganti kata sandi",
  "akun.aktifkan": "Mengaktifkan akun",
  "akun.nonaktifkan": "Menonaktifkan akun",
  "akun.hapus": "Menghapus akun",
  "role.buat": "Membuat role",
  "role.ubah": "Mengubah role",
  "role.hapus": "Menghapus role",
  "menu.buat": "Membuat menu",
  "menu.ubah": "Mengubah menu",
  "menu.hapus": "Menghapus menu",
  "formasi.impor": "Mengimpor data formasi",
  "formasi.hapus": "Menghapus data formasi",
  "latihan.selesai": "Menyelesaikan latihan",
  "tryout.selesai": "Menyelesaikan tryout",
  "excel.dinilai": "Menilai latihan Excel",
  "materi.selesai": "Menyelesaikan materi",
  "sertifikat.terbit": "Membuka sertifikat",
};
const danger = (a: string) => a.endsWith(".hapus") || a === "akun.nonaktifkan";

const time = (s: string) => new Date(s).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
const dayLabel = (s: string) => {
  const d = new Date(s);
  const today = new Date();
  const yest = new Date(Date.now() - 86_400_000);
  if (d.toDateString() === today.toDateString()) return "Hari ini";
  if (d.toDateString() === yest.toDateString()) return "Kemarin";
  return d.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
};
const fmt = (v: unknown) => (typeof v === "boolean" ? (v ? "ya" : "tidak") : Array.isArray(v) ? v.join(", ") || "-" : String(v));

export default function LogPage() {
  const [group, setGroup] = useState("");
  const [q, setQ] = useState("");
  const [logs, setLogs] = useState<Log[] | null>(null);
  const [more, setMore] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const seq = useRef(0);

  const fetchLogs = useCallback(
    async (before?: number) => {
      const my = ++seq.current; // abaikan jawaban lama bila filter sudah berganti
      setBusy(true);
      setError("");
      const p = new URLSearchParams({ ...(group && { group }), ...(q.trim() && { q: q.trim() }), ...(before && { before: String(before) }) });
      try {
        const r = await authedFetch(`/api/admin/logs?${p}`);
        if (my !== seq.current) return;
        setLogs((prev) => (before ? [...(prev ?? []), ...r.logs] : r.logs));
        setMore(r.more);
      } catch (e) {
        if (my === seq.current) setError((e as Error).message);
      } finally {
        if (my === seq.current) setBusy(false);
      }
    },
    [group, q],
  );

  // muat ulang saat filter berubah; pencarian ditunda 300 ms agar tidak memanggil server di setiap ketukan
  useEffect(() => {
    const t = setTimeout(() => fetchLogs(), q ? 300 : 0);
    return () => clearTimeout(t);
  }, [fetchLogs, q]);

  const days: [string, Log[]][] = [];
  for (const l of logs ?? []) {
    const k = dayLabel(l.created_at);
    const last = days[days.length - 1];
    if (last?.[0] === k) last[1].push(l);
    else days.push([k, [l]]);
  }

  return (
    <>
      <AdminHeader title="Log aktivitas" desc="Jejak masuk-keluar, perubahan akun, role, dan menu, serta latihan dan tryout yang diselesaikan. Terbaru di atas.">
        <button type="button" className="btn btn-secondary" onClick={() => fetchLogs()} disabled={busy}>
          {busy && <Spinner />} Muat ulang
        </button>
      </AdminHeader>

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="-mx-5 flex gap-1 overflow-x-auto px-5 md:mx-0 md:px-0" role="tablist" aria-label="Jenis aktivitas">
          {GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              role="tab"
              aria-selected={group === g.id}
              onClick={() => setGroup(g.id)}
              className={`shrink-0 rounded-lg border px-3 py-2 text-[13px] font-medium transition-colors ${group === g.id ? "border-fg bg-fg text-bg" : "border-line text-muted hover:text-fg"}`}
            >
              {g.label}
            </button>
          ))}
        </div>
        <input className="field md:max-w-[280px]" placeholder="Cari email…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Cari email pengguna" />
      </div>

      {error && <LoadError message={error} onRetry={() => fetchLogs()} />}

      {!logs && !error && (
        <InlineLoader label="Memuat log aktivitas…" />
      )}

      {logs && !logs.length && !error && (
        <div className="rounded-2xl border border-dashed border-line p-8 text-center">
          <p className="font-medium">Belum ada aktivitas{group || q ? " yang cocok" : ""}.</p>
          <p className="mt-1 text-[14px] text-muted">Aktivitas tercatat sejak fitur log aktif: masuk, perubahan akun, latihan, dan tryout.</p>
        </div>
      )}

      {days.map(([label, items]) => (
        <section key={label} className="flex flex-col">
          <h2 className="sticky top-0 z-10 border-b border-line bg-bg py-2 text-[13px] font-medium text-muted">{label}</h2>
          <ol>
            {items.map((l) => (
              <li key={l.id} className="grid grid-cols-[52px_minmax(0,1fr)] gap-3 border-b border-line py-3 sm:grid-cols-[64px_minmax(0,1fr)]">
                <time dateTime={l.created_at} className="pt-0.5 font-mono text-[13px] text-muted tabular-nums">
                  {time(l.created_at)}
                </time>
                <div className="min-w-0">
                  <p className="text-[14px] leading-[1.5]">
                    <span className="font-medium break-all">{l.actor_email ?? "(akun dihapus)"}</span>{" "}
                    <span className={danger(l.action) ? "text-danger" : "text-muted"}>{(LABELS[l.action] ?? l.action).toLowerCase()}</span>
                    {l.target && (
                      <>
                        {" "}
                        <span className="font-medium break-all">{l.target}</span>
                      </>
                    )}
                  </p>
                  {l.detail && Object.keys(l.detail).length > 0 && (
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {Object.entries(l.detail).map(([k, v]) => (
                        <Badge key={k}>
                          {k.replace(/_/g, " ")}: {fmt(v)}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
      ))}

      {more && (
        <button type="button" className="btn btn-secondary self-center" disabled={busy} onClick={() => fetchLogs(logs?.[logs.length - 1]?.id)}>
          {busy && <Spinner />} Muat lebih banyak
        </button>
      )}
    </>
  );
}
