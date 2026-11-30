import { dbError, requireSuperadmin, SLUG, text } from "@/lib/admin-server";
import { PAGES } from "@/lib/pages";

export async function GET(req: Request) {
  const g = await requireSuperadmin(req);
  if ("error" in g) return g.error;
  const { data, error } = await g.admin.from("menus").select("id,label,path,sort,is_active").order("sort");
  if (error) return dbError(error);
  return Response.json({ menus: data });
}

/** Tambah menu. Path wajib salah satu halaman yang ada (PAGES) agar navigasi tidak berisi tautan mati. */
export async function POST(req: Request) {
  const g = await requireSuperadmin(req);
  if ("error" in g) return g.error;
  const body = await req.json().catch(() => ({}));
  const id = text(body.id, 32).toLowerCase();
  const label = text(body.label, 40);
  const path = text(body.path, 100);
  const sort = Number.isFinite(Number(body.sort)) ? Math.round(Number(body.sort)) : 0;
  if (!SLUG.test(id)) return Response.json({ error: "Kode menu 2–32 karakter: huruf kecil, angka, atau tanda hubung." }, { status: 400 });
  if (!label) return Response.json({ error: "Label menu wajib diisi." }, { status: 400 });
  if (!PAGES.some((p) => p.path === path)) return Response.json({ error: "Pilih halaman yang tersedia." }, { status: 400 });
  const { error } = await g.admin.from("menus").insert({ id, label, path, sort, is_active: body.is_active !== false });
  if (error) return dbError(error);
  await g.log("menu.buat", id, { label, path, sort });
  return Response.json({ id }, { status: 201 });
}
