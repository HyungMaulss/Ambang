import { requireSuperadmin, serviceClient, SLUG } from "@/lib/admin-server";

const PAGE = 25;

type Breakdown = { total: number; passed: boolean } | null;

/** Daftar akun + ringkasan skor. */
export async function GET(req: Request) {
  // Data diambil barengan dengan pemeriksaan hak akses, bukan sesudahnya: keduanya jalan serentak, bukan antre.
  const db = serviceClient();
  const data = db
    ? Promise.all([db.auth.admin.listUsers({ perPage: 1000 }), db.from("profiles").select("id, name, role")])
    : null;
  data?.catch(() => {}); // bila gerbang menolak duluan, kegagalannya tidak boleh jadi unhandled rejection

  const g = await requireSuperadmin(req);
  if ("error" in g) return g.error;
  const [{ data: list, error }, { data: profiles }] = await data!;
  if (error) return Response.json({ error: error.message }, { status: 500 });

  // Urut dari yang terakhir masuk, lalu dipotong per halaman. Dipilih karena last_sign_in_at sudah ada di
  // daftar akun, sehingga urutannya benar lintas halaman tanpa perlu membaca tabel attempts lebih dulu.
  const semua = [...list.users].sort((a, b) => (b.last_sign_in_at ?? b.created_at).localeCompare(a.last_sign_in_at ?? a.created_at));
  const from = Math.max(0, Number(new URL(req.url).searchParams.get("from")) || 0);
  const halaman = semua.slice(from, from + PAGE);

  // attempts hanya untuk akun di halaman ini; sebelumnya seluruh riwayat tryout ikut terbawa tiap kali halaman dibuka
  const { data: attempts } = halaman.length
    ? await g.admin
        .from("attempts")
        .select("user_id, mode, finished_at, score_breakdown")
        .in("user_id", halaman.map((u) => u.id))
        .not("finished_at", "is", null)
        .order("finished_at", { ascending: false })
    : { data: [] };

  const prof = new Map((profiles ?? []).map((p) => [p.id, p]));
  const users = halaman.map((u) => {
    const mine = (attempts ?? []).filter((a) => a.user_id === u.id);
    const tryouts = mine.filter((a) => a.mode === "tryout").map((a) => a.score_breakdown as Breakdown).filter(Boolean) as NonNullable<Breakdown>[];
    return {
      id: u.id,
      email: u.email ?? "",
      name: prof.get(u.id)?.name ?? "",
      role: prof.get(u.id)?.role ?? "user",
      active: !(u.banned_until && new Date(u.banned_until) > new Date()),
      createdAt: u.created_at,
      lastSignIn: u.last_sign_in_at ?? null,
      practiceCount: mine.filter((a) => a.mode === "practice").length,
      tryoutCount: tryouts.length,
      lastTotal: tryouts[0]?.total ?? null,
      lastPassed: tryouts[0]?.passed ?? null,
      bestTotal: tryouts.length ? Math.max(...tryouts.map((t) => t.total)) : null,
      lastActivity: mine[0]?.finished_at ?? null,
    };
  });
  return Response.json({ users, total: semua.length, more: from + PAGE < semua.length });
}

/** Buat akun pengguna baru (email + kata sandi, langsung aktif). */
export async function POST(req: Request) {
  const g = await requireSuperadmin(req);
  if ("error" in g) return g.error;
  const body = await req.json().catch(() => ({}));
  const email = String(body.email ?? "").trim().toLowerCase();
  const name = String(body.name ?? "").trim();
  const password = String(body.password ?? "");
  const role = String(body.role ?? "user");
  if (!SLUG.test(role)) return Response.json({ error: "Role tidak valid." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return Response.json({ error: "Email tidak valid." }, { status: 400 });
  if (!name || name.length > 80) return Response.json({ error: "Nama wajib diisi (maks. 80 karakter)." }, { status: 400 });
  if (password.length < 8 || password.length > 72) return Response.json({ error: "Kata sandi 8–72 karakter." }, { status: 400 });

  const { data, error } = await g.admin.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { full_name: name } });
  if (error) {
    const dup = /already|registered|exists/i.test(error.message);
    return Response.json({ error: dup ? "Email ini sudah terdaftar." : error.message }, { status: dup ? 409 : 500 });
  }
  // trigger handle_new_user membuat profil; pastikan nama dan peran tetap benar
  const { error: pe } = await g.admin.from("profiles").upsert({ id: data.user.id, name, role });
  if (pe) {
    // role tidak ada di master role: batalkan agar tidak tersisa akun setengah jadi
    await g.admin.auth.admin.deleteUser(data.user.id);
    return Response.json({ error: pe.code === "23503" || pe.code === "23514" ? "Role tidak ditemukan di master role." : pe.message }, { status: 400 });
  }
  await g.log("akun.buat", email, { name, role });
  return Response.json({ id: data.user.id, email }, { status: 201 });
}
