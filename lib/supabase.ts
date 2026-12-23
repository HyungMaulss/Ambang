"use client";

import { createClient, type User } from "@supabase/supabase-js";
import { useEffect, useState, useSyncExternalStore } from "react";
import { FALLBACK_MENUS, type Menu } from "./pages.ts";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** null = mode demo (tanpa Supabase): soal contoh lokal, riwayat di localStorage. */
export const supabase = url && anon ? createClient(url, anon) : null;

// Satu sesi untuk semua komponen: halaman berikutnya langsung tahu siapa yang masuk, tanpa kerangka memuat dulu.
const awal = supabase ? undefined : null;
let sesi: User | null | undefined = awal;
let dibaca = false;
const pendengar = new Set<() => void>();
const ubahSesi = (u: User | null) => ((sesi = u), pendengar.forEach((f) => f()));
const dengarSesi = (f: () => void) => {
  pendengar.add(f);
  if (supabase && !dibaca) {
    dibaca = true;
    supabase.auth.getSession().then(({ data }) => ubahSesi(data.session?.user ?? null));
    supabase.auth.onAuthStateChange((_e, s) => ubahSesi(s?.user ?? null));
  }
  return () => void pendengar.delete(f);
};

/** undefined = masih memuat, null = belum login.
 *  getSession membaca sesi dari perangkat tanpa request jaringan; server tetap memverifikasi token di setiap route. */
export const useUser = () =>
  useSyncExternalStore(
    dengarSesi,
    () => sesi,
    () => awal,
  );

// Satu request per akun per kunjungan, dipakai bersama header, halaman, dan penjaga menu
const roleCache = new Map<string, Promise<string>>();
function fetchRole(id: string) {
  if (!roleCache.has(id))
    roleCache.set(
      id,
      Promise.resolve(supabase!.from("profiles").select("role").eq("id", id).single()).then(({ data }) => data?.role ?? "user"),
    );
  return roleCache.get(id)!;
}

/** Peran dari tabel profiles; null bila belum login/memuat. */
export function useRole(user: User | null | undefined) {
  const [role, setRole] = useState<string | null>(null);
  const id = user?.id;
  useEffect(() => {
    if (!supabase || !id) return setRole(null);
    let live = true;
    fetchRole(id).then((r) => live && setRole(r));
    return () => {
      live = false;
    };
  }, [id]);
  return role;
}

type Access = { menus: Menu[]; grants: { role_id: string; menu_id: string }[] } | null;
let accessCache: Promise<Access> | null = null;

/** Menu & hak akses role. null = tabel belum ada (rbac.sql belum dijalankan) atau mode demo: semua menu cadangan terbuka. */
export function loadAccess(): Promise<Access> {
  accessCache ??= (async () => {
    if (!supabase) return null;
    const [m, g] = await Promise.all([
      supabase.from("menus").select("id,label,path,sort,is_active").order("sort"),
      supabase.from("role_menus").select("role_id,menu_id"),
    ]);
    return m.error || g.error ? null : { menus: m.data, grants: g.data };
  })();
  return accessCache;
}
/** Panggil setelah superadmin mengubah role/menu agar navigasi ikut berubah. */
export const invalidateAccess = () => void (accessCache = null);

/** Menu yang boleh dilihat role ini (tamu = role "user"; superadmin = semua menu aktif). */
export function allowedMenus(access: Access, role: string | null): Menu[] {
  if (!access) return FALLBACK_MENUS;
  const active = access.menus.filter((m) => m.is_active);
  if (role === "superadmin") return active;
  const mine = new Set(access.grants.filter((g) => g.role_id === (role ?? "user")).map((g) => g.menu_id));
  return active.filter((m) => mine.has(m.id));
}

/** { all, allowed, ready } untuk navigasi dan penjaga halaman. */
export function useAccess() {
  const user = useUser();
  const role = useRole(user);
  const [access, setAccess] = useState<Access | undefined>(undefined);
  useEffect(() => {
    loadAccess().then(setAccess);
  }, []);
  const roleKnown = user === null || (user !== undefined && role !== null);
  return {
    role,
    all: access ? access.menus : FALLBACK_MENUS,
    allowed: allowedMenus(access ?? null, role),
    ready: access !== undefined && roleKnown,
  };
}

/** Catat peristiwa ke log aktivitas. Tidak pernah melempar error: gagal mencatat tidak boleh mengganggu pengguna. */
export async function logEvent(action: string, detail?: Record<string, string | number | boolean>) {
  if (!supabase) return;
  try {
    // tanpa token pun tetap dikirim: server yang memutuskan aksi mana boleh dicatat tamu (mis. menu.buka)
    const token = (await supabase.auth.getSession()).data.session?.access_token;
    await fetch("/api/log", {
      method: "POST",
      keepalive: true, // tetap terkirim walau halaman langsung berpindah
      headers: { "content-type": "application/json", ...(token && { authorization: `Bearer ${token}` }) },
      body: JSON.stringify({ action, detail }),
    });
  } catch {}
}

// Log masuk sekali per login sungguhan: last_sign_in_at hanya berubah saat benar-benar masuk,
// jadi event SIGNED_IN yang terulang (tab baru, fokus ulang) tidak tercatat ganda.
if (typeof window !== "undefined" && supabase)
  supabase.auth.onAuthStateChange((event, session) => {
    if (event !== "SIGNED_IN" || !session) return;
    const key = `${session.user.id}:${session.user.last_sign_in_at}`;
    try {
      if (localStorage.getItem("ambang:last-login-log") === key) return;
      localStorage.setItem("ambang:last-login-log", key);
    } catch {}
    // tunda agar tidak memanggil Supabase di dalam callback auth (bisa deadlock di supabase-js)
    setTimeout(() => logEvent("auth.masuk"), 0);
  });

/** fetch ke route server dengan token sesi Supabase. */
export async function authedFetch(input: string, init: RequestInit = {}) {
  const token = (await supabase?.auth.getSession())?.data.session?.access_token;
  const res = await fetch(input, { ...init, headers: { "content-type": "application/json", ...(token ? { authorization: `Bearer ${token}` } : {}), ...init.headers } });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.error ?? `Gagal (${res.status})`);
  return body;
}
