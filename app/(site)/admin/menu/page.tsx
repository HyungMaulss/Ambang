"use client";

import { useCallback, useEffect, useState } from "react";
import { LoadError, LoadingOverlay } from "@/components/loading";
import { Spinner } from "@/components/ui";
import { PAGES, type Menu } from "@/lib/pages";
import { authedFetch, invalidateAccess } from "@/lib/supabase";

const empty: Menu = { id: "", label: "", path: PAGES[0].path, sort: 70, is_active: true };

export default function MasterMenuPage() {
  const [menus, setMenus] = useState<Menu[] | null>(null);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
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

  const edit = (m: Menu | null) => {
    setMsg(null);
    setConfirmDel(false);
    setEditing(m?.id ?? null);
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
    else call("save", "/api/admin/menus", { method: "POST", body }, `Menu ${draft.label} dibuat. Beri akses di Master role.`, () => setEditing(draft.id));
  };

  const toggle = (m: Menu) =>
    call(`toggle-${m.id}`, `/api/admin/menus/${m.id}`, { method: "PATCH", body: JSON.stringify({ is_active: !m.is_active }) }, `Menu ${m.label} ${m.is_active ? "dinonaktifkan" : "diaktifkan"}.`);

  return (
    <>
      {!menus && !error && <LoadingOverlay label="Memuat master menu" hint="Mengambil daftar menu navigasi." />}
      <div className="anim-fade-up flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Superadmin</p>
          <h1 className="mt-3 font-display text-[40px] leading-[1.05] tracking-[-0.03em] md:text-[52px]">Master menu.</h1>
        </div>
        <p className="max-w-[440px] text-[15px] text-muted">
          Menu nonaktif hilang dari navigasi dan halamannya tertutup untuk semua role kecuali superadmin. Menu Admin selalu khusus superadmin.
        </p>
      </div>

      {error && <LoadError message={error} onRetry={load} />}

      {menus && (
        <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[22px]">Daftar menu</h2>
              <button type="button" className="btn btn-secondary py-2.5" onClick={() => edit(null)}>
                Tambah menu
              </button>
            </div>
            <div className="overflow-x-auto border border-line">
              <table className="w-full min-w-[560px] text-left text-[14px]">
                <thead className="bg-surface text-[12px] tracking-[0.06em] text-muted">
                  <tr>
                    <th className="w-16 px-4 py-3 font-medium">Urutan</th>
                    <th className="px-4 py-3 font-medium">Menu</th>
                    <th className="px-4 py-3 font-medium">Halaman</th>
                    <th className="px-4 py-3 text-right font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {menus.map((m) => (
                    <tr key={m.id} className={`border-t border-line transition-colors ${editing === m.id ? "inverse" : "hover:bg-surface"}`}>
                      <td className="px-4 py-3 font-mono text-muted">{m.sort}</td>
                      <td className="px-4 py-3">
                        <button type="button" className="text-left font-medium hover:underline" onClick={() => edit(m)} aria-pressed={editing === m.id}>
                          {m.label}
                        </button>
                      </td>
                      <td className="px-4 py-3 font-mono text-[13px] text-muted">{m.path}</td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          role="switch"
                          aria-checked={m.is_active}
                          aria-label={`${m.is_active ? "Nonaktifkan" : "Aktifkan"} menu ${m.label}`}
                          disabled={busy !== null}
                          onClick={() => toggle(m)}
                          className={`inline-flex items-center gap-2 border px-2.5 py-1.5 text-[12px] font-medium transition-colors ${
                            m.is_active ? "border-accent bg-accent text-on-accent" : "border-line text-muted hover:border-fg"
                          }`}
                        >
                          {busy === `toggle-${m.id}` && <Spinner />}
                          {m.is_active ? "Aktif" : "Nonaktif"}
                        </button>
                      </td>
                    </tr>
                  ))}
                  {!menus.length && (
                    <tr>
                      <td colSpan={4} className="px-4 py-6 text-muted">
                        Belum ada menu.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <form onSubmit={save} className="card flex flex-col gap-4 self-start p-5">
            <h2 className="font-display text-[22px]">{editing ? `Ubah menu: ${menus.find((m) => m.id === editing)?.label ?? editing}` : "Tambah menu"}</h2>
            <label className="flex flex-col gap-1 text-[14px] font-medium">
              Label
              <input className="field font-normal" required maxLength={40} value={draft.label} onChange={(e) => setDraft((d) => ({ ...d, label: e.target.value }))} />
            </label>
            <label className="flex flex-col gap-1 text-[14px] font-medium">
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
            <label className="flex flex-col gap-1 text-[14px] font-medium">
              Halaman
              <select className="field font-normal" value={draft.path} onChange={(e) => setDraft((d) => ({ ...d, path: e.target.value }))}>
                {PAGES.map((p) => (
                  <option key={p.path} value={p.path}>
                    {p.label} ({p.path})
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1 text-[14px] font-medium">
              Urutan
              <input className="field font-normal" type="number" required value={draft.sort} onChange={(e) => setDraft((d) => ({ ...d, sort: Number(e.target.value) }))} />
              <span className="text-[12px] font-normal text-muted">Angka kecil tampil lebih dulu di navigasi.</span>
            </label>
            <label className="flex cursor-pointer items-center gap-3 text-[14px]">
              <input type="checkbox" className="size-4 accent-[var(--accent)]" checked={draft.is_active} onChange={(e) => setDraft((d) => ({ ...d, is_active: e.target.checked }))} />
              Aktif
            </label>
            <button className="btn btn-primary" disabled={busy !== null}>
              {busy === "save" && <Spinner />} {editing ? "Simpan perubahan" : "Buat menu"}
            </button>
            {editing && (
              <div className="flex flex-wrap items-center gap-2 border-t border-line pt-4">
                {confirmDel ? (
                  <>
                    <span className="text-[13px] text-danger">Hapus menu ini? Hak akses role ke menu ini ikut hilang.</span>
                    <button
                      type="button"
                      className="btn btn-secondary border-danger py-2.5 text-danger"
                      disabled={busy !== null}
                      onClick={() => call("del", `/api/admin/menus/${editing}`, { method: "DELETE" }, "Menu dihapus.", () => edit(null))}
                    >
                      Ya, hapus
                    </button>
                    <button type="button" className="btn btn-secondary py-2.5" onClick={() => setConfirmDel(false)}>
                      Batal
                    </button>
                  </>
                ) : (
                  <button type="button" className="link text-[14px] text-danger" onClick={() => setConfirmDel(true)}>
                    Hapus menu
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
