"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { pilihUcapan, UCAPAN } from "@/lib/ucapan";
import type { Kendali, Suasana } from "./ambi-3d";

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
  return (
    <div className={`gelembung ekor-${ekor} ${className}`}>
      <p key={teks} aria-live="polite" className="[text-wrap:balance]">
        <span className="sr-only">Ambi berkata: {teks}</span>
        <span aria-hidden>
          {[...teks].map((h, i) => (
            <span key={i} className="huruf" style={{ animationDelay: `${(i / HURUF_PER_DETIK) * 1000}ms` }}>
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

/** Memuat modul 3D setelah halaman selesai bekerja. Mengembalikan false bila perangkat meminta hemat data. */
export function muat3D(jalankan: (m: typeof import("./ambi-3d")) => void) {
  if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return () => {};
  let batal = false;
  const mulai = () =>
    import("./ambi-3d")
      .then((m) => !batal && jalankan(m))
      .catch(() => {}); // WebGL mati atau berkas gagal diunduh: versi datar tetap tampil
  // Safari belum punya requestIdleCallback
  const t = window.setTimeout(mulai, 120);
  return () => ((batal = true), clearTimeout(t));
}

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
  const kanvas = useRef<HTMLCanvasElement>(null);
  const [siap, setSiap] = useState(false);
  const { teks, ucapkan, kendali, suara } = useUcapan(daftar, kata);

  useEffect(() => {
    let k: Kendali | undefined;
    const batal = muat3D((m) => {
      if (kanvas.current) kendali.current = k = m.pasangAmbi(kanvas.current, () => setSiap(true));
    });
    return () => (batal(), k?.lepas(), void (kendali.current = null));
  }, [kendali]);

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
        aria-label="Sapa Ambi"
        onClick={() => (ucapkan(), kendali.current?.lompat())}
        className="relative shrink-0 rounded-3xl"
        style={{ width: size, height: size }}
      >
        <AmbiDatar className={`absolute inset-0 size-full transition-opacity duration-300 ${siap ? "opacity-0" : ""}`} />
        <canvas ref={kanvas} aria-hidden className={`absolute inset-0 size-full transition-opacity duration-300 ${siap ? "" : "opacity-0"}`} />
      </button>
      <Gelembung teks={teks} suara={suara} ekor={gelembung === "samping" ? "kiri" : gelembung === "atas" ? "bawah" : "atas"} />
    </div>
  );
}
