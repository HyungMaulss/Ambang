"use client";

import { useCallback, useEffect, useState } from "react";
import { LoadError, LoadingOverlay } from "@/components/loading";
import { Spinner } from "@/components/ui";
import type { Menu } from "@/lib/pages";
import { authedFetch, invalidateAccess } from "@/lib/supabase";

type Role = { id: string; name: string; description: string | null; is_system: boolean; users: number; menus: string[] };
type Draft = { id: string; name: string; description: string; menus: string[] };

const empty: Draft = { id: "", name: "", description: "", menus: [] };
const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 32);

export default function MasterRolePage() {
  const [data, setData] = useState<{ roles: Role[]; menus: Menu[] } | null>(null);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<string | null>(null); // null = form tambah
  const [draft, setDraft] = useState<Draft>(empty);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [confirmDel, setConfirmDel] = useState<string | null>(null);

  const load = useCallback(() => {
    setError("");
    authedFetch("/api/admin/roles")
      .then(setData)
      .catch((e) => setError(e.message));
  }, []);
  useEffect(load, [load]);

  const edit = (r: Role | null) => {
    setMsg(null);
    setConfirmDel(null);
    setEditing(r?.id ?? null);
    setDraft(r ? { id: r.id, name: r.name, description: r.description ?? "", menus: r.menus } : empty);
  };
  const toggleMenu = (id: string) => setDraft((d) => ({ ...d, menus: d.menus.includes(id) ? d.menus.filter((m) => m !== id) : [...d.menus, id] }));

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      const body = { name: draft.name, description: draft.description, ...(editing !== "superadmin" && { menus: draft.menus }) };
      if (editing) await authedFetch(`/api/admin/roles/${editing}`, { method: "PATCH", body: JSON.stringify(body) });
      else await authedFetch("/api/admin/roles", { method: "POST", body: JSON.stringify({ ...body, id: draft.id }) });
      invalidateAccess();
      setMsg({ ok: true, text: editing ? `Role ${draft.name} disimpan.` : `Role ${draft.name} dibuat.` });
      if (!editing) setEditing(draft.id);
      load();
    } catch (err) {
      setMsg({ ok: false, text: (err as Error).message });
    } finally {
      setBusy(false);
    }
  };

  const remove = async (r: Role) => {
    setBusy(true);
    setMsg(null);
    try {
      await authedFetch(`/api/admin/roles/${r.id}`, { method: "DELETE" });
      invalidateAccess();
      edit(null);
      setMsg({ ok: true, text: `Role ${r.name} dihapus.` });
      load();
    } catch (err) {
      setMsg({ ok: false, text: (err as Error).message });
    } finally {
      setBusy(false);
      setConfirmDel(null);
    }
  };

  const current = data?.roles.find((r) => r.id === editing);

  return (
    <>
      {!data && !error && <LoadingOverlay label="Memuat master role" hint="Mengambil role, hak akses menu, dan jumlah akun per role." />}
      <div className="anim-fade-up flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Superadmin</p>
          <h1 className="mt-3 font-display text-[40px] leading-[1.05] tracking-[-0.03em] md:text-[52px]">Master role.</h1>
        </div>
        <p className="max-w-[440px] text-[15px] text-muted">Role menentukan menu apa saja yang muncul dan bisa dibuka akun. Superadmin selalu mendapat semua menu.</p>
      </div>

      {error && <LoadError message={error} onRetry={load} />}

      {data && (
        <div className="grid gap-8 lg:grid-cols-[1fr_440px]">
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[22px]">Daftar role</h2>
              <button type="button" className="btn btn-secondary py-2.5" onClick={() => edit(null)}>
                Tambah role
              </button>
            </div>
            <div className="overflow-x-auto border border-line">
              <table className="w-full min-w-[560px] text-left text-[14px]">
                <thead className="bg-surface text-[12px] tracking-[0.06em] text-muted">
                  <tr>
                    <th className="px-4 py-3 font-medium">Role</th>
                    <th className="px-4 py-3 font-medium">Menu</th>
                    <th className="px-4 py-3 text-right font-medium">Akun</th>
                  </tr>
                </thead>
                <tbody>
                  {data.roles.map((r) => (
                    <tr
                      key={r.id}
                      onClick={() => edit(r)}
                      className={`cursor-pointer border-t border-line transition-colors ${editing === r.id ? "inverse" : "hover:bg-surface"}`}
                    >
                      <td className="px-4 py-3">
                        <button type="button" className="text-left" onClick={(e) => (e.stopPropagation(), edit(r))} aria-pressed={editing === r.id}>
                          <span className="flex items-center gap-2 font-medium">
                            {r.name}
                            {r.is_system && <span className="tag px-1.5 py-0.5 text-[11px]">Bawaan</span>}
                          </span>
                          <span className="font-mono text-[12px] text-muted">{r.id}</span>
                        </button>
                      </td>
                      <td className="px-4 py-3 text-muted">
                        {r.id === "superadmin"
                          ? "Semua menu"
                          : r.menus.length
                            ? data.menus
                                .filter((m) => r.menus.includes(m.id))
                                .map((m) => m.label)
                                .join(", ")
                            : "Tidak ada"}
                      </td>
                      <td className="px-4 py-3 text-right font-display text-[18px]">{r.users}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <form onSubmit={save} className="card flex flex-col gap-4 self-start p-5">
            <h2 className="font-display text-[22px]">{editing ? `Ubah role: ${current?.name ?? editing}` : "Tambah role"}</h2>
            <label className="flex flex-col gap-1 text-[14px] font-medium">
              Nama role
              <input
                className="field font-normal"
                required
                maxLength={60}
                value={draft.name}
                onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value, ...(!editing && { id: slugify(e.target.value) }) }))}
              />
            </label>
            <label className="flex flex-col gap-1 text-[14px] font-medium">
              Kode
              <input
                className="field font-mono font-normal"
                required
                pattern="[a-z0-9\-]{2,32}"
                value={draft.id}
                disabled={!!editing}
                onChange={(e) => setDraft((d) => ({ ...d, id: slugify(e.target.value) }))}
              />
              <span className="text-[12px] font-normal text-muted">{editing ? "Kode tidak bisa diubah." : "Huruf kecil, angka, atau tanda hubung. Terisi otomatis dari nama."}</span>
            </label>
            <label className="flex flex-col gap-1 text-[14px] font-medium">
              Deskripsi
              <textarea className="field min-h-20 font-normal" maxLength={200} value={draft.description} onChange={(e) => setDraft((d) => ({ ...d, description: e.target.value }))} />
            </label>

            <fieldset className="flex flex-col gap-2">
              <legend className="mb-1 text-[14px] font-medium">Akses menu</legend>
              {editing === "superadmin" ? (
                <p className="text-[14px] text-muted">Superadmin selalu mendapat semua menu, termasuk Admin.</p>
              ) : (
                data.menus.map((m) => (
                  <label key={m.id} className="flex cursor-pointer items-center gap-3 border border-line px-3 py-2.5 transition-colors hover:border-fg">
                    <input type="checkbox" className="size-4 accent-[var(--accent)]" checked={draft.menus.includes(m.id)} onChange={() => toggleMenu(m.id)} />
                    <span className="flex-1 text-[14px]">{m.label}</span>
                    <span className="font-mono text-[12px] text-muted">{m.path}</span>
                    {!m.is_active && <span className="tag px-1.5 py-0.5 text-[11px]">Nonaktif</span>}
                  </label>
                ))
              )}
              {!data.menus.length && editing !== "superadmin" && <p className="text-[14px] text-muted">Belum ada menu. Tambahkan di Master menu.</p>}
            </fieldset>

            <button className="btn btn-primary" disabled={busy}>
              {busy && <Spinner />} {editing ? "Simpan perubahan" : "Buat role"}
            </button>

            {current && !current.is_system && (
              <div className="flex flex-wrap items-center gap-2 border-t border-line pt-4">
                {confirmDel === current.id ? (
                  <>
                    <span className="text-[13px] text-danger">Hapus role {current.name}?</span>
                    <button type="button" className="btn btn-secondary border-danger py-2.5 text-danger" disabled={busy} onClick={() => remove(current)}>
                      Ya, hapus
                    </button>
                    <button type="button" className="btn btn-secondary py-2.5" onClick={() => setConfirmDel(null)}>
                      Batal
                    </button>
                  </>
                ) : (
                  <button type="button" className="link text-[14px] text-danger" onClick={() => setConfirmDel(current.id)}>
                    Hapus role
                  </button>
                )}
              </div>
            )}
            {msg && (
              <p role="status" className={`anim-fade-up text-[14px] ${msg.ok ? "" : "text-danger"}`}>
                {msg.text}
              </p>
            )}
          </form>
        </div>
      )}
    </>
  );
}
