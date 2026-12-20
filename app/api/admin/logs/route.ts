import { dbError, requireSuperadmin, text } from "@/lib/admin-server";

const PAGE = 50;
// Kelompok filter di halaman log → awalan kode aksi
const GROUPS: Record<string, string[]> = {
  login: ["auth."],
  kunjungan: ["menu.buka"],
  akun: ["akun."],
  // sengaja tidak memakai awalan "menu." saja: itu akan ikut menarik menu.buka yang jumlahnya jauh lebih banyak
  akses: ["role.", "menu.buat", "menu.ubah", "menu.hapus", "formasi."],
  belajar: ["latihan.", "tryout.", "excel.", "materi.", "sertifikat."],
};

/** Awal hari ke-n ke belakang menurut waktu setempat pembaca, dikirim klien sebagai ISO. */
const iso = (v: string | null) => (v && !Number.isNaN(Date.parse(v)) ? new Date(v).toISOString() : null);

/**
 * Log terbaru, 50 per halaman.
 * ?group=login|kunjungan|akun|akses|belajar, ?q=cari apa saja, ?from=&to=ISO rentang waktu, ?before=<id> halaman berikutnya.
 */
export async function GET(req: Request) {
  const g = await requireSuperadmin(req);
  if ("error" in g) return g.error;
  const p = new URL(req.url).searchParams;
  const group = GROUPS[p.get("group") ?? ""];
  // buang karakter yang punya arti di sintaks filter PostgREST
  const q = text(p.get("q"), 80).replace(/[%*,()"'\\]/g, "");
  const before = Number(p.get("before"));
  const from = iso(p.get("from"));
  const to = iso(p.get("to"));

  let query = g.admin
    .from("activity_logs")
    .select("id,created_at,actor_email,action,target,detail,ip,lokasi")
    .order("id", { ascending: false })
    .limit(PAGE + 1);
  if (group) query = query.or(group.map((pre) => `action.like.${pre}*`).join(","));
  // kolom cari dibuat database: email, aksi, sasaran, ip, lokasi, dan seluruh isi detail digabung jadi satu
  if (q) query = query.ilike("cari", `%${q}%`);
  if (from) query = query.gte("created_at", from);
  if (to) query = query.lt("created_at", to); // "to" adalah awal hari berikutnya, jadi batasnya eksklusif
  if (Number.isInteger(before) && before > 0) query = query.lt("id", before);

  const { data, error } = await query;
  if (error) return dbError(error);
  return Response.json({ logs: data.slice(0, PAGE), more: data.length > PAGE });
}
