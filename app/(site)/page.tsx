import soalTiu from "@/data/soal-tiu.json";
import config from "@/data/soal-contoh.json";
import { LESSONS } from "@/lib/excel-lessons";
import { ALL_SUBS, MODULES } from "@/lib/materi";
import { Beranda } from "./beranda";

const { passing_grade: PG, per_category_count: JUMLAH, duration_min: MENIT, name: PAKET } = config.examConfig;
// TWK dan TIU bernilai 0 atau 5 per soal, TKP 1 sampai 5
const SUBTES = JUMLAH.map((c) => ({
  kode: c.category,
  nama: config.categories.find((k) => k.id === c.category)!.name,
  soal: c.count,
  ambang: PG[c.category as keyof typeof PG],
  min: c.category === "TKP" ? c.count : 0,
  maks: c.count * 5,
}));
// soal sungguhan dari bank; dipilih yang bergambar karena jawabannya bisa diperlihatkan, bukan hanya dijelaskan
const SOAL = soalTiu.questions.find((q) => q.body === "Bayangan bentuk [gbr:0001/0001/1111/0000] pada cermin dengan sumbu tegak adalah")!;

// hanya ringkasannya yang dikirim dari server, supaya isi semua materi tidak ikut diunduh di beranda
export default function Halaman() {
  return (
    <Beranda
      subtes={SUBTES}
      modul={MODULES.map((m) => ({ id: m.id, slug: m.slug, judul: m.judul, isi: `${m.ringkas.split(". ")[0]}.`, jumlah: m.subs.length }))}
      menit={MENIT}
      paket={PAKET}
      topik={LESSONS.length}
      soal={{ bentuk: SOAL.body.match(/\[gbr:([^\]]+)\]/)![1], opsi: SOAL.options, kunci: SOAL.scores.indexOf(5) }}
      subs={ALL_SUBS.map(({ modul, sub }) => ({ id: sub.id, href: `/latihan/${modul.slug}/${sub.slug}`, judul: sub.judul.split(":")[0] }))}
    />
  );
}
