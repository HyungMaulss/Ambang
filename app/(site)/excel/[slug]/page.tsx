import Link from "next/link";
import { notFound } from "next/navigation";
import { Ambi } from "@/components/ambi";
import { ExcelLab } from "@/components/excel-lab";
import { Icon } from "@/components/ui";
import { LESSONS } from "@/lib/excel-lessons";
import { UCAPAN } from "@/lib/ucapan";

export const generateStaticParams = () => LESSONS.map((l) => ({ slug: l.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = LESSONS.find((x) => x.slug === slug);
  return { title: l ? `${l.title} · Excel Lab` : "Excel Lab" };
}

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = LESSONS.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const l = LESSONS[i];
  const next = LESSONS[i + 1];

  return (
    <div className="mx-auto grid max-w-[1400px] gap-10 px-5 pt-4 pb-20 md:px-10 md:pt-8 lg:grid-cols-[380px_1fr] lg:gap-14">
      <aside className="flex flex-col gap-6 lg:sticky lg:top-[calc(var(--nav)+1rem)] lg:self-start">
        <Link href="/excel" className="group inline-flex items-center gap-2 text-[14px] text-muted transition-colors hover:text-fg">
          <span className="transition-transform group-hover:-translate-x-1">
            <Icon.Back />
          </span>
          Semua topik
        </Link>
        <h1 data-morph-tujuan className="w-fit font-display text-[36px] leading-[1.04] tracking-[-0.035em] md:text-[48px]">
          {l.title}
        </h1>
        {l.body.map((p) => (
          <p key={p} className="text-[16px] leading-[1.6] text-muted">
            {p}
          </p>
        ))}
        <dl className="flex flex-col">
          {l.examples.map((e) => (
            <div key={e.f} className="flex flex-col gap-1 border-t border-line py-3">
              <dt className="font-mono text-[14px] break-all">{e.f}</dt>
              <dd className="text-[14px] text-muted">{e.note}</dd>
            </div>
          ))}
        </dl>
        <Ambi size={110} kata={UCAPAN.excel[i % UCAPAN.excel.length]} daftar={UCAPAN.excel} />
      </aside>

      <section className="anim-fade-up flex min-w-0 flex-col gap-8" style={{ animationDelay: "100ms" }}>
        <ExcelLab key={l.exercise.id} ex={l.exercise} />
        {next && (
          <Link href={`/excel/${next.slug}`} className="btn btn-secondary self-start">
            Lanjut: {next.title} <Icon.Arrow />
          </Link>
        )}
      </section>
    </div>
  );
}
