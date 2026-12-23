import Link from "next/link";
import { LembarMini } from "@/components/lembar-mini";
import { MateriArt } from "@/components/materi-art";
import { Panggung } from "@/components/panggung";
import soalTiu from "@/data/soal-tiu.json";
import config from "@/data/soal-contoh.json";
import { LESSONS } from "@/lib/excel-lessons";
import { ALL_SUBS, MODULES } from "@/lib/materi";
import { CobaSoal } from "./coba-soal";
import { Lanjutkan } from "./lanjutkan";
import { Cakram, Cincin, rentang } from "./latar";

const { passing_grade: PG, per_category_count: JUMLAH, duration_min: MENIT, name: PAKET } = config.examConfig;
const TOTAL = JUMLAH.reduce((t, c) => t + c.count, 0);
const BAGIAN = JUMLAH.map((c) => c.count);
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

      {/* tiga bagian ini berbagi satu latar tanpa batas; yang menyambungnya lingkaran yang ikut turun */}
      <div className="lajur relative isolate">
        <Cakram />
        <section className={`${WADAH} grid items-center lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]`}>
          <div className="surut flex flex-col items-start gap-6 pt-10 md:gap-8 md:pt-16 lg:py-10">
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

        <section className={`${WADAH} lajur-soal nanti py-24 [--tinggi:1190px] md:py-40 md:[--tinggi:1115px] lg:[--tinggi:810px]`} aria-label="Coba satu soal">
          <CobaSoal soal={CONTOH.body} opsi={CONTOH.options} kunci={CONTOH.scores.indexOf(5)} />
        </section>

        <section className={`${WADAH} lajur-modul grid gap-10 pt-12 pb-10 md:pt-16 lg:grid-cols-[1fr_1.35fr] lg:gap-20`}>
          <h2 className={`${JUDUL} naik self-start lg:sticky lg:top-[calc(var(--nav)+48px)]`}>
            {MODULES.length} modul,
            <br />
            {ALL_SUBS.length} sub-materi.
          </h2>
          <ul>
            {MODULES.map((m) => (
              <li key={m.id} className="naik">
                <Link href={`/latihan#${m.slug}`} className="baris-modul group relative flex items-center gap-5 py-6 md:gap-10 md:py-9">
                  <span className="w-[3.2ch] shrink-0 font-display text-[32px] leading-none tracking-[-0.04em] transition-colors duration-300 group-hover:text-accent-ink md:text-[56px]">{m.id}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[17px] font-medium md:text-[21px]">{m.judul}</span>
                    <span className="text-[14px] text-muted md:text-[16px]">{m.subs.length} sub-materi</span>
                  </span>
                  <MateriArt slug="" modul={m.id} className="gambar-modul hidden w-[92px] shrink-0 md:block" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="inverse babak-tryout relative">
        <div className="tahan">
          <div className="tahan-isi relative isolate flex min-h-dvh items-center justify-center px-5 pt-[calc(var(--nav)+16px)] pb-10">
            <span aria-hidden className="cakram-penuh" />
            <div className="isi-cincin flex flex-col items-center gap-8 text-center md:gap-10">
              <div className="relative grid aspect-square w-[min(84vw,56dvh,520px)] place-items-center *:[grid-area:1/1]">
                <Cincin bagian={BAGIAN} />
                <div className="isi-total flex flex-col items-center gap-5">
                  <h2 className="font-display text-[clamp(32px,5.4dvh+0.6vw,60px)] leading-[1.04] tracking-[-0.035em]">
                    {TOTAL} soal.
                    <br />
                    {MENIT} menit.
                  </h2>
                  <p className="flex gap-4 text-[14px] text-muted md:gap-6 md:text-[16px]">
                    {JUMLAH.map((c) => (
                      <span key={c.category}>
                        {c.category} {c.count}
                      </span>
                    ))}
                  </p>
                </div>
                {SUBTES.map((s, i) => (
                  <div key={s.kode} className="isi-subtes" style={rentang(BAGIAN, i)}>
                    <p className="font-display text-[clamp(60px,9dvh+2vw,116px)] leading-none tracking-[-0.045em]">{s.kode}</p>
                    <p className="mt-3 text-[17px] font-medium md:mt-4 md:text-[21px]">{s.nama}</p>
                    <p className="mt-1 text-[15px] text-muted md:text-[17px]">
                      {s.soal} soal, ambang {s.ambang}
                    </p>
                  </div>
                ))}
              </div>
              <Link href="/tryout" className="btn btn-accent" aria-label={`Buka ${PAKET}`}>
                Buka tryout
              </Link>
            </div>
          </div>
        </div>
        <span aria-hidden className="lengkung" />
      </section>

      <section className="nanti relative isolate [--tinggi:775px] md:[--tinggi:860px] lg:[--tinggi:655px]">
        <div className={`${WADAH} grid items-center gap-12 pt-[calc(var(--lengkung)+72px)] pb-24 md:pb-36 lg:grid-cols-[1.25fr_1fr] lg:gap-20`}>
          <div className="relative isolate order-last lg:order-first">
            <span aria-hidden className="cakram cakram-diam -z-10" />
            <div className="tegak-saat-gulir">
              <LembarMini className="shadow-[0_40px_80px_-40px_rgb(6_14_28/0.45)]" />
            </div>
          </div>
          <div className="naik flex flex-col items-start gap-6">
            <h2 className={JUDUL}>Excel juga ada.</h2>
            <p className="max-w-[38ch] text-[17px] leading-[1.6] text-muted">{LESSONS.length} topik, dari SUM sampai XLOOKUP. Rumusnya diketik dan dihitung langsung di halaman ini.</p>
            <Link href="/excel" className="btn btn-secondary">
              Buka Excel Lab
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
