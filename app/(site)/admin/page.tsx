"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AdminHeader, Badge, DangerZone, Drawer, Notice, Stats } from "@/components/admin-ui";
import { LoadError } from "@/components/loading";
import { Skeleton, SkeletonFilters, SkeletonRows, SkeletonStats } from "@/components/skeleton";
import { Spinner } from "@/components/ui";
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
  excel: { id: string; exercise_id: string; title: string; score: number; created_at: string }[];
};
type RoleOpt = { id: string; name: string };
type Msg = { ok: boolean; text: string } | null;

const BUILTIN_ROLES: RoleOpt[] = [
  { id: "user", name: "Pengguna" },
  { id: "admin", name: "Admin" },
  { id: "superadmin", name: "Superadmin" },
];

const when = (s: string | null) =>
  s ? new Date(s).toLocaleString("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "-";
const day = (s: string | null) => (s ? new Date(s).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }) : "-");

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
      .then(({ data, error }) => {
        if (!error && data?.length) setRoles(data);
      });
  }, []);
  return roles;
}

export default function MasterAkunPage() {
  const me = useUser();
  const roles = useRoleOptions();
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState("");
  const [q, setQ] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [status, setStatus] = useState<"" | "aktif" | "nonaktif">("");
  const [panel, setPanel] = useState<null | "baru" | string>(null);
  const [version, setVersion] = useState(0);
  const [total, setTotal] = useState(0);
  const [more, setMore] = useState(false);
  const [busy, setBusy] = useState(false);
  const sentinel = useRef<HTMLDivElement>(null);

  const load = useCallback((from = 0) => {
    setError("");
    setBusy(true);
    authedFetch(`/api/admin/users?from=${from}`)
      .then((r) => {
        setRows((prev) => (from ? [...(prev ?? []), ...r.users] : r.users));
        setTotal(r.total ?? r.users.length);
        setMore(!!r.more);
      })
      .catch((e) => setError(e.message))
      .finally(() => setBusy(false));
  }, []);
  useEffect(() => load(), [load]);
  const changed = () => (load(), setVersion((v) => v + 1));

  // gulir tak berujung: akun berikutnya diambil saat penanda mendekati layar
  useEffect(() => {
    const el = sentinel.current;
    if (!el || !more || busy || error || !rows?.length) return;
    const io = new IntersectionObserver((e) => e[0].isIntersecting && load(rows.length), { rootMargin: "600px" });
    io.observe(el);
    return () => io.disconnect();
  }, [more, busy, error, rows, load]);

  const roleName = (id: string) => roles.find((r) => r.id === id)?.name ?? id;
  const shown = useMemo(() => {
    const term = q.trim().toLowerCase();
    return (rows ?? []).filter(
      (r) =>
        (!term || `${r.name} ${r.email}`.toLowerCase().includes(term)) &&
        (!roleFilter || r.role === roleFilter) &&
        (!status || (status === "aktif") === r.active),
    );
  }, [rows, q, roleFilter, status]);

  return (
    <>
      <AdminHeader title="Master akun" desc="Buat akun, atur role dan status, atur ulang kata sandi, dan lihat riwayat skor pengguna.">
        <button type="button" className="btn btn-primary" onClick={() => setPanel("baru")}>
          Tambah akun
        </button>
      </AdminHeader>

      {error && <LoadError message={error} onRetry={load} />}

      {!rows && !error && (
        <>
          <SkeletonStats label="Memuat daftar akun" />
          <SkeletonFilters />
          <SkeletonRows rows={7} avatar />
        </>
      )}

      {rows && (
        <>
          <Stats
            items={[
              ["Total akun", total || rows.length],
              ["Dimuat", rows.length],
              ["Tryout selesai", rows.reduce((s, r) => s + r.tryoutCount, 0)],
              ["Latihan selesai", rows.reduce((s, r) => s + r.practiceCount, 0)],
            ]}
          />

          <div className="grid gap-2 sm:grid-cols-[1fr_180px_160px]">
            <input className="field" placeholder="Cari nama atau email…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Cari akun" />
            <select className="field" value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} aria-label="Filter role">
              <option value="">Semua role</option>
              {roles.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
            <select className="field" value={status} onChange={(e) => setStatus(e.target.value as typeof status)} aria-label="Filter status">
              <option value="">Semua status</option>
              <option value="aktif">Aktif</option>
              <option value="nonaktif">Nonaktif</option>
            </select>
          </div>

          <div className="overflow-hidden rounded-2xl border border-line">
            <div className="hidden grid-cols-[minmax(0,2fr)_120px_100px_110px_130px] gap-4 border-b border-line bg-surface px-4 py-2.5 text-[12px] font-medium text-muted md:grid">
              <span>Akun</span>
              <span>Role</span>
              <span>Status</span>
              <span className="text-right">Tryout terakhir</span>
              <span className="text-right">Aktivitas</span>
            </div>
            <ul>
              {shown.map((r) => (
                <li key={r.id} className="border-b border-line last:border-b-0">
                  <button
                    type="button"
                    onClick={() => setPanel(r.id)}
                    className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1.5 px-4 py-3 text-left transition-colors hover:bg-surface md:grid-cols-[minmax(0,2fr)_120px_100px_110px_130px]"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center border border-line font-display text-[15px] uppercase">{(r.name || r.email)[0]}</span>
                      <span className="min-w-0">
                        <span className="block truncate font-medium">
                          {r.name || "(tanpa nama)"}
                          {r.id === me?.id && <span className="ml-1.5 text-[12px] font-normal text-muted">(Anda)</span>}
                        </span>
                        <span className="block truncate text-[13px] text-muted">{r.email}</span>
                      </span>
                    </span>
                    <span className="text-right md:text-left">
                      <Badge tone={r.role === "superadmin" ? "accent" : "line"}>{roleName(r.role)}</Badge>
                    </span>
                    <span className="col-span-2 flex flex-wrap items-center gap-x-3 gap-y-1 pl-12 text-[13px] text-muted md:col-span-1 md:pl-0">
                      {r.active ? <span className="text-fg">Aktif</span> : <Badge tone="danger">Nonaktif</Badge>}
                      <span className="md:hidden">· {r.tryoutCount} tryout · aktif {day(r.lastActivity ?? r.lastSignIn)}</span>
                    </span>
                    <span className={`hidden text-right font-display text-[18px] md:block ${r.lastPassed ? "text-accent-ink" : ""}`}>{r.lastTotal ?? "-"}</span>
                    <span className="hidden text-right text-[13px] text-muted md:block">{day(r.lastActivity ?? r.lastSignIn)}</span>
                  </button>
                </li>
              ))}
              {!shown.length && <li className="px-4 py-8 text-center text-[14px] text-muted">{rows.length ? "Tidak ada akun yang cocok dengan filter." : "Belum ada akun."}</li>}
            </ul>
          </div>
          {busy && rows.length > 0 && <SkeletonRows rows={3} avatar label="Memuat akun berikutnya" />}
          <div ref={sentinel} className="min-h-4" aria-hidden />
        </>
      )}

      <Drawer open={panel === "baru"} title="Tambah akun" onClose={() => setPanel(null)}>
        <CreateUser roles={roles} onCreated={changed} />
      </Drawer>
      <Drawer open={!!panel && panel !== "baru"} title="Detail akun" onClose={() => setPanel(null)}>
        {panel && panel !== "baru" && (
          <UserDetail
            key={`${panel}-${version}`}
            id={panel}
            self={panel === me?.id}
            roles={roles}
            onChanged={changed}
            onDeleted={() => (setPanel(null), load())}
          />
        )}
      </Drawer>
    </>
  );
}

function CreateUser({ roles, onCreated }: { roles: RoleOpt[]; onCreated: () => void }) {
  const blank = { name: "", email: "", password: "", role: "user" };
  const [form, setForm] = useState(blank);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<Msg>(null);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));
  return (
    <form
      className="flex flex-col gap-4"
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
      <Field label="Nama">
        <input className="field" required maxLength={80} value={form.name} onChange={set("name")} autoComplete="off" />
      </Field>
      <Field label="Email">
        <input className="field" type="email" required value={form.email} onChange={set("email")} autoComplete="off" />
      </Field>
      <Field label="Role">
        <select className="field" value={form.role} onChange={set("role")}>
          {roles.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>
      </Field>
      <PasswordField value={form.password} onChange={(password) => setForm((f) => ({ ...f, password }))} label="Kata sandi awal" />
      <button className="btn btn-primary" disabled={busy}>
        {busy && <Spinner />} Buat akun
      </button>
      <Notice msg={msg} />
    </form>
  );
}

function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <label className="flex flex-col gap-1.5 text-[14px] font-medium">
      {label}
      <span className="font-normal">{children}</span>
      {hint && <span className="text-[12px] font-normal text-muted">{hint}</span>}
    </label>
  );
}

function PasswordField({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) {
  return (
    <Field label={label} hint="8–72 karakter. Tekan Acak untuk membuat kata sandi 12 karakter.">
      <span className="flex gap-2">
        <input className="field font-mono" required minLength={8} maxLength={72} value={value} onChange={(e) => onChange(e.target.value)} autoComplete="new-password" />
        <button type="button" className="btn btn-secondary shrink-0 px-4 py-0 text-[14px]" onClick={() => onChange(randomPassword())}>
          Acak
        </button>
      </span>
    </Field>
  );
}

/** Kelola akun: profil & role, kata sandi, status, hapus. */
function ManageAccount({ d, self, roles, onChanged, onDeleted }: { d: Detail["user"]; self: boolean; roles: RoleOpt[]; onChanged: () => void; onDeleted: () => void }) {
  const [name, setName] = useState(d.name);
  const [role, setRole] = useState(d.role);
  const [password, setPassword] = useState("");
  const [confirmDel, setConfirmDel] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState<Msg>(null);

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
    <div className="flex flex-col gap-5">
      <form className="flex flex-col gap-4" onSubmit={(e) => (e.preventDefault(), patch("profil", { name, role }, "Nama dan role disimpan."))}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Nama">
            <input className="field" required maxLength={80} value={name} onChange={(e) => setName(e.target.value)} />
          </Field>
          <Field label="Role" hint={self ? "Role akun Anda sendiri tidak bisa diubah." : undefined}>
            <select className="field" value={role} onChange={(e) => setRole(e.target.value)} disabled={self}>
              {roles.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <button className="btn btn-primary self-start" disabled={busy !== null || (name === d.name && role === d.role)}>
          {busy === "profil" && <Spinner />} Simpan perubahan
        </button>
      </form>

      <form className="flex flex-col gap-3 border-t border-line pt-5" onSubmit={(e) => (e.preventDefault(), patch("sandi", { password }, `Kata sandi baru: ${password}. Kirimkan ke penggunanya.`))}>
        <PasswordField value={password} onChange={setPassword} label="Atur ulang kata sandi" />
        <button className="btn btn-secondary self-start" disabled={busy !== null || password.length < 8}>
          {busy === "sandi" && <Spinner />} Ganti kata sandi
        </button>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
        <span className="text-[14px]">
          Status: <strong className={d.active ? "" : "text-danger"}>{d.active ? "Aktif" : "Nonaktif"}</strong>
          {self && <span className="block text-[12px] text-muted">Akun Anda sendiri tidak bisa dinonaktifkan.</span>}
        </span>
        <button
          type="button"
          className="btn btn-secondary py-2.5"
          disabled={busy !== null || self}
          onClick={() => patch("status", { active: !d.active }, d.active ? "Akun dinonaktifkan. Pengguna tidak bisa masuk." : "Akun diaktifkan kembali.")}
        >
          {busy === "status" && <Spinner />} {d.active ? "Nonaktifkan" : "Aktifkan"}
        </button>
      </div>

      <Notice msg={msg} />

      {!self && (
        <DangerZone
          label="Hapus akun"
          question="Hapus akun ini permanen beserta seluruh riwayatnya?"
          busy={busy !== null}
          confirm={confirmDel}
          setConfirm={setConfirmDel}
          onConfirm={() => run("hapus", { method: "DELETE" }, "Akun dihapus.", onDeleted)}
        />
      )}
    </div>
  );
}

function UserDetail({ id, self, roles, onChanged, onDeleted }: { id: string; self: boolean; roles: RoleOpt[]; onChanged: () => void; onDeleted: () => void }) {
  const [d, setD] = useState<Detail | null>(null);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<"kelola" | "tryout" | "practice" | "excel">("kelola");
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
      <div className="flex flex-col gap-5" role="status" aria-live="polite" aria-label="Memuat detail akun">
        <div className="flex items-center gap-3">
          <Skeleton className="size-12 shrink-0" />
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <Skeleton className="h-5 w-[min(60%,220px)]" />
            <Skeleton className="h-3 w-[min(45%,180px)]" />
          </div>
        </div>
        <SkeletonStats />
        <SkeletonRows rows={4} />
      </div>
    );

  const tryouts = d.attempts.filter((a) => a.mode === "tryout" && a.score_breakdown);
  const practices = d.attempts.filter((a) => a.mode === "practice" && a.score_breakdown);
  const totals = tryouts.map((t) => t.score_breakdown!.total);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <span className="flex size-12 shrink-0 items-center justify-center border border-line font-display text-[20px] uppercase">{(d.user.name || d.user.email)[0]}</span>
        <div className="min-w-0">
          <p className="truncate font-display text-[22px] leading-tight">{d.user.name || d.user.email}</p>
          <p className="truncate text-[13px] text-muted">{d.user.email}</p>
        </div>
      </div>
      <p className="text-[13px] text-muted">
        Dibuat {when(d.user.createdAt)} · terakhir masuk {when(d.user.lastSignIn)}
      </p>

      <Stats
        items={[
          ["Tryout", tryouts.length],
          ["Terbaik", totals.length ? Math.max(...totals) : "-"],
          ["Rata-rata", totals.length ? Math.round(totals.reduce((a, b) => a + b, 0) / totals.length) : "-"],
          ["Lewat ambang", tryouts.filter((t) => t.score_breakdown!.passed).length],
        ]}
      />

      <div className="flex overflow-x-auto overflow-y-hidden border-b border-line [scrollbar-width:none]" role="tablist" aria-label="Bagian detail akun">
        {(
          [
            ["kelola", "Kelola"],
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
            className={`-mb-px shrink-0 border-b-2 px-3 py-2.5 text-[14px] font-medium transition-colors ${tab === k ? "border-accent text-fg" : "border-transparent text-muted hover:text-fg"}`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* kunci berubah mengikuti tab, sehingga isinya masuk dengan halus alih-alih bertukar seketika */}
      <div key={tab} className="anim-fade-up">
      {tab === "kelola" && <ManageAccount d={d.user} self={self} roles={roles} onChanged={onChanged} onDeleted={onDeleted} />}
      {tab === "excel" && (
        <ul className="flex flex-col">
          {d.excel.map((x) => (
            <li key={x.id} className="flex items-center justify-between gap-3 border-b border-line py-3">
              <span className="min-w-0">
                <span className="block truncate font-medium">{x.title}</span>
                <span className="text-[13px] text-muted">{when(x.created_at)}</span>
              </span>
              <span className={`font-display text-[20px] ${x.score === 100 ? "text-accent-ink" : ""}`}>{Math.round(x.score)}%</span>
            </li>
          ))}
          {!d.excel.length && <li className="py-6 text-[14px] text-muted">Belum ada latihan Excel yang dinilai.</li>}
        </ul>
      )}
      {(tab === "tryout" || tab === "practice") && (
        <ul className="flex flex-col gap-3">
          {(tab === "tryout" ? tryouts : practices).map((a) => (
            <AttemptCard key={a.id} a={a} />
          ))}
          {!(tab === "tryout" ? tryouts : practices).length && <li className="py-6 text-[14px] text-muted">Belum ada riwayat.</li>}
        </ul>
      )}
      </div>
    </div>
  );
}

function AttemptCard({ a }: { a: Detail["attempts"][number] }) {
  const b = a.score_breakdown!;
  const tryout = a.mode === "tryout";
  return (
    <li className="flex flex-col gap-3 border border-line bg-surface p-4">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[13px] text-muted">{when(a.finished_at)}</span>
        <span className="flex items-center gap-2">
          {tryout && <Badge tone={b.passed ? "accent" : "line"}>{b.passed ? "Lewat ambang" : "Belum lewat"}</Badge>}
          <span className="font-display text-[24px] leading-none">{b.total}</span>
        </span>
      </div>
      <div className="flex flex-col gap-2">
        {b.groups.map((g) => {
          const pct = (v: number) => `${g.max ? Math.min(100, (v / g.max) * 100) : 0}%`;
          return (
            <div key={g.code} className="grid grid-cols-[minmax(0,90px)_1fr_auto] items-center gap-3 text-[13px] sm:grid-cols-[minmax(0,140px)_1fr_auto]">
              <span className="truncate">{g.code}</span>
              <span className="relative h-1.5 bg-line">
                <span className="absolute inset-y-0 left-0 bg-fg" style={{ width: pct(g.score) }} />
                {g.passing !== undefined && <span className="absolute -top-1 h-3.5 w-0.5 bg-accent" style={{ left: pct(g.passing) }} />}
              </span>
              <span className="text-muted tabular-nums">
                {g.score}/{g.max}
              </span>
            </div>
          );
        })}
      </div>
    </li>
  );
}
