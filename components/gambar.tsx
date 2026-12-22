import { baca, pecah } from "@/lib/gambar";

/** Satu bentuk: kisi persegi, sel terisi diwarnai tinta, sel kosong hanya bergaris. */
export function Bentuk({ spec, ukuran = 64 }: { spec: string; ukuran?: number }) {
  let kisi;
  try {
    kisi = baca(spec);
  } catch {
    return null; // bentuk cacat tidak menjatuhkan halaman; soalnya tetap terbaca lewat kalimatnya
  }
  const n = kisi.length;
  return (
    <svg width={ukuran} height={ukuran} viewBox={`0 0 ${n} ${n}`} className="shrink-0 rounded-sm" role="img" aria-label={`Bentuk ${n} kali ${n}`}>
      {kisi.map((baris, i) =>
        baris.map((isi, j) => (
          <rect
            key={`${i}-${j}`}
            x={j}
            y={i}
            width={1}
            height={1}
            fill={isi ? "currentColor" : "var(--bg)"}
            stroke="var(--line)"
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
        )),
      )}
      <rect x={0} y={0} width={n} height={n} fill="none" stroke="var(--edge)" strokeWidth={2} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Kotak tanda tanya, untuk anggota deret yang ditanyakan. */
const Tanya = ({ ukuran }: { ukuran: number }) => (
  <span
    className="grid shrink-0 place-items-center rounded-sm border border-dashed border-edge font-display text-[20px] text-muted"
    style={{ width: ukuran, height: ukuran }}
    aria-label="Bentuk yang ditanyakan"
  >
    ?
  </span>
);

/** Isi satu penanda: satu bentuk, atau deret bentuk yang dipisah garis tegak. */
function Deret({ spec, ukuran }: { spec: string; ukuran: number }) {
  const anggota = spec.split("|");
  if (anggota.length === 1) return <Bentuk spec={spec} ukuran={ukuran} />;
  return (
    <span className="inline-flex flex-wrap items-center gap-3 align-middle">
      {anggota.map((a, i) => (
        <span key={i} className="inline-flex items-center gap-3">
          {a === "?" ? <Tanya ukuran={ukuran} /> : <Bentuk spec={a} ukuran={ukuran} />}
        </span>
      ))}
    </span>
  );
}

/**
 * Kalimat yang boleh memuat bentuk. Dipakai untuk badan soal, pilihan jawaban, dan pembahasan,
 * supaya satu aturan penulisan berlaku di latihan, tryout, tinjauan, maupun contoh di materi.
 */
export function Isi({ teks, ukuran = 64, className = "" }: { teks: string; ukuran?: number; className?: string }) {
  const keping = pecah(teks);
  if (keping.length === 1 && keping[0].jenis === "teks") return <span className={className}>{teks}</span>;
  return (
    <span className={`inline-flex flex-wrap items-center gap-x-1 gap-y-3 ${className}`}>
      {keping.map((k, i) =>
        k.jenis === "teks" ? (
          <span key={i} className="whitespace-pre-line">
            {k.isi}
          </span>
        ) : (
          <Deret key={i} spec={k.isi} ukuran={ukuran} />
        ),
      )}
    </span>
  );
}
