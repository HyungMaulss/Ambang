/** Placeholder memuat yang bentuknya mengikuti konten aslinya. Dipakai di seluruh menu, menggantikan spinner. */
export function Skeleton({ className = "" }: { className?: string }) {
  return <span className={`skeleton block rounded-md ${className}`} aria-hidden />;
}

const Box = ({ label, className, children }: { label: string; className?: string; children: React.ReactNode }) => (
  <div role="status" aria-live="polite" aria-label={label} className={className}>
    {children}
  </div>
);

const list = (n: number) => Array.from({ length: n }, (_, i) => i);

/** Baris angka ringkas (komponen Stats). */
export function SkeletonStats({ items = 4, label = "Memuat ringkasan" }: { items?: number; label?: string }) {
  return (
    <Box label={label} className="grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-surface sm:grid-cols-4">
      {list(items).map((i) => (
        <div key={i} className={`flex flex-col gap-2 px-4 py-3.5 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t sm:border-t-0" : ""} ${i > 0 && i % 2 === 0 ? "sm:border-l" : ""} border-line`}>
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-5 w-12" />
        </div>
      ))}
    </Box>
  );
}

/** Deretan kotak filter/pencarian di atas daftar. */
export function SkeletonFilters({ items = 3, label = "Memuat filter" }: { items?: number; label?: string }) {
  return (
    <Box label={label} className="flex flex-wrap gap-2">
      {list(items).map((i) => (
        <Skeleton key={i} className={`h-10 ${i === 0 ? "min-w-[220px] flex-1" : "w-[150px]"}`} />
      ))}
    </Box>
  );
}

/** Daftar/tabel berbingkai: jumlah dan tinggi barisnya mengikuti daftar sungguhan. */
export function SkeletonRows({ rows = 6, avatar = false, label = "Memuat daftar" }: { rows?: number; avatar?: boolean; label?: string }) {
  return (
    <Box label={label} className="overflow-hidden rounded-2xl border border-line">
      {list(rows).map((i) => (
        <div key={i} className="flex items-center gap-3 border-b border-line px-4 py-3.5 last:border-b-0">
          {avatar && <Skeleton className="size-9 shrink-0" />}
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <Skeleton className="h-3.5 w-[min(55%,220px)]" />
            <Skeleton className="h-3 w-[min(35%,150px)]" />
          </div>
          <Skeleton className="hidden h-3.5 w-16 shrink-0 sm:block" />
        </div>
      ))}
    </Box>
  );
}

/** Kartu bertumpuk (hasil pencarian, kisi kartu). */
export function SkeletonCards({ cards = 3, lines = 3, label = "Memuat data" }: { cards?: number; lines?: number; label?: string }) {
  return (
    <Box label={label} className="flex flex-col gap-3">
      {list(cards).map((i) => (
        <div key={i} className="flex flex-col gap-3 rounded-xl border border-line p-5">
          <Skeleton className="h-5 w-[min(60%,320px)]" />
          {list(lines).map((j) => (
            <Skeleton key={j} className={`h-3 ${j % 2 ? "w-[min(50%,240px)]" : "w-[min(80%,420px)]"}`} />
          ))}
        </div>
      ))}
    </Box>
  );
}

/** Blok teks biasa (judul + beberapa baris), untuk panel dan formulir. */
export function SkeletonText({ lines = 4, label = "Memuat" }: { lines?: number; label?: string }) {
  return (
    <Box label={label} className="flex flex-col gap-3">
      <Skeleton className="h-6 w-[min(45%,260px)]" />
      {list(lines).map((i) => (
        <Skeleton key={i} className={`h-3.5 ${i % 3 === 2 ? "w-[min(40%,200px)]" : "w-full"}`} />
      ))}
    </Box>
  );
}
