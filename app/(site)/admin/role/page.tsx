"use client";

import { useCallback, useEffect, useState } from "react";
import { AdminHeader, Badge, DangerZone, Drawer, Notice } from "@/components/admin-ui";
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
  const [panel, setPanel] = useState<null | "baru" | string>(null);
  const [draft, setDraft] = useState<Draft>(empty);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [confirmDel, setConfirmDel] = useState(false);

  const load = useCallback(() => {
    setError("");
    authedFetch("/api/admin/roles")
      .then(setData)
      .catch((e) => setError(e.message));
  }, []);
  useEffect(load, [load]);

  const open = (r: Role | null) => {
    setMsg(null);
    setConfirmDel(false);
    setPanel(r?.id ?? "baru");
    setDraft(r ? { id: r.id, name: r.name, description: r.description ?? "", menus: r.menus } : empty);
  };
  const editing = panel && panel !== "baru" ? panel : null;
  const current = data?.roles.find((r) => r.id === editing);
  const toggleMenu = (id: string) => setDraft((d) => ({ ...d, menus: d.menus.includes(id) ? d.menus.filter((m) => m !== id) : [...d.menus, id] }));
  const menuLabels = (r: Role) =>
    r.id === "superadmin" ? "Semua menu" : data!.menus.filter((m) => r.menus.includes(m.id)).map((m) => m.label).join(", ") || "Tidak ada menu";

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
      if (!editing) setPanel(draft.id);
      load();
    } catch (err) {
      setMsg({ ok: false, text: (err as Error).message });
    } finally {
      setBusy(false);
    }
  };

  const remove = async (r: Role) => {
    setBusy(true);
    try {
      await authedFetch(`/api/admin/roles/${r.id}`, { method: "DELETE" });
      invalidateAccess();
      setPanel(null);
      load();
    } catch (err) {
      setMsg({ ok: false, text: (err as Error).message });
      setConfirmDel(false);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      {!data && !error && <LoadingOverlay label="Memuat master role" hint="Mengambil role, hak akses menu, dan jumlah akun per role." />}
      <AdminHeader title="Master role" desc="Role menentukan menu yang muncul dan bisa dibuka. Superadmin selalu mendapat semua menu, termasuk Admin.">
        <button type="button" className="btn btn-primary" onClick={() => open(null)} disabled={!data}>
          Tambah role
        </button>
      </AdminHeader>

      {error && <LoadError message={error} onRetry={load} />}

      {data && (
        <div className="overflow-hidden rounded-2xl border border-line">
          <div className="hidden grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)_80px] gap-4 border-b border-line bg-surface px-4 py-2.5 text-[12px] font-medium text-muted md:grid">
            <span>Role</span>
            <span>Akses menu</span>
            <span className="text-right">Akun</span>
          </div>
          <ul>
            {data.roles.map((r) => (
              <li key={r.id} className="border-b border-line last:border-b-0">
                <button
                  type="button"
                  onClick={() => open(r)}
                  className="grid w-full grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1 px-4 py-3.5 text-left transition-colors hover:bg-surface md:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)_80px] md:items-center"
                >
                  <span className="min-w-0">
                    <span className="flex items-center gap-2 font-medium">
                      {r.name}
                      {r.is_system && <Badge>Bawaan</Badge>}
                    </span>
                    <span className="block font-mono text-[12px] text-muted">{r.id}</span>
                  </span>
                  <span className="text-right font-display text-[18px] md:order-last">
                    {r.users}
                    <span className="ml-1 font-sans text-[12px] text-muted md:hidden">akun</span>
                  </span>
                  <span className="col-span-2 text-[13px] text-muted md:col-span-1">{menuLabels(r)}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <Drawer open={!!panel} title={editing ? `Ubah role: ${current?.name ?? editing}` : "Tambah role"} onClose={() => setPanel(null)}>
        {data && (
          <form onSubmit={save} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5 text-[14px] font-medium">
              Nama role
              <input
                className="field font-normal"
                required
                maxLength={60}
                value={draft.name}
                onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value, ...(!editing && { id: slugify(e.target.value) }) }))}
              />
            </label>
            <label className="flex flex-col gap-1.5 text-[14px] font-medium">
              Kode
              <input
                className="field font-mono font-normal"
                required
                pattern="[a-z0-9\-]{2,32}"
                value={draft.id}
                disabled={!!editing}
                onChange={(e) => setDraft((d) => ({ ...d, id: slugify(e.target.value) }))}
              />
              <span className="text-[12px] font-normal text-muted">{editing ? "Kode tidak bisa diubah." : "Terisi otomatis dari nama. Huruf kecil, angka, atau tanda hubung."}</span>
            </label>
            <label className="flex flex-col gap-1.5 text-[14px] font-medium">
              Deskripsi
              <textarea className="field min-h-20 font-normal" maxLength={200} value={draft.description} onChange={(e) => setDraft((d) => ({ ...d, description: e.target.value }))} />
            </label>

            <fieldset className="flex flex-col gap-2">
              <legend className="mb-1.5 text-[14px] font-medium">Akses menu</legend>
              {editing === "superadmin" ? (
                <p className="text-[14px] text-muted">Superadmin selalu mendapat semua menu.</p>
              ) : (
                <>
                  {data.menus.map((m) => (
                    <label key={m.id} className="flex cursor-pointer items-center gap-3 border border-line px-3 py-2.5 transition-colors hover:border-fg has-[:checked]:border-accent">
                      <input type="checkbox" className="size-4 accent-[var(--accent)]" checked={draft.menus.includes(m.id)} onChange={() => toggleMenu(m.id)} />
                      <span className="flex-1 text-[14px]">{m.label}</span>
                      <span className="hidden font-mono text-[12px] text-muted sm:inline">{m.path}</span>
                      {!m.is_active && <Badge>Nonaktif</Badge>}
                    </label>
                  ))}
                  {!data.menus.length && <p className="text-[14px] text-muted">Belum ada menu. Tambahkan di Master menu.</p>}
                </>
              )}
            </fieldset>

            <button className="btn btn-primary" disabled={busy}>
              {busy && <Spinner />} {editing ? "Simpan perubahan" : "Buat role"}
            </button>
            <Notice msg={msg} />

            {current && !current.is_system && (
              <DangerZone
                label="Hapus role"
                question={current.users ? `Role ini masih dipakai ${current.users} akun. Pindahkan dulu akunnya.` : `Hapus role ${current.name}?`}
                busy={busy}
                confirm={confirmDel}
                setConfirm={setConfirmDel}
                onConfirm={() => remove(current)}
              />
            )}
          </form>
        )}
      </Drawer>
    </>
  );
}
