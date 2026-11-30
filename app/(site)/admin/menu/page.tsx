"use client";

import { useCallback, useEffect, useState } from "react";
import { AdminHeader, Badge, DangerZone, Drawer, Notice } from "@/components/admin-ui";
import { LoadError, LoadingOverlay } from "@/components/loading";
import { Spinner } from "@/components/ui";
import { PAGES, type Menu } from "@/lib/pages";
import { authedFetch, invalidateAccess } from "@/lib/supabase";

const empty: Menu = { id: "", label: "", path: PAGES[0].path, sort: 70, is_active: true };

export default function MasterMenuPage() {
  const [menus, setMenus] = useState<Menu[] | null>(null);
  const [error, setError] = useState("");
  const [panel, setPanel] = useState<null | "baru" | string>(null);
  const [draft, setDraft] = useState<Menu>(empty);
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [confirmDel, setConfirmDel] = useState(false);

  const load = useCallback(() => {
    setError("");
    authedFetch("/api/admin/menus")
      .then((r) => setMenus(r.menus))
      .catch((e) => setError(e.message));
  }, []);
  useEffect(load, [load]);

  const editing = panel && panel !== "baru" ? panel : null;
  const open = (m: Menu | null) => {
    setMsg(null);
    setConfirmDel(false);
    setPanel(m?.id ?? "baru");
    setDraft(m ?? { ...empty, sort: ((menus ?? []).reduce((s, x) => Math.max(s, x.sort), 0) || 60) + 10 });
  };

  const call = async (key: string, url: string, init: RequestInit, ok: string, after?: () => void) => {
    setBusy(key);
    setMsg(null);
    try {
      await authedFetch(url, init);
      invalidateAccess();
      setMsg({ ok: true, text: ok });
      after?.();
      load();
    } catch (err) {
      setMsg({ ok: false, text: (err as Error).message });
    } finally {
      setBusy(null);
    }
  };

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    const body = JSON.stringify({ label: draft.label, path: draft.path, sort: draft.sort, is_active: draft.is_active, ...(!editing && { id: draft.id }) });
    if (editing) call("save", `/api/admin/menus/${editing}`, { method: "PATCH", body }, `Menu ${draft.label} disimpan.`);
    else call("save", "/api/admin/menus", { method: "POST", body }, `Menu ${draft.label} dibuat. Beri akses di Master role.`, () => setPanel(draft.id));
  };
  const toggle = (m: Menu) =>
    call(`toggle-${m.id}`, `/api/admin/menus/${m.id}`, { method: "PATCH", body: JSON.stringify({ is_active: !m.is_active }) }, `Menu ${m.label} ${m.is_active ? "dinonaktifkan" : "diaktifkan"}.`);

  return (
    <>
      {!menus && !error && <LoadingOverlay label="Memuat master menu" hint="Mengambil daftar menu navigasi." />}
      <AdminHeader title="Master menu" desc="Menu nonaktif hilang dari navigasi dan halamannya tertutup untuk semua role kecuali superadmin.">
        <button type="button" className="btn btn-primary" onClick={() => open(null)} disabled={!menus}>
          Tambah menu
        </button>
      </AdminHeader>

      {error && <LoadError message={error} onRetry={load} />}
      {!panel && <Notice msg={msg} />}

      {menus && (
        <div className="overflow-hidden rounded-2xl border border-line">
          <div className="hidden grid-cols-[70px_minmax(0,1fr)_minmax(0,1fr)_120px] gap-4 border-b border-line bg-surface px-4 py-2.5 text-[12px] font-medium text-muted md:grid">
            <span>Urutan</span>
            <span>Menu</span>
            <span>Halaman</span>
            <span className="text-right">Status</span>
          </div>
          <ul>
            {menus.map((m) => (
              <li
                key={m.id}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 border-b border-line px-4 py-3 transition-colors last:border-b-0 hover:bg-surface md:grid-cols-[70px_minmax(0,1fr)_minmax(0,1fr)_120px]"
              >
                <span className="hidden font-mono text-[13px] text-muted md:block">{m.sort}</span>
                <button type="button" onClick={() => open(m)} className="min-w-0 text-left">
                  <span className="block truncate font-medium hover:underline">{m.label}</span>
                  <span className="block font-mono text-[12px] text-muted md:hidden">
                    {m.path} · urutan {m.sort}
                  </span>
                </button>
                <span className="hidden font-mono text-[13px] text-muted md:block">{m.path}</span>
                <span className="text-right">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={m.is_active}
                    aria-label={`${m.is_active ? "Nonaktifkan" : "Aktifkan"} menu ${m.label}`}
                    disabled={busy !== null}
                    onClick={() => toggle(m)}
                    className={`inline-flex min-h-9 items-center gap-2 border px-3 text-[12px] font-medium transition-colors ${
                      m.is_active ? "border-accent bg-accent text-on-accent" : "border-line text-muted hover:border-fg"
                    }`}
                  >
                    {busy === `toggle-${m.id}` && <Spinner />}
                    {m.is_active ? "Aktif" : "Nonaktif"}
                  </button>
                </span>
              </li>
            ))}
            {!menus.length && <li className="px-4 py-8 text-center text-[14px] text-muted">Belum ada menu.</li>}
          </ul>
        </div>
      )}

      <Drawer open={!!panel} title={editing ? `Ubah menu: ${menus?.find((m) => m.id === editing)?.label ?? editing}` : "Tambah menu"} onClose={() => setPanel(null)}>
        <form onSubmit={save} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-[14px] font-medium">
            Label
            <input className="field font-normal" required maxLength={40} value={draft.label} onChange={(e) => setDraft((d) => ({ ...d, label: e.target.value }))} />
          </label>
          <label className="flex flex-col gap-1.5 text-[14px] font-medium">
            Kode
            <input
              className="field font-mono font-normal"
              required
              pattern="[a-z0-9\-]{2,32}"
              disabled={!!editing}
              value={draft.id}
              onChange={(e) => setDraft((d) => ({ ...d, id: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 32) }))}
            />
            <span className="text-[12px] font-normal text-muted">{editing ? "Kode tidak bisa diubah." : "Huruf kecil, angka, atau tanda hubung."}</span>
          </label>
          <div className="grid gap-4 sm:grid-cols-[1fr_120px]">
            <label className="flex flex-col gap-1.5 text-[14px] font-medium">
              Halaman
              <select className="field font-normal" value={draft.path} onChange={(e) => setDraft((d) => ({ ...d, path: e.target.value }))}>
                {PAGES.map((p) => (
                  <option key={p.path} value={p.path}>
                    {p.label} ({p.path})
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1.5 text-[14px] font-medium">
              Urutan
              <input className="field font-normal" type="number" required value={draft.sort} onChange={(e) => setDraft((d) => ({ ...d, sort: Number(e.target.value) }))} />
            </label>
          </div>
          <label className="flex cursor-pointer items-center gap-3 border border-line px-3 py-2.5 text-[14px] has-[:checked]:border-accent">
            <input type="checkbox" className="size-4 accent-[var(--accent)]" checked={draft.is_active} onChange={(e) => setDraft((d) => ({ ...d, is_active: e.target.checked }))} />
            Aktif dan tampil di navigasi
            {!draft.is_active && <Badge>Nonaktif</Badge>}
          </label>
          <button className="btn btn-primary" disabled={busy !== null}>
            {busy === "save" && <Spinner />} {editing ? "Simpan perubahan" : "Buat menu"}
          </button>
          <Notice msg={msg} />
          {editing && (
            <DangerZone
              label="Hapus menu"
              question="Hapus menu ini? Hak akses role ke menu ini ikut hilang."
              busy={busy !== null}
              confirm={confirmDel}
              setConfirm={setConfirmDel}
              onConfirm={() => call("del", `/api/admin/menus/${editing}`, { method: "DELETE" }, "Menu dihapus.", () => setPanel(null))}
            />
          )}
        </form>
      </Drawer>
    </>
  );
}
