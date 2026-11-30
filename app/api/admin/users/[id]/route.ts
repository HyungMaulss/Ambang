import type { SupabaseClient } from "@supabase/supabase-js";
import { requireSuperadmin, SLUG, text, UUID } from "@/lib/admin-server";
import { LESSONS } from "@/lib/excel-lessons";

// Judul latihan Excel dihitung di server agar halaman admin tidak perlu memuat seluruh materi Excel
const excelTitle = (id: string) => LESSONS.find((l) => l.exercise.id === id)?.title ?? id;
const emailOf = async (admin: SupabaseClient, id: string) => (await admin.auth.admin.getUserById(id)).data.user?.email ?? id;

/** Riwayat latihan, tryout, dan Excel satu pengguna. */
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const g = await requireSuperadmin(req);
  if ("error" in g) return g.error;
  const { id } = await params;
  if (!UUID.test(id)) return Response.json({ error: "ID tidak valid." }, { status: 400 });

  const [{ data: u, error }, { data: profile }, { data: attempts }, { data: excel }] = await Promise.all([
    g.admin.auth.admin.getUserById(id),
    g.admin.from("profiles").select("name, role").eq("id", id).maybeSingle(),
    g.admin.from("attempts").select("id, mode, started_at, finished_at, score_breakdown").eq("user_id", id).not("finished_at", "is", null).order("started_at", { ascending: false }).limit(200),
    g.admin.from("excel_submissions").select("id, exercise_id, score, created_at").eq("user_id", id).order("created_at", { ascending: false }).limit(200),
  ]);
  if (error || !u.user) return Response.json({ error: "Pengguna tidak ditemukan." }, { status: 404 });
  const bannedUntil = u.user.banned_until;
  return Response.json({
    user: {
      id,
      email: u.user.email ?? "",
      name: profile?.name ?? "",
      role: profile?.role ?? "user",
      active: !(bannedUntil && new Date(bannedUntil) > new Date()),
      createdAt: u.user.created_at,
      lastSignIn: u.user.last_sign_in_at ?? null,
    },
    attempts: attempts ?? [],
    excel: (excel ?? []).map((x) => ({ ...x, title: excelTitle(x.exercise_id) })),
  });
}

/** Ubah nama, role, kata sandi, atau status aktif. Superadmin tidak bisa menurunkan/menonaktifkan dirinya sendiri. */
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const g = await requireSuperadmin(req);
  if ("error" in g) return g.error;
  const { id } = await params;
  if (!UUID.test(id)) return Response.json({ error: "ID tidak valid." }, { status: 400 });
  const body = await req.json().catch(() => ({}));
  const self = id === g.userId;

  const name = body.name === undefined ? undefined : text(body.name, 80);
  const role = body.role === undefined ? undefined : String(body.role);
  const password = body.password === undefined ? undefined : String(body.password);
  const active = body.active === undefined ? undefined : Boolean(body.active);

  if (name !== undefined && !name) return Response.json({ error: "Nama wajib diisi (maks. 80 karakter)." }, { status: 400 });
  if (role !== undefined && !SLUG.test(role)) return Response.json({ error: "Role tidak valid." }, { status: 400 });
  if (password !== undefined && (password.length < 8 || password.length > 72)) return Response.json({ error: "Kata sandi 8–72 karakter." }, { status: 400 });
  if (self && ((role !== undefined && role !== "superadmin") || active === false))
    return Response.json({ error: "Anda tidak bisa menurunkan role atau menonaktifkan akun Anda sendiri." }, { status: 403 });

  if (name !== undefined || role !== undefined) {
    const { error } = await g.admin
      .from("profiles")
      .update({ ...(name !== undefined && { name }), ...(role !== undefined && { role }) })
      .eq("id", id);
    if (error) return Response.json({ error: error.code === "23503" || error.code === "23514" ? "Role tidak ditemukan di master role." : error.message }, { status: 400 });
  }
  if (password !== undefined || active !== undefined || name !== undefined) {
    const { error } = await g.admin.auth.admin.updateUserById(id, {
      ...(password !== undefined && { password }),
      // ~100 tahun = nonaktif; "none" = aktif kembali. Sesi yang sedang berjalan ikut ditolak saat token diperbarui.
      ...(active !== undefined && { ban_duration: active ? "none" : "876000h" }),
      ...(name !== undefined && { user_metadata: { full_name: name } }),
    });
    if (error) return Response.json({ error: error.message }, { status: 500 });
  }
  const target = await emailOf(g.admin, id);
  if (name !== undefined || role !== undefined) await g.log("akun.ubah", target, { ...(name !== undefined && { name }), ...(role !== undefined && { role }) });
  if (password !== undefined) await g.log("akun.sandi", target);
  if (active !== undefined) await g.log(active ? "akun.aktifkan" : "akun.nonaktifkan", target);
  return Response.json({ ok: true });
}

/** Hapus akun beserta riwayatnya (profil & attempt ikut terhapus lewat cascade). */
export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const g = await requireSuperadmin(req);
  if ("error" in g) return g.error;
  const { id } = await params;
  if (!UUID.test(id)) return Response.json({ error: "ID tidak valid." }, { status: 400 });
  if (id === g.userId) return Response.json({ error: "Anda tidak bisa menghapus akun Anda sendiri." }, { status: 403 });
  const target = await emailOf(g.admin, id); // ambil email sebelum akunnya hilang
  const { error } = await g.admin.auth.admin.deleteUser(id);
  if (error) return Response.json({ error: error.message }, { status: 500 });
  await g.log("akun.hapus", target);
  return Response.json({ ok: true });
}
