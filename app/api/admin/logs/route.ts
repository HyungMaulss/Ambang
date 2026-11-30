import { dbError, requireSuperadmin, text } from "@/lib/admin-server";

const PAGE = 50;
// Kelompok filter di halaman log → awalan kode aksi
const GROUPS: Record<string, string[]> = {
  login: ["auth."],
  akun: ["akun."],
  akses: ["role.", "menu.", "formasi."],
  belajar: ["latihan.", "tryout.", "excel.", "materi.", "sertifikat."],
};

/** Log terbaru, 50 per halaman. ?group=login|akun|akses|belajar, ?q=email, ?before=<id> untuk halaman berikutnya. */
export async function GET(req: Request) {
  const g = await requireSuperadmin(req);
  if ("error" in g) return g.error;
  const p = new URL(req.url).searchParams;
  const group = GROUPS[p.get("group") ?? ""];
  // buang karakter yang punya arti di sintaks filter PostgREST
  const q = text(p.get("q"), 80).replace(/[%*,()"'\\]/g, "");
  const before = Number(p.get("before"));

  let query = g.admin.from("activity_logs").select("id,created_at,actor_email,action,target,detail").order("id", { ascending: false }).limit(PAGE + 1);
  // satu ekspresi or/and: dua pemanggilan .or() terpisah tidak digabung dengan AND oleh PostgREST
  const parts = [
    ...(group ? [`or(${group.map((pre) => `action.like.${pre}*`).join(",")})`] : []),
    ...(q ? [`or(actor_email.ilike.*${q}*,target.ilike.*${q}*)`] : []),
  ];
  if (parts.length === 1) query = query.or(parts[0].slice(3, -1));
  if (parts.length === 2) query = query.or(`and(${parts.join(",")})`);
  if (Number.isInteger(before) && before > 0) query = query.lt("id", before);

  const { data, error } = await query;
  if (error) return dbError(error);
  return Response.json({ logs: data.slice(0, PAGE), more: data.length > PAGE });
}
