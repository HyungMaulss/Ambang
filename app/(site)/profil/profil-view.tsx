"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SkeletonStats, SkeletonText } from "@/components/skeleton";
import { ProgressBar, ProgressRing } from "@/components/materi-ui";
import { Icon, Spinner } from "@/components/ui";
import type { ModulRingkas } from "@/lib/materi/aturan";
import { useProgress } from "@/lib/progress";
import { stats } from "@/lib/progress-core";
import { supabase, useRole, useUser } from "@/lib/supabase";

type Msg = { ok: boolean; text: string } | null;

const ROLE_NAME: Record<string, string> = { superadmin: "Superadmin", admin: "Admin", user: "Pengguna" };

export function ProfilView({ modules }: { modules: ModulRingkas[] }) {
  const user = useUser();
  const role = useRole(user);
  const progress = useProgress();
  const [name, setName] = useState("");
  const [savingName, setSavingName] = useState(false);
  const [nameMsg, setNameMsg] = useState<Msg>(null);
  const [pw, setPw] = useState({ next: "", again: "" });
  const [savingPw, setSavingPw] = useState(false);
  const [pwMsg, setPwMsg] = useState<Msg>(null);

  const [savedName, setSavedName] = useState("");
  useEffect(() => {
    if (!user || !supabase) return;
    // nama utama ada di tabel profiles (diisi admin/skrip); metadata akun hanya cadangan
    const meta = (user.user_metadata?.full_name as string | undefined) ?? "";
    setName(meta);
    setSavedName(meta);
    supabase
      .from("profiles")
      .select("name")
      .eq("id", user.id)
      .single()
      .then(({ data }) => {
        if (data?.name) (setName(data.name), setSavedName(data.name));
      });
  }, [user]);

  if (!supabase)
    return <Gate title="Profil butuh akun." body="Mode demo tidak punya akun. Hubungkan Supabase untuk mengaktifkan login dan profil." />;
  if (user === undefined)
    return (
      <div className="mx-auto flex w-full max-w-[720px] flex-col gap-6 px-5 py-10">
        <SkeletonText lines={2} label="Memuat profil" />
        <SkeletonStats />
        <SkeletonText lines={4} />
      </div>
    );
  if (!user)
    return (
      <Gate title="Masuk dulu untuk melihat profil." body="Profil berisi data akun, kata sandi, dan ringkasan belajarmu.">
        <Link href="/masuk" className="btn btn-primary self-start">
          Masuk <Icon.Arrow />
        </Link>
      </Gate>
    );

  const all = stats(modules.flatMap((m) => m.subs.map((s) => s.id)), progress);
  const certs = modules.filter((m) => stats(m.subs.map((s) => s.id), progress).complete);
  const display = savedName || user.email || "?";

  const saveName = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = name.trim();
    if (!clean) return setNameMsg({ ok: false, text: "Nama tidak boleh kosong." });
    setSavingName(true);
    setNameMsg(null);
    // nama di profil (dibaca admin & sertifikat) dan di metadata akun (dibaca header)
    const [p, a] = await Promise.all([
      supabase!.from("profiles").update({ name: clean }).eq("id", user.id),
      supabase!.auth.updateUser({ data: { full_name: clean } }),
    ]);
    setSavingName(false);
    const err = p.error ?? a.error;
    if (!err) setSavedName(clean);
    setNameMsg(err ? { ok: false, text: err.message } : { ok: true, text: "Nama tersimpan." });
  };

  const savePw = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pw.next.length < 8) return setPwMsg({ ok: false, text: "Kata sandi minimal 8 karakter." });
    if (pw.next !== pw.again) return setPwMsg({ ok: false, text: "Konfirmasi kata sandi tidak sama." });
    setSavingPw(true);
    setPwMsg(null);
    const { error } = await supabase!.auth.updateUser({ password: pw.next });
    setSavingPw(false);
    if (error) return setPwMsg({ ok: false, text: /same|different/i.test(error.message) ? "Kata sandi baru harus berbeda dari yang lama." : error.message });
    setPw({ next: "", again: "" });
    setPwMsg({ ok: true, text: "Kata sandi diganti. Pakai kata sandi baru saat masuk berikutnya." });
  };

  return (
    <div className="mx-auto flex max-w-[1040px] flex-col gap-8 px-5 pt-6 pb-20 md:px-10 md:pt-10">
      <section className="inverse anim-fade-up flex flex-col gap-5 rounded-3xl p-6 sm:flex-row sm:items-center md:p-8">
        <span className="flex size-20 shrink-0 items-center justify-center rounded-full bg-accent font-display text-[34px] text-on-accent">
          {display.trim().charAt(0).toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="truncate font-display text-[30px] leading-tight tracking-[-0.03em] md:text-[36px]">{display}</h1>
          <p className="truncate text-[15px] text-muted">{user.email}</p>
          <p className="mt-2 flex flex-wrap gap-2 text-[13px]">
            <span className="rounded-full bg-surface px-3 py-1">{ROLE_NAME[role ?? "user"] ?? role}</span>
            <span className="rounded-full bg-surface px-3 py-1">Bergabung {new Date(user.created_at).toLocaleDateString("id-ID", { month: "long", year: "numeric" })}</span>
          </p>
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-[1fr_340px]">
        <div className="flex flex-col gap-6">
          <form onSubmit={saveName} className="flex flex-col gap-4 rounded-3xl border border-line bg-surface p-6">
            <h2 className="font-display text-[20px]">Data akun</h2>
            <label className="flex flex-col gap-1.5 text-[14px] font-medium">
              Nama lengkap
              <input className="field font-normal" maxLength={80} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
              <span className="text-[12px] font-normal text-muted">Dipakai di sertifikat dan dilihat admin.</span>
            </label>
            <label className="flex flex-col gap-1.5 text-[14px] font-medium">
              Email
              <input className="field font-normal opacity-70" value={user.email ?? ""} disabled />
              <span className="text-[12px] font-normal text-muted">Untuk mengganti email, hubungi superadmin.</span>
            </label>
            <button className="btn btn-primary self-start" disabled={savingName}>
              {savingName && <Spinner />} Simpan nama
            </button>
            <Notice msg={nameMsg} />
          </form>

          <form onSubmit={savePw} className="flex flex-col gap-4 rounded-3xl border border-line bg-surface p-6">
            <h2 className="font-display text-[20px]">Ganti kata sandi</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-[14px] font-medium">
                Kata sandi baru
                <input className="field font-normal" type="password" minLength={8} required value={pw.next} onChange={(e) => setPw((v) => ({ ...v, next: e.target.value }))} autoComplete="new-password" />
              </label>
              <label className="flex flex-col gap-1.5 text-[14px] font-medium">
                Ulangi kata sandi
                <input className="field font-normal" type="password" minLength={8} required value={pw.again} onChange={(e) => setPw((v) => ({ ...v, again: e.target.value }))} autoComplete="new-password" />
              </label>
            </div>
            <button className="btn btn-secondary self-start" disabled={savingPw}>
              {savingPw && <Spinner />} Ganti kata sandi
            </button>
            <Notice msg={pwMsg} />
          </form>
        </div>

        <aside className="flex flex-col gap-4 rounded-3xl border border-line bg-surface p-6 md:self-start">
          <h2 className="font-display text-[20px]">Ringkasan belajar</h2>
          <div className="flex items-center gap-4">
            <ProgressRing pct={all.pct} size={68} />
            <p className="text-[14px] text-muted">
              {all.done} dari {all.total} sub-materi selesai, {all.going} sedang berjalan.
            </p>
          </div>
          <ProgressBar done={all.done} going={all.going} total={all.total} />
          <p className="text-[14px]">
            Sertifikat terbuka: <strong>{certs.length ? certs.map((m) => m.id).join(", ") : "belum ada"}</strong>
          </p>
          <div className="flex flex-col gap-2">
            <Link href="/latihan" className="btn btn-secondary justify-between">
              Lanjut belajar <Icon.Arrow />
            </Link>
            <Link href="/statistik" className="btn btn-secondary justify-between">
              Lihat statistik <Icon.Arrow />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Notice({ msg }: { msg: Msg }) {
  if (!msg) return null;
  return (
    <p role="status" className={`anim-fade-up rounded-xl border-l-4 bg-bg px-3 py-2 text-[14px] ${msg.ok ? "border-ok" : "border-danger text-danger"}`}>
      {msg.text}
    </p>
  );
}

function Gate({ title, body, children }: { title: string; body: string; children?: React.ReactNode }) {
  return (
    <div className="mx-auto flex max-w-[560px] flex-col gap-4 px-5 py-20">
      <h1 className="font-display text-[34px] leading-[1.1] tracking-[-0.03em]">{title}</h1>
      <p className="text-[16px] text-muted">{body}</p>
      {children}
    </div>
  );
}
