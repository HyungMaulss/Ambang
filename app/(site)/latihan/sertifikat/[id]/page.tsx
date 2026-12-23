import { notFound } from "next/navigation";
import { CertificateView } from "@/components/certificate-view";
import { MODUL_RINGKAS } from "@/lib/materi";

const IDS = [...MODUL_RINGKAS.map((m) => m.slug), "semua"];

export function generateStaticParams() {
  return IDS.map((id) => ({ id }));
}

export const metadata = { title: "Sertifikat" };

export default async function SertifikatPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!IDS.includes(id)) notFound();
  return <CertificateView scope={id} modules={MODUL_RINGKAS} />;
}
