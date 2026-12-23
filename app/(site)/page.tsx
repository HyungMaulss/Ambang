import Link from "next/link";
import { LembarMini } from "@/components/lembar-mini";
import { MateriArt } from "@/components/materi-art";
import { Panggung } from "@/components/panggung";
import { Reveal } from "@/components/reveal";
import soalTiu from "@/data/soal-tiu.json";
import config from "@/data/soal-contoh.json";
import { LESSONS } from "@/lib/excel-lessons";
import { ALL_SUBS, MODULES } from "@/lib/materi";
import { CobaSoal } from "./coba-soal";
import { Lanjutkan } from "./lanjutkan";

const { passing_grade: PG, per_category_count: JUMLAH, duration_min: MENIT, name: PAKET } = config.examConfig;
const TOTAL = JUMLAH.reduce((t, c) => t + c.count, 0);
const SUBTES = JUMLAH.map((c) => ({
  kode: c.category,
  nama: config.categories.find((k) => k.id === c.category)!.name,
  soal: c.count,
  ambang: PG[c.category as keyof typeof PG],
}));
// soal sungguhan dari bank; dipilih yang bergambar karena jawabannya bisa diperlihatkan, bukan hanya dijelaskan
const CONTOH = soalTiu.questions.find((q) => q.body === "Bayangan bentuk [gbr:0001/0001/1111/0000] pada cermin dengan sumbu tegak adalah")!;

const JUDUL = "font-display text-[36px] leading-[1.04] tracking-[-0.035em] md:text-[60px]";
const WADAH = "mx-auto max-w-[1320px] px-5 md:px-10";

export default function Beranda() {
  return (
    <>
      {/* daftar ringkas dikirim dari server supaya isi semua materi tidak ikut diunduh di beranda */}
      <Lanjutkan subs={ALL_SUBS.map(({ modul, sub }) => ({ id: sub.id, href: `/latihan/${modul.slug}/${sub.slug}`, judul: sub.judul.split(":")[0] }))} />

      <section className={`${WADAH} grid items-center lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]`}>
        <div className="flex flex-col items-start gap-6 pt-10 md:gap-8 md:pt-16 lg:py-10">
          <h1 className="font-display text-[50px] leading-[0.98] tracking-[-0.045em] md:text-[88px]">
            Latihan sampai lewat <span className="kata-ambang">ambang.</span>
          </h1>
          <p className="max-w-[34ch] text-[17px] leading-[1.55] text-muted md:text-[20px]">Materi, latihan soal, dan tryout SKD CPNS. Gratis.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/latihan" className="btn btn-accent">
              Mulai belajar
            </Link>
            <Link href="/tryout" className="btn btn-secondary">
              Coba tryout
            </Link>
          </div>
        </div>
        <Panggung subtes={SUBTES} />
      </section>

      <div className="nanti [--tinggi:900px] max-lg:[--tinggi:1124px] border-t border-line bg-surface [--balon:var(--bg)]">
        <section className={`${WADAH} py-16 md:py-28`} aria-label="Coba satu soal">
          <CobaSoal soal={CONTOH.body} opsi={CONTOH.options} kunci={CONTOH.scores.indexOf(5)} />
        </section>
      </div>

      <section className={`nanti ${WADAH} py-16 md:py-28`}>
        <Reveal>
          <h2 className={JUDUL}>
            {MODULES.length} modul, {ALL_SUBS.length} sub-materi.
          </h2>
        </Reveal>
        <ul className="mt-10 md:mt-16">
          {MODULES.map((m, i) => (
            <li key={m.id}>
              <Reveal delay={i * 50}>
                <Link href={`/latihan#${m.slug}`} className="baris-modul group relative flex items-center gap-5 border-t border-line py-5 md:gap-10 md:py-7">
                  <span className="w-[3.2ch] shrink-0 font-display text-[32px] leading-none tracking-[-0.04em] transition-colors duration-300 group-hover:text-accent-ink md:text-[56px]">{m.id}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[17px] font-medium md:text-[21px]">{m.judul}</span>
                    <span className="text-[14px] text-muted md:hidden">{m.subs.length} sub-materi</span>
                  </span>
                  <span className="hidden text-[16px] text-muted transition-transform duration-500 group-hover:-translate-x-[116px] group-focus-visible:-translate-x-[116px] md:block">{m.subs.length} sub-materi</span>
                  <MateriArt slug="" modul={m.id} className="gambar-modul hidden w-[92px] shrink-0 md:block" />
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="nanti inverse overflow-hidden">
        <div className={`${WADAH} grid items-center gap-12 py-16 md:py-28 lg:grid-cols-[1fr_1.1fr] lg:gap-20`}>
          <Reveal className="flex flex-col items-start gap-6">
            <h2 className={JUDUL}>
              {TOTAL} soal.
              <br />
              {MENIT} menit.
            </h2>
            <p className="max-w-[40ch] text-[17px] leading-[1.6] text-muted">
              Jumlah soal, waktu, dan penilaiannya mengikuti SKD. Internet putus di tengah jalan? Jawabanmu tetap tersimpan.
            </p>
            <Link href="/tryout" className="btn btn-accent" aria-label={`Buka ${PAKET}`}>
              Buka tryout
            </Link>
          </Reveal>
          {/* satu kotak = satu soal; terisi satu per satu mengikuti gulir */}
          <div className="flex flex-col gap-6" aria-hidden>
            {JUMLAH.map((c, k) => (
              <div key={c.category}>
                <p className="mb-2.5 flex justify-between text-[14px] font-medium">
                  {c.category} <span className="text-muted">{c.count} soal</span>
                </p>
                <div className="isi-saat-gulir grid grid-cols-[repeat(15,minmax(0,1fr))] gap-1.5">
                  {Array.from({ length: c.count }, (_, i) => (
                    <span key={i} className={`aspect-square rounded-[4px] ${k === 1 && i === 21 ? "bg-accent" : "bg-fg"}`} style={{ "--i": i } as React.CSSProperties} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`nanti ${WADAH} grid items-center gap-12 overflow-x-clip py-16 md:py-28 lg:grid-cols-[1.25fr_1fr] lg:gap-20`}>
        <Reveal className="order-last lg:order-first">
          <div className="tegak-saat-gulir">
            <LembarMini className="shadow-[0_40px_80px_-40px_rgb(6_14_28/0.45)]" />
          </div>
        </Reveal>
        <Reveal className="flex flex-col items-start gap-6">
          <h2 className={JUDUL}>Excel juga ada.</h2>
          <p className="max-w-[38ch] text-[17px] leading-[1.6] text-muted">{LESSONS.length} topik, dari SUM sampai XLOOKUP. Rumusnya diketik dan dihitung langsung di halaman ini.</p>
          <Link href="/excel" className="btn btn-secondary">
            Buka Excel Lab
          </Link>
        </Reveal>
      </section>
    </>
  );
}
