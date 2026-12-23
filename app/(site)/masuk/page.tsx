"use client";

import { useRouter } from "next/navigation";
import { jelmakan } from "@/components/morph";
import { useEffect, useState } from "react";
import { Icon, Logo, LogoMark, Spinner } from "@/components/ui";
import { supabase, useUser } from "@/lib/supabase";

const SAVED = ["Riwayat tryout dan skor per tes", "Ringkasan latihan di halaman Statistik", "Pembahasan AI dengan kuota harian"];

/* Panel kiri (desktop): identitas Ambang dan apa yang tersimpan setelah masuk */
function BrandPanel() {
  return (
    <aside className="inverse relative hidden min-h-[600px] flex-col justify-between overflow-hidden rounded-l-3xl p-10 lg:flex xl:p-12">
      <Logo tagline />
      <div className="relative z-10 flex flex-col gap-6">
        <p className="font-display text-[40px] leading-[1.05] tracking-[-0.03em] xl:text-[46px]">
          Lanjutkan dari
          <br />
          ambang terakhirmu.
        </p>
        <ul className="flex flex-col gap-3 text-[15px] text-muted">
          {SAVED.map((s) => (
            <li key={s} className="flex items-center gap-3">
              <span className="size-2 shrink-0 bg-accent" aria-hidden />
              {s}
            </li>
          ))}
        </ul>
      </div>
      <LogoMark size={150} className="pointer-events-none absolute -right-3 -bottom-1 opacity-[0.07]" />
    </aside>
  );
}

export default function MasukPage() {
  const user = useUser();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [mode, setMode] = useState<"sandi" | "tautan">("sandi");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (user) jelmakan(() => router.replace("/latihan"));
  }, [user, router]);

  if (!supabase)
    return (
      <div className="mx-auto max-w-[520px] px-5 py-20">
        <h1 className="font-display text-[36px] tracking-[-0.03em]">Login belum aktif</h1>
        <p className="mt-3 text-muted">
          Aplikasi berjalan dalam mode demo. Isi <code>NEXT_PUBLIC_SUPABASE_URL</code> dan <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> di <code>.env.local</code> untuk
          mengaktifkan login.
        </p>
      </div>
    );

  const redirectTo = typeof window !== "undefined" ? `${location.origin}/latihan` : undefined;
  const fail = (m: string) => (setState("error"), setMsg(m));

  return (
    <div className="mx-auto grid max-w-[1120px] px-5 py-8 md:px-10 md:py-14 lg:grid-cols-2">
      <BrandPanel />

      <section data-jelma="panel" className="anim-fade-up flex flex-col gap-7 rounded-3xl border border-line bg-surface p-6 sm:p-8 lg:rounded-l-none lg:border-l-0 lg:p-12">
        <div>
          <p className="eyebrow">Akun</p>
          <h1 className="mt-3 font-display text-[34px] leading-[1.05] tracking-[-0.03em] md:text-[40px]">Masuk ke Ambang</h1>
          <p className="mt-3 text-[15px] text-muted lg:hidden">Riwayat latihan, tryout, dan kuota pembahasan AI tersimpan per akun.</p>
        </div>

        {state === "sent" ? (
          <div className="anim-pop flex gap-3 rounded-2xl border border-line bg-bg p-5" role="status">
            <span className="mt-0.5 text-accent-ink">
              <Icon.Check />
            </span>
            <div>
              <p className="font-medium">Cek emailmu.</p>
              <p className="mt-1 text-[14px] text-muted">
                Tautan masuk sudah dikirim ke <span className="font-medium text-fg">{email}</span>. Buka dari perangkat ini.
              </p>
              <button type="button" className="link mt-3 text-[14px] font-medium" onClick={() => setState("idle")}>
                Ganti email
              </button>
            </div>
          </div>
        ) : (
          <>
            <form
              className="flex flex-col gap-3"
              onSubmit={async (e) => {
                e.preventDefault();
                setState("sending");
                const { error } =
                  mode === "sandi"
                    ? await supabase!.auth.signInWithPassword({ email, password })
                    : await supabase!.auth.signInWithOtp({ email, options: { emailRedirectTo: redirectTo } });
                if (error) fail(/invalid login/i.test(error.message) ? "Email atau kata sandi salah." : error.message);
                else setState(mode === "sandi" ? "idle" : "sent");
              }}
            >
              <div className="mb-2 flex rounded-xl border border-line bg-bg p-1" role="tablist" aria-label="Cara masuk">
                {(["sandi", "tautan"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    role="tab"
                    aria-selected={mode === m}
                    onClick={() => (setMode(m), setState("idle"))}
                    className={`flex-1 rounded-lg px-3 py-2.5 text-[14px] font-medium transition-colors ${mode === m ? "bg-fg text-bg" : "text-muted hover:text-fg"}`}
                  >
                    {m === "sandi" ? "Kata sandi" : "Tautan email"}
                  </button>
                ))}
              </div>

              <label htmlFor="email" className="text-[14px] font-medium">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                className="field bg-bg py-3"
                placeholder="nama@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              {mode === "sandi" ? (
                <>
                  <label htmlFor="password" className="mt-1 text-[14px] font-medium">
                    Kata sandi
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPw ? "text" : "password"}
                      required
                      minLength={8}
                      autoComplete="current-password"
                      className="field bg-bg py-3 pr-28"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPw((v) => !v)}
                      aria-pressed={showPw}
                      className="absolute inset-y-0 right-0 px-4 text-[13px] font-medium text-muted transition-colors hover:text-fg"
                    >
                      {showPw ? "Sembunyikan" : "Tampilkan"}
                    </button>
                  </div>
                  <p className="text-[13px] text-muted">Akun dibuat oleh superadmin. Lupa kata sandi? Hubungi superadmin.</p>
                </>
              ) : (
                <p className="text-[13px] text-muted">Kami kirim tautan sekali pakai ke emailmu.</p>
              )}

              <button className="btn btn-primary mt-2 justify-between py-[15px]" disabled={state === "sending"}>
                <span className="flex items-center gap-2">
                  {state === "sending" && <Spinner />}
                  {mode === "sandi" ? "Masuk" : "Kirim tautan masuk"}
                </span>
                <Icon.Arrow />
              </button>
            </form>
          </>
        )}

        {state === "error" && (
          <p role="alert" className="anim-shake border-l-2 border-danger pl-3 text-[14px] text-danger">
            {msg}
          </p>
        )}
      </section>
    </div>
  );
}
