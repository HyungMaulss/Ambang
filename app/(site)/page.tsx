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
import { LatarBatang, LatarFigur, LatarJam, LatarSel, LatarTangga, Rel, Sambung } from "./latar";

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

const TERBANYAK = Math.max(...MODULES.map((m) => m.subs.length));

const JUDUL = "font-display text-[36px] leading-[1.04] tracking-[-0.035em] md:text-[60px]";
const WADAH = "mx-auto max-w-[1320px] px-5 md:px-10";

export default function Beranda() {
  return (
    <>
      {/* daftar ringkas dikirim dari server supaya isi semua materi tidak ikut diunduh di beranda */}
      <Lanjutkan subs={ALL_SUBS.map(({ modul, sub }) => ({ id: sub.id, href: `/latihan/${modul.slug}/${sub.slug}`, judul: sub.judul.split(":")[0] }))} />

      <div className="beranda">
        <section className="relative isolate">
          <LatarBatang />
          <div className={`${WADAH} grid items-center lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]`}>
            <div className="surut flex flex-col items-start gap-6 pt-10 md:gap-8 md:pt-16 lg:py-10">
              <h1 className="font-display text-[50px] leading-[0.98] tracking-[-0.045em] md:text-[88px]">
                Latihan sampai lewat <span className="kata-ambang">ambang.</span>
              </h1>
              <p className="max-w-[34ch] text-[17px] leading-[1.55] text-muted md:text-[20px]">Materi, latihan soal, dan tryout SKD CPNS. Gratis.</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/latihan" className="btn btn-accent">
                  Mulai belajar
                </Link>
                <Link href="/tryout" className="btn btn-secondary bg-bg">
                  Coba tryout
                </Link>
              </div>
            </div>
            <Panggung subtes={SUBTES} />
          </div>
        </section>

        {/* warnanya sama dengan batang di panggung, jadi batang itu terlihat melebar menjadi bagian ini */}
        <section className="inverse relative isolate" aria-label="Coba satu soal">
          <Sambung tinggi={[14, 26, 20, 40, 34, 62, 100, 84, 70]} dari="kanan" />
          <Rel sisi="kiri" />
          <div className="nanti relative [--tinggi:1190px] md:[--tinggi:1020px] lg:[--tinggi:885px]">
            <LatarFigur />
            <div className={`${WADAH} isi-babak`}>
              <CobaSoal soal={CONTOH.body} opsi={CONTOH.options} kunci={CONTOH.scores.indexOf(5)} />
            </div>
          </div>
        </section>

        <section className="relative isolate bg-bg">
          <Sambung tinggi={[16, 30, 52, 86, 64, 100, 72, 48, 60]} dari="kiri" />
          <Rel sisi="kanan" />
          <div className="nanti relative [--tinggi:780px] md:[--tinggi:980px] lg:[--tinggi:1150px]">
            <div className={`${WADAH} isi-babak`}>
              <div className="relative isolate pb-10 md:pb-16">
                <LatarTangga jumlah={MODULES.length} />
                <h2 className={JUDUL}>
                  <span className="geser block">{MODULES.length} modul,</span>
                  <span className="geser dari-kanan block">{ALL_SUBS.length} sub-materi.</span>
                </h2>
              </div>
              <ul>
                {MODULES.map((m, i) => (
                  <li key={m.id}>
                    <Reveal delay={i * 50}>
                      <Link href={`/latihan#${m.slug}`} className="baris-modul group relative isolate flex items-center gap-5 border-t border-line py-5 md:gap-10 md:py-7">
                        {/* panjangnya sebanding dengan jumlah sub-materi */}
                        <span aria-hidden className="isi-modul" style={{ width: `${(m.subs.length / TERBANYAK) * 100}%` }} />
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
            </div>
          </div>
        </section>

        <section className="inverse relative isolate">
          <Sambung tinggi={[58, 84, 100, 66, 78, 50, 62, 32, 18]} dari="kanan" />
          <Rel sisi="kiri" />
          <div className="nanti tahan relative [--tinggi:806px] md:[--tinggi:1044px]">
            <div className="tahan-isi relative isolate flex items-center">
              <LatarJam menit={MENIT} />
              <div className={`${WADAH} isi-babak grid w-full items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20`}>
                <div className="flex flex-col items-start gap-6">
                  <h2 className={JUDUL}>
                    <span className="geser block">{TOTAL} soal.</span>
                    <span className="geser dari-kanan block">{MENIT} menit.</span>
                  </h2>
                  <p className="max-w-[40ch] text-[17px] leading-[1.6] text-muted">
                    Jumlah soal, waktu, dan penilaiannya mengikuti SKD. Internet putus di tengah jalan? Jawabanmu tetap tersimpan.
                  </p>
                  <Link href="/tryout" className="btn btn-accent" aria-label={`Buka ${PAKET}`}>
                    Buka tryout
                  </Link>
                </div>
                {/* satu kotak = satu soal; terisi satu per satu mengikuti gulir */}
                <div className="flex flex-col gap-6" aria-hidden>
                  {JUMLAH.map((c, k) => (
                    <div key={c.category}>
                      <p className="mb-2.5 flex justify-between text-[14px] font-medium">
                        {c.category} <span className="text-muted">{c.count} soal</span>
                      </p>
                      <div className="flex flex-col gap-1.5">
                        {Array.from({ length: Math.ceil(c.count / 15) }, (_, b) => {
                          const n = Math.min(15, c.count - b * 15);
                          const awal = JUMLAH.slice(0, k).reduce((t, x) => t + x.count, b * 15);
                          return (
                            <div key={b} className="baris-soal" style={{ "--n": n, "--dari": awal / TOTAL, "--ke": (awal + n) / TOTAL } as React.CSSProperties}>
                              {Array.from({ length: n }, (_, i) => (
                                <span key={i} className={`aspect-square rounded-[4px] ${k === 1 && b * 15 + i === 21 ? "bg-accent" : "bg-fg"}`} />
                              ))}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative isolate bg-bg">
          <Sambung tinggi={[20, 34, 70, 54, 92, 100, 60, 76, 44]} dari="kiri" />
          <Rel sisi="kanan" akhir />
          <div className="nanti relative [--tinggi:685px] md:[--tinggi:800px] lg:[--tinggi:538px]">
            <LatarSel />
            <div className={`${WADAH} grid items-center gap-12 py-16 md:py-28 lg:grid-cols-[1.25fr_1fr] lg:gap-20`}>
              <div className="tegak-saat-gulir order-last lg:order-first">
                <LembarMini className="shadow-[0_40px_80px_-40px_rgb(6_14_28/0.45)]" />
              </div>
              <div className="flex flex-col items-start gap-6">
                <h2 className={JUDUL}>
                  <span className="geser dari-kanan block">Excel juga ada.</span>
                </h2>
                <p className="max-w-[38ch] text-[17px] leading-[1.6] text-muted">{LESSONS.length} topik, dari SUM sampai XLOOKUP. Rumusnya diketik dan dihitung langsung di halaman ini.</p>
                <Link href="/excel" className="btn btn-secondary bg-bg">
                  Buka Excel Lab
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
