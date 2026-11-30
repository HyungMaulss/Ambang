import { dbError, requireSuperadmin, SLUG, text } from "@/lib/admin-server";

type Ctx = { params: Promise<{ id: string }> };

/** Ubah nama/deskripsi dan daftar menu role. Menu superadmin tidak diatur: superadmin selalu mendapat semua menu. */
export async function PATCH(req: Request, { params }: Ctx) {
  const g = await requireSuperadmin(req);
  if ("error" in g) return g.error;
  const { id } = await params;
  if (!SLUG.test(id)) return Response.json({ error: "Role tidak valid." }, { status: 400 });
  const body = await req.json().catch(() => ({}));
  const name = body.name === undefined ? undefined : text(body.name, 60);
  const description = body.description === undefined ? undefined : text(body.description, 200) || null;
  const menus: string[] | undefined = Array.isArray(body.menus) ? body.menus.filter((m: unknown) => typeof m === "string" && SLUG.test(m)) : undefined;
  if (name !== undefined && !name) return Response.json({ error: "Nama role wajib diisi." }, { status: 400 });
  if (menus && id === "superadmin") return Response.json({ error: "Superadmin selalu mendapat semua menu." }, { status: 400 });

  if (name !== undefined || description !== undefined) {
    const { error } = await g.admin
      .from("roles")
      .update({ ...(name !== undefined && { name }), ...(description !== undefined && { description }) })
      .eq("id", id);
    if (error) return dbError(error);
  }
  if (menus) {
    // ganti seluruh daftar: hapus yang lama lalu isi yang baru
    const del = await g.admin.from("role_menus").delete().eq("role_id", id);
    if (del.error) return dbError(del.error);
    if (menus.length) {
      const ins = await g.admin.from("role_menus").insert(menus.map((menu_id) => ({ role_id: id, menu_id })));
      if (ins.error) return dbError(ins.error);
    }
  }
  await g.log("role.ubah", id, { ...(name !== undefined && { name }), ...(description !== undefined && { description }), ...(menus && { menus }) });
  return Response.json({ ok: true });
}

/** Hapus role buatan sendiri yang sudah tidak dipakai akun mana pun. */
export async function DELETE(req: Request, { params }: Ctx) {
  const g = await requireSuperadmin(req);
  if ("error" in g) return g.error;
  const { id } = await params;
  if (!SLUG.test(id)) return Response.json({ error: "Role tidak valid." }, { status: 400 });
  const { data: role, error } = await g.admin.from("roles").select("is_system").eq("id", id).maybeSingle();
  if (error) return dbError(error);
  if (!role) return Response.json({ error: "Role tidak ditemukan." }, { status: 404 });
  if (role.is_system) return Response.json({ error: "Role bawaan (superadmin, admin, user) tidak bisa dihapus." }, { status: 400 });
  const { count } = await g.admin.from("profiles").select("id", { count: "exact", head: true }).eq("role", id);
  if (count) return Response.json({ error: `Masih dipakai ${count} akun. Pindahkan akun tersebut ke role lain dulu.` }, { status: 409 });
  const del = await g.admin.from("roles").delete().eq("id", id);
  if (del.error) return dbError(del.error);
  await g.log("role.hapus", id);
  return Response.json({ ok: true });
}
