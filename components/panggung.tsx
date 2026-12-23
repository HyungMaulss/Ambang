"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { UCAPAN } from "@/lib/ucapan";
import { AmbiDatar, Gelembung, hangatkanAmbi, use3D, useUcapan } from "./ambi";
import type { KendaliPanggung, Letak } from "./ambi-3d";

export type Subtes = { kode: string; nama: string; soal: number; ambang: number };

// Letak versi datar dalam satuan --u dari tengah panggung, diukur dari pandangan kamera 3D
// supaya pergantian ke 3D tidak menggeser apa pun. x = tepi kiri batang, t = puncaknya, lx/ly = labelnya.
const DATAR = [
  { x: -7.8, t: 0, lx: -5.1, ly: 4.88 },
  { x: -2.25, t: 2.95, lx: 0.55, ly: 4.5 },
  { x: 2.95, t: 1.8, lx: 6, ly: 4.1 },
];
const di = (x: number, y: number) => `translate(calc(50cqw + ${x} * var(--u)), calc(50cqh + ${y} * var(--u)))`;

/**
 * Panggung beranda: tiga batang logo sebagai pilar, garis emas sebagai ambang batas, dan Ambi di atasnya.
 * Batangnya tombol sungguhan, jadi bisa ditekan dari keyboard; Ambi melompat ke sana dan menyebut ambangnya.
 * Versi datarnya sudah lengkap sejak HTML tiba, dan tetap dipakai di perangkat yang tidak memuat 3D.
 */
export function Panggung({ subtes }: { subtes: Subtes[] }) {
  const label = useRef<(HTMLButtonElement | null)[]>([]);
  const balon = useRef<HTMLDivElement>(null);
  const pecahan = useRef<HTMLDivElement>(null);
  const { teks, ucapkan, kendali, suara } = useUcapan(UCAPAN.umum, "Hai, aku Ambi. Coba tekan salah satu batang ini.");

  const letakkan = (l: Letak) => {
    const b = balon.current;
    if (!b) return;
    // ukuran dibaca sebelum gaya ditulis, supaya peramban tidak menghitung tata letak dua kali per bingkai
    const paruh = b.offsetWidth / 2;
    const tinggi = b.offsetHeight;
    const lebar = b.parentElement!.clientWidth;
    l.label.forEach((p, i) => label.current[i]?.style.setProperty("transform", `translate(${p.x}px, ${p.y}px) translate(-50%, -50%)`));
    // gelembung ikut kepala Ambi tetapi tidak pernah keluar dari panggung
    const x = Math.max(paruh, Math.min(lebar - paruh, l.kepala.x));
    b.style.transform = `translate(${x}px, ${Math.max(tinggi + 4, l.kepala.y)}px) translate(-50%, -100%)`;
    b.style.setProperty("--ekor", `${l.kepala.x - x}px`);
  };
  const { wadah, siap } = use3D("panggung", (m, kanvas, siap) => m.pasangPanggung(kanvas, siap, letakkan), kendali, (k) => k.lapor(letakkan));
  const k3d = () => kendali.current as KendaliPanggung | null;

  useEffect(() => (siap ? hangatkanAmbi() : undefined), [siap]);

  // saat halaman menjelma, kanvas diganti gambar per benda di posisi yang sama persis
  useLayoutEffect(() => {
    if (!siap) return;
    const pecah = () => {
      const r = wadah.current!.getBoundingClientRect();
      const k = kendali.current as KendaliPanggung | null;
      if (!k || r.bottom < 0 || r.top > innerHeight) return;
      pecahan.current!.replaceChildren(...k.pecah());
      wadah.current!.style.visibility = "hidden";
    };
    const satukan = () => {
      pecahan.current?.replaceChildren();
      if (wadah.current) wadah.current.style.visibility = "";
    };
    addEventListener("ambang:pecah", pecah);
    addEventListener("ambang:satukan", satukan);
    return () => (removeEventListener("ambang:pecah", pecah), removeEventListener("ambang:satukan", satukan));
  }, [siap, wadah, kendali]);

  return (
    <div className="panggung relative mt-6 h-[450px] select-none md:h-[600px] lg:mt-0 lg:h-[calc(100dvh-var(--nav))] lg:max-h-[780px] lg:min-h-[600px]">
      <div aria-hidden className={`absolute inset-0 overflow-hidden transition-opacity delay-200 duration-300 ${siap ? "opacity-0" : ""}`}>
        {DATAR.map((b, i) => (
          <span
            key={i}
            data-pilar
            data-jelma={`batang-${i + 1}`}
            className="absolute bottom-0 bg-fg"
            style={{ left: `calc(50% + ${b.x} * var(--u))`, width: "calc(4.6 * var(--u))", height: `calc(50% + ${b.t} * var(--u))` }}
          />
        ))}
        <span
          data-pilar
          data-jelma="garis"
          className="absolute bg-accent"
          style={{ left: "calc(50% - 9.05 * var(--u))", top: "calc(50% + 1.45 * var(--u))", width: "calc(18.6 * var(--u))", height: "calc(0.9 * var(--u))", rotate: "-3.1deg" }}
        />
        <span data-jelma="ambi" className="absolute bottom-[calc(50%+2.75*var(--u))] left-1/2 size-[calc(6*var(--u))] -translate-x-1/2">
          <AmbiDatar className="size-full" />
        </span>
      </div>
      <span ref={wadah} aria-hidden className={`absolute inset-0 transition-opacity duration-300 ${siap ? "" : "opacity-0"}`} />
      <div ref={pecahan} aria-hidden />

      {subtes.map((s, i) => (
        <button
          key={s.kode}
          ref={(el) => void (label.current[i] = el)}
          type="button"
          data-jelma={`label-${i + 1}`}
          onClick={() => (k3d()?.keBatang(i), ucapkan(`${s.nama}. ${s.soal} soal, ambangnya ${s.ambang}.`))}
          className="label-batang absolute top-0 left-0 flex flex-col items-center px-3 py-2 text-bg"
          style={{ transform: `${di(DATAR[i].lx, DATAR[i].ly)} translate(-50%, -50%)` }}
          aria-label={`${s.nama}, ambang ${s.ambang}`}
        >
          <span className="text-[13px] font-semibold md:text-[15px]">{s.kode}</span>
          <span className="font-display text-[26px] leading-none tracking-[-0.03em] tabular-nums md:text-[38px]">{s.ambang}</span>
        </button>
      ))}
      <div ref={balon} className="absolute top-0 left-0 w-max max-w-[min(280px,80%)]" style={{ transform: `${di(0, -9)} translate(-50%, -100%)` }}>
        <Gelembung teks={teks} suara={suara} ekor="bawah" />
      </div>
    </div>
  );
}
