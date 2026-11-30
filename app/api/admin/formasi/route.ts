import { dbError, requireSuperadmin, text } from "@/lib/admin-server";

const MAX_BATCH = 1000;

/** Ringkasan data per tahun untuk halaman admin. */
export async function GET(req: Request) {
  const g = await requireSuperadmin(req);
  if ("error" in g) return g.error;
  const { data, error } = await g.admin.from("formasi").select("tahun, kebutuhan").limit(100000);
  if (error) return tableError(error);
  const per = new Map<number, { rows: number; kebutuhan: number }>();
  for (const r of data ?? []) {
    const v = per.get(r.tahun) ?? { rows: 0, kebutuhan: 0 };
    per.set(r.tahun, { rows: v.rows + 1, kebutuhan: v.kebutuhan + (r.kebutuhan ?? 0) });
  }
  return Response.json({ years: [...per.entries()].sort((a, b) => b[0] - a[0]).map(([tahun, v]) => ({ tahun, ...v })) });
}

/** Impor satu batch baris formasi. replace=true pada batch pertama menghapus data tahun itu lebih dulu. */
export async function POST(req: Request) {
  const g = await requireSuperadmin(req);
  if ("error" in g) return g.error;
  const body = await req.json().catch(() => ({}));
  const rows: unknown[] = Array.isArray(body.rows) ? body.rows : [];
  const tahun = Number(body.tahun);
  if (!Number.isInteger(tahun) || tahun < 2000 || tahun > 2100) return Response.json({ error: "Tahun tidak valid." }, { status: 400 });
  if (!rows.length || rows.length > MAX_BATCH) return Response.json({ error: `Kirim 1–${MAX_BATCH} baris per batch.` }, { status: 400 });

  // validasi ulang di server: klien tidak dipercaya
  const clean = rows.map((r) => {
    const o = (r ?? {}) as Record<string, unknown>;
    return {
      tahun,
      instansi: text(o.instansi, 200),
      jabatan: text(o.jabatan, 200),
      lokasi: text(o.lokasi, 300),
      pendidikan: text(o.pendidikan, 20000), // ada jabatan dengan ratusan prodi (mis. Arsiparis)
      jenjang: text(o.jenjang, 20),
      jenis_formasi: text(o.jenis_formasi, 80) || "Umum",
      kebutuhan: Math.max(0, Math.min(100000, Math.round(Number(o.kebutuhan) || 0))),
      jml_prodi: Math.max(0, Math.min(1000, Math.round(Number(o.jml_prodi) || 0))),
      pusat_daerah: text(o.pusat_daerah, 20),
      syarat: text(o.syarat, 600),
      tes_tambahan: text(o.tes_tambahan, 300),
      gaji_min: rupiah(o.gaji_min),
      gaji_max: rupiah(o.gaji_max),
    };
  });
  if (clean.some((r) => !r.instansi || !r.jabatan || !r.pendidikan)) return Response.json({ error: "Ada baris tanpa instansi, jabatan, atau pendidikan." }, { status: 400 });

  if (body.replace === true) {
    const del = await g.admin.from("formasi").delete().eq("tahun", tahun);
    if (del.error) return tableError(del.error);
  }
  const { error } = await g.admin.from("formasi").insert(clean);
  if (error) return tableError(error);
  if (body.last === true) await g.log("formasi.impor", String(tahun), { baris: Number(body.total) || clean.length, ganti: body.replace === true || body.replaced === true });
  return Response.json({ inserted: clean.length });
}

/** Hapus seluruh data satu tahun. */
export async function DELETE(req: Request) {
  const g = await requireSuperadmin(req);
  if ("error" in g) return g.error;
  const tahun = Number(new URL(req.url).searchParams.get("tahun"));
  if (!Number.isInteger(tahun)) return Response.json({ error: "Tahun tidak valid." }, { status: 400 });
  const { error } = await g.admin.from("formasi").delete().eq("tahun", tahun);
  if (error) return tableError(error);
  await g.log("formasi.hapus", String(tahun));
  return Response.json({ ok: true });
}

const rupiah = (v: unknown) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) && n > 0 && n < 1e9 ? n : null;
};

function tableError(error: { code?: string; message: string }) {
  if (error.code === "42P01" || error.code === "PGRST205")
    return Response.json({ error: "Tabel formasi belum ada. Jalankan supabase/formasi.sql di SQL Editor Supabase." }, { status: 503 });
  if (error.code === "PGRST204" || /gaji_m(in|ax)/.test(error.message))
    return Response.json({ error: "Kolom gaji belum ada. Jalankan ulang supabase/formasi.sql di SQL Editor Supabase." }, { status: 503 });
  return dbError(error);
}
