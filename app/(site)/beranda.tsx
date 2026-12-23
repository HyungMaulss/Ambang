"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { AmbiDatar, hangatkanAmbi, kabari3D } from "@/components/ambi";
import type { KendaliBeranda, ModulBeranda, SubtesBeranda } from "@/components/beranda-3d";
import { Bentuk, Isi } from "@/components/gambar";
import { LembarMini } from "@/components/lembar-mini";
import { AWAL, letak, PANJANG } from "@/lib/gulir-beranda";
import { saatSenggang } from "@/lib/senggang";
import { Lanjutkan } from "./lanjutkan";

declare global {
  interface Window {
    /** Ditulis di components/pembuka.tsx, karena harus sudah ada sebelum halaman digambar. */
    bentukPanggung?: () => "" | "tegak" | "lebar";
  }
}

type Props = {
  subtes: SubtesBeranda[];
  modul: ModulBeranda[];
  menit: number;
  paket: string;
  topik: number;
  soal: { bentuk: string; opsi: string[]; kunci: number };
  subs: { id: string; href: string; judul: string }[];
};

/** Nilai yang ditunjukkan pertama kali: totalnya tinggi, tetapi TIU di bawah ambang. */
const NILAI_AWAL = [110, 70, 200];

const unduhPanggung = () => import("@/components/beranda-3d");
// diunduh dan dibaca bersamaan dengan pemasangan React, bukan sesudahnya
if (typeof document !== "undefined" && document.documentElement.dataset.panggung) unduhPanggung().catch(() => {});

/** Panggung 3D dari kunjungan sebelumnya ke beranda, dipakai lagi supaya tidak dibuat ulang. */
let simpanan: KendaliBeranda | null = null;

/**
 * Beranda. HTML-nya halaman biasa yang sudah lengkap, dan begitulah ia tampil di perangkat hemat data, bertenaga kecil,
 * berlayar pendek, atau yang mengurangi gerak. Bila panggung 3D siap, `html[data-panggung]` mengubah bagian yang sama
 * menjadi lapisan di atas satu kanvas yang mengikuti guliran.
 */
export function Beranda({ subtes, modul, menit, paket, topik, soal, subs }: Props) {
  const akar = useRef<HTMLDivElement>(null);
  const wadah = useRef<HTMLDivElement>(null);
  const pecahan = useRef<HTMLDivElement>(null);
  const kendali = useRef<KendaliBeranda | null>(null);
  const keadaan = useRef<Keadaan>({ nilai: NILAI_AWAL, disentuh: false, dijawab: null, lapor: () => {}, petunjuk: () => {} });
  const [sapaan, setSapaan] = useState("");

  useLayoutEffect(() => {
    const html = document.documentElement;
    const bentuk = () => window.bentukPanggung?.() ?? "";
    let mati = false;
    let k: KendaliBeranda | null = null;
    let batalHangat = () => {};
    let batalMuat = () => {};

    // Ambi untuk halaman berikutnya disiapkan saat pengunjung diam; di ponsel lambat menyiapkannya menyendatkan guliran
    let jeda = 0;
    const hangatkan = () => {
      clearTimeout(jeda);
      if (k) jeda = window.setTimeout(() => (batalHangat = hangatkanAmbi(0)), 4000);
    };

    const tampilkan = (tunggu = false) => {
      const b = bentuk();
      if (!k || !b) return;
      html.dataset.panggung = b;
      k.sambung(akar.current!, { ...keadaan.current, tunggu });
      hangatkan();
    };
    const mulai = () => k?.mulai();

    const muat = async () => {
      try {
        const { pasangBeranda } = await unduhPanggung();
        await new Promise((r) => setTimeout(r)); // membaca pustakanya dan menyusun adegannya jadi dua tugas terpisah
        if (mati) return;
        const kanvas = document.createElement("canvas");
        kanvas.className = "block size-full";
        wadah.current!.append(kanvas);
        const baru = pasangBeranda(kanvas, { subtes, modul, nilaiAwal: NILAI_AWAL, menit });
        await baru.siapkan();
        if (mati) return void (kanvas.remove(), !simpanan && baru.tidur() ? (simpanan = baru) : baru.lepas());
        k = kendali.current = baru;
      } catch {
        // WebGL mati atau berkas gagal diunduh: halaman datarnya sudah lengkap
        delete html.dataset.panggung;
        return kabari3D();
      }
      if (html.dataset.panggung !== undefined) {
        const tunggu = html.dataset.pembuka !== undefined;
        if (tunggu) addEventListener("ambang:buka", mulai, { once: true });
        tampilkan(tunggu);
      } else if (scrollY < 40 && bentuk()) {
        // terlambat datang: menggantikan halaman datar hanya selama pengunjung belum mulai membaca
        if (document.startViewTransition && !document.hidden) document.startViewTransition(() => tampilkan());
        else tampilkan();
      }
      kabari3D();
    };

    if (simpanan && bentuk()) {
      k = kendali.current = simpanan;
      simpanan = null;
      wadah.current!.append(k.kanvas);
      tampilkan();
    } else if (html.dataset.panggung !== undefined) void muat();
    else {
      kabari3D(); // layar pembuka tidak perlu menunggu
      if (bentuk()) batalMuat = saatSenggang(muat, html.dataset.morph !== undefined ? 900 : 300);
    }

    // jendela berubah bentuk: berpindah antara panggung dan halaman datar di babak yang sama
    const ubah = () => {
      const lama = html.dataset.panggung ?? "";
      const b = bentuk();
      if (b === lama || (!k && b)) return;
      const lapis = [...akar.current!.querySelectorAll<HTMLElement>("[data-babak]")];
      if (!b) {
        const { i } = letak((scrollY / lapis[0].offsetHeight) * 100);
        k?.padam();
        delete html.dataset.panggung;
        if (i) lapis[i].scrollIntoView({ behavior: "instant" });
      } else if (lama) html.dataset.panggung = b;
      else {
        const i = Math.max(0, lapis.findLastIndex((l) => l.getBoundingClientRect().top < innerHeight / 2));
        html.dataset.panggung = b;
        scrollTo({ top: (AWAL[i] * lapis[0].offsetHeight) / 100, behavior: "instant" });
        tampilkan();
      }
    };
    // saat halaman menjelma, kanvas diganti gambar per benda di posisi yang sama persis
    const pecah = () => k && pecahan.current?.replaceChildren(...k.pecah());
    const satukan = () => (pecahan.current?.replaceChildren(), k?.satukan());
    addEventListener("resize", ubah);
    addEventListener("scroll", hangatkan, { passive: true });
    addEventListener("ambang:pecah", pecah);
    addEventListener("ambang:satukan", satukan);
    return () => {
      mati = true;
      batalMuat();
      clearTimeout(jeda);
      batalHangat();
      removeEventListener("resize", ubah);
      removeEventListener("scroll", hangatkan);
      removeEventListener("ambang:pecah", pecah);
      removeEventListener("ambang:satukan", satukan);
      removeEventListener("ambang:buka", mulai);
      kendali.current = null;
      delete html.dataset.panggung;
      if (!k) return;
      k.kanvas.remove();
      if (!simpanan && k.tidur()) simpanan = k;
      else k.lepas();
    };
  }, [subtes, modul, menit]);

  return (
    <div ref={akar} className="beranda" style={{ "--panjang": PANJANG } as CSSProperties}>
      <div ref={wadah} data-tiga aria-hidden className="kanvas-beranda" />
      <div ref={pecahan} aria-hidden className="pecahan-beranda" />

      <section data-babak className="babak babak-awal">
        <div data-blok="0a" className="blok">
          <h1>
            Latihan
            <br />
            sampai lewat
            <br />
            ambang.
          </h1>
        </div>
        <div data-blok="0b" className="blok">
          <Lanjutkan subs={subs} />
          <p className="ajakan">Materi, latihan soal, dan tryout SKD CPNS. Gratis.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/latihan" className="btn btn-accent">
              Mulai belajar
            </Link>
            <Link href="/tryout" className="btn btn-secondary">
              Coba tryout
            </Link>
          </div>
        </div>
        <LogoDatar subtes={subtes} />
      </section>

      <BabakAmbang subtes={subtes} keadaan={keadaan} kendali={kendali} />
      <BabakSoal {...soal} keadaan={keadaan} kendali={kendali} />

      <section data-babak className="babak">
        <div data-blok="3a" className="blok">
          <h2>
            {modul.length} modul,
            <br />
            {modul.reduce((t, m) => t + m.jumlah, 0)} sub-materi.
          </h2>
        </div>
        <div data-blok="3b" className="blok">
          <Link href="/latihan" className="btn btn-secondary">
            Lihat semua materi
          </Link>
        </div>
        <div data-blok="3c" className="blok rak">
          {modul.map((m, i) => (
            <Link
              key={m.id}
              href={`/latihan#${m.slug}`}
              className="punggung"
              onPointerEnter={() => kendali.current?.sorot(i)}
              onPointerLeave={() => kendali.current?.sorot(-1)}
              onFocus={() => kendali.current?.sorot(i)}
              onBlur={() => kendali.current?.sorot(-1)}
            >
              <strong>{m.id}</strong>
              <span>{m.judul}</span>
              <em>{m.isi}</em>
              <small>{m.jumlah}</small>
            </Link>
          ))}
        </div>
      </section>

      <section data-babak className="babak malam">
        <div data-blok="4a" className="blok">
          <div className="angka waktu" aria-hidden>
            {menit}:00
          </div>
          <h2 className="judul-jam">
            {subtes.reduce((t, s) => t + s.soal, 0)} soal, {menit} menit.
          </h2>
          <ul className="w-full">
            {subtes.map((s) => (
              <li key={s.kode} className="baris-subtes">
                <b className="angka">{s.kode}</b>
                <span>{s.soal} soal</span>
                <span>ambang {s.ambang}</span>
              </li>
            ))}
          </ul>
          <Link href="/tryout" className="btn btn-accent" aria-label={`Coba tryout, ${paket}`}>
            Coba tryout
          </Link>
        </div>
      </section>

      <section data-babak className="babak">
        <div data-blok="5a" className="blok">
          <h2>Latihan Excel juga di sini.</h2>
          <p>{topik} topik, dari SUM sampai XLOOKUP. Ketik rumusnya di halaman, hasilnya langsung keluar.</p>
          <Link href="/excel" className="btn btn-secondary">
            Buka Excel Lab
          </Link>
        </div>
        <div className="datar">
          <LembarMini />
        </div>
      </section>

      <section data-babak className="babak">
        <div data-blok="6a" className="blok">
          <h2 className="judul-akhir">Sekarang giliranmu.</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/latihan" className="btn btn-accent">
              Mulai belajar
            </Link>
            <Link href="/tryout" className="btn btn-secondary">
              Coba tryout
            </Link>
          </div>
        </div>
      </section>

      {subtes.map((s, i) => (
        <div key={s.kode} aria-hidden data-jelma={`label-${i + 1}`} className="label-batang">
          <b>{s.kode}</b>
          <span className="angka">{s.ambang}</span>
          <i>ambang</i>
        </div>
      ))}
      <div aria-hidden data-jelma="balon" className="gelembung ekor-bawah balon-ambi" />
      <button type="button" aria-label="Sapa Ambi" className="sapa-ambi" onClick={() => setSapaan(kendali.current?.sapa() ?? "")} />
      <span className="sr-only" aria-live="polite">
        {sapaan && `Ambi berkata: ${sapaan}`}
      </span>
    </div>
  );
}

/** Yang diatur pengunjung, dibaca panggung saat dipasang. `lapor` dan `petunjuk` dipanggilnya seiring guliran:
    nilai yang diperagakan, dan sudah sejauh mana soalnya dibuka (0 sampai 5). */
type Keadaan = { nilai: number[]; disentuh: boolean; dijawab: boolean | null; lapor: (nilai: number[]) => void; petunjuk: (langkah: number) => void };
type Babak = { keadaan: RefObject<Keadaan>; kendali: RefObject<KendaliBeranda | null> };

// Dua babak ini komponen sendiri supaya perubahannya tidak menggambar ulang seluruh beranda di tengah guliran.
function BabakAmbang({ subtes, keadaan, kendali }: Babak & { subtes: SubtesBeranda[] }) {
  const [nilai, setNilai] = useState(NILAI_AWAL);
  const [disentuh, setDisentuh] = useState(false);
  const simpan = (n: number[]) => (setNilai(n), (keadaan.current.nilai = n));
  keadaan.current.lapor = simpan;
  const geser = (i: number, v: number) => {
    const baru = nilai.map((n, j) => (j === i ? v : n));
    simpan(baru);
    setDisentuh((keadaan.current.disentuh = true));
    kendali.current?.nilai(baru);
  };
  const total = nilai.reduce((a, b) => a + b);
  const kurang = subtes.map((s, i) => ({ kode: s.kode, n: s.ambang - nilai[i] })).filter((x) => x.n > 0);
  return (
    <section data-babak className="babak">
      <div data-blok="1a" className="blok">
        <h2>Nilai total tinggi belum tentu lolos.</h2>
        <p>
          <span className="panjang">Tiap subtes punya ambang sendiri, dan ketiganya harus dilewati. </span>Geser untuk mencoba.
        </p>
      </div>
      <div data-blok="1b" className="blok !gap-0">
        {subtes.map((s, i) => (
          <label key={s.kode} className="geser">
            <span>{s.kode}</span>
            <span className="rel" style={{ "--b": (s.ambang - s.min) / (s.maks - s.min), "--v": (nilai[i] - s.min) / (s.maks - s.min) } as CSSProperties}>
              <i className="batas" data-b={s.ambang} />
              <i className="alur" />
              <input type="range" min={s.min} max={s.maks} step={s.min ? 1 : 5} value={nilai[i]} onChange={(e) => geser(i, +e.target.value)} aria-label={`Nilai ${s.nama}, ambang ${s.ambang}`} />
              <i className="titik" />
            </span>
            <output>{nilai[i]}</output>
          </label>
        ))}
      </div>
      <div data-blok="1c" className="blok">
        {/* baru dibacakan pembaca layar setelah penggesernya disentuh, bukan selama peragaannya berjalan */}
        <p className="putusan" aria-live={disentuh ? "polite" : "off"}>
          Total {total}, {kurang.length ? `tapi ${kurang.map((x) => `${x.kode} kurang ${x.n}`).join(" dan ")}. ` : "ketiganya lewat. "}
          <b className={kurang.length ? "text-danger" : "text-ok"}>{kurang.length ? "Belum lolos." : "Lolos ambang."}</b>
        </p>
      </div>
    </section>
  );
}

function BabakSoal({ bentuk, opsi, kunci, keadaan, kendali }: Babak & Props["soal"]) {
  const [pilih, setPilih] = useState<number | null>(null);
  // digulir tanpa menjawab: pilihan yang salah gugur satu per satu, lalu jawabannya tampil
  const [langkah, setLangkah] = useState(0);
  keadaan.current.petunjuk = setLangkah;
  const terbuka = pilih !== null || langkah > 4;
  const gugur = opsi.map((_, i) => i).filter((i) => i !== kunci).slice(0, langkah);
  const jawab = (i: number) => {
    setPilih(i);
    keadaan.current.dijawab = i === kunci;
    kendali.current?.jawab(i === kunci);
  };
  return (
    <section data-babak className="babak">
      <div data-blok="2a" className="blok">
        <h2>Coba satu soal.</h2>
        <p>
          Bentuk ini dicerminkan pada <span className="panggung-saja">garis emas</span>
          <span className="datar-saja">sumbu tegak</span>. Mana bayangannya?
        </p>
      </div>
      <div className="datar">
        <div className="cermin" data-balik={pilih !== null}>
          <Bentuk spec={bentuk} ukuran={132} />
        </div>
      </div>
      <div data-blok="2b" className="blok">
        <div className="opsi" role="group" aria-label="Pilihan jawaban">
          {opsi.map((o, i) => (
            <button key={o} type="button" disabled={pilih !== null} onClick={() => jawab(i)} aria-label={`Pilihan ${"ABCDE"[i]}`} className={terbuka && i === kunci ? "benar" : i === pilih ? "salah" : pilih !== null || gugur.includes(i) ? "lain" : ""}>
              <Isi teks={o} ukuran={64} />
              {"ABCDE"[i]}
            </button>
          ))}
        </div>
        <p className="umpan" aria-live={pilih === null ? "off" : "polite"}>
          {pilih === null && !langkah ? (
            <>
              Pilih satu<span className="panggung-saja">, atau gulir untuk melihat jawabannya</span>.
            </>
          ) : (
            <>
              {terbuka && <b className={pilih === null || pilih === kunci ? "text-ok" : "text-danger"}>{pilih === kunci ? "Benar. " : `Jawabannya ${"ABCDE"[kunci]}. `}</b>}
              Sumbu tegak menukar kiri dan kanan. Atas dan bawah tetap.
            </>
          )}
        </p>
      </div>
    </section>
  );
}

/** Pembuka halaman datar: batang logo sebagai tiga subtes, garis emas di ambangnya, Ambi di atasnya. */
const LogoDatar = ({ subtes }: { subtes: SubtesBeranda[] }) => (
  <div aria-hidden className="datar logo-datar">
    {[50, 64, 57].map((t, i) => (
      <div key={t} data-jelma={`batang-${i + 1}`} style={{ height: `${t}%` }}>
        <span>{subtes[i].kode}</span>
        <span className="angka">{subtes[i].ambang}</span>
      </div>
    ))}
    <i data-jelma="garis" />
    <span data-jelma="ambi">
      <AmbiDatar className="size-full" />
    </span>
  </div>
);
