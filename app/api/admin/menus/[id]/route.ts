import { dbError, requireSuperadmin, SLUG, text } from "@/lib/admin-server";
import { PAGES } from "@/lib/pages";

type Ctx = { params: Promise<{ id: string }> };

/** Ubah label, halaman, urutan, atau status aktif menu. */
export async function PATCH(req: Request, { params }: Ctx) {
  const g = await requireSuperadmin(req);
  if ("error" in g) return g.error;
  const { id } = await params;
  if (!SLUG.test(id)) return Response.json({ error: "Menu tidak valid." }, { status: 400 });
  const body = await req.json().catch(() => ({}));
  const patch: Record<string, unknown> = {};
  if (body.label !== undefined) {
    const label = text(body.label, 40);
    if (!label) return Response.json({ error: "Label menu wajib diisi." }, { status: 400 });
    patch.label = label;
  }
  if (body.path !== undefined) {
    if (!PAGES.some((p) => p.path === body.path)) return Response.json({ error: "Pilih halaman yang tersedia." }, { status: 400 });
    patch.path = body.path;
  }
  if (body.sort !== undefined) {
    if (!Number.isFinite(Number(body.sort))) return Response.json({ error: "Urutan harus angka." }, { status: 400 });
    patch.sort = Math.round(Number(body.sort));
  }
  if (body.is_active !== undefined) patch.is_active = Boolean(body.is_active);
  if (!Object.keys(patch).length) return Response.json({ error: "Tidak ada perubahan." }, { status: 400 });
  const { error } = await g.admin.from("menus").update(patch).eq("id", id);
  if (error) return dbError(error);
  await g.log("menu.ubah", id, patch);
  return Response.json({ ok: true });
}

/** Hapus menu (hak akses role ke menu ini ikut terhapus). Halamannya tetap ada, hanya tidak muncul di navigasi. */
export async function DELETE(req: Request, { params }: Ctx) {
  const g = await requireSuperadmin(req);
  if ("error" in g) return g.error;
  const { id } = await params;
  if (!SLUG.test(id)) return Response.json({ error: "Menu tidak valid." }, { status: 400 });
  const { error } = await g.admin.from("menus").delete().eq("id", id);
  if (error) return dbError(error);
  await g.log("menu.hapus", id);
  return Response.json({ ok: true });
}
