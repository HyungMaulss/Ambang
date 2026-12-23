"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect } from "react";

/**
 * Perpindahan halaman seperti Morph di PowerPoint, memakai View Transitions bawaan peramban.
 *
 * Benda yang ada di kedua halaman diberi nama yang sama, lalu meluncur dan berubah ukuran ke tempat barunya:
 *  - judul : <h1>, atau judul baris yang ditekan (`data-morph` di dalam tautan)
 *  - aksi  : tombol aksen pertama
 *  - lainnya memakai atribut `data-jelma` (ambi, balon, batang-1..3, garis, lembar, panel)
 * Yang tidak punya pasangan memudar. Peramban tanpa fitur ini, dan pengguna yang mengurangi gerak, berpindah
 * halaman seperti biasa.
 */
const LAMA = 680;
const LAJU = "cubic-bezier(0.5, 0, 0.1, 1)";

/** Diselesaikan saat halaman tujuan sudah terpasang. */
let tiba: (() => void) | null = null;
let ke = 0;
/** Alamat halaman yang sedang tampil. Saat tombol kembali ditekan, location sudah lebih dulu berubah. */
let kini = "";

type Benda = Map<string, HTMLElement>;

const diLayar = (el: Element) => {
  const r = el.getBoundingClientRect();
  return r.width > 4 && r.height > 4 && r.bottom > 8 && r.top < innerHeight - 8;
};
const tampak = (el: HTMLElement) => {
  // mengukur isi bagian yang dilewati peramban memaksanya ikut dihitung, jadi wadahnya diperiksa lebih dulu
  const wadah = el.closest(".nanti");
  return (!wadah || diLayar(wadah)) && diLayar(el) && el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
};

/** Benda yang sedang terlihat di layar. `baris` = tautan yang menjadi asal atau tujuan judul. */
function kumpulkan(baris?: HTMLElement | null): Benda {
  const b: Benda = new Map();
  const ambil = (nama: string, el?: HTMLElement | null) => void (el && !b.has(nama) && tampak(el) && b.set(nama, el));
  const judul = baris?.querySelector<HTMLElement>("[data-morph]");
  if (judul && tampak(judul)) {
    b.set("judul", judul);
    ambil("panel", baris);
  }
  document.querySelectorAll<HTMLElement>("h1").forEach((x) => ambil("judul", x));
  document.querySelectorAll<HTMLElement>(".btn-accent").forEach((x) => ambil("aksi", x));
  document.querySelectorAll<HTMLElement>("[data-jelma]").forEach((x) => ambil(x.dataset.jelma!, x));
  return b;
}

const namai = (b: Benda) => b.forEach((el, nama) => (el.style.viewTransitionName = nama));
const lepasNama = (b: Benda) => b.forEach((el) => (el.style.viewTransitionName = ""));
const ukuranHuruf = (el?: HTMLElement) => (el ? parseFloat(getComputedStyle(el).fontSize) : 0);
/** Panggung 3D beranda menggambar semuanya di satu kanvas; peristiwa ini memintanya memecah gambar per benda. */
const kabari = (nama: "pecah" | "satukan") => dispatchEvent(new Event(`ambang:${nama}`));

/** Animasi masuk di halaman baru diselesaikan lebih dulu: yang masih transparan tidak terhitung tampak, dan benda
    yang meluncur harus mendarat di tempat akhirnya. */
function tenangkan() {
  const semua = [...document.querySelectorAll("h1, .btn-accent, .logo-mark, [data-jelma]")];
  for (const a of document.getAnimations()) {
    const t = (a.effect as KeyframeEffect | null)?.target;
    // yang terikat gulir (timeline-nya bukan waktu) dibiarkan: menyelesaikannya berarti melompat ke akhir guliran
    if (!(a instanceof CSSAnimation) || a.timeline !== document.timeline || !t || !semua.some((el) => t.contains(el) || (el.matches("h1, .logo-mark") && el.contains(t)))) continue;
    try {
      a.finish();
    } catch {} // animasi tanpa akhir tidak bisa diselesaikan
  }
}

/**
 * Bawaan peramban menganimasikan lebar dan tinggi, yang dihitung ulang di thread utama tiap bingkai dan tersendat
 * saat halaman baru sedang bekerja. Di sini diganti gerakan transform saja, yang dijalankan GPU.
 */
function haluskan(skalaJudul: number) {
  const html = document.documentElement;
  // batalkan semua, baca semua, baru tulis: diselang-seling membuat peramban menghitung gaya berulang kali
  const kelompok = document.getAnimations().flatMap((a) => {
    const efek = a.effect as KeyframeEffect | null;
    const pseudoElement = efek?.pseudoElement;
    if (!(a instanceof CSSAnimation) || !pseudoElement?.startsWith("::view-transition-group(") || pseudoElement.includes("(root)")) return [];
    return [{ a, pseudoElement, awal: efek!.getKeyframes()[0] }];
  });
  kelompok.forEach(({ a }) => a.cancel());
  const ukuran = kelompok.map(({ pseudoElement }) => {
    const { width, height, transform } = getComputedStyle(html, pseudoElement);
    return { w: parseFloat(width), h: parseFloat(height), transform };
  });
  // huruf judul lama tetap sebesar aslinya di awal, walau wadahnya sudah memakai ukuran judul baru
  const lama = html.animate({ scale: [1 / skalaJudul, 1 / skalaJudul] }, { duration: LAMA, fill: "both", pseudoElement: "::view-transition-old(judul)" });
  const gerak = kelompok.map(({ pseudoElement, awal }, i) => {
    const { w, h, transform } = ukuran[i];
    // judul berbeda panjang tiap halaman, jadi hurufnya diskalakan menurut ukuran huruf, bukan kotaknya
    const judul = pseudoElement.includes("(judul)");
    const sx = judul ? skalaJudul : parseFloat(String(awal.width)) / w;
    const sy = judul ? skalaJudul : parseFloat(String(awal.height)) / h;
    return html.animate(
      { transform: [`translate(${((sx - 1) * w) / 2}px, ${((sy - 1) * h) / 2}px) ${awal.transform} scale(${sx}, ${sy})`, transform] },
      { duration: LAMA, easing: LAJU, fill: "both", pseudoElement },
    );
  });
  return [...gerak, lama];
}

const bisa = () => !!document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Posisi gulir disimpan di riwayat tiap halaman. Kalau diserahkan ke peramban, ia menggulir halaman lama lebih dulu,
    tepat sebelum dipotret, dan dibatasi tinggi halaman lama itu. */
const catatGulir = () => history.replaceState({ ...history.state, gulir: Math.round(scrollY) }, "");
function gulirKe(y = 0) {
  // tinggi bagian yang dilewati baru perkiraan; untuk mendarat tepat, semuanya digambar dulu
  if (y) document.querySelectorAll<HTMLElement>(".nanti").forEach((x) => (x.style.contentVisibility = "visible"));
  scrollTo({ top: y, behavior: "instant" });
}

/** Menjalankan `pindah` (router.push dan sejenisnya) sebagai morph. `ditekan` = tautan asalnya, `gulir` = posisi yang dipulihkan. */
export function jelmakan(pindah: () => void, ditekan?: HTMLElement | null, gulir?: number) {
  if (!bisa()) return pindah();
  const html = document.documentElement;
  const nomor = ++ke;
  const asal = kini;
  kabari("pecah");
  const lama = kumpulkan(ditekan);
  namai(lama);
  const hurufLama = ukuranHuruf(lama.get("judul"));
  let baru: Benda = new Map();
  let skala = 1;
  let gerak: Animation[] = [];
  html.dataset.morph = "";
  const t = document.startViewTransition(async () => {
    await new Promise<void>((selesai) => {
      tiba = selesai;
      // layar dibekukan selama menunggu; kalau halaman belum datang, lepaskan dan biarkan ia menyusul
      setTimeout(selesai, 900);
      pindah();
    });
    lepasNama(lama);
    if (gulir !== undefined) gulirKe(gulir);
    tenangkan();
    kabari("pecah");
    // kembali dari isi ke daftarnya: judul pulang ke barisnya sendiri
    baru = kumpulkan(asal.startsWith(`${kini}/`) ? document.querySelector<HTMLElement>(`a[href="${CSS.escape(asal)}"]:has([data-morph])`) : null);
    namai(baru);
    const hurufBaru = ukuranHuruf(baru.get("judul"));
    skala = hurufLama && hurufBaru ? hurufLama / hurufBaru : 1;
  });
  t.ready.then(() => void (gerak = haluskan(skala))).catch(() => {}); // dilewati, misalnya tab disembunyikan: halaman tetap berpindah
  t.finished
    .catch(() => {})
    .finally(() => {
      lepasNama(lama);
      gerak.forEach((a) => a.cancel()); // tanpa ini ia menempel lagi pada benda bernama sama di perpindahan berikutnya
      if (nomor !== ke) return; // sudah disusul perpindahan berikutnya
      lepasNama(baru);
      kabari("satukan");
      delete html.dataset.morph;
    });
}

export function Morph() {
  const router = useRouter();
  const path = usePathname();
  useLayoutEffect(() => {
    kini = path;
    tiba?.();
    tiba = null;
  }, [path]);

  useEffect(() => {
    if (!document.startViewTransition) return;
    const klik = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.<HTMLAnchorElement>("a[href]");
      if (!a || a.target || a.hasAttribute("download") || a.origin !== location.origin || a.pathname === location.pathname || !bisa()) return;
      catatGulir();
      e.preventDefault(); // Link milik Next melihat ini dan tidak ikut berpindah; onClick-nya tetap jalan
      jelmakan(() => router.push(a.pathname + a.search + a.hash), a);
    };
    let diulang = false;
    let jeda: ReturnType<typeof setTimeout>;
    // tombol kembali dan maju: tahan peristiwanya sampai layar lama terpotret, lalu teruskan ke Next
    const mundur = (e: PopStateEvent) => {
      // hasUAVisualTransition: peramban sudah menggerakkan halamannya sendiri (geser untuk kembali)
      if (diulang) return;
      clearTimeout(jeda); // gulir halaman lama jangan tercatat di riwayat halaman tujuan
      const { state } = e;
      const y: number = state?.gulir ?? 0;
      if (location.pathname === kini) return gulirKe(y);
      if ((e as { hasUAVisualTransition?: boolean }).hasUAVisualTransition || !bisa()) return void (tiba = () => gulirKe(y));
      e.stopImmediatePropagation();
      jelmakan(() => {
        diulang = true;
        dispatchEvent(new PopStateEvent("popstate", { state }));
        diulang = false;
      }, null, y);
    };
    const digulir = () => (clearTimeout(jeda), (jeda = setTimeout(catatGulir, 150)));
    // saat dimuat ulang, pemulihan bawaan peramban lebih tepat karena menunggu halamannya cukup tinggi
    const pergi = () => (history.scrollRestoration = "auto");
    const datang = () => (history.scrollRestoration = "manual");
    datang();
    // fase tangkap di window: harus lebih dulu daripada onClick milik Link dan pendengar milik Next
    addEventListener("click", klik, true);
    addEventListener("popstate", mundur, true);
    addEventListener("scroll", digulir, { passive: true });
    addEventListener("pagehide", pergi);
    addEventListener("pageshow", datang);
    return () => {
      clearTimeout(jeda);
      pergi();
      removeEventListener("click", klik, true);
      removeEventListener("popstate", mundur, true);
      removeEventListener("scroll", digulir);
      removeEventListener("pagehide", pergi);
      removeEventListener("pageshow", datang);
    };
  }, [router]);
  return null;
}
