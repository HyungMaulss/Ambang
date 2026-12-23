import { ALL_SUBS } from "@/lib/materi";
import { FormasiView } from "./formasi-view";

export default function FormasiPage() {
  return <FormasiView subIds={ALL_SUBS.map((x) => x.sub.id)} />;
}
