"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { CountUp } from "@/components/count-up";
import { LoadError, LoadingOverlay } from "@/components/loading";
import { Spinner } from "@/components/ui";
import { LESSONS } from "@/lib/excel-lessons";
import type { Breakdown } from "@/lib/scoring";
import { authedFetch, supabase, useUser } from "@/lib/supabase";

type Row = {
  id: string;
  email: string;
  name: string;
  role: string;
  active: boolean;
  createdAt: string;
  lastSignIn: string | null;
  practiceCount: number;
  tryoutCount: number;
  lastTotal: number | null;
  lastPassed: boolean | null;
  bestTotal: number | null;
  lastActivity: string | null;
};
type Detail = {
  user: { id: string; email: string; name: string; role: string; active: boolean; createdAt: string; lastSignIn: string | null };
  attempts: { id: string; mode: "practice" | "tryout"; started_at: string; finished_at: string; score_breakdown: Breakdown | null }[];
  excel: { id: string; exercise_id: string; score: number; created_at: string }[];
};
type RoleOpt = { id: string; name: string };

const BUILTIN_ROLES: RoleOpt[] = [
  { id: "user", name: "Pengguna" },
  { id: "admin", name: "Admin" },
  { id: "superadmin", name: "Superadmin" },
];

const when = (s: string | null) =>
  s ? new Date(s).toLocaleString("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "-";
const excelTitle = (id: string) => LESSONS.find((l) => l.exercise.id === id)?.title ?? id;

function randomPassword() {
  const abc = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from(crypto.getRandomValues(new Uint32Array(12)), (n) => abc[n % abc.length]).join("");
}

/** Daftar role dari master role; cadangan role bawaan bila rbac.sql belum dijalankan. */
function useRoleOptions() {
  const [roles, setRoles] = useState<RoleOpt[]>(BUILTIN_ROLES);
  useEffect(() => {
    supabase
      ?.from("roles")
      .select("id,name")
      .order("created_at")
      .then(({ data, error }) => !error && data?.length && setRoles(data));
  }, []);
  return roles;
}

export default function MasterAkunPage() {
  const me = useUser();
  const roles = useRoleOptions();
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState("");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<string | null>(null);
  const [version, setVersion] = useState(0);

  const load = useCallback(() => {
    setError("");
    authedFetch("/api/admin/users")
      .then((r) => setRows(r.users))
      .catch((e) => setError(e.message));
  }, []);
  useEffect(load, [load]);
  const changed = () => (load(), setVersion((v) => v + 1));

  const shown = useMemo(
    () => (rows ?? []).filter((r) => `${r.name} ${r.email} ${r.role}`.toLowerCase().includes(q.trim().toLowerCase())),
    [rows, q],
  );
  const roleName = (id: string) => roles.find((r) => r.id === id)?.name ?? id;

  return (
    <>
      {!rows && !error && <LoadingOverlay label="Memuat daftar akun" hint="Mengambil akun beserta ringkasan tryout dan latihan." />}
      <div className="anim-fade-up flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Superadmin</p>
          <h1 className="mt-3 font-display text-[40px] leading-[1.05] tracking-[-0.03em] md:text-[52px]">Master akun.</h1>
        </div>
        <div className="grid grid-cols-3 border border-line">
          {[
            ["Akun", rows?.length ?? 0],
            ["Aktif", rows?.filter((r) => r.active).length ?? 0],
            ["Tryout", rows?.reduce((s, r) => s + r.tryoutCount, 0) ?? 0],
          ].map(([k, v], i) => (
            <div key={k} className={`px-5 py-3 ${i ? "border-l border-line" : ""}`}>
              <p className="text-[12px] font-medium tracking-[0.06em] text-muted">{k}</p>
              <p className="font-display text-[28px] leading-tight">
                <CountUp value={Number(v)} />
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[400px_1fr]">
        <div className="flex flex-col gap-6">
          <CreateUser roles={roles} onCreated={changed} />
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[22px]">Daftar akun</h2>
              <button type="button" onClick={load} className="link text-[13px] text-muted hover:text-fg">
                Muat ulang
              </button>
            </div>
            <input className="field" placeholder="Cari nama, email, atau role…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Cari akun" />
            {error && <LoadError message={error} onRetry={load} />}
            <ul className="flex flex-col">
              {shown.map((r, i) => (
                <li key={r.id} className="anim-fade-up" style={{ animationDelay: `${Math.min(i, 12) * 30}ms` }}>
                  <button
                    type="button"
                    onClick={() => setSel(r.id)}
                    aria-pressed={sel === r.id}
                    className={`group flex w-full items-center gap-3 border-b border-line px-3 py-3 text-left transition-colors duration-200 ${
                      sel === r.id ? "inverse" : "hover:bg-surface"
                    } ${r.active ? "" : "opacity-60"}`}
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center border border-line font-display text-[15px] uppercase transition-transform group-hover:scale-105">
                      {(r.name || r.email)[0]}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2 truncate font-medium">
                        {r.name || "(tanpa nama)"}
                        {r.role !== "user" && <span className="tag px-1.5 py-0.5 text-[11px]">{roleName(r.role)}</span>}
                        {!r.active && <span className="tag border-danger px-1.5 py-0.5 text-[11px] text-danger">Nonaktif</span>}
                      </span>
                      <span className="block truncate text-[13px] text-muted">
                        {r.email}
                        {r.id === me?.id ? " · Anda" : ""}
                      </span>
                    </span>
                    <span className="text-right text-[12px] text-muted">
                      <span className={`block font-display text-[18px] ${r.lastPassed ? "text-accent-ink" : "text-fg"}`}>{r.lastTotal ?? "-"}</span>
                      {r.tryoutCount} tryout
                    </span>
                  </button>
                </li>
              ))}
              {rows && !shown.length && <li className="py-4 text-[14px] text-muted">{rows.length ? "Tidak ada akun yang cocok." : "Belum ada akun."}</li>}
            </ul>
          </section>
        </div>

        <section className="min-w-0">
          {sel ? (
            <UserDetail key={`${sel}-${version}`} id={sel} self={sel === me?.id} roles={roles} onChanged={changed} onDeleted={() => (setSel(null), load())} />
          ) : (
            <EmptyDetail />
          )}
        </section>
      </div>
    </>
  );
}

function CreateUser({ roles, onCreated }: { roles: RoleOpt[]; onCreated: () => void }) {
  const blank = { name: "", email: "", password: "", role: "user" };
  const [form, setForm] = useState(blank);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));
  return (
    <form
      className="card flex flex-col gap-3 p-5"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setMsg(null);
        try {
          await authedFetch("/api/admin/users", { method: "POST", body: JSON.stringify(form) });
          setMsg({ ok: true, text: `Akun ${form.email} dibuat. Kirimkan email dan kata sandi ini ke penggunanya: ${form.password}` });
          setForm(blank);
          onCreated();
        } catch (err) {
          setMsg({ ok: false, text: (err as Error).message });
        } finally {
          setBusy(false);
        }
      }}
    >
      <h2 className="font-display text-[22px]">Tambah akun</h2>
      <label className="flex flex-col gap-1 text-[14px] font-medium">
        Nama
        <input className="field font-normal" required maxLength={80} value={form.name} onChange={set("name")} autoComplete="off" />
      </label>
      <label className="flex flex-col gap-1 text-[14px] font-medium">
        Email
        <input className="field font-normal" type="email" required value={form.email} onChange={set("email")} autoComplete="off" />
      </label>
      <label className="flex flex-col gap-1 text-[14px] font-medium">
        Role
        <select className="field font-normal" value={form.role} onChange={set("role")}>
          {roles.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>
      </label>
      <PasswordField value={form.password} onChange={(password) => setForm((f) => ({ ...f, password }))} label="Kata sandi awal" />
      <button className="btn btn-primary" disabled={busy}>
        {busy && <Spinner />} Buat akun
      </button>
      {msg && (
        <p role="status" className={`anim-fade-up text-[14px] break-words ${msg.ok ? "" : "text-danger"}`}>
          {msg.text}
        </p>
      )}
    </form>
  );
}

function PasswordField({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) {
  return (
    <label className="flex flex-col gap-1 text-[14px] font-medium">
      {label}
      <span className="flex gap-2">
        <input
          className="field font-mono font-normal"
          required
          minLength={8}
          maxLength={72}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="new-password"
        />
        <button type="button" className="btn btn-secondary shrink-0 px-4 py-0 text-[14px]" onClick={() => onChange(randomPassword())}>
          Acak
        </button>
      </span>
    </label>
  );
}

/** Kelola akun: profil & role, kata sandi, status, hapus. */
function ManageAccount({ d, self, roles, onChanged, onDeleted }: { d: Detail["user"]; self: boolean; roles: RoleOpt[]; onChanged: () => void; onDeleted: () => void }) {
  const [name, setName] = useState(d.name);
  const [role, setRole] = useState(d.role);
  const [password, setPassword] = useState("");
  const [confirmDel, setConfirmDel] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const run = async (key: string, init: RequestInit, ok: string, after = onChanged) => {
    setBusy(key);
    setMsg(null);
    try {
      await authedFetch(`/api/admin/users/${d.id}`, init);
      setMsg({ ok: true, text: ok });
      after();
    } catch (e) {
      setMsg({ ok: false, text: (e as Error).message });
    } finally {
      setBusy(null);
    }
  };
  const patch = (key: string, body: object, ok: string) => run(key, { method: "PATCH", body: JSON.stringify(body) }, ok);

  return (
    <div className="card flex flex-col gap-5 p-5">
      <h3 className="font-display text-[20px]">Kelola akun</h3>
      <form
        className="grid gap-3 sm:grid-cols-[1fr_200px_auto] sm:items-end"
        onSubmit={(e) => (e.preventDefault(), patch("profil", { name, role }, "Nama dan role disimpan."))}
      >
        <label className="flex flex-col gap-1 text-[14px] font-medium">
          Nama
          <input className="field font-normal" required maxLength={80} value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label className="flex flex-col gap-1 text-[14px] font-medium">
          Role
          <select className="field font-normal" value={role} onChange={(e) => setRole(e.target.value)} disabled={self} title={self ? "Role akun Anda sendiri tidak bisa diubah" : undefined}>
            {roles.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </label>
        <button className="btn btn-primary" disabled={busy !== null || (name === d.name && role === d.role)}>
          {busy === "profil" && <Spinner />} Simpan
        </button>
      </form>

      <form className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end" onSubmit={(e) => (e.preventDefault(), patch("sandi", { password }, `Kata sandi baru: ${password}. Kirimkan ke penggunanya.`))}>
        <PasswordField value={password} onChange={setPassword} label="Atur ulang kata sandi" />
        <button className="btn btn-secondary" disabled={busy !== null || password.length < 8}>
          {busy === "sandi" && <Spinner />} Ganti kata sandi
        </button>
      </form>

      <div className="flex flex-wrap items-center gap-3 border-t border-line pt-4">
        <span className="text-[14px]">
          Status: <strong className={d.active ? "" : "text-danger"}>{d.active ? "Aktif" : "Nonaktif"}</strong>
        </span>
        <button
          type="button"
          className="btn btn-secondary py-2.5"
          disabled={busy !== null || self}
          title={self ? "Akun Anda sendiri tidak bisa dinonaktifkan" : undefined}
          onClick={() => patch("status", { active: !d.active }, d.active ? "Akun dinonaktifkan. Pengguna tidak bisa masuk." : "Akun diaktifkan kembali.")}
        >
          {busy === "status" && <Spinner />} {d.active ? "Nonaktifkan" : "Aktifkan"}
        </button>
        <span className="flex-1" />
        {!self &&
          (confirmDel ? (
            <span className="flex items-center gap-2">
              <span className="text-[13px] text-danger">Hapus permanen beserta riwayatnya?</span>
              <button type="button" className="btn btn-secondary border-danger py-2.5 text-danger" disabled={busy !== null} onClick={() => run("hapus", { method: "DELETE" }, "Akun dihapus.", onDeleted)}>
                {busy === "hapus" && <Spinner />} Ya, hapus
              </button>
              <button type="button" className="btn btn-secondary py-2.5" onClick={() => setConfirmDel(false)}>
                Batal
              </button>
            </span>
          ) : (
            <button type="button" className="link text-[14px] text-danger" onClick={() => setConfirmDel(true)}>
              Hapus akun
            </button>
          ))}
      </div>
      {msg && (
        <p role="status" className={`anim-fade-up text-[14px] break-words ${msg.ok ? "" : "text-danger"}`}>
          {msg.text}
        </p>
      )}
    </div>
  );
}

function UserDetail({ id, self, roles, onChanged, onDeleted }: { id: string; self: boolean; roles: RoleOpt[]; onChanged: () => void; onDeleted: () => void }) {
  const [d, setD] = useState<Detail | null>(null);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<"tryout" | "practice" | "excel">("tryout");
  const load = useCallback(() => {
    setError("");
    authedFetch(`/api/admin/users/${id}`)
      .then(setD)
      .catch((e) => setError(e.message));
  }, [id]);
  useEffect(load, [load]);

  if (error) return <LoadError message={error} onRetry={load} />;
  if (!d)
    return (
      <div className="flex items-center justify-center gap-2 py-16 text-muted" role="status">
        <Spinner /> Memuat detail akun…
      </div>
    );

  const tryouts = d.attempts.filter((a) => a.mode === "tryout" && a.score_breakdown);
  const practices = d.attempts.filter((a) => a.mode === "practice" && a.score_breakdown);
  const totals = tryouts.map((t) => t.score_breakdown!.total);
  const stats = [
    ["Tryout", tryouts.length],
    ["Terbaik", totals.length ? Math.max(...totals) : 0],
    ["Rata-rata", totals.length ? Math.round(totals.reduce((a, b) => a + b, 0) / totals.length) : 0],
    ["Lewat ambang", tryouts.filter((t) => t.score_breakdown!.passed).length],
  ];

  return (
    <div className="anim-fade-up flex flex-col gap-6">
      <div>
        <p className="eyebrow">Detail akun</p>
        <h2 className="mt-2 font-display text-[32px] leading-tight">{d.user.name || d.user.email}</h2>
        <p className="text-[14px] text-muted">
          {d.user.email} · dibuat {when(d.user.createdAt)} · terakhir masuk {when(d.user.lastSignIn)}
        </p>
      </div>

      <ManageAccount d={d.user} self={self} roles={roles} onChanged={onChanged} onDeleted={onDeleted} />

      <div className="grid grid-cols-2 border border-line md:grid-cols-4">
        {stats.map(([k, v], i) => (
          <div key={k} className={`px-4 py-3 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""} border-line`}>
            <p className="text-[12px] font-medium tracking-[0.06em] text-muted">{k}</p>
            <p className="font-display text-[28px] leading-tight">
              <CountUp value={Number(v)} />
            </p>
          </div>
        ))}
      </div>

      <div className="flex border border-line p-1" role="tablist" aria-label="Jenis riwayat">
        {(
          [
            ["tryout", `Tryout (${tryouts.length})`],
            ["practice", `Latihan (${practices.length})`],
            ["excel", `Excel (${d.excel.length})`],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            role="tab"
            type="button"
            aria-selected={tab === k}
            onClick={() => setTab(k)}
            className={`flex-1 px-3 py-2 text-[14px] font-medium transition-colors ${tab === k ? "bg-fg text-bg" : "text-muted hover:text-fg"}`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "excel" ? (
        <ul className="flex flex-col">
          {d.excel.map((x) => (
            <li key={x.id} className="flex items-center justify-between gap-3 border-b border-line py-3 transition-colors hover:bg-surface">
              <span>
                <span className="block font-medium">{excelTitle(x.exercise_id)}</span>
                <span className="text-[13px] text-muted">{when(x.created_at)}</span>
              </span>
              <span className={`font-display text-[22px] ${x.score === 100 ? "text-accent-ink" : ""}`}>{Math.round(x.score)}%</span>
            </li>
          ))}
          {!d.excel.length && <li className="py-4 text-[14px] text-muted">Belum ada latihan Excel yang dinilai.</li>}
        </ul>
      ) : (
        <ul className="flex flex-col gap-3">
          {(tab === "tryout" ? tryouts : practices).map((a) => (
            <AttemptCard key={a.id} a={a} />
          ))}
          {!(tab === "tryout" ? tryouts : practices).length && <li className="py-4 text-[14px] text-muted">Belum ada riwayat.</li>}
        </ul>
      )}
    </div>
  );
}

function AttemptCard({ a }: { a: Detail["attempts"][number] }) {
  const b = a.score_breakdown!;
  const tryout = a.mode === "tryout";
  return (
    <li className="card lift flex flex-col gap-3 p-4">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[13px] text-muted">{when(a.finished_at)}</span>
        <span className="flex items-center gap-2">
          {tryout && (
            <span className={`tag px-2 py-1 text-[11px] ${b.passed ? "border-accent bg-accent text-on-accent" : ""}`}>{b.passed ? "Lewat ambang" : "Belum lewat"}</span>
          )}
          <span className="font-display text-[26px] leading-none">{b.total}</span>
        </span>
      </div>
      <div className="flex flex-col gap-2">
        {b.groups.map((g) => {
          const pct = (v: number) => `${g.max ? Math.min(100, (v / g.max) * 100) : 0}%`;
          return (
            <div key={g.code} className="grid grid-cols-[minmax(0,140px)_1fr_auto] items-center gap-3 text-[13px]">
              <span className="truncate">{g.code}</span>
              <span className="relative h-2 bg-line">
                <span className="anim-draw absolute inset-y-0 left-0 bg-fg" style={{ width: pct(g.score), animationDelay: "0s" }} />
                {g.passing !== undefined && <span className="absolute -top-1 h-4 w-0.5 bg-accent" style={{ left: pct(g.passing) }} />}
              </span>
              <span className="text-muted tabular-nums">
                {g.score}/{g.max}
                {g.passing !== undefined ? ` · ambang ${g.passing}` : ""}
              </span>
            </div>
          );
        })}
      </div>
    </li>
  );
}

function EmptyDetail() {
  return (
    <div className="flex h-full min-h-[240px] flex-col items-start justify-center gap-2 border border-dashed border-line p-8">
      <p className="font-display text-[24px]">Pilih akun</p>
      <p className="text-[15px] text-muted">Kelola nama, role, kata sandi, status, dan lihat riwayat skor pengguna di sini.</p>
    </div>
  );
}
