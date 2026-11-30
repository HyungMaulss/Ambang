import { dbError, requireSuperadmin, SLUG, text } from "@/lib/admin-server";

/** Semua role + menu yang diberikan + jumlah akun per role, dan daftar menu untuk pilihan. */
export async function GET(req: Request) {
  const g = await requireSuperadmin(req);
  if ("error" in g) return g.error;
  const [roles, menus, grants, profiles] = await Promise.all([
    g.admin.from("roles").select("id,name,description,is_system,created_at").order("created_at"),
    g.admin.from("menus").select("id,label,path,sort,is_active").order("sort"),
    g.admin.from("role_menus").select("role_id,menu_id"),
    g.admin.from("profiles").select("role"),
  ]);
  const err = roles.error ?? menus.error ?? grants.error;
  if (err) return dbError(err);
  const count = new Map<string, number>();
  for (const p of profiles.data ?? []) count.set(p.role, (count.get(p.role) ?? 0) + 1);
  return Response.json({
    roles: (roles.data ?? []).map((r) => ({
      ...r,
      users: count.get(r.id) ?? 0,
      menus: (grants.data ?? []).filter((x) => x.role_id === r.id).map((x) => x.menu_id),
    })),
    menus: menus.data ?? [],
  });
}

/** Buat role baru beserta menu yang boleh diakses. */
export async function POST(req: Request) {
  const g = await requireSuperadmin(req);
  if ("error" in g) return g.error;
  const body = await req.json().catch(() => ({}));
  const id = text(body.id, 32).toLowerCase();
  const name = text(body.name, 60);
  const description = text(body.description, 200) || null;
  const menus: string[] = Array.isArray(body.menus) ? body.menus.filter((m: unknown) => typeof m === "string" && SLUG.test(m)) : [];
  if (!SLUG.test(id)) return Response.json({ error: "Kode role 2–32 karakter: huruf kecil, angka, atau tanda hubung." }, { status: 400 });
  if (!name) return Response.json({ error: "Nama role wajib diisi." }, { status: 400 });

  const { error } = await g.admin.from("roles").insert({ id, name, description });
  if (error) return dbError(error);
  if (menus.length) {
    const { error: e2 } = await g.admin.from("role_menus").insert(menus.map((menu_id) => ({ role_id: id, menu_id })));
    if (e2) return dbError(e2);
  }
  await g.log("role.buat", id, { name, menus });
  return Response.json({ id }, { status: 201 });
}
