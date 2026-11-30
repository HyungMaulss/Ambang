"use client";

import { useEffect, useSyncExternalStore } from "react";
import { storage } from "./bank";
import { mergeEntry, mergeProgress, type Entry, type Progress, type Status } from "./progress-core.ts";
import { logEvent, supabase } from "./supabase";

export type { Entry, Progress, Status } from "./progress-core.ts";

// Progres disimpan per akun di perangkat (kunci terpisah untuk tamu dan tiap akun),
// lalu disinkronkan ke tabel learning_progress bila login. Tanpa tabel itu, progres tetap jalan secara lokal.
let state: Progress = {};
let scope = "";
let userId: string | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((f) => f());
const keyFor = (s: string) => `ambang:progress:${s}`;
const EMPTY: Progress = {};

type Row = { lesson_id: string; status: Status; score: number | null; updated_at: string };
const toRow = (uid: string, id: string, e: Entry) => ({ user_id: uid, lesson_id: id, status: e.status, score: e.score ?? null, updated_at: e.at });

async function switchTo(uid: string | null) {
  const next = uid ?? "tamu";
  if (scope === next) return;
  const guest = scope === "tamu" ? state : storage.get<Progress>(keyFor("tamu"), {});
  scope = next;
  userId = uid;
  // progres tamu di perangkat ini ikut dibawa saat masuk (biasanya orang yang sama)
  state = uid ? mergeProgress(storage.get<Progress>(keyFor(uid), {}), guest) : storage.get<Progress>(keyFor("tamu"), {});
  storage.set(keyFor(scope), state);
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
  const before = state[id];
  const merged = mergeEntry(before, { status, score, at: new Date().toISOString() })!;
  if (before && before.status === merged.status && before.score === merged.score) return merged;
  state = { ...state, [id]: merged };
  storage.set(keyFor(scope || "tamu"), state);
  emit();
  if (merged.status === "selesai" && before?.status !== "selesai") logEvent("materi.selesai", { materi: id, skor: Math.round(merged.score ?? 0) });
  if (userId && supabase) supabase.from("learning_progress").upsert(toRow(userId, id, merged)).then(() => {});
  return merged;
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
