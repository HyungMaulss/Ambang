"use client";

import { useEffect, useState } from "react";
import { storage } from "./bank";

export const SCALES = [0.9, 1, 1.15, 1.3]; // pilihan ukuran teks baca

/** Ukuran teks baca peserta (A− / A+), diingat di perangkat dan dipakai bersama tryout, latihan, dan materi. */
export function useTextScale() {
  const [scale, setScale] = useState(1);
  useEffect(() => setScale(storage.get("ambang:text-scale", 1)), []);
  const resize = (dir: 1 | -1) => {
    const next = SCALES[Math.min(SCALES.length - 1, Math.max(0, SCALES.indexOf(scale) + dir))] ?? 1;
    setScale(next);
    storage.set("ambang:text-scale", next);
  };
  return { scale, resize };
}
