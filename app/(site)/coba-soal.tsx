"use client";

import Link from "next/link";
import { useState } from "react";
import { Ambi } from "@/components/ambi";
import { Bentuk, Isi } from "@/components/gambar";
import { UCAPAN } from "@/lib/ucapan";

/** Satu soal sungguhan di beranda. Setelah dijawab, bentuknya dibalik di depan mata: putaran 180° pada sumbu tegak
    sama persis dengan hasil pencerminannya, jadi gerakannya sekaligus pembahasannya. */
export function CobaSoal({ soal, opsi, kunci }: { soal: string; opsi: string[]; kunci: number }) {
  const [pilih, setPilih] = useState<number | null>(null);
  const dijawab = pilih !== null;
  const benar = pilih === kunci;
  const bentuk = soal.match(/\[gbr:([^\]]+)\]/)![1];

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
      <div>
        <h2 className="naik font-display text-[36px] leading-[1.04] tracking-[-0.035em] md:text-[60px]">Coba satu soal.</h2>
        <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
          <div className="cermin shrink-0" data-balik={dijawab}>
            <Bentuk spec={bentuk} ukuran={132} />
          </div>
          <p className="max-w-[28ch] text-[19px] leading-[1.5] font-medium md:text-[22px]">Bentuk ini dicerminkan pada sumbu tegak. Mana bayangannya?</p>
        </div>
        <div className="bagikan mt-8 grid grid-cols-3 gap-2.5 sm:grid-cols-5" role="group" aria-label="Pilihan jawaban">
          {opsi.map((o, i) => (
            <button
              key={o}
              type="button"
              style={{ "--i": i } as React.CSSProperties}
              disabled={dijawab}
              onClick={() => setPilih(i)}
              aria-label={`Pilihan ${"ABCDE"[i]}`}
              className={`flex flex-col items-center gap-3 rounded-xl border-2 bg-surface p-4 transition-[border-color,translate,opacity] duration-300 enabled:hover:-translate-y-1 enabled:hover:border-fg disabled:cursor-default ${
                !dijawab ? "border-transparent" : i === kunci ? "anim-pop border-ok" : i === pilih ? "anim-shake border-danger" : "border-transparent opacity-40"
              }`}
            >
              <Isi teks={o} ukuran={64} />
              <span className="text-[14px] font-semibold">{"ABCDE"[i]}</span>
            </button>
          ))}
        </div>
        <div className="mt-6 min-h-[72px]" aria-live="polite">
          {dijawab && (
            <div className="anim-fade-up flex flex-wrap items-center justify-between gap-4">
              <p className="max-w-[44ch] text-[16px] text-muted">
                <span className={`font-semibold ${benar ? "text-ok" : "text-danger"}`}>{benar ? "Benar." : `Jawabannya ${"ABCDE"[kunci]}.`}</span> Sumbu tegak menukar kiri dan kanan. Atas dan bawah tetap.
              </p>
              <Link href="/latihan" className="btn btn-primary">
                Latihan lagi
              </Link>
            </div>
          )}
        </div>
      </div>
      <Ambi
        size={300}
        gelembung="atas"
        className="ambi-soal"
        kata={!dijawab ? "Santai, ini tidak dinilai." : benar ? UCAPAN.benar[1] : UCAPAN.salah[0]}
        suasana={benar ? "bangga" : dijawab ? "semangat" : "senang"}
      />
    </div>
  );
}
