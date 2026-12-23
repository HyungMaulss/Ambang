import { MODUL_RINGKAS } from "@/lib/materi";
import { DaftarMateri } from "./daftar-materi";

export default function MateriPage() {
  return <DaftarMateri modules={MODUL_RINGKAS} />;
}
