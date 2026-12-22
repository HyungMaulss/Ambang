import { adaMatriks, baca, bacaBangun, bacaMatriks, jenisBentuk, pecah, type Bangun } from "@/lib/gambar";

/** Satu bentuk: kisi persegi, sel terisi diwarnai tinta, sel kosong hanya bergaris. */
export function Bentuk({ spec, ukuran = 64 }: { spec: string; ukuran?: number }) {
  if (jenisBentuk(spec) === "bangun") return <BentukBangun spec={spec} ukuran={ukuran} />;
  let kisi;
  try {
    kisi = baca(spec);
  } catch {
    return null; // bentuk cacat tidak menjatuhkan halaman; soalnya tetap terbaca lewat kalimatnya
  }
  const n = kisi.length;
  // ukuran yang diminta berlaku untuk kisi empat kali empat; kisi yang lebih besar digambar lebih
  // besar pula supaya satu petak tetap seluas itu dan bentuknya masih terbaca di daftar pilihan
  const lebar = Math.round((ukuran * n) / 4);
  return (
    <svg width={lebar} height={lebar} viewBox={`0 0 ${n} ${n}`} className="shrink-0 rounded-sm" role="img" aria-label={`Bentuk ${n} kali ${n}`}>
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

/** Titik sudut bangun beraturan bersisi n.
    Bangun bersisi genap diputar setengah langkah supaya duduk seperti yang biasa digambar:
    tanpa itu segi empat tergambar sebagai belah ketupat dan segi delapan jadi runcing di atas. */
function sudut(n: number, putar: number, jari: number) {
  const tegak = n % 2 === 0 ? 180 / n : 0;
  return Array.from({ length: n }, (_, i) => {
    const a = ((i * 360) / n - 90 + tegak + putar) * (Math.PI / 180);
    return `${(50 + jari * Math.cos(a)).toFixed(2)},${(50 + jari * Math.sin(a)).toFixed(2)}`;
  }).join(" ");
}

/** Satu bangun bergaris: segi n atau lingkaran, boleh berisi arsir, bangun dalam, titik, atau panah. */
function Gambaran({ b, id }: { b: Bangun; id: string }) {
  const luar =
    b.sisi === 0 ? (
      <circle cx={50} cy={50} r={38} fill={b.isi === "penuh" ? "currentColor" : b.isi === "arsir" ? `url(#${id})` : "none"} stroke="currentColor" strokeWidth={4} />
    ) : (
      <polygon
        points={sudut(b.sisi, b.putar, 38)}
        fill={b.isi === "penuh" ? "currentColor" : b.isi === "arsir" ? `url(#${id})` : "none"}
        stroke="currentColor"
        strokeWidth={4}
        strokeLinejoin="round"
      />
    );
  return (
    <>
      <defs>
        <pattern id={id} width={8} height={8} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1={0} y1={0} x2={0} y2={8} stroke="currentColor" strokeWidth={3} />
        </pattern>
      </defs>
      {luar}
      {b.dalam > 0 && <polygon points={sudut(b.dalam, b.putar, 18)} fill="none" stroke="currentColor" strokeWidth={4} strokeLinejoin="round" />}
      {b.titik > 0 &&
        Array.from({ length: b.titik }, (_, i) => {
          const a = ((i * 360) / b.titik - 90) * (Math.PI / 180);
          const r = b.titik === 1 ? 0 : 20;
          return <circle key={i} cx={50 + r * Math.cos(a)} cy={50 + r * Math.sin(a)} r={5} fill="currentColor" />;
        })}
      {b.panah >= 0 && (
        <g transform={`rotate(${b.panah} 50 50)`}>
          {/* dibuat lebih pendek dari jari-jari bangunnya supaya tidak menjorok keluar segitiga */}
          <line x1={50} y1={66} x2={50} y2={36} stroke="currentColor" strokeWidth={5} strokeLinecap="round" />
          <polyline points="41,45 50,34 59,45" fill="none" stroke="currentColor" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </>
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

/** Matriks tiga kali tiga, dengan satu sel bertanda tanya. */
function Matriks({ spec, ukuran }: { spec: string; ukuran: number }) {
  let sel;
  try {
    sel = bacaMatriks(spec);
  } catch {
    return null;
  }
  return (
    // w-full memaksa matriks menempati barisnya sendiri di dalam pembungkus yang membungkus baris,
    // sehingga kalimat sesudahnya turun ke bawah, bukan berdesakan di sampingnya
    <span className="grid w-full grid-cols-[repeat(3,max-content)] gap-2" role="group" aria-label="Matriks tiga kali tiga">
      {sel.map((a, i) => (
        <span key={i} className="inline-flex">
          {a === "?" ? <Tanya ukuran={ukuran} /> : <Bentuk spec={a} ukuran={ukuran} />}
        </span>
      ))}
    </span>
  );
}

/** Isi satu penanda: satu bentuk, deret bentuk, atau matriks. */
function Deret({ spec, ukuran }: { spec: string; ukuran: number }) {
  if (adaMatriks(spec)) return <Matriks spec={spec} ukuran={ukuran} />;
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

/** Bangun bergaris di dalam bingkai persegi, seperti soal figural SKD pada umumnya. */
function BentukBangun({ spec, ukuran }: { spec: string; ukuran: number }) {
  let b;
  try {
    b = bacaBangun(spec);
  } catch {
    return null;
  }
  // id pola arsir diturunkan dari spec-nya, bukan dari penghitung: penghitung menghasilkan nilai
  // berbeda di server dan di peramban, sehingga hidrasi React tidak cocok. Bentuk yang sama boleh
  // berbagi satu pola karena isinya memang sama persis.
  const id = `arsir-${[...spec].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 1000000, 7)}`;
  return (
    <svg width={ukuran} height={ukuran} viewBox="0 0 100 100" className="shrink-0 rounded-sm border border-line" role="img" aria-label="Bangun">
      <Gambaran b={b} id={id} />
    </svg>
  );
}
