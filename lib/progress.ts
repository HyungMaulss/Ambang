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
  const guest = scope === "tamu" ? state : storage.get<Progress>(keyFor("tamu"), {});
  // Keluar dari akun. Apa pun yang tersisa di kunci tamu adalah salinan yang sudah pindah ke akun
  // waktu masuk, jadi halaman harus kembali kosong, bukan menampilkan bayangan riwayat akun itu.
  const keluarAkun = !uid && scope !== "" && scope !== "tamu";
  scope = next;
  userId = uid;
  if (keluarAkun) {
    state = {};
    days = {};
    storage.set(keyFor("tamu"), state);
    storage.set(daysKey("tamu"), days);
    ready = true;
    emit();
    return;
  }
  // progres tamu di perangkat ini ikut dibawa saat masuk (biasanya orang yang sama)
  state = uid ? mergeProgress(storage.get<Progress>(keyFor(uid), {}), guest) : storage.get<Progress>(keyFor("tamu"), {});
  storage.set(keyFor(scope), state);
  const hariTamu = storage.get<Record<string, number>>(daysKey("tamu"), {});
  days = storage.get(daysKey(scope), {});
  if (uid) {
    // Hari aktif tamu ikut pindah, lalu salinan tamunya dikosongkan. Tanpa ini progres dan rantai hari
    // milik akun masih terlihat setelah keluar, seolah orang yang belum masuk sudah punya riwayat.
    for (const [h, n] of Object.entries(hariTamu)) days[h] = (days[h] ?? 0) + n;
    storage.set(daysKey(scope), days);
    storage.set(keyFor("tamu"), {});
    storage.set(daysKey("tamu"), {});
  }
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

/** Sekali seumur perangkat: sebelum salinan tamu dibersihkan waktu masuk, perangkat yang pernah
    dipakai login menyimpan bayangan riwayat akun di kunci tamu. Itu yang masih terlihat setelah
    keluar. Hanya dijalankan pada perangkat yang kuncinya memang sudah telanjur ada. */
const SUDAH_BERSIH = "ambang:progress:tamu-bersih";
function bersihkanBayangan() {
  if (storage.get(SUDAH_BERSIH, false)) return;
  storage.set(SUDAH_BERSIH, true);
  let pernahMasuk = false;
  try {
    pernahMasuk = Object.keys(localStorage).some((k) => k.startsWith("ambang:progress:") && k !== keyFor("tamu") && k !== SUDAH_BERSIH);
  } catch {
    return; // penyimpanan diblokir: tidak ada yang perlu dibersihkan
  }
  if (!pernahMasuk) return;
  storage.set(keyFor("tamu"), {});
  storage.set(daysKey("tamu"), {});
}

let started = false;
function start() {
  if (started || typeof window === "undefined") return;
  started = true;
  bersihkanBayangan();
  if (!supabase) return void switchTo(null);
  supabase.auth.getSession().then(({ data }) => switchTo(data.session?.user.id ?? null));
  supabase.auth.onAuthStateChange((_e, s) => setTimeout(() => switchTo(s?.user.id ?? null), 0));
}

/** Catat progres satu sub-materi. Status tidak pernah turun; nilai latihan terbaik yang disimpan. */
export function markProgress(id: string, status: Status, score?: number) {
  start();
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
