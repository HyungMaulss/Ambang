"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { logEvent, supabase, useAccess, useUser } from "@/lib/supabase";
import { usePasang } from "./pasang";
import { Icon, Logo, Spinner, Tip } from "./ui";

export function ThemeToggle({ size = 48 }: { size?: number }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";
  const label = dark ? "Ganti ke tema terang" : "Ganti ke tema gelap";
  return (
    <Tip label={label} side="bottom">
      <button
        type="button"
        aria-label={label}
        onClick={() => setTheme(dark ? "light" : "dark")}
        className="icon-btn group"
        style={{ width: size, height: size }}
      >
        <span className="transition-transform duration-500 group-hover:rotate-[-25deg]">
          {dark ? <Icon.Sun /> : <Icon.Moon />}
        </span>
      </button>
    </Tip>
  );
}

const signOut = async () => (
  await logEvent("auth.keluar"),
  supabase!.auth.signOut()
);

/** Tombol akun. Desktop: avatar dengan menu Profil dan Keluar. inline: versi daftar untuk menu ponsel. */
function AuthButton({ inline = false }: { inline?: boolean }) {
  const user = useUser();
  const pasang = usePasang();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [keluar, setKeluar] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  // keluar memanggil jaringan lebih dulu (catat jejak, cabut sesi): tanpa penanda, tombolnya terasa mati
  const onKeluar = async () => {
    setKeluar(true);
    try {
      await signOut();
    } finally {
      setKeluar(false);
    }
  };
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) =>
      !box.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("pointerdown", away);
    addEventListener("keydown", esc);
    return () => (
      removeEventListener("pointerdown", away),
      removeEventListener("keydown", esc)
    );
  }, [open]);

  if (!supabase) return null; // mode demo: tidak ada login
  if (user === undefined) return <span className="size-11" />;
  if (!user)
    return (
      <Link
        href="/masuk"
        className={`btn btn-primary ${inline ? "w-full" : ""}`}
      >
        Masuk
      </Link>
    );
  const name: string = user.user_metadata?.full_name || user.email || "?";
  const initial = name.trim().charAt(0).toUpperCase();

  if (inline)
    return (
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3 rounded-2xl bg-surface p-3">
          <span className="flex size-10 items-center justify-center rounded-full bg-accent font-display text-[16px] text-on-accent">
            {initial}
          </span>
          <span className="min-w-0">
            <span className="block truncate font-medium">{name}</span>
            <span className="block truncate text-[13px] text-muted">
              {user.email}
            </span>
          </span>
        </div>
        <Link href="/profil" className="btn btn-secondary justify-between">
          Profil <Icon.Arrow />
        </Link>
        <button
          type="button"
          className="btn btn-secondary text-danger"
          onClick={onKeluar}
          disabled={keluar}
        >
          {keluar && <Spinner />} {keluar ? "Keluar..." : "Keluar"}
        </button>
      </div>
    );

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Akun ${name}`}
        onClick={() => setOpen((v) => !v)}
        className="flex size-11 items-center justify-center rounded-full bg-accent font-display text-[17px] text-on-accent ring-offset-2 ring-offset-bg transition-shadow hover:ring-2 hover:ring-accent/60 aria-expanded:ring-2 aria-expanded:ring-accent"
      >
        {initial}
      </button>
      {open && (
        <div
          role="menu"
          className="anim-fade-in absolute top-[calc(100%+10px)] right-0 z-50 w-64 overflow-hidden rounded-2xl border border-line bg-surface p-1.5 shadow-[0_20px_50px_-24px_rgb(6_14_28/0.55)]"
        >
          <div className="px-3 py-2.5">
            <p className="truncate font-medium">{name}</p>
            <p className="truncate text-[13px] text-muted">{user.email}</p>
          </div>
          <div className="my-1 h-px bg-line" />
          <Link
            role="menuitem"
            href="/profil"
            className="flex items-center justify-between rounded-xl px-3 py-2.5 text-[15px] transition-colors hover:bg-bg"
          >
            Profil <Icon.Arrow />
          </Link>
          {pasang && (
            <button
              role="menuitem"
              type="button"
              onClick={() => (setOpen(false), pasang())}
              className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-[15px] transition-colors hover:bg-bg"
            >
              Pasang aplikasi <Icon.Unduh />
            </button>
          )}
          <button
            role="menuitem"
            type="button"
            onClick={onKeluar}
            disabled={keluar}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-[15px] text-danger transition-colors hover:bg-bg disabled:opacity-60"
          >
            {keluar && <Spinner />} {keluar ? "Keluar..." : "Keluar"}
          </button>
        </div>
      )}
    </div>
  );
}

const isActive = (path: string, href: string) =>
  href === "/" ? path === "/" : path.startsWith(href);

export function Header() {
  const path = usePathname();
  const pasang = usePasang();
  const menu = useRef<HTMLDialogElement>(null);
  useEffect(() => menu.current?.close(), [path]);
  // Menu dari master menu sesuai role; Admin selalu khusus superadmin dan tidak bisa diatur dari master menu
  const { role, allowed } = useAccess();
  const all = [
    ...allowed.map((m) => ({ href: m.path, label: m.label })),
    ...(role === "superadmin" ? [{ href: "/admin", label: "Admin" }] : []),
  ];
  const links = all.filter((n) => n.href !== "/unggah"); // desktop: Unggah tetap hanya di menu mobile seperti sebelumnya

  return (
    <header className="vt-header sticky top-0 z-30 px-3 py-3 md:px-6 md:py-4">
      <div className="mx-auto flex w-full max-w-[1288px] items-center justify-between gap-3 rounded-2xl bg-surface px-4 py-2 shadow-[0_10px_30px_-20px_rgb(6_14_28/0.6)] md:px-5 [&_.icon-btn]:border-transparent">
        <Link href="/" aria-label="Ambang, ke beranda">
          <Logo />
        </Link>

        <nav
          aria-label="Utama"
          className="hidden gap-1 lg:flex"
        >
          {links.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={isActive(path, n.href) ? "page" : undefined}
              className={`rounded-lg px-4 py-[11px] text-[15px] font-medium transition-colors duration-200 ${
                isActive(path, n.href)
                  ? "vt-aktif bg-fg text-bg"
                  : "text-muted hover:bg-bg hover:text-fg"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-2.5">
          <div className="hidden lg:contents">
            <ThemeToggle />
            <AuthButton />
          </div>
          <div className="flex gap-2 lg:hidden">
            <ThemeToggle size={44} />
            <button
              type="button"
              aria-label="Buka menu"
              className="icon-btn"
              onClick={() => menu.current?.showModal()}
            >
              <Icon.Menu />
            </button>
          </div>
        </div>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        className="m-0 ml-auto h-dvh max-h-none w-[min(320px,85vw)] border-l border-line bg-bg p-5 text-fg"
        onClick={(e) => e.target === menu.current && menu.current?.close()}
      >
        <div className="flex items-center justify-between">
          <Logo />
          <button
            type="button"
            aria-label="Tutup menu"
            className="icon-btn"
            onClick={() => menu.current?.close()}
          >
            <Icon.Close />
          </button>
        </div>
        <nav aria-label="Utama (mobile)" className="mt-8 flex flex-col">
          {all.map((n, i) => (
            <Link
              key={n.href}
              href={n.href}
              style={{ animationDelay: `${i * 40}ms` }}
              className={`anim-fade-up flex items-center justify-between border-b border-line py-4 font-display text-[22px] transition-colors hover:text-accent-ink ${
                isActive(path, n.href) ? "text-fg" : "text-muted"
              }`}
            >
              {n.label}
              <Icon.ArrowLg />
            </Link>
          ))}
        </nav>
        {pasang && (
          <button
            type="button"
            onClick={() => (menu.current?.close(), pasang())}
            className="btn btn-secondary mt-8 w-full justify-between"
          >
            Pasang aplikasi <Icon.Unduh />
          </button>
        )}
        <div className="mt-8">
          <AuthButton inline />
        </div>
      </dialog>
    </header>
  );
}
