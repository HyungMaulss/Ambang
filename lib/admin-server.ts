import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Hanya untuk route handler server. Service role key tidak pernah sampai ke browser.
type Log = (action: string, target?: string | null, detail?: Record<string, unknown>) => Promise<void>;
export type Gate = { admin: SupabaseClient; userId: string; email: string; log: Log } | { error: Response };

const fail = (status: number, error: string) => ({ error: Response.json({ error }, { status }) });

export function serviceClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;
}

export type Jejak = { ip: string | null; lokasi: string | null };

/** IP dan kota/provinsi/negara pengunjung dari header yang dipasang Vercel. Kosong saat dijalankan lokal. */
export function jejakDari(req: Request): Jejak {
  const h = req.headers;
  const ip = h.get("x-forwarded-for")?.split(",")[0].trim() || h.get("x-real-ip") || null;
  const lokasi =
    [h.get("x-vercel-ip-city"), h.get("x-vercel-ip-country-region"), h.get("x-vercel-ip-country")]
      .map((v) => (v ? decodeURIComponent(v) : ""))
      .filter(Boolean)
      .join(", ") || null;
  return { ip, lokasi };
}

/** Catat log aktivitas. Gagal mencatat (mis. logs.sql belum dijalankan) tidak boleh menggagalkan aksi utamanya. */
export async function logActivity(
  admin: SupabaseClient,
  actor: { id: string | null; email: string | null },
  action: string,
  target?: string | null,
  detail?: Record<string, unknown>,
  jejak?: Jejak,
) {
  const { error } = await admin
    .from("activity_logs")
    .insert({ actor_id: actor.id, actor_email: actor.email, action, target: target ?? null, detail: detail ?? null, ip: jejak?.ip ?? null, lokasi: jejak?.lokasi ?? null });
  if (error && error.code !== "42P01" && error.code !== "PGRST205") console.error("activity_logs", error.message);
}

/** User dari token Bearer, atau null. */
export async function userFromRequest(admin: SupabaseClient, req: Request) {
  const token = req.headers.get("authorization")?.replace(/^Bearer /, "");
  return token ? (await admin.auth.getUser(token)).data.user : null;
}

/** Id pada payload JWT, tanpa verifikasi tanda tangan. */
function unverifiedSub(token: string): string | null {
  try {
    return JSON.parse(Buffer.from(token.split(".")[1], "base64url").toString()).sub ?? null;
  } catch {
    return null;
  }
}

/** Pastikan pemanggil login dan berperan superadmin. */
export async function requireSuperadmin(req: Request): Promise<Gate> {
  const admin = serviceClient();
  if (!admin) return fail(503, "Fitur superadmin butuh Supabase (mode demo tidak mendukung).");
  const token = req.headers.get("authorization")?.replace(/^Bearer /, "") ?? "";
  // Id dari payload JWT hanya dipakai untuk memulai query peran lebih awal (hemat satu perjalanan jaringan);
  // getUser yang memverifikasi tanda tangannya, dan id keduanya wajib sama.
  const claimed = token ? unverifiedSub(token) : null;
  const readRole = (id: string) => admin.from("profiles").select("role").eq("id", id).single().then((r) => r.data?.role ?? null);
  const [user, earlyRole] = await Promise.all([token ? admin.auth.getUser(token).then((r) => r.data.user) : null, claimed ? readRole(claimed) : null]);
  if (!user) return fail(401, "Masuk dulu.");
  // Dipakai hanya bila id-nya memang sama dengan milik token terverifikasi; kalau tidak, baca ulang seperti biasa.
  const role = claimed === user.id ? earlyRole : await readRole(user.id);
  if (role !== "superadmin") return fail(403, "Khusus superadmin.");
  const actor = { id: user.id, email: user.email ?? "" };
  const jejak = jejakDari(req);
  return { admin, userId: user.id, email: actor.email, log: (action, target, detail) => logActivity(admin, actor, action, target, detail, jejak) };
}

export const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const SLUG = /^[a-z0-9-]{2,32}$/;

/** Teks bersih dari body JSON; "" bila bukan string. */
export const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Ubah error database jadi respons yang bisa dipahami superadmin. */
export function dbError(error: { code?: string; message: string }) {
  if (error.code === "42P01" || error.code === "PGRST205") {
    const logs = /activity_logs/.test(error.message);
    return Response.json(
      { error: logs ? "Tabel log belum ada. Jalankan supabase/logs.sql di SQL Editor Supabase." : "Tabel role/menu belum ada. Jalankan supabase/rbac.sql di SQL Editor Supabase." },
      { status: 503 },
    );
  }
  // kolom baru belum dibuat: tabelnya ada, tapi skemanya versi lama
  if (error.code === "42703" || /column .* does not exist/i.test(error.message)) {
    const berkas = /activity_logs|\bip\b|lokasi|cari/.test(error.message) ? "supabase/logs.sql" : "supabase/formasi.sql";
    return Response.json({ error: `Skema tabelnya masih versi lama. Jalankan ulang ${berkas} di SQL Editor Supabase.` }, { status: 503 });
  }
  if (error.code === "23505") return Response.json({ error: "Kode atau path ini sudah dipakai." }, { status: 409 });
  if (error.code === "23503") return Response.json({ error: "Data ini masih dipakai di tempat lain." }, { status: 409 });
  return Response.json({ error: error.message }, { status: 500 });
}
