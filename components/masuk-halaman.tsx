"use client";

import { useEffect, useState } from "react";

let sudahHidup = false;

/**
 * Pembungkus halaman di template.tsx, dipasang ulang setiap navigasi. Animasi masuk hanya untuk perpindahan
 * tanpa View Transitions (peramban lama, tombol kembali): muatan pertama punya layar pembuka, dan
 * perpindahan yang menjelma sudah bergerak sendiri.
 */
export function MasukHalaman({ children }: { children: React.ReactNode }) {
  const [gerak] = useState(() => sudahHidup && document.documentElement.dataset.morph === undefined);
  useEffect(() => void (sudahHidup = true), []);
  return <div className={gerak ? "page-in" : undefined}>{children}</div>;
}
