/**
 * Bentuk latar yang samar dari motif Ambang: cincin ambang batas, titik emas, batang logo, dan bingkai membulat.
 * Diletakkan di belakang konten (pointer-events: none) dan bergerak sangat pelan; diam bila pengguna memilih kurangi gerak.
 */
export function BgShapes() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* cincin besar kanan atas */}
      <div className="bg-float-a absolute -top-48 -right-40 size-[560px] rounded-full border-[1.5px] border-line/80" />
      <div className="bg-float-a absolute -top-24 -right-16 size-[320px] rounded-full border border-line/60" />
      <span className="bg-float-b absolute top-[150px] right-[18%] size-3.5 rounded-full bg-accent/70" />

      {/* bingkai membulat miring kiri tengah */}
      <div className="bg-float-b absolute top-[38%] -left-24 size-[260px] rotate-12 rounded-[64px] border-[1.5px] border-line/70" />
      <span className="absolute top-[34%] left-[9%] size-2.5 rounded-full bg-ok/50" />

      {/* batang logo kanan bawah */}
      <div className="bg-float-a absolute right-[6%] bottom-[8%] flex items-end gap-3 opacity-60">
        <span className="h-24 w-5 rounded-full bg-select" />
        <span className="h-36 w-5 rounded-full bg-select" />
        <span className="h-28 w-5 rounded-full bg-select" />
      </div>
      <span className="absolute right-[4%] bottom-[22%] h-1.5 w-40 rounded-full bg-accent/40" />

      {/* setengah cincin kiri bawah */}
      <div className="bg-float-b absolute -bottom-40 left-[20%] size-[340px] rounded-full border-[1.5px] border-dashed border-line/70" />
    </div>
  );
}
