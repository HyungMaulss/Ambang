/**
 * Potongan lembar kerja yang mengetik rumusnya sendiri lalu menampilkan hasilnya.
 * Angkanya sungguhan: 42.000 + 50.000 + 165.000 = 257.000, sama dengan soal pertama di Excel Lab.
 */
export const BARIS = [
  ["Pulpen", "3.500", "12", "42.000"],
  ["Map", "2.000", "25", "50.000"],
  ["Kertas A4", "55.000", "3", "165.000"],
];
export const RUMUS = "=SUM(D2:D4)";

export function LembarMini({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden data-jelma="lembar" className={`lembar-mini w-full overflow-hidden rounded-xl bg-surface text-[13px] md:text-[15px] ${className}`}>
      <div className="flex items-center gap-3 border-b border-line px-4 py-3 font-mono">
        <span className="text-muted">D5</span>
        <span className="ketik text-fg" style={{ "--n": RUMUS.length } as React.CSSProperties}>
          {RUMUS}
        </span>
      </div>
      <div className="grid grid-cols-[2rem_1.6fr_1fr_0.8fr_1.2fr] tabular-nums [&>span]:border-r [&>span]:border-b [&>span]:border-line [&>span]:px-3 [&>span]:py-2.5">
        {["", "A", "B", "C", "D"].map((h) => (
          <span key={h} className="bg-bg text-center text-[12px] text-muted">
            {h}
          </span>
        ))}
        {[["Barang", "Harga", "Jumlah", "Total"], ...BARIS].map((b, i) => (
          <Baris key={i} n={i + 1} isi={b} />
        ))}
        <span className="bg-bg text-center text-[12px] text-muted">5</span>
        <span />
        <span />
        <span />
        <span className="hasil relative text-right font-semibold">257.000</span>
      </div>
    </div>
  );
}

function Baris({ n, isi }: { n: number; isi: string[] }) {
  return (
    <>
      <span className="bg-bg !px-0 text-center text-[12px] text-muted">{n}</span>
      {isi.map((x, j) => (
        <span key={j} className={`${j ? "text-right" : ""} ${n === 1 ? "font-medium" : ""} ${j === 3 && n > 1 ? "dirujuk" : ""}`}>
          {x}
        </span>
      ))}
    </>
  );
}
