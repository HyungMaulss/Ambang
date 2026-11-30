import { notFound } from "next/navigation";
import { MateriView } from "@/components/materi-view";
import { findSub, MODULES } from "@/lib/materi";

export function generateStaticParams() {
  return MODULES.flatMap((m) => m.subs.map((s) => ({ modul: m.slug, sub: s.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ modul: string; sub: string }> }) {
  const { modul, sub } = await params;
  const f = findSub(modul, sub);
  return { title: f ? `${f.sub.judul.split(":")[0]} · ${f.modul.id}` : "Materi" };
}

export default async function SubMateriPage({ params }: { params: Promise<{ modul: string; sub: string }> }) {
  const { modul, sub } = await params;
  if (!findSub(modul, sub)) notFound();
  return <MateriView modulSlug={modul} subSlug={sub} />;
}
