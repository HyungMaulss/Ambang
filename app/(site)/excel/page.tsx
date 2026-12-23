import Link from "next/link";
import { LembarMini } from "@/components/lembar-mini";
import { Reveal } from "@/components/reveal";
import { LESSONS } from "@/lib/excel-lessons";

export const metadata = { title: "Excel Lab" };

export default function ExcelIndex() {
  return (
    <div className="mx-auto flex max-w-[1320px] flex-col gap-14 px-5 pt-8 pb-20 md:gap-24 md:px-10 md:pt-14">
      <section className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div className="flex flex-col items-start gap-6">
          <h1 className="font-display text-[46px] leading-[1] tracking-[-0.045em] md:text-[80px]">Rumus Excel, dari nol.</h1>
          <p className="max-w-[36ch] text-[17px] leading-[1.6] text-muted">Baca sebentar, lalu ketik rumusnya di lembar kerja sungguhan.</p>
          <Link href={`/excel/${LESSONS[0].slug}`} className="btn btn-accent">
            Mulai dari {LESSONS[0].title.toLowerCase()}
          </Link>
        </div>
        <div className="main lembar-miring">
          <LembarMini />
        </div>
      </section>

      <ol>
        {LESSONS.map((l, i) => (
          <li key={l.slug}>
            <Reveal delay={(i % 4) * 40}>
              <Link href={`/excel/${l.slug}`} className="group flex items-center gap-5 border-t border-line py-5 transition-[padding] duration-300 hover:pl-3 md:gap-10 md:py-6">
                <span className="w-6 shrink-0 text-[14px] text-muted tabular-nums">{i + 1}</span>
                <span className="min-w-0 flex-1">
                  <span data-morph className="block w-fit font-display text-[21px] leading-tight tracking-[-0.025em] md:text-[30px]">
                    {l.title}
                  </span>
                  <span className="mt-1 block text-[14px] text-muted md:text-[15px]">{l.summary}</span>
                </span>
                <code className="hidden shrink-0 font-mono text-[14px] text-muted transition-colors duration-300 group-hover:text-accent-ink md:block">={l.exercise.required.join(" ")}</code>
              </Link>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
