import { logActivity, serviceClient, userFromRequest } from "@/lib/admin-server";

// Peristiwa yang boleh dicatat dari browser. Selain ini ditolak, dan pelakunya selalu akun pemilik token (bukan isian klien).
const ALLOWED = new Set(["auth.masuk", "auth.keluar", "latihan.selesai", "tryout.selesai", "excel.dinilai", "materi.selesai", "sertifikat.terbit"]);

export async function POST(req: Request) {
  const admin = serviceClient();
  if (!admin) return new Response(null, { status: 204 }); // mode demo: tidak ada log
  const user = await userFromRequest(admin, req);
  if (!user) return Response.json({ error: "Masuk dulu." }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const action = String(body.action ?? "");
  if (!ALLOWED.has(action)) return Response.json({ error: "Aksi tidak dikenal." }, { status: 400 });
  // detail hanya angka/boolean/teks pendek, maks. 8 kunci, agar log tidak bisa dijadikan tempat menyimpan data besar
  const detail: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(body.detail ?? {}).slice(0, 8)) {
    if (typeof v === "number" || typeof v === "boolean") detail[k.slice(0, 32)] = v;
    else if (typeof v === "string") detail[k.slice(0, 32)] = v.slice(0, 80);
  }
  await logActivity(admin, { id: user.id, email: user.email ?? "" }, action, null, Object.keys(detail).length ? detail : undefined);
  return new Response(null, { status: 204 });
}
