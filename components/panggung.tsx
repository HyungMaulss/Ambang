"use client";

import { useEffect, useRef, useState } from "react";
import { UCAPAN } from "@/lib/ucapan";
import { AmbiDatar, Gelembung, muat3D, useUcapan } from "./ambi";
import type { KendaliPanggung } from "./ambi-3d";

export type Subtes = { kode: string; nama: string; soal: number; ambang: number };

// tinggi batang logo dalam persen dari batang tertinggi, untuk versi datar
const DATAR = [78, 100, 89];

/**
 * Panggung beranda: tiga batang logo sebagai pilar, garis emas sebagai ambang batas, dan Ambi di atasnya.
 * Batangnya tombol sungguhan, jadi bisa ditekan dari keyboard; Ambi melompat ke sana dan menyebut ambangnya.
 */
export function Panggung({ subtes }: { subtes: Subtes[] }) {
  const kanvas = useRef<HTMLCanvasElement>(null);
  const label = useRef<(HTMLButtonElement | null)[]>([]);
  const balon = useRef<HTMLDivElement>(null);
  const k3d = useRef<KendaliPanggung | null>(null);
  const [siap, setSiap] = useState(false);
  const { teks, ucapkan, kendali, suara } = useUcapan(UCAPAN.umum, "Hai, aku Ambi. Coba tekan salah satu batang ini.");

  useEffect(() => {
    let k: KendaliPanggung | undefined;
    const batal = muat3D((m) => {
      if (!kanvas.current) return;
      k = m.pasangPanggung(
        kanvas.current,
        () => setSiap(true),
        (l) => {
          l.label.forEach((p, i) => label.current[i]?.style.setProperty("transform", `translate(${p.x}px, ${p.y}px) translate(-50%, -50%)`));
          const b = balon.current;
          if (!b) return;
          // gelembung ikut kepala Ambi tetapi tidak pernah keluar dari panggung
          const paruh = b.offsetWidth / 2;
          const x = Math.max(paruh, Math.min(kanvas.current!.clientWidth - paruh, l.kepala.x));
          b.style.transform = `translate(${x}px, ${Math.max(b.offsetHeight + 4, l.kepala.y)}px) translate(-50%, -100%)`;
          b.style.opacity = l.hadir ? "1" : "0";
          b.style.setProperty("--ekor", `${l.kepala.x - x}px`);
        },
      );
      kendali.current = k3d.current = k;
    });
    return () => (batal(), k?.lepas(), void (kendali.current = k3d.current = null));
  }, [kendali]);

  return (
    <div className="panggung relative mt-6 h-[450px] select-none md:h-[600px] lg:mt-0 lg:h-[calc(100dvh-var(--nav))] lg:max-h-[780px] lg:min-h-[600px]" data-siap={siap}>
      {/* versi datar menempati tempat yang sama, jadi pergantian ke 3D tidak menggeser apa pun */}
      {!siap && (
        <div aria-hidden className="absolute inset-0 flex items-end justify-center gap-[6%] overflow-hidden px-[12%]">
          <AmbiDatar className="absolute top-[10%] left-1/2 w-[24%] -translate-x-1/2" />
          {DATAR.map((t, i) => (
            <span key={i} className="batang w-[22%] rounded-t-md bg-fg" style={{ height: `${t * 0.68}%`, animationDelay: `${i * 90}ms` }} />
          ))}
          <span className="absolute inset-x-[4%] top-[56%] h-3 rounded-sm bg-accent md:h-5" />
        </div>
      )}
      <canvas ref={kanvas} aria-hidden className={`absolute inset-0 size-full transition-opacity duration-300 ${siap ? "" : "opacity-0"}`} />

      {siap && (
        <>
          {subtes.map((s, i) => (
            <button
              key={s.kode}
              ref={(el) => void (label.current[i] = el)}
              type="button"
              onClick={() => (k3d.current?.keBatang(i), ucapkan(`${s.nama}. ${s.soal} soal, ambangnya ${s.ambang}.`))}
              className="label-batang absolute top-0 left-0 flex flex-col items-center px-3 py-2 text-bg"
              style={{ animationDelay: `${500 + i * 100}ms` }}
              aria-label={`${s.nama}, ambang ${s.ambang}`}
            >
              <span className="text-[13px] font-semibold md:text-[15px]">{s.kode}</span>
              <span className="font-display text-[26px] leading-none tracking-[-0.03em] tabular-nums md:text-[38px]">{s.ambang}</span>
            </button>
          ))}
          <div ref={balon} className="absolute top-0 left-0 w-max max-w-[min(280px,80%)] opacity-0 transition-opacity duration-300">
            <Gelembung teks={teks} suara={suara} ekor="bawah" />
          </div>
        </>
      )}
    </div>
  );
}
