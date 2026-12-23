/**
 * Ambi dalam tiga dimensi, plus panggung beranda tempat ia melompat di atas batang TWK, TIU, dan TKP.
 *
 * Bentuknya berasal dari Ambang sendiri: tiga rambut = tiga batang logo, kartu di dada = tanda
 * pengenal pegawai yang sedang dikejar. Berkas ini dimuat belakangan (import dinamis di ambi.tsx dan panggung.tsx) supaya three
 * tidak ikut unduhan awal halaman.
 *
 * Perender tidur sendiri beberapa detik setelah gerakan terakhir, jadi tidak ada animasi tanpa akhir
 * dan baterai ponsel tidak terkuras oleh halaman yang didiamkan.
 */
import {
  BoxGeometry,
  CanvasTexture,
  CapsuleGeometry,
  CatmullRomCurve3,
  DirectionalLight,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  Shape,
  ShapeGeometry,
  SphereGeometry,
  TubeGeometry,
  Vector3,
  WebGLRenderer,
  type Object3D,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export type Suasana = "senang" | "bangga" | "semangat";

const EMAS = 0xf2c14e;
const EMAS_TUA = 0xc9871a;
const TINTA = 0x0b1626;

const gerakDikurangi = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const redam = (kini: number, tujuan: number, laju: number, dt: number) => kini + (tujuan - kini) * (1 - Math.exp(-laju * dt));

/* ---------- Bentuk badan ---------- */
// Superelips: di antara bola dan kubus, supaya siluetnya membulat tapi tetap punya "muka" yang datar.
const N = 2.9;
const AX = 1;
const AY = 0.94;
const AZ = 0.8;
/** Kedalaman permukaan muka pada titik (x, y); dipakai menempelkan mata, mulut, dan pipi. */
const muka = (x: number, y: number) => AZ * Math.max(0, 1 - Math.abs(x / AX) ** N - Math.abs(y / AY) ** N) ** (1 / N);

function geometriBadan() {
  const g = new SphereGeometry(1, 64, 48);
  const p = g.attributes.position;
  const n = g.attributes.normal;
  const v = new Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const s = 1 / (Math.abs(v.x) ** N + Math.abs(v.y) ** N + Math.abs(v.z) ** N) ** (1 / N);
    v.multiplyScalar(s);
    p.setXYZ(i, v.x * AX, v.y * AY, v.z * AZ);
    // normal dihitung dari rumusnya; computeVertexNormals meninggalkan garis jahitan di sisi bola
    v.set(
      (Math.sign(v.x) * Math.abs(v.x) ** (N - 1)) / AX,
      (Math.sign(v.y) * Math.abs(v.y) ** (N - 1)) / AY,
      (Math.sign(v.z) * Math.abs(v.z) ** (N - 1)) / AZ,
    ).normalize();
    n.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
}

/** Bidang datar yang dilengkungkan mengikuti muka, untuk mulut dan pipi. */
function tempel(bentuk: Shape, x0: number, y0: number, angkat: number) {
  const g = new ShapeGeometry(bentuk, 24);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, muka(x0 + p.getX(i), y0 + p.getY(i)) - muka(x0, y0) + angkat);
  return g;
}

const lonjong = (rx: number, ry: number) => new Shape().absellipse(0, 0, rx, ry, 0, Math.PI * 2, false, 0) as Shape;

/* ---------- Ambi ---------- */
function buatAmbi() {
  const kulit = new MeshPhysicalMaterial({ color: EMAS, roughness: 0.5, clearcoat: 0.35, clearcoatRoughness: 0.45 });
  const tua = new MeshStandardMaterial({ color: EMAS_TUA, roughness: 0.55 });
  const putih = new MeshStandardMaterial({ color: 0xffffff, roughness: 0.25 });
  const hitam = new MeshStandardMaterial({ color: TINTA, roughness: 0.2 });
  const tinta = new MeshBasicMaterial({ color: TINTA });
  const kilau = new MeshBasicMaterial({ color: 0xffffff });

  const akar = new Group(); // posisi di dunia, titik nol di telapak kaki
  const pegas = new Group(); // melar dan memipih saat melompat
  const badan = new Group(); // menoleh
  akar.add(pegas);
  pegas.add(badan);
  badan.position.y = 1.08;

  const tubuh = new Mesh(geometriBadan(), kulit);
  tubuh.castShadow = tubuh.receiveShadow = true;
  badan.add(tubuh);

  // rambut: urutan tinggi sama dengan batang logo (pendek, tinggi, sedang)
  const rambut = [
    [-0.27, 0.34, 0.12],
    [0, 0.52, 0],
    [0.27, 0.42, -0.1],
  ].map(([x, t, miring]) => {
    const g = new Group();
    g.position.set(x, 0.84, 0);
    g.rotation.z = miring;
    const m = new Mesh(new CapsuleGeometry(0.085, t, 6, 14), tua);
    m.position.y = t / 2;
    m.castShadow = true;
    g.add(m);
    badan.add(g);
    return g;
  });

  const MY = 0.2;
  const mata = [-0.34, 0.34].map((x) => {
    const g = new Group();
    g.position.set(x, MY, muka(x, MY) - 0.035);
    g.rotation.y = x * 0.35;
    const bola = new Mesh(new SphereGeometry(1, 28, 20), putih);
    bola.scale.set(0.205, 0.235, 0.1);
    const pupil = new Group();
    const iris = new Mesh(new SphereGeometry(1, 24, 16), hitam);
    iris.scale.set(0.118, 0.138, 0.05);
    const titik = new Mesh(new SphereGeometry(0.036, 12, 10), kilau);
    titik.position.set(0.04, 0.055, 0.045);
    pupil.add(iris, titik);
    pupil.position.z = 0.075;
    g.add(bola, pupil);
    badan.add(g);
    // alis memberi ekspresi yang tidak bisa dibaca dari mata saja
    const alis = new Mesh(new CapsuleGeometry(0.03, 0.17, 4, 10), tua);
    alis.position.set(x, MY + 0.35, muka(x, MY + 0.35) + 0.015);
    badan.add(alis);
    return { g, pupil, alis, sisi: Math.sign(x) };
  });

  // mulut: garis senyum saat diam, bidang terbuka saat berbicara
  const UY = -0.13;
  const garis = Array.from({ length: 13 }, (_, i) => {
    const x = -0.17 + (0.34 * i) / 12;
    const y = UY - 0.085 * (1 - (x / 0.17) ** 2);
    return new Vector3(x, y, muka(x, y) + 0.005);
  });
  const senyum = new Mesh(new TubeGeometry(new CatmullRomCurve3(garis), 24, 0.026, 8), tinta);
  badan.add(senyum);
  const d = new Shape();
  d.moveTo(-0.18, 0);
  d.bezierCurveTo(-0.17, -0.26, 0.17, -0.26, 0.18, 0);
  d.closePath();
  const terbuka = new Mesh(tempel(d, 0, UY, 0.012), tinta);
  terbuka.position.set(0, UY + 0.02, muka(0, UY));
  const lidah = new Mesh(tempel(lonjong(0.085, 0.045), 0, UY - 0.13, 0.02), new MeshBasicMaterial({ color: 0xe8705c }));
  lidah.position.set(0, -0.135, 0);
  terbuka.add(lidah);
  badan.add(terbuka);

  for (const x of [-0.6, 0.6]) {
    const pipi = new Mesh(tempel(lonjong(0.1, 0.06), x, -0.08, 0.008), new MeshBasicMaterial({ color: 0xff8f7a, transparent: true, opacity: 0.5 }));
    pipi.position.set(x, -0.08, muka(x, -0.08));
    badan.add(pipi);
  }

  // tanda pengenal pegawai, disematkan di dada
  const kartu = new Group();
  kartu.position.set(0.4, -0.36, muka(0.4, -0.5) + 0.045);
  kartu.rotation.set(0.16, 0.16, 0);
  const kertas = new Mesh(new RoundedBoxGeometry(0.38, 0.27, 0.03, 3, 0.03), putih);
  kertas.position.y = -0.13;
  kertas.castShadow = true;
  kartu.add(kertas);
  [0.1, 0.13, 0.115].forEach((t, i) => {
    const b = new Mesh(new BoxGeometry(0.026, t, 0.006), tinta);
    b.position.set(-0.045 + i * 0.045, -0.19 + t / 2, 0.018);
    kartu.add(b);
  });
  const g = new Mesh(new BoxGeometry(0.16, 0.013, 0.008), new MeshBasicMaterial({ color: EMAS }));
  g.position.set(0, -0.118, 0.02);
  kartu.add(g);
  badan.add(kartu);

  const lengan = [-1, 1].map((sisi) => {
    const g = new Group();
    g.position.set(sisi * 0.93, -0.12, 0.08);
    const m = new Mesh(new CapsuleGeometry(0.105, 0.34, 6, 14), kulit);
    m.position.y = -0.2;
    m.castShadow = true;
    g.add(m);
    badan.add(g);
    return { g, sisi };
  });

  for (const x of [-0.36, 0.36]) {
    const kaki = new Mesh(new SphereGeometry(1, 24, 16), tua);
    kaki.scale.set(0.23, 0.13, 0.29);
    kaki.position.set(x, 0.12, 0.1);
    kaki.castShadow = true;
    pegas.add(kaki);
  }

  /* ---------- Tingkah ---------- */
  let suasana: Suasana = "senang";
  let lx = 0;
  let ly = 0;
  let tx = 0;
  let ty = 0;
  let kedip = 1.5;
  let lambai = 0;
  let bicara = 0;
  let mulut = 0;
  let waktu = 0;
  let mekar = 0; // 1 saat aktif, turun ke 0 menjelang tidur supaya napasnya tidak terpotong
  let lompat: { t: number; lama: number; dari: Vector3; ke: Vector3; tinggi: number; putar: boolean } | null = null;
  let pipih = 0;
  let laju = 0;
  let sudutLengan = [0, 0];

  return {
    akar,
    lihat: (x: number, y: number) => ((tx = x), (ty = y)),
    suasana: (s: Suasana) => (suasana = s),
    lambaikan: () => (lambai = 1.5),
    bicarakan: (detik: number) => (bicara = detik),
    lompatKe(ke = akar.position.clone(), tinggi = 0.75, lama = 0.62, putar = false) {
      lompat = { t: 0, lama, dari: akar.position.clone(), ke, tinggi, putar };
    },
    get terbang() {
      return !!lompat;
    },
    perbarui(dt: number, terjaga: boolean) {
      waktu += dt;
      mekar = redam(mekar, terjaga ? 1 : 0, 3, dt);

      lx = redam(lx, tx, 7, dt);
      ly = redam(ly, ty, 7, dt);
      badan.rotation.set(ly * 0.22, lx * 0.5, -lx * 0.05 + Math.sin(waktu * 1.6) * 0.012 * mekar);
      for (const m of mata) m.pupil.position.set(lx * 0.07, -ly * 0.075, 0.075);

      kedip -= dt;
      if (kedip < -0.13) kedip = 2.2 + Math.random() * 3;
      const buka = kedip < 0 ? 0.08 : 1;
      for (const m of mata) {
        m.g.scale.y = redam(m.g.scale.y, buka, 45, dt);
        // luar terangkat = bersemangat, dalam terangkat = lembut
        const miring = suasana === "semangat" ? 0.32 : suasana === "bangga" ? -0.2 : -0.08;
        m.alis.rotation.z = redam(m.alis.rotation.z, Math.PI / 2 + m.sisi * miring, 8, dt);
      }

      bicara = Math.max(0, bicara - dt);
      const buncah = suasana === "bangga" ? 0.85 : 0;
      const ingin = bicara > 0 ? 0.35 + 0.55 * Math.abs(Math.sin(waktu * 11) * Math.sin(waktu * 6.3)) : lambai > 0 ? 0.8 : buncah;
      mulut = redam(mulut, ingin, 18, dt);
      terbuka.visible = mulut > 0.12;
      senyum.visible = !terbuka.visible;
      terbuka.scale.y = Math.max(0.12, mulut);

      lambai = Math.max(0, lambai - dt);
      sudutLengan = lengan.map(({ sisi }, i) => {
        const angkat = lompat || suasana === "bangga" ? 2.5 : sisi > 0 && lambai > 0 ? 2.35 + Math.sin(waktu * 15) * 0.35 : suasana === "semangat" ? 0.95 : 0.42;
        return redam(sudutLengan[i], angkat + Math.sin(waktu * 1.6 + i) * 0.03 * mekar, 11, dt);
      });
      lengan.forEach(({ g, sisi }, i) => (g.rotation.z = sisi * sudutLengan[i]));

      if (lompat) {
        lompat.t += dt;
        const k = Math.min(1, lompat.t / lompat.lama);
        akar.position.lerpVectors(lompat.dari, lompat.ke, k);
        akar.position.y += 4 * lompat.tinggi * k * (1 - k);
        if (lompat.putar) akar.rotation.y = k * Math.PI * 2;
        pipih = redam(pipih, -0.12, 14, dt);
        if (k === 1) {
          lompat = null;
          akar.rotation.y = 0;
          laju = 3.4; // mendarat: memipih lalu memantul balik
        }
      } else {
        laju += (-pipih * 210 - laju * 15) * dt;
        pipih += laju * dt;
      }
      const napas = Math.sin(waktu * 2.3) * 0.012 * mekar;
      const s = Math.max(-0.2, Math.min(0.28, pipih)) + napas;
      pegas.scale.set(1 + s * 0.6, 1 - s, 1 + s * 0.6);
      rambut.forEach((r, i) => (r.rotation.x = -s * 1.4 - ly * 0.12 + Math.sin(waktu * 2.3 + i) * 0.02 * mekar));
      kartu.rotation.z = redam(kartu.rotation.z, -lx * 0.22, 5, dt);
    },
  };
}
type Pemeran = ReturnType<typeof buatAmbi>;

/* ---------- Perender bersama ---------- */
function pasang(kanvas: HTMLCanvasElement, adegan: Scene, kamera: PerspectiveCamera, tiapBingkai: (dt: number, terjaga: boolean) => void, saatUkuran?: (w: number, h: number) => void) {
  const perender = new WebGLRenderer({ canvas: kanvas, alpha: true, antialias: true, powerPreference: "low-power" });
  perender.setPixelRatio(Math.min(devicePixelRatio, 2));
  const tenang = gerakDikurangi();
  let raf = 0;
  let lalu = 0;
  let sampai = 0;
  let terlihat = true;
  let mati = false;

  const gambar = () => perender.render(adegan, kamera);
  const putar = (kini: number) => {
    raf = 0;
    if (mati || !terlihat || document.hidden) return;
    const dt = Math.min(0.1, lalu ? (kini - lalu) / 1000 : 0.016);
    lalu = kini;
    const sisa = sampai - kini;
    tiapBingkai(dt, sisa > 900);
    gambar();
    if (sisa > 0) raf = requestAnimationFrame(putar);
  };
  /** Menjaga perender tetap menyala paling tidak selama `ms`. */
  const bangunkan = (ms = 2500) => {
    if (mati) return;
    if (tenang) {
      // gerak dikurangi: langsung ke keadaan akhir, satu gambar saja
      for (let i = 0; i < 90; i++) tiapBingkai(0.05, false);
      return gambar();
    }
    sampai = Math.max(sampai, performance.now() + ms);
    if (!raf) {
      lalu = 0;
      raf = requestAnimationFrame(putar);
    }
  };

  const ukur = new ResizeObserver(() => {
    const w = kanvas.clientWidth;
    const h = kanvas.clientHeight;
    if (!w || !h) return;
    perender.setSize(w, h, false);
    kamera.aspect = w / h;
    saatUkuran?.(w, h);
    kamera.updateProjectionMatrix();
    tiapBingkai(0, false);
    gambar();
  });
  ukur.observe(kanvas);
  const lihat = new IntersectionObserver(([e]) => {
    terlihat = e.isIntersecting;
    if (terlihat) bangunkan();
  });
  lihat.observe(kanvas);
  const tampak = () => !document.hidden && bangunkan();
  document.addEventListener("visibilitychange", tampak);

  return {
    perender,
    bangunkan,
    tenang,
    lepas() {
      mati = true;
      cancelAnimationFrame(raf);
      ukur.disconnect();
      lihat.disconnect();
      document.removeEventListener("visibilitychange", tampak);
      adegan.traverse((o: Object3D) => {
        const m = o as Mesh;
        m.geometry?.dispose();
        for (const x of [m.material].flat()) x?.dispose();
      });
      perender.dispose();
    },
  };
}

function cahaya(adegan: Scene, bayangan = false) {
  adegan.add(new HemisphereLight(0xffffff, 0xe3cfa6, 2.3));
  const utama = new DirectionalLight(0xfff4dc, 2.3);
  utama.position.set(-3.5, 7, 6);
  if (bayangan) {
    utama.position.set(-5, 14, 8);
    utama.castShadow = true;
    utama.shadow.mapSize.set(1024, 1024);
    Object.assign(utama.shadow.camera, { left: -7, right: 7, top: 9, bottom: -7, near: 1, far: 34 });
    utama.shadow.radius = 5;
    utama.shadow.bias = -0.0008;
    utama.shadow.normalBias = 0.03;
  }
  adegan.add(utama);
  const tepi = new DirectionalLight(0x9cc4ff, 1.1);
  tepi.position.set(4, 2, -4);
  adegan.add(tepi);
}

/** Pandangan Ambi mengikuti penunjuk di mana pun di halaman. */
function ikutiPenunjuk(kanvas: HTMLCanvasElement, ambi: Pemeran, titikMata: () => { x: number; y: number }, bangunkan: (ms?: number) => void) {
  const gerak = (e: PointerEvent) => {
    const r = kanvas.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const m = titikMata();
    const jepit = (v: number) => Math.max(-1, Math.min(1, v));
    ambi.lihat(jepit((e.clientX - r.left - m.x) / 420), jepit((e.clientY - r.top - m.y) / 320));
    bangunkan(1600);
  };
  addEventListener("pointermove", gerak, { passive: true });
  addEventListener("pointerdown", gerak, { passive: true });
  return () => (removeEventListener("pointermove", gerak), removeEventListener("pointerdown", gerak));
}

/** Sesekali Ambi berbuat sesuatu sendiri: melambai, melirik, atau melompat kecil. */
function iseng(ambi: Pemeran, bangunkan: (ms?: number) => void, boleh: () => boolean) {
  let t = 0;
  const jadwal = () => {
    t = window.setTimeout(() => {
      if (boleh() && !document.hidden) {
        const pilih = Math.random();
        if (pilih < 0.4) ambi.lambaikan();
        else if (pilih < 0.75) {
          ambi.lihat(Math.random() * 1.6 - 0.8, Math.random() * 0.8 - 0.4);
          setTimeout(() => ambi.lihat(0, 0), 1300);
        } else ambi.lompatKe(undefined, 0.35, 0.42);
        bangunkan(2600);
      }
      jadwal();
    }, 9000 + Math.random() * 7000);
  };
  jadwal();
  return () => clearTimeout(t);
}

export type Kendali = {
  suasana(s: Suasana): void;
  /** Ambi menggerakkan mulut selama teksnya diketik di gelembung. */
  bicara(detik: number): void;
  /** Lompatan kecil sebagai tanggapan atas sentuhan. */
  lompat(putar?: boolean): void;
  lepas(): void;
};

/* ---------- Ambi sendirian ---------- */
export function pasangAmbi(kanvas: HTMLCanvasElement, siap: () => void): Kendali {
  const adegan = new Scene();
  cahaya(adegan);
  const ambi = buatAmbi();
  adegan.add(ambi.akar);

  const gambar = document.createElement("canvas");
  gambar.width = gambar.height = 128;
  const c = gambar.getContext("2d")!;
  const g = c.createRadialGradient(64, 64, 4, 64, 64, 62);
  g.addColorStop(0, "rgb(4 10 20 / 0.5)");
  g.addColorStop(1, "rgb(4 10 20 / 0)");
  c.fillStyle = g;
  c.fillRect(0, 0, 128, 128);
  const bayang = new Mesh(new PlaneGeometry(2.5, 1.7), new MeshBasicMaterial({ map: new CanvasTexture(gambar), transparent: true, depthWrite: false }));
  bayang.rotation.x = -Math.PI / 2;
  adegan.add(bayang);

  const kamera = new PerspectiveCamera(26, 1, 0.1, 40);
  kamera.position.set(0, 2.1, 7.1);
  kamera.lookAt(0, 1.26, 0);

  const p = pasang(kanvas, adegan, kamera, (dt, terjaga) => {
    ambi.perbarui(dt, terjaga);
    const t = ambi.akar.position.y;
    bayang.scale.setScalar(1 - Math.min(0.5, t * 0.45));
  });
  const lepasPenunjuk = p.tenang ? () => {} : ikutiPenunjuk(kanvas, ambi, () => ({ x: kanvas.clientWidth / 2, y: kanvas.clientHeight / 2 }), p.bangunkan);
  const lepasIseng = p.tenang ? () => {} : iseng(ambi, p.bangunkan, () => !ambi.terbang);
  p.bangunkan(3200);
  requestAnimationFrame(siap);

  return {
    suasana: (s) => (ambi.suasana(s), p.bangunkan()),
    bicara: (d) => (ambi.bicarakan(p.tenang ? 0 : d), p.bangunkan(d * 1000 + 1500)),
    lompat(putar) {
      if (ambi.terbang || p.tenang) return;
      ambi.lompatKe(undefined, putar ? 0.95 : 0.55, putar ? 0.8 : 0.5, putar);
      if (!putar) ambi.lambaikan();
      p.bangunkan(3000);
    },
    lepas: () => (lepasPenunjuk(), lepasIseng(), p.lepas()),
  };
}

/* ---------- Panggung beranda ---------- */
// Proporsi diambil dari LogoMark: tinggi 50, 64, 57 dengan garis ambang di 40.
const SKALA = 0.085;
const TINGGI = [50, 64, 57].map((t) => t * SKALA);
const GARIS = 40 * SKALA;
const JARAK = 2.45;
const LEBAR = 1.62;

export type KendaliPanggung = Kendali & { keBatang(i: number): void };
export type Letak = { hadir: boolean; kepala: { x: number; y: number }; label: { x: number; y: number }[] };

export function pasangPanggung(kanvas: HTMLCanvasElement, siap: () => void, saatLetak: (l: Letak) => void): KendaliPanggung {
  const adegan = new Scene();
  cahaya(adegan, true);

  const bahan = new MeshStandardMaterial({ roughness: 0.72 });
  // navy --fg nyaris hitam begitu terkena bayangan, jadi di tema terang dipakai navy yang sedikit lebih muda
  const warnai = () => bahan.color.set(document.documentElement.classList.contains("dark") ? 0xf4f7fb : 0x14294a);
  warnai();

  const dunia = new Group();
  adegan.add(dunia);
  const BAWAH = 7; // batang diteruskan ke bawah tepi kanvas, jadi terlihat berdiri di batas bagian berikutnya
  const batang = TINGGI.map((t, i) => {
    const m = new Mesh(new RoundedBoxGeometry(LEBAR, t + BAWAH, LEBAR, 4, 0.09), bahan);
    m.position.set((i - 1) * JARAK, (t - BAWAH) / 2, 0);
    m.castShadow = m.receiveShadow = true;
    dunia.add(m);
    return m;
  });
  const garis = new Mesh(
    new RoundedBoxGeometry(JARAK * 2 + LEBAR + 1.5, 0.36, 0.3, 3, 0.06),
    new MeshStandardMaterial({ color: EMAS, roughness: 0.42, emissive: EMAS, emissiveIntensity: 0.22 }),
  );
  garis.position.set(0, GARIS, LEBAR / 2 + 0.17);
  garis.castShadow = true;
  dunia.add(garis);

  const ambi = buatAmbi();
  ambi.akar.scale.setScalar(0.86);
  const puncak = (i: number) => new Vector3((i - 1) * JARAK, TINGGI[i], 0);
  ambi.akar.position.copy(puncak(1)).setY(TINGGI[1] + 9);
  dunia.add(ambi.akar);

  const kamera = new PerspectiveCamera(24, 1, 0.1, 80);
  let jauh = 24;
  let px = 0;
  let py = 0;
  let ix = 0;
  let iy = 0;
  let detik = 0;
  let turun = false;

  const v = new Vector3();
  const proyeksi = (x: number, y: number, z: number) => {
    v.set(x, y, z).project(kamera);
    return { x: ((v.x + 1) / 2) * kanvas.clientWidth, y: ((1 - v.y) / 2) * kanvas.clientHeight };
  };

  const p = pasang(
    kanvas,
    adegan,
    kamera,
    (dt, terjaga) => {
      detik += dt;
      // pembuka: batang tumbuh bergantian, garis ditarik, lalu Ambi mendarat di batang tertinggi
      batang.forEach((m, i) => {
        const k = Math.max(0, Math.min(1, (detik - i * 0.1) / 0.85));
        m.position.y = (TINGGI[i] - BAWAH) / 2 - (1 - k) ** 4 * (TINGGI[i] + 1);
      });
      const kg = Math.max(0.001, Math.min(1, (detik - 0.45) / 0.6));
      garis.scale.x = 1 - (1 - kg) ** 3;
      garis.visible = detik > 0.45;
      if (!turun && detik > 0.75) {
        turun = true;
        ambi.akar.position.copy(puncak(1)).setY(TINGGI[1] + 6);
        ambi.lompatKe(puncak(1), 0, 0.5);
      }
      ambi.akar.visible = turun;
      ambi.perbarui(dt, terjaga);

      ix = redam(ix, px, 3, dt);
      iy = redam(iy, py, 3, dt);
      const a = -0.3 + ix * 0.17;
      kamera.position.set(Math.sin(a) * jauh, 7.6 - iy * 0.9, Math.cos(a) * jauh);
      kamera.lookAt(0, 4.05, 0);
      kamera.updateMatrixWorld();

      const kepala = ambi.akar.position;
      saatLetak({
        hadir: turun,
        kepala: proyeksi(kepala.x, kepala.y + 2.5, 0),
        label: TINGGI.map((_, i) => proyeksi((i - 1) * JARAK, GARIS - 1.15, LEBAR / 2)),
      });
    },
    // kanvas sempit: mundur sampai ketiga batang dan garisnya muat
    (w, h) => (jauh = Math.max(23.5, 19.5 / Math.min(1, w / h))),
  );
  p.perender.shadowMap.enabled = true;
  p.perender.shadowMap.type = PCFShadowMap;

  const tema = new MutationObserver(() => (warnai(), p.bangunkan(400)));
  tema.observe(document.documentElement, { attributeFilter: ["class"] });

  const paralaks = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    px = (e.clientX / innerWidth) * 2 - 1;
    py = (e.clientY / innerHeight) * 2 - 1;
  };
  addEventListener("pointermove", paralaks, { passive: true });
  const mata = () => {
    const a = ambi.akar.position;
    return proyeksi(a.x, a.y + 1, 0);
  };
  const lepasPenunjuk = p.tenang ? () => {} : ikutiPenunjuk(kanvas, ambi, mata, p.bangunkan);
  const lepasIseng = p.tenang ? () => {} : iseng(ambi, p.bangunkan, () => turun && !ambi.terbang);
  p.bangunkan(4200);
  requestAnimationFrame(siap);

  let tujuan = 1;
  return {
    suasana: (s) => (ambi.suasana(s), p.bangunkan()),
    bicara: (d) => (ambi.bicarakan(p.tenang ? 0 : d), p.bangunkan(d * 1000 + 1500)),
    lompat() {
      if (ambi.terbang || p.tenang) return;
      ambi.lompatKe(undefined, 0.8, 0.55);
      p.bangunkan(3000);
    },
    keBatang(i) {
      if (i === tujuan) return this.lompat();
      const langkah = Math.abs(i - tujuan);
      tujuan = i;
      ambi.lompatKe(puncak(i), 1.1 + langkah * 0.35, 0.55 + langkah * 0.12);
      p.bangunkan(3200);
    },
    lepas: () => (lepasPenunjuk(), lepasIseng(), tema.disconnect(), removeEventListener("pointermove", paralaks), p.lepas()),
  };
}
