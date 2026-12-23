import type { CSSProperties } from "react";

/**
 * Motion graphic beranda: satu lingkaran. Ia menerangi Ambi, turun bersama guliran, membesar menjadi layar tryout,
 * lalu beristirahat di belakang lembar Excel. Geraknya CSS yang terikat gulir ("Beranda: satu lingkaran" di globals.css).
 */
export const Cakram = () => (
  <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
    <div className="jalur-cakram h-dvh">
      <span className="cakram cakram-jalan" />
    </div>
  </div>
);

/** Cincin tryout: tiga busur sepanjang jumlah soal tiap subtes, terisi berurutan. Celahnya tiga satuan. */
const CELAH = 3;
const panjang = (bagian: number[]) => bagian.reduce((t, n) => t + n + CELAH, 0);
/** Letak busur ke-i di sepanjang cincin (0 sampai 1); dipakai busur dan tulisannya supaya bergerak serempak. */
export const rentang = (bagian: number[], i: number) => {
  const awal = panjang(bagian.slice(0, i));
  return { "--dari": awal / panjang(bagian), "--ke": (awal + bagian[i]) / panjang(bagian) } as CSSProperties;
};
export function Cincin({ bagian }: { bagian: number[] }) {
  const total = panjang(bagian);
  return (
    <svg aria-hidden viewBox="0 0 100 100" className="cincin absolute inset-0 size-full -rotate-90">
      {bagian.map((n, i) => {
        const awal = panjang(bagian.slice(0, i));
        const busur = { cx: 50, cy: 50, r: 49, fill: "none", strokeWidth: 1, pathLength: total, strokeDashoffset: -awal, strokeDasharray: `${n} ${total}` };
        return (
          <g key={i}>
            <circle {...busur} stroke="var(--line)" />
            <circle {...busur} stroke="var(--accent)" className="terisi" style={{ "--total": total, ...rentang(bagian, i) } as CSSProperties} />
          </g>
        );
      })}
    </svg>
  );
}
