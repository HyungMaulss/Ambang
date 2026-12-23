import { CountUp } from "./count-up";

export type NilaiPilar = { kode: string; skor: number; maks: number; ambang?: number };

/**
 * Skor sebagai batang logo. Ambang tiap subtes berbeda (65, 80, 166), jadi tinggi batang dihitung terhadap
 * ambangnya sendiri: ketiganya memakai satu garis yang sama, dan lulus atau belum terbaca dari sekali lihat.
 */
export function Pilar({ nilai, className = "" }: { nilai: NilaiPilar[]; className?: string }) {
  const GARIS = 60; // letak garis ambang, persen dari dasar
  const hitung = nilai.map((n) => {
    const ambang = n.ambang ?? n.maks * 0.6;
    const lulus = n.skor >= ambang;
    // di atas garis, sisa ruang dibagi sampai nilai penuh supaya batang tidak pernah keluar bingkai
    const tinggi = lulus ? GARIS + ((n.skor - ambang) / Math.max(1, n.maks - ambang)) * (92 - GARIS) : (n.skor / ambang) * GARIS;
    return { ...n, lulus, tinggi: Math.max(3, tinggi), selisih: Math.abs(n.skor - ambang) };
  });
  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      <div aria-hidden className="relative flex flex-1 items-end justify-center gap-[7%]">
        {hitung.map((n, i) => (
          <div key={n.kode} data-jelma={`batang-${i + 1}`} className={`batang-3d w-[26%] max-w-[150px] ${n.lulus ? "" : "belum"}`} style={{ height: `${n.tinggi}%`, animationDelay: `${i * 130}ms` }} />
        ))}
        <div data-jelma="garis" className="garis-ambang absolute inset-x-0 h-2 rounded-xs bg-accent md:h-2.5" style={{ bottom: `${GARIS}%` }} />
      </div>
      <ul className="flex justify-center gap-[7%]">
        {hitung.map((n) => (
          <li key={n.kode} className="flex w-[26%] max-w-[150px] flex-col items-center text-center">
            <span className="text-[14px] font-semibold">{n.kode}</span>
            <span className="font-display text-[clamp(1.75rem,5vw,3rem)] leading-[1.05] tracking-[-0.04em]">
              <CountUp value={n.skor} duration={1200} />
            </span>
            <span className="text-[13px] text-muted md:text-[14px]">{n.lulus ? `lewat ${n.selisih}` : `kurang ${n.selisih}`}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
