import type { CSSProperties, ReactNode } from "react";

/**
 * Motion graphic beranda. Semuanya dari logo: batang dan garis ambang. Geraknya murni CSS yang terikat pada gulir
 * (lihat "Motion graphic beranda" di globals.css); tanpa dukungan peramban, bentuknya tampil diam dan lengkap.
 */
const v = (o: Record<string, string | number>) => o as CSSProperties;

/** Tepi atas sebuah bagian: batang yang tumbuh menutupi bagian sebelumnya, lalu dipotong garis emas seperti di logo.
    `tinggi` dalam persen; di sisi datangnya rel, dua batang terluar harus di bawah 40 supaya relnya tidak tertutup. */
export function Sambung({ tinggi, dari }: { tinggi: number[]; dari: "kiri" | "kanan" }) {
  return (
    <div aria-hidden className="sambung">
      {tinggi.map((t, i) => (
        <i key={i} style={v({ "--t": `${t}%`, "--i": i })} />
      ))}
      <b data-dari={dari} />
    </div>
  );
}

/** Garis emas yang turun menyusuri tepi bagian, dari sambungan di atasnya ke sambungan di bawahnya. */
export const Rel = ({ sisi, akhir }: { sisi: "kiri" | "kanan"; akhir?: boolean }) => <span aria-hidden className="rel" data-sisi={sisi} data-akhir={akhir} />;

const Bidang = ({ children }: { children: ReactNode }) => (
  <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-clip">
    {children}
  </div>
);

/** Beranda: siluet batang skor di belakang panggung. x dan lebar dalam persen lebar layar, tinggi dalam persen bagian. */
const SILUET = [
  { x: -2, l: 11, t: 34 },
  { x: 24, l: 12, t: 26 },
  { x: 44, l: 7, t: 74, garis: true },
  { x: 51, l: 12, t: 88 },
  { x: 83, l: 10, t: 66, garis: true },
  { x: 91, l: 12, t: 92 },
];
export const LatarBatang = () => (
  <Bidang>
    {SILUET.map((b, i) => (
      <span key={i} className={`siluet ${b.garis ? "border-2 border-b-0 border-line/45 max-md:hidden" : "bg-surface"}`} style={v({ left: `${b.x}%`, width: `${b.l}%`, height: `${b.t}%`, "--i": i })} />
    ))}
  </Bidang>
);

/** Coba soal: bentuk figural seperti di tes, diputar gulir ke arah berlawanan. Sengaja bukan bentuk yang ditanyakan. */
function Figur({ sel, className }: { sel: string; className: string }) {
  return (
    <svg viewBox="0 0 4 4" className={className}>
      {[...sel].map((s, i) => (
        <rect key={i} x={i % 4} y={i >> 2} width={1} height={1} fill={s === "1" ? "var(--surface)" : "none"} stroke="var(--line)" strokeWidth={1.5} strokeOpacity={0.5} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}
export const LatarFigur = () => (
  <Bidang>
    <Figur sel="1000110001101111" className="figur absolute -top-[6%] right-[-22%] w-[74vw] max-w-[760px] md:right-[-9%] md:w-[46vw]" />
    <Figur sel="0110010011000100" className="figur berlawanan absolute bottom-[4%] left-[-26%] w-[62vw] max-w-[560px] md:left-[-8%] md:w-[32vw]" />
  </Bidang>
);

/** Modul: lima anak tangga, satu untuk tiap modul, berdiri di atas daftarnya. */
export const LatarTangga = ({ jumlah }: { jumlah: number }) => (
  <div aria-hidden className="pointer-events-none absolute right-0 bottom-0 -z-10 flex h-[calc(100%+24px)] w-[28%] items-end md:w-[46%]">
    {Array.from({ length: jumlah }, (_, i) => (
      <span key={i} className="anak-tangga -mr-px flex-1 bg-surface" style={v({ height: `${((i + 1) / jumlah) * 100}%`, "--i": i })} />
    ))}
  </div>
);

/** Tryout: muka jam dengan seratus garis menit. Jarumnya satu putaran penuh selama soal-soalnya terisi.
    Di layar lebar hanya ujung jarumnya yang tampil, supaya tidak melintasi tulisan. */
export const LatarJam = ({ menit }: { menit: number }) => (
  <Bidang>
    <div className="absolute top-6 right-5 aspect-square w-[36vw] max-w-[240px] lg:top-1/2 lg:right-auto lg:left-[-15vw] lg:w-[62vw] lg:max-w-none lg:-translate-y-1/2">
      <svg viewBox="0 0 200 200" className="size-full">
        <circle cx={100} cy={100} r={99} fill="var(--surface)" />
        <circle cx={100} cy={100} r={92} fill="none" stroke="var(--line)" strokeWidth={7} pathLength={menit} strokeDasharray="0.16 0.84" />
      </svg>
      <span className="jarum" />
    </div>
  </Bidang>
);

/** Excel: sel lembar kerja, dengan rentang pilihan yang ditarik melebar oleh gulir. */
export const LatarSel = () => (
  <Bidang>
    <div className="sel absolute inset-0">
      <span className="pilihan" />
    </div>
  </Bidang>
);
