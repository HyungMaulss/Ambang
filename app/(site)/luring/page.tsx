import Link from "next/link";
import type { Metadata } from "next";
import { LogoMark } from "@/components/ui";

export const metadata: Metadata = { title: "Tanpa internet" };

export default function LuringPage() {
  return (
    <div className="anim-fade-up relative mx-auto flex max-w-[560px] flex-col items-start gap-4 overflow-hidden px-5 py-24">
      <p className="eyebrow">Tanpa internet</p>
      <h1 className="font-display text-[36px] leading-[1.1] tracking-[-0.03em]">Halaman ini belum tersimpan di perangkat Anda.</h1>
      <p className="text-[16px] text-muted">
        Materi yang pernah dibuka tetap bisa dibaca saat jaringan mati. Halaman yang belum pernah dibuka, juga latihan dan tryout, perlu
        internet karena soalnya diambil dari server setiap kali dipakai.
      </p>
      <Link href="/latihan" className="btn btn-primary">
        Buka daftar materi
      </Link>
      <LogoMark size={140} className="pointer-events-none absolute -right-4 bottom-4 opacity-[0.06]" />
    </div>
  );
}
