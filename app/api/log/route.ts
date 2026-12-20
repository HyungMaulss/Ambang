import { jejakDari, logActivity, serviceClient, userFromRequest } from "@/lib/admin-server";

// Peristiwa yang boleh dicatat dari browser. Selain ini ditolak, dan pelakunya selalu akun pemilik token (bukan isian klien).
const ALLOWED = new Set(["auth.masuk", "auth.keluar", "latihan.selesai", "tryout.selesai", "excel.dinilai", "materi.selesai", "sertifikat.terbit"]);
// Membuka menu dicatat juga untuk tamu, supaya terlihat siapa saja yang mampir. Tamu dikenali lewat IP dan lokasinya.
const TAMU_BOLEH = new Set(["menu.buka"]);
// shortcut: belum ada pembatasan laju untuk tamu, jadi menu.buka bisa dibanjiri dari luar. Pasang rate limit bila lognya mulai dipakai orang lain.
const PATH = /^\/[a-z0-9\-/[\]]{0,80}$/i;

export async function POST(req: Request) {
  const admin = serviceClient();
  if (!admin) return new Response(null, { status: 204 }); // mode demo: tidak ada log
  const body = await req.json().catch(() => ({}));
  const action = String(body.action ?? "");
  const tamuBoleh = TAMU_BOLEH.has(action);
  if (!ALLOWED.has(action) && !tamuBoleh) return Response.json({ error: "Aksi tidak dikenal." }, { status: 400 });

  const user = await userFromRequest(admin, req);
  if (!user && !tamuBoleh) return Response.json({ error: "Masuk dulu." }, { status: 401 });

  // detail hanya angka/boolean/teks pendek, maks. 8 kunci, agar log tidak bisa dijadikan tempat menyimpan data besar
  const detail: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(body.detail ?? {}).slice(0, 8)) {
    if (typeof v === "number" || typeof v === "boolean") detail[k.slice(0, 32)] = v;
    else if (typeof v === "string") detail[k.slice(0, 32)] = v.slice(0, 80);
  }
  // alamat halaman dipakai sebagai sasaran log supaya bisa dicari dan dikelompokkan
  const target = action === "menu.buka" ? (PATH.test(String(detail.path ?? "")) ? String(detail.path) : null) : null;
  if (action === "menu.buka" && !target) return Response.json({ error: "Alamat halaman tidak valid." }, { status: 400 });
  delete detail.path;

  await logActivity(
    admin,
    { id: user?.id ?? null, email: user?.email ?? null },
    action,
    target,
    Object.keys(detail).length ? detail : undefined,
    jejakDari(req),
  );
  return new Response(null, { status: 204 });
}
