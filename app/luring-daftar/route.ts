import { MODULES } from "@/lib/materi";

// Daftar halaman materi yang diunduh service worker agar bisa dibaca tanpa internet.
export const dynamic = "force-static";

export function GET() {
  return Response.json(MODULES.flatMap((m) => m.subs.map((s) => `/latihan/${m.slug}/${s.slug}`)));
}
