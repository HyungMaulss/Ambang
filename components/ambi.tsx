"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { saatSenggang } from "@/lib/senggang";
import { pilihUcapan, UCAPAN } from "@/lib/ucapan";
import type { Kendali, KendaliPanggung, Suasana } from "./ambi-3d";

const KUNCI_SUARA = "ambang:suara";
const HURUF_PER_DETIK = 34;

/* ---------- Suara ---------- */
const suaraIndonesia = () => ("speechSynthesis" in window ? speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith("id")) : undefined);

function useSuara() {
  const [ada, setAda] = useState(false);
  const [nyala, setNyala] = useState(false);
  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    const cek = () => setAda(!!suaraIndonesia()); // daftar suara dimuat peramban secara menyusul
    cek();
    try {
      setNyala(localStorage.getItem(KUNCI_SUARA) === "1");
    } catch {}
    speechSynthesis.addEventListener("voiceschanged", cek);
    return () => (speechSynthesis.removeEventListener("voiceschanged", cek), speechSynthesis.cancel());
  }, []);
  const bacakan = useCallback((teks: string) => {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(teks);
    u.lang = "id-ID";
    u.voice = suaraIndonesia() ?? null;
    u.pitch = 1.35;
    u.rate = 1.05;
    speechSynthesis.speak(u);
  }, []);
  const ubah = (teks: string) => {
    const v = !nyala;
    setNyala(v);
    try {
      localStorage.setItem(KUNCI_SUARA, v ? "1" : "0");
    } catch {}
    if (v) bacakan(teks);
    else speechSynthesis.cancel();
  };
  return { ada, nyala, bacakan, ubah };
}

/** Menyambungkan kalimat acak, suara, dan gerak mulut. Dipakai Ambi sendirian maupun di panggung beranda. */
export function useUcapan(daftar: string[], awal: string) {
  const [teks, setTeks] = useState(awal);
  const kendali = useRef<Kendali | null>(null);
  const suara = useSuara();
  const { nyala, bacakan } = suara;
  const kata = useRef(teks);
  const ucapkan = useCallback(
    (kalimat?: string) => {
      const t = kalimat ?? pilihUcapan(daftar, kata.current);
      kata.current = t;
      setTeks(t);
      kendali.current?.bicara(t.length / HURUF_PER_DETIK);
      if (nyala) bacakan(t);
    },
    [daftar, nyala, bacakan],
  );
  return { teks, ucapkan, kendali, suara };
}

/** Gelembung ucapan. Teks penuh sudah menempati ruangnya sejak awal, jadi ketikan tidak menggeser tata letak. */
export function Gelembung({ teks, suara, ekor, className = "" }: { teks: string; suara: ReturnType<typeof useSuara>; ekor: "kiri" | "bawah" | "atas"; className?: string }) {
  // kalimat yang tampil tanpa ketikan: saat tiba lewat morph, karena puluhan animasi huruf berebut tenaga dengan
  // perpindahannya, dan setelah selesai diketik, supaya elemennya tidak menumpuk
  const [utuh, setUtuh] = useState(() => (typeof document !== "undefined" && document.documentElement.dataset.morph !== undefined ? teks : null));
  return (
    <div data-jelma="balon" className={`gelembung ekor-${ekor} ${className}`}>
      <p key={teks} aria-live="polite" className="[text-wrap:balance]">
        <span className="sr-only">Ambi berkata: {teks}</span>
        <span aria-hidden>
          {teks === utuh
            ? teks
            : [...teks].map((h, i) => (
                <span
                  key={i}
                  className="huruf"
                  style={{ animationDelay: `${(i / HURUF_PER_DETIK) * 1000}ms` }}
                  onAnimationEnd={i === [...teks].length - 1 ? () => setUtuh(teks) : undefined}
                >
                  {h}
                </span>
              ))}
        </span>
      </p>
      {suara.ada && (
        <button
          type="button"
          onClick={() => suara.ubah(teks)}
          aria-pressed={suara.nyala}
          aria-label="Suara Ambi"
          title={suara.nyala ? "Matikan suara Ambi" : "Nyalakan suara Ambi"}
          className="-my-2 -mr-2 grid size-11 shrink-0 place-items-center rounded-full text-muted transition-colors hover:text-fg"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M3 7v4h2.5L9 14V4L5.5 7H3Z" />
            {suara.nyala ? <path d="M11.5 6.5a3.5 3.5 0 0 1 0 5M13.6 4.4a6.5 6.5 0 0 1 0 9.2" /> : <path d="m12 7 4 4M16 7l-4 4" />}
          </svg>
        </button>
      )}
    </div>
  );
}

/** Ambi versi datar: tampil sebelum yang tiga dimensi siap, dan seterusnya bila WebGL tidak tersedia. */
export function AmbiDatar({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden className={className}>
      <rect x="45" y="14" width="7" height="20" rx="3.5" fill="#c9871a" />
      <rect x="56.5" y="8" width="7" height="26" rx="3.5" fill="#c9871a" />
      <rect x="68" y="12" width="7" height="22" rx="3.5" fill="#c9871a" />
      <ellipse cx="45" cy="106" rx="9" ry="5" fill="#c9871a" />
      <ellipse cx="75" cy="106" rx="9" ry="5" fill="#c9871a" />
      <path d="M24 68q-7 6-8 14M96 68q7 6 8 14" stroke="#e0a92e" strokeWidth="7" strokeLinecap="round" fill="none" />
      <rect x="22" y="28" width="76" height="76" rx="30" fill="#f2c14e" />
      {[47, 73].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="58" rx="8" ry="9" fill="#fff" />
          <circle cx={x} cy="59" r="4.8" fill="#0b1626" />
          <circle cx={x + 1.6} cy="57" r="1.5" fill="#fff" />
        </g>
      ))}
      <path d="M52 72q8 7 16 0" stroke="#0b1626" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

type Modul3D = typeof import("./ambi-3d");
type Jenis = { ambi: Kendali; panggung: KendaliPanggung };
type Isi<K> = { kanvas: HTMLCanvasElement; k: K };

/** Kanvas 3D dari halaman yang ditinggalkan. Halaman berikutnya memakainya lagi, jadi Ambi tidak dibuat ulang
    dan sudah tampil utuh saat halaman menjelma. */
const gudang: { [J in keyof Jenis]?: Isi<Jenis[J]> } = {};

/** Perangkat yang meminta hemat data atau bertenaga kecil tidak memuat 3D sama sekali; versi datarnya sudah lengkap. */
function boleh3D() {
  const n = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  return !n.connection?.saveData && (n.deviceMemory ?? 8) > 2 && n.hardwareConcurrency > 2;
}

/** Memberi tahu layar pembuka bahwa 3D sudah tampil, atau tidak akan datang. */
const kabari3D = () => dispatchEvent(new Event("ambang:3d"));
/** Ada 3D di layar yang sedang disiapkan selama pembuka tampil. */
let disiapkan = false;

/** Memuat modul 3D saat wadahnya mendekati layar dan halaman sudah senggang. */
function muat3D(wadah: HTMLElement, jalankan: (m: Modul3D) => void) {
  if (!boleh3D()) return kabari3D(), () => {};
  let batal = false;
  let batalSenggang = () => {};
  const mulai = () =>
    import("./ambi-3d")
      .then(async (m) => {
        await new Promise((r) => setTimeout(r)); // membaca pustakanya dan menyusun adegannya jadi dua tugas terpisah
        if (!batal) jalankan(m);
      })
      .catch(kabari3D); // WebGL mati atau berkas gagal diunduh: versi datar tetap tampil
  const lihat = new IntersectionObserver(
    ([e]) => {
      const { pembuka, morph } = document.documentElement.dataset;
      // yang langsung terlihat disiapkan selagi logo pembuka masih diam; pembuka menunggunya sebelum bergerak
      if (pembuka !== undefined) {
        if (e.boundingClientRect.top < innerHeight && e.boundingClientRect.bottom > 0) {
          disiapkan = true;
          lihat.disconnect();
          return void mulai();
        }
        setTimeout(() => disiapkan || kabari3D()); // setelah wadah lain di halaman ini ikut diperiksa
      }
      if (!e.isIntersecting) return;
      lihat.disconnect();
      // selebihnya jangan berebut tenaga dengan pembuka atau morph yang sedang bergerak
      batalSenggang = saatSenggang(mulai, pembuka !== undefined ? 2200 : morph !== undefined ? 800 : 300);
    },
    { rootMargin: "200px" },
  );
  lihat.observe(wadah);
  return () => ((batal = true), lihat.disconnect(), batalSenggang());
}

const kanvasBaru = () => {
  const kanvas = document.createElement("canvas");
  kanvas.className = "block size-full";
  return kanvas;
};

/** Memasang kanvas 3D ke dalam `wadah`: dari gudang bila ada, kalau tidak dibuat setelah halaman senggang. */
export function use3D<J extends keyof Jenis>(
  jenis: J,
  buat: (m: Modul3D, kanvas: HTMLCanvasElement, siap: () => void) => Jenis[J],
  kendali: React.RefObject<Kendali | null>,
  sambung?: (k: Jenis[J]) => void,
) {
  const wadah = useRef<HTMLSpanElement>(null);
  const [siap, setSiap] = useState(() => !!gudang[jenis]);
  const cara = useRef({ buat, sambung });
  // layout effect: kanvas lama harus lepas, dan yang baru terpasang, dalam satu pemasangan halaman
  useLayoutEffect(() => {
    const el = wadah.current!;
    let isi: Isi<Jenis[J]> | undefined;
    const dariGudang = () => {
      isi = gudang[jenis] as Isi<Jenis[J]> | undefined;
      if (!isi) return false;
      delete gudang[jenis];
      el.append(isi.kanvas);
      kendali.current = isi.k;
      cara.current.sambung?.(isi.k);
      isi.k.bangun();
      setSiap(true);
      return true;
    };
    let batal = () => {};
    if (!dariGudang()) {
      setSiap(false);
      batal = muat3D(el, (m) => {
        if (dariGudang()) return;
        const kanvas = kanvasBaru();
        el.append(kanvas);
        const k = cara.current.buat(m, kanvas, () => (setSiap(true), kabari3D()));
        kendali.current = k;
        isi = { kanvas, k };
      });
    }
    return () => {
      batal();
      kendali.current = null;
      if (!isi) return;
      if (!gudang[jenis] && isi.k.tidur()) (gudang as Record<string, unknown>)[jenis] = isi;
      else isi.k.lepas();
      isi.kanvas.remove();
    };
  }, [jenis, kendali]);
  return { wadah, siap };
}

/** Menyiapkan Ambi sendirian selagi pengguna masih di beranda, supaya perpindahan pertama pun sudah 3D. */
export const hangatkanAmbi = () =>
  saatSenggang(async () => {
    if (gudang.ambi || !boleh3D()) return;
    const { pasangAmbi } = await import("./ambi-3d");
    const kanvas = kanvasBaru();
    const k = pasangAmbi(kanvas, () => {
      if (!gudang.ambi && k.tidur()) gudang.ambi = { kanvas, k };
      else k.lepas();
    });
  }, 1200);

/**
 * Ambi, maskot Ambang. Matanya mengikuti penunjuk; disentuh, ia melompat dan mengucapkan kalimat lain.
 * `kata` = kalimat yang sedang relevan dengan halaman; bila berubah, Ambi langsung mengucapkannya.
 */
export function Ambi({
  size,
  kata,
  daftar = UCAPAN.umum,
  suasana = "senang",
  gelembung = "samping",
  className = "",
}: {
  size: number;
  kata: string;
  daftar?: string[];
  suasana?: Suasana;
  gelembung?: "samping" | "atas" | "bawah";
  className?: string;
}) {
  const { teks, ucapkan, kendali, suara } = useUcapan(daftar, kata);
  const { wadah, siap } = use3D("ambi", (m, kanvas, siap) => m.pasangAmbi(kanvas, siap), kendali);

  useEffect(() => void kendali.current?.suasana(suasana), [suasana, siap, kendali]);

  const terakhir = useRef(kata);
  useEffect(() => {
    if (terakhir.current === kata) return;
    terakhir.current = kata;
    ucapkan(kata);
    kendali.current?.lompat(suasana === "bangga");
  }, [kata, suasana, ucapkan, kendali]);

  const tata = { samping: "items-center gap-3", atas: "flex-col-reverse items-center gap-3", bawah: "flex-col items-center gap-3" }[gelembung];
  return (
    <div className={`flex min-w-0 ${tata} ${className}`}>
      <button
        type="button"
        data-jelma="ambi"
        aria-label="Sapa Ambi"
        onClick={() => (ucapkan(), kendali.current?.lompat())}
        className="relative shrink-0 rounded-3xl"
        style={{ width: size, height: size }}
      >
        <AmbiDatar className={`absolute inset-0 size-full transition-opacity duration-300 ${siap ? "opacity-0" : ""}`} />
        <span ref={wadah} data-tiga aria-hidden className={`absolute inset-0 transition-opacity duration-300 ${siap ? "" : "opacity-0"}`} />
      </button>
      <Gelembung teks={teks} suara={suara} ekor={gelembung === "samping" ? "kiri" : gelembung === "atas" ? "bawah" : "atas"} />
    </div>
  );
}
