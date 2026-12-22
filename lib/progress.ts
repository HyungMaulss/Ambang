"use client";

import { useEffect, useSyncExternalStore } from "react";
import { storage } from "./bank";
import { mergeEntry, mergeProgress, type Entry, type Progress, type Status } from "./progress-core.ts";
import { logEvent, supabase } from "./supabase";

export type { Entry, Progress, Status } from "./progress-core.ts";

// Progres disimpan per akun di perangkat, lalu disinkronkan ke tabel learning_progress.
// Tanpa tabel itu, progres tetap jalan secara lokal.
// Yang belum masuk tidak punya progres sama sekali: angkanya hanya akan mengukur materi yang
// terkunci baginya, dan progres justru alasan orang membuat akun. Pada pemasangan tanpa Supabase
// tidak ada login, jadi di sana semua orang memakai kunci "tamu" seperti biasa.
let state: Progress = {};
let scope = "";
let userId: string | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((f) => f());
const keyFor = (s: string) => `ambang:progress:${s}`;
const EMPTY: Progress = {};

// Hari aktif belajar (tanggal lokal → jumlah perubahan progres), untuk streak dan grafik 7 hari di dasbor.
// Hanya disimpan di perangkat; cukup untuk penyemangat, bukan catatan resmi.
// false sampai progres perangkat selesai dibaca. Tanpa ini, halaman belajar sempat menampilkan nol
// dan sertifikat sempat berkata "belum lengkap" kepada orang yang sudah menyelesaikan semuanya.
let ready = false;
let days: Record<string, number> = {};
const EMPTY_DAYS: Record<string, number> = {};
const daysKey = (s: string) => `ambang:days:${s}`;
export const localDay = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
function touchDay(changed: boolean) {
  const t = localDay();
  const next = { ...days, [t]: (days[t] ?? 0) + (changed ? 1 : 0) };
  // simpan 60 hari terakhir saja
  days = Object.fromEntries(Object.entries(next).sort(([a], [b]) => (a < b ? 1 : -1)).slice(0, 60));
  storage.set(daysKey(scope || "tamu"), days);
}

type Row = { lesson_id: string; status: Status; score: number | null; updated_at: string };
const toRow = (uid: string, id: string, e: Entry) => ({ user_id: uid, lesson_id: id, status: e.status, score: e.score ?? null, updated_at: e.at });

async function switchTo(uid: string | null) {
  const next = uid ?? "tamu";
  if (scope === next) return;
  scope = next;
  userId = uid;
  if (!uid && supabase) {
    // Belum masuk: mulai dari kosong, dan sisa kunci tamu dari versi lama ikut dibuang supaya
    // bayangan riwayat akun tidak muncul kembali setelah keluar.
    state = {};
    days = {};
    storage.set(keyFor("tamu"), state);
    storage.set(daysKey("tamu"), days);
    ready = true;
    emit();
    return;
  }
  state = storage.get<Progress>(keyFor(scope), {});
  days = storage.get(daysKey(scope), {});
  ready = true;
  emit();
  if (!uid || !supabase) return;

  const { data, error } = await supabase.from("learning_progress").select("lesson_id,status,score,updated_at");
  if (error || scope !== uid) return; // tabel belum dibuat atau akun sudah berganti: tetap lokal
  const remote: Progress = Object.fromEntries((data as Row[]).map((r) => [r.lesson_id, { status: r.status, score: r.score ?? undefined, at: r.updated_at }]));
  state = mergeProgress(state, remote);
  storage.set(keyFor(scope), state);
  emit();
  const push = Object.entries(state).filter(([k, v]) => JSON.stringify(remote[k]) !== JSON.stringify(v));
  if (push.length) await supabase.from("learning_progress").upsert(push.map(([k, v]) => toRow(uid, k, v)));
}

let started = false;
function start() {
  if (started || typeof window === "undefined") return;
  started = true;
  if (!supabase) return void switchTo(null);
  supabase.auth.getSession().then(({ data }) => switchTo(data.session?.user.id ?? null));
  supabase.auth.onAuthStateChange((_e, s) => setTimeout(() => switchTo(s?.user.id ?? null), 0));
}

/** Catat progres satu sub-materi. Status tidak pernah turun; nilai latihan terbaik yang disimpan. */
export function markProgress(id: string, status: Status, score?: number) {
  start();
  if (!userId && supabase) return undefined; // belum masuk: tidak ada yang dicatat
  const before = state[id];
  const merged = mergeEntry(before, { status, score, at: new Date().toISOString() })!;
  const changed = !(before && before.status === merged.status && before.score === merged.score);
  touchDay(changed);
  if (!changed) return emit(), merged;
  state = { ...state, [id]: merged };
  storage.set(keyFor(scope || "tamu"), state);
  emit();
  if (merged.status === "selesai" && before?.status !== "selesai") logEvent("materi.selesai", { materi: id, skor: Math.round(merged.score ?? 0) });
  if (userId && supabase) supabase.from("learning_progress").upsert(toRow(userId, id, merged)).then(() => {});
  return merged;
}

/** Hari aktif belajar di perangkat ini: { "2026-11-30": 3, ... }. */
export function useActivity(): Record<string, number> {
  useEffect(start, []);
  return useSyncExternalStore(
    (f) => (listeners.add(f), () => listeners.delete(f)),
    () => days,
    () => EMPTY_DAYS,
  );
}

/** true setelah progres perangkat terbaca. Pakai untuk menampilkan skeleton, bukan angka nol. */
export function useProgressReady(): boolean {
  useEffect(start, []);
  return useSyncExternalStore(
    (f) => (listeners.add(f), () => listeners.delete(f)),
    () => ready,
    () => false,
  );
}

/** Progres semua sub-materi milik akun aktif (atau tamu). */
export function useProgress(): Progress {
  useEffect(start, []);
  return useSyncExternalStore(
    (f) => (listeners.add(f), () => listeners.delete(f)),
    () => state,
    () => EMPTY,
  );
}
