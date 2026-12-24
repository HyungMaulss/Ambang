/**
 * Panggung beranda: satu garis emas, satu pengambilan gambar. Garis logo tidak pernah meninggalkan layar, hanya
 * berganti peran: ambang nilai, cermin soal, rak buku, jam ujian, bingkai sel Excel, lalu lantai tempat Ambi berdiri.
 *
 * Kanvasnya diam di belakang halaman; teks tiap babak tetap HTML biasa (beranda.tsx) yang diletakkan terhadap garis itu.
 * Tidak ada geometri yang dikirim ulang ke GPU saat bergerak: ukuran kotak dan lengkung garis dihitung di shader dari
 * beberapa angka saja. Memperbaruinya dari CPU membuat Direct3D tersendat ratusan milidetik.
 */
import {
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  DirectionalLight,
  Euler,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshDepthMaterial,
  MeshLambertMaterial,
  MeshStandardMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShadowMaterial,
  SRGBColorSpace,
  Vector2,
  Vector3,
  type IUniform,
  type Material,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { AWAL, DIAM, letak, peragaan, tinggiBatang } from "@/lib/gulir-beranda";
import { pilihUcapan, UCAPAN } from "@/lib/ucapan";
import { buatAmbi, iseng, pasang, redam } from "./ambi-3d";
import { BARIS, RUMUS } from "./lembar-mini";

export type SubtesBeranda = { kode: string; nama: string; soal: number; ambang: number; min: number; maks: number };
export type ModulBeranda = { id: string; slug: string; judul: string; isi: string; jumlah: number };

type Kotak = Record<"x" | "y" | "z" | "w" | "h" | "d" | "rx" | "ry" | "rz" | "r" | "g" | "b", number>;
type Letak = Record<"x" | "y" | "z" | "rx" | "ry", number>;
type Pose = {
  lantai: number;
  pitch: number;
  yaw: number;
  dalam: number; // 0 = siang, 1 = malam (bagian tryout)
  cincin: number;
  lembar: Letak;
  potong: Kotak[];
  garis: Letak & { L: number; tebal: number; dalam: number };
  arah: Float32Array;
  ambi: { x: number; y: number; z: number; s: number; ry: number };
};

const jepit = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const halus = (k: number) => k * k * k * (k * (k * 6 - 15) + 10);
const antara = (k: number, a: number, b: number) => jepit((k - a) / (b - a));

/** Mengisi `o` dengan campuran `a` dan `b`. Ditulis ke tempat yang sama supaya tidak ada sampah memori tiap bingkai. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function campur(o: any, a: any, b: any, k: number) {
  if (o.length !== undefined)
    for (let i = 0; i < o.length; i++)
      if (typeof o[i] === "number") o[i] = a[i] + (b[i] - a[i]) * k;
      else campur(o[i], a[i], b[i], k);
  else
    for (const n in o)
      if (typeof o[n] === "number") o[n] = a[n] + (b[n] - a[n]) * k;
      else campur(o[n], a[n], b[n], k);
}

/** Mengganti cara titik dan normal dihitung di shader sebuah bahan. */
function bentuk(b: Material, nama: string, seragam: Record<string, IUniform>, kepala: string, normal: string, titik: string, warna = (s: string) => s) {
  b.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, seragam);
    s.vertexShader = kepala + s.vertexShader.replace("#include <beginnormal_vertex>", normal).replace("#include <begin_vertex>", titik);
    s.fragmentShader = warna(s.fragmentShader);
  };
  b.customProgramCacheKey = () => nama;
}

/* ---------- Garis emas ---------- */
// Pita yang arahnya bisa dibengkokkan. Tiap bentuk = daftar arah di sepanjang garis, jadi lurus, cincin, dan bingkai
// berubah satu ke yang lain dengan cara melengkung. 128 ruas: muat di jatah uniform terkecil WebGL 2.
const N = 128;
const lurus = (a: number) => new Float32Array(N).fill(a);
const cincin = Float32Array.from({ length: N }, (_, i) => (2 * Math.PI * (i + 0.5)) / N);
const bingkai = (w: number, h: number) =>
  Float32Array.from({ length: N }, (_, i) => {
    const s = ((i + 0.5) / N) * 2 * (w + h);
    return ([w / 2, w / 2 + h, w * 1.5 + h, w * 1.5 + 2 * h].filter((x) => s > x).length * Math.PI) / 2;
  });

function buatGaris(batas: Vector2) {
  const g = new BufferGeometry();
  // tiap penampang delapan titik: depan, belakang, sisi atas, sisi bawah; x = sisi, z = depan atau belakang
  const SUDUT = [[1, 1, 0, 1], [-1, 1, 0, 1], [1, -1, 0, -1], [-1, -1, 0, -1], [1, 1, 1, 0], [1, -1, 1, 0], [-1, 1, -1, 0], [-1, -1, -1, 0]];
  const letak: number[] = [];
  const normal: number[] = [];
  const urut: number[] = [];
  const muka: number[] = [];
  for (let j = 0; j <= N; j++) for (const [s, z, nx, nz] of SUDUT) (letak.push(s, 0, z / 2), normal.push(nx, 0, nz), urut.push(j));
  for (let j = 0; j < N; j++)
    for (const [a, b] of [[1, 0], [2, 3], [4, 5], [7, 6]]) {
      const p = j * 8;
      const q = p + 8;
      if (a === 2) muka.push(q + b, p + b, p + a, q + b, p + a, q + a);
      else muka.push(p + a, q + a, q + b, p + a, q + b, p + b);
    }
  g.setAttribute("position", new BufferAttribute(new Float32Array(letak), 3));
  g.setAttribute("normal", new BufferAttribute(new Float32Array(normal), 3));
  g.setAttribute("urut", new BufferAttribute(new Float32Array(urut), 1));
  g.setIndex(muka);

  const titik = new Float32Array((N + 1) * 4); // xy = tengah pita, zw = arah tebalnya
  titik.fill(1);
  const u = { uTitik: { value: titik }, uDalam: { value: 1 }, uCincin: { value: 0 }, uPakai: { value: 0 }, uRedup: { value: new Color(0x2a4570) }, uBatas: { value: batas } };
  const KEPALA = `attribute float urut; uniform vec4 uTitik[${N + 1}]; uniform float uDalam; varying float vS;\n`;
  const NORMAL = "vec4 tn = uTitik[int(urut + .5)]; vec3 objectNormal = vec3(normalize(tn.zw) * normal.x, normal.z);";
  const TITIK = `vS = urut / ${N}.; vec4 tt = uTitik[int(urut + .5)]; vec3 transformed = vec3(tt.xy + tt.zw * position.x, position.z * uDalam);`;
  const bahan = new MeshLambertMaterial({ color: 0xe9b035, emissive: 0xe9b035, emissiveIntensity: 0.16 });
  // sebagai jam, bagian yang sudah lewat meredup dan ada celah di pergantian subtes
  bentuk(bahan, "garis", u, KEPALA, NORMAL, TITIK, (s) =>
    `varying float vS; uniform float uCincin, uPakai; uniform vec3 uRedup; uniform vec2 uBatas;\n${s}`
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        float f = fract(1.5 - vS);
        float lewat = uCincin * smoothstep(uPakai + .0015, uPakai - .0015, f) * step(.0001, uPakai);
        float sela = min(min(f, 1. - f), min(abs(f - uBatas.x), abs(f - uBatas.y)));
        if (uCincin > .9 && sela < .006 * (uCincin - .9) * 10.) discard;
        diffuseColor.rgb = mix(diffuseColor.rgb, uRedup, lewat);`,
      )
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance *= 1. - lewat;"),
  );
  const m = new Mesh(g, bahan);
  m.castShadow = m.receiveShadow = true;
  m.frustumCulled = false;
  const gelap = new MeshDepthMaterial();
  bentuk(gelap, "garis", u, KEPALA, NORMAL, TITIK);
  m.customDepthMaterial = gelap;

  return {
    m,
    u,
    bengkokkan(arah: Float32Array, L: number, tebal: number, dalam: number) {
      const ds = L / N;
      let x = 0;
      let y = 0;
      let sx = 0;
      let sy = 0;
      for (let j = 0; j <= N; j++) {
        titik[j * 4] = x;
        titik[j * 4 + 1] = y;
        const bobot = j % N ? 1 : 0.5;
        sx += x * bobot;
        sy += y * bobot;
        if (j < N) {
          x += Math.cos(arah[j]) * ds;
          y += Math.sin(arah[j]) * ds;
        }
      }
      const rapat = arah[N - 1] - arah[0] > 6.2 ? 2 * Math.PI : 0; // bentuk tertutup: ujungnya saling menyambung
      for (let j = 0; j <= N; j++) {
        const a = j ? arah[j - 1] : rapat ? arah[N - 1] - rapat : arah[0];
        const b = j < N ? arah[j] : rapat ? arah[0] + rapat : arah[N - 1];
        const t = tebal / 2 / Math.max(0.5, Math.cos((b - a) / 2));
        const o = j * 4;
        titik[o] -= sx / N;
        titik[o + 1] -= sy / N;
        titik[o + 2] = -Math.sin((a + b) / 2) * t;
        titik[o + 3] = Math.cos((a + b) / 2) * t;
      }
      u.uDalam.value = dalam;
    },
  };
}

/** Kotak bersudut tumpul yang ukurannya berubah tanpa merusak lengkung sudutnya. */
function kotak(geo: RoundedBoxGeometry, bahan: Material) {
  const uUkur = { value: new Vector3(1, 1, 1) };
  const gelap = new MeshDepthMaterial();
  for (const b of [bahan, gelap])
    bentuk(b, "kotak", { uUkur }, "uniform vec3 uUkur;\n", "#include <beginnormal_vertex>", "vec3 transformed = position + sign(position) * (uUkur - 1.) * .5;");
  const m = new Mesh(geo, bahan);
  m.customDepthMaterial = gelap;
  m.castShadow = m.receiveShadow = true;
  m.frustumCulled = false;
  return { m, ukuran: uUkur.value };
}

function gambarTeks(w: number, h: number, rapat: number, lukis: (x: CanvasRenderingContext2D) => void) {
  const c = document.createElement("canvas");
  c.width = w * rapat;
  c.height = h * rapat;
  const x = c.getContext("2d", { willReadFrequently: true })!; // kanvas GPU membuat tiap penggambaran ulang tersendat
  x.scale(rapat, rapat);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  const ulang = () => (x.clearRect(0, 0, w, h), lukis(x), (t.needsUpdate = true));
  return { t, ulang };
}

/* ---------- Warna ---------- */
const TERANG = { latar: "#f4f7fb", malam: "#0b1626", senja: "#6d93cb", batang: "#122a52", buku: ["#122a52", "#2a5796", "#0d1f3d", "#3f74b8", "#1b4079"], bayang: "#5a8fd6", bayangan: 0.17, langit: 2.2, surya: 2.3 };
const GELAP = { latar: "#0b1626", malam: "#050b15", senja: "#081120", batang: "#dbe6f5", buku: ["#2b5288", "#3d6aa6", "#1d3c69", "#4f7fbe", "#264878"], bayang: "#6f9bd4", bayangan: 0.5, langit: 1.7, surya: 1.9 };
const temaKini = () => (document.documentElement.classList.contains("dark") ? GELAP : TERANG);
const warna = (hex: string) => {
  const { r, g, b } = new Color(hex);
  return { r, g, b };
};

const EMAS = new Color(0xf2c14e);
const TINTA = new Color(0x0b1626);
const JAUH = 26;
const H = Math.tan((14 * Math.PI) / 180) * JAUH; // setengah tinggi layar dalam satuan dunia
const LOGO = [50 / 38, 64 / 38, 57 / 38]; // tinggi batang logo terhadap garisnya
const LAMA = 1.7; // detik, satu gerakan pembuka
const LW = 1240;
const LH = 760;
const KOL = [0, 70, 440, 700, 900, 1240];
const BRS = [0, 96, 170, 288, 406, 524, 642, 760];
// kisi soal: sel yang terisi pada "0001/0001/1111/0000", urut supaya kotak bertetangga berasal dari batang yang sama
const SEL = [[2, 0], [2, 2], [0, 3], [2, 1], [2, 3], [1, 3]];

type Dom = {
  akar: HTMLElement;
  lapis: HTMLElement[];
  blok: Record<string, HTMLElement>;
  label: HTMLElement[];
  punggung: HTMLElement[];
  barisSubtes: HTMLElement[];
  alur: HTMLElement[];
  titik: HTMLElement[];
  waktu: HTMLElement;
  balon: HTMLElement;
  sapa: HTMLElement;
  kepala: HTMLElement | null;
  kaki: HTMLElement | null;
};

export function pasangBeranda(kanvas: HTMLCanvasElement, { subtes, modul, nilaiAwal, menit }: { subtes: SubtesBeranda[]; modul: ModulBeranda[]; nilaiAwal: number[]; menit: number }) {
  const html = document.documentElement;
  const ponsel = innerWidth < 768;
  const totalSoal = subtes.reduce((t, s) => t + s.soal, 0);
  const adegan = new Scene();
  const kamera = new PerspectiveCamera(28, 1, 1, 120);

  const langit = new HemisphereLight(0xffffff, 0xdfe6f2, 2.2);
  const surya = new DirectionalLight(0xfff6e4, 2.3);
  surya.position.set(-9, 17, 15);
  surya.castShadow = true;
  // di ponsel yang terlihat hanya sebagian sempit dunia, jadi peta bayangan kecil pun sudah tajam
  const luas = ponsel ? 11 : 17;
  surya.shadow.mapSize.setScalar(ponsel ? 1024 : 2048);
  Object.assign(surya.shadow.camera, { left: -luas, right: luas, top: luas, bottom: -luas, near: 1, far: 70 });
  surya.shadow.radius = ponsel ? 4 : 7;
  surya.shadow.bias = -0.0016;
  surya.shadow.normalBias = 0.07;
  const lantai = new Mesh(new PlaneGeometry(90, 60), new ShadowMaterial({ color: 0x0b1626, opacity: 0.16 }));
  lantai.rotation.x = -Math.PI / 2;
  lantai.receiveShadow = true;
  adegan.add(langit, surya, lantai);

  const geo = new RoundedBoxGeometry(1, 1, 1, 3, 0.07);
  const potong = Array.from({ length: 6 }, () => kotak(geo, new MeshLambertMaterial()));
  const bayang = Array.from({ length: 6 }, () => kotak(geo, new MeshLambertMaterial()));
  const garis = buatGaris(new Vector2(subtes[0].soal / totalSoal, (subtes[0].soal + subtes[1].soal) / totalSoal));
  adegan.add(garis.m, ...[...potong, ...bayang].map((k) => k.m));

  let hp = innerWidth / innerHeight < 1.2;
  const gayaHtml = getComputedStyle(html);
  const JUDUL = gayaHtml.getPropertyValue("--font-bricolage") || "sans-serif";
  const TEKS = gayaHtml.getPropertyValue("--font-jakarta") || "sans-serif";

  // punggung, halaman, dan pita buku, menempel pada potongannya
  const bidang = new PlaneGeometry(1, 1);
  const buku = modul.slice(0, 6).map(({ id, jumlah }, i) => {
    const tulisan = gambarTeks(512, 512, ponsel ? 0.5 : 1, (x) => {
      x.fillStyle = "#fff";
      x.textAlign = "center";
      x.font = `600 150px ${JUDUL}`;
      x.letterSpacing = "-6px";
      x.globalAlpha = 1;
      x.fillText(id, 256, 210);
      if (hp) return; // di ponsel jumlahnya ada di daftar
      x.font = `500 74px ${TEKS}`;
      x.letterSpacing = "0px";
      x.globalAlpha = 0.85;
      x.fillText(String(jumlah), 256, 330);
    });
    const muka = new Mesh(bidang, new MeshBasicMaterial({ map: tulisan.t, transparent: true, depthWrite: false }));
    const lembaran = new Mesh(bidang, new MeshLambertMaterial({ color: 0xf3ead6, transparent: true }));
    lembaran.rotation.x = -Math.PI / 2;
    lembaran.receiveShadow = true;
    const pita = new Mesh(bidang, new MeshBasicMaterial({ color: 0xf2c14e, transparent: true }));
    potong[i].m.add(muka, lembaran, pita);
    return { tulisan, muka, lembaran, pita, naik: 0 };
  });

  // lembar kerja; D5 = sel yang dibingkai garis emas
  let ketik = 0;
  let hasil = false;
  const teksLembar = gambarTeks(LW, LH, ponsel ? 0.6 : 1, (x) => {
    const tengah = (r: number) => (BRS[r + 2] + BRS[r + 3]) / 2;
    x.fillStyle = "#fff";
    x.fillRect(0, 0, LW, LH);
    x.fillStyle = "#eef3fa";
    x.fillRect(0, BRS[1], LW, BRS[2] - BRS[1]);
    x.fillRect(0, BRS[1], KOL[1], LH);
    if (ketik > 4) {
      x.fillStyle = "#fbf0d2";
      x.fillRect(KOL[4], BRS[3], KOL[5] - KOL[4], BRS[6] - BRS[3]);
    }
    x.strokeStyle = "#c9d5e4";
    x.lineWidth = 2;
    x.beginPath();
    for (const y of BRS.slice(1)) (x.moveTo(0, y), x.lineTo(LW, y));
    for (const k of KOL.slice(1)) (x.moveTo(k, BRS[1]), x.lineTo(k, LH));
    x.stroke();
    const tulis = (t: string, kiri: number, y: number, huruf: string, warna: string, rata: CanvasTextAlign = "left") => {
      x.font = huruf;
      x.fillStyle = warna;
      x.textAlign = rata;
      x.fillText(t, kiri, y);
    };
    x.textBaseline = "middle";
    ["A", "B", "C", "D"].forEach((a, i) => tulis(a, (KOL[i + 1] + KOL[i + 2]) / 2, 134, `500 28px ${TEKS}`, "#44556f", "center"));
    [["Barang", "Harga", "Jumlah", "Total"], ...BARIS, []].forEach((b, r) => {
      tulis(String(r + 1), 35, tengah(r), `500 28px ${TEKS}`, "#44556f", "center");
      b.forEach((s, c) => tulis(s, c ? KOL[c + 2] - 24 : KOL[1] + 24, tengah(r), `${r ? 400 : 600} 38px ${TEKS}`, "#0b1626", c ? "right" : "left"));
    });
    if (hasil) tulis("257.000", LW - 24, tengah(4) + 2, `700 44px ${TEKS}`, "#0b1626", "right");
  });
  // baris rumus punya gambar sendiri: mengirim ulang seluruh tabel untuk tiap huruf menyendatkan ponsel lambat
  const teksRumus = gambarTeks(LW, 92, ponsel ? 0.6 : 1, (x) => {
    x.fillStyle = "#fff";
    x.fillRect(0, 0, LW, 92);
    x.textBaseline = "middle";
    x.fillStyle = "#44556f";
    x.font = `500 34px ${TEKS}`;
    x.fillText("D5", 26, 48);
    x.fillStyle = "#0b1626";
    x.font = "500 38px Consolas, monospace";
    x.fillText(RUMUS.slice(0, ketik), 110, 50);
  });
  const lembar = new Group();
  const papan = kotak(geo, new MeshLambertMaterial({ color: 0xffffff }));
  const kertas = new Mesh(bidang, new MeshLambertMaterial({ map: teksLembar.t }));
  kertas.receiveShadow = true;
  kertas.position.z = 0.083;
  const bilah = new Mesh(bidang, new MeshLambertMaterial({ map: teksRumus.t }));
  bilah.receiveShadow = true;
  bilah.scale.y = 92 / LH;
  bilah.position.set(0, 0.5 - 46 / LH, 0.004);
  kertas.add(bilah);
  lembar.add(papan.m, kertas);

  const ambi = buatAmbi();
  const dudukan = new Group();
  dudukan.add(ambi.akar);
  adegan.add(lembar, dudukan);

  /* ---------- Keadaan ---------- */
  let dom: Dom | null = null;
  let w = 1; // lebar kanvas
  let h = 1; // tinggi layar terkecil, tempat semua isi diletakkan
  let hl = 1; // tinggi kanvas; di ponsel melebihi `h` supaya bilah alamat yang menyusut tidak membuka celah
  let W = 1;
  let pose: Pose[] = [];
  let logo: Pose;
  let kini: Pose;
  let atap = 1.4;
  let g0 = { base: 0, g: 0 };
  let g1 = { base: 0, g: 0 };
  let g2 = { mx: 0, c: 1 };
  let nilai = [...nilaiAwal];
  let tampil = [...nilaiAwal];
  let disentuh = false;
  let dijawab: boolean | null = null;
  let saatNilai = (_: number[]) => {};
  let saatPetunjuk = (_: number) => {};
  let langkah = 0;
  let jedaAngka = 0;
  let g = 0;
  let tujuan = 0;
  let px = 0;
  let py = 0;
  let lx = 0;
  let ly = 0;
  let sudut = 0;
  let disorot = -1;
  let tadi = -1;
  let malam = 0;
  let tb = 9; // kemajuan pembuka; di atas 1,3 semuanya sudah di tempat
  let menunggu = false;
  let kataSapa = "";
  let sisaSapa = 0;
  let lebarBalon = 0;
  let panjangAlur = 0;
  let aktif = -1;
  let terpecah = false; // selama halaman menjelma, benda-bendanya digambar di kanvas sendiri-sendiri

  /* ---------- Gaya HTML: hanya ditulis bila berubah, dan bisa dicabut lagi seluruhnya ---------- */
  const ingat = new Map<HTMLElement, Record<string, string>>();
  const gaya = (el: HTMLElement, isi: Record<string, string>) => {
    let c = ingat.get(el);
    if (!c) ingat.set(el, (c = {}));
    for (const n in isi)
      if (c[n] !== isi[n]) {
        c[n] = isi[n];
        el.style.setProperty(n, isi[n]);
      }
  };
  const isiTeks = (el: Element, t: string) => {
    if (el.textContent !== t) el.textContent = t;
  };

  const v = new Vector3();
  const arahkan = (pitch: number, yaw: number) => {
    kamera.position.set(Math.sin(yaw) * Math.cos(pitch) * JAUH, Math.sin(pitch) * JAUH, Math.cos(yaw) * Math.cos(pitch) * JAUH);
    kamera.lookAt(0, 0, 0);
    kamera.updateMatrixWorld();
  };
  const layar = (x: number, y: number, z: number) => {
    v.set(x, y, z).project(kamera);
    return { x: ((v.x + 1) / 2) * w, y: ((1 - v.y) / 2) * hl };
  };

  /* ---------- Pose tiap babak ---------- */
  function susun(lebar: number, tinggi: number) {
    if (!dom) return;
    const { akar, lapis, blok, kaki } = dom;
    w = lebar;
    hl = tinggi;
    const hLama = h;
    h = lapis[0].offsetHeight;
    if (h !== hLama) scrollTo({ top: (tujuan * h) / 100, behavior: "instant" }); // jendela diubah ukurannya: tetap di babak yang sama
    W = (H * w) / h;
    kamera.setViewOffset(w, h, 0, 0, w, hl);
    const tegakLama = hp;
    hp = html.dataset.panggung === "tegak";
    if (tegakLama !== hp) buku.forEach((b) => b.tulisan.ulang());

    const tepi = (w < 768 ? 20 : 40) + Math.max(0, (w - 1320) / 2);
    const isi = w - 2 * tepi;
    const nav = parseFloat(gayaHtml.getPropertyValue("--nav"));
    akar.toggleAttribute("data-ringkas", h < 740);
    gaya(akar, { "--tepi": `${tepi}px` });

    // 1) lebar tiap blok teks, 2) tingginya dibaca sekaligus, 3) baru benda dan letaknya dihitung dari sana
    const kananSoal = Math.min(600, w * 0.48 - tepi);
    const lebarBlok: Record<string, number> = { "1a": Math.min(560, isi * 0.42), "1b": Math.min(440, isi * 0.34), "1c": Math.min(500, isi * 0.4), "2a": kananSoal, "2b": kananSoal, "4a": Math.min(480, isi * 0.4), "5a": Math.min(430, isi * 0.35), "6a": isi * 0.6 };
    const kosong = { top: "auto", bottom: "auto", left: `${tepi}px`, right: "auto", translate: "none" };
    for (const n in blok) gaya(blok[n], { ...kosong, width: hp ? (n === "0a" ? "auto" : `${isi}px`) : lebarBlok[n] ? `${lebarBlok[n]}px` : "auto" });
    const t: Record<string, number> = {};
    for (const n in blok) t[n] = blok[n].offsetHeight;
    panjangAlur = dom.alur[0].offsetWidth;
    const tinggiKaki = kaki?.offsetHeight ?? 0;
    const letakkan = (n: string, l: Record<string, number | string>) => gaya(blok[n], Object.fromEntries(Object.entries(l).map(([k, x]) => [k, typeof x === "number" ? `${x}px` : x])));

    const P = temaKini();
    langit.intensity = P.langit;
    surya.intensity = P.surya;
    const x = (f: number) => f * W;
    const y = (f: number) => f * H;
    const yd = (p: number) => H * (1 - (2 * p) / h); // piksel dari atas menjadi satuan dunia
    const satuan = (2 * H) / h;
    const penuh = 2.7 * W;
    const skala = hp ? jepit(W / 3, 0.9, 1.6) : jepit(W / 11.5, 0.75, 1.15);
    const muat = (s: number, kakinya: number, atas = nav + 62) => Math.max(0.3, Math.min(s, (yd(atas) - kakinya) / 2.62)); // Ambi dan gelembungnya tidak menabrak bilah menu
    const tbl = hp ? 0.2 : 0.3; // tebal garis

    const batang = (cx: number, base: number, grs: number, lb: number, jrk: number, tg: number[], d = lb): Kotak[] =>
      Array.from({ length: 6 }, (_, n) => {
        const i = n % 3;
        const sus = n > 2 ? 0.96 : 1; // kembaran di dalam batang, yang nanti menjadi kotak keempat sampai keenam
        const tinggiB = tg[i] * (grs - base);
        return { x: cx + (i - 1) * jrk, y: base + tinggiB / 2, z: 0, w: lb * sus, h: Math.max(0.2, tinggiB * sus), d: d * sus, rx: 0, ry: 0, rz: 0, ...warna(P.batang) };
      });
    const mendatar = (yG: number, zG: number): Pose["garis"] => ({ x: 0, y: yG, z: zG, rx: 0, ry: 0, L: penuh, tebal: tbl, dalam: 0.3 });
    const jauhBawah: Letak = { x: 0, y: -3.2 * H, z: 0, rx: 0, ry: -0.3 };
    const dasar = { pitch: 0.13, yaw: 0, dalam: 0, cincin: 0, lembar: jauhBawah, arah: lurus(0) };

    // pembuka: logo dilihat lurus dari depan, sebesar dan setepat logo di layar pembuka (1,9px per satuan)
    const u = 1.9 * satuan;
    const lb = -32 * u;
    logo = {
      ...dasar,
      pitch: 0,
      lantai: y(-1.6),
      potong: batang(0, lb, lb + 38 * u, 12 * u, 21 * u, LOGO, 0.12),
      garis: { x: 0, y: lb + 37.75 * u, z: 0.1, rx: 0, ry: 0, L: 68 * u, tebal: 4.5 * u, dalam: 0.05 },
      ambi: { x: 0, y: lb + 20 * u, z: -0.3, s: 0.02, ry: 0 },
    };

    // 0 pembuka halaman
    let a: { cx: number; base: number; g: number; w: number; j: number; s: number };
    if (hp) {
      const dasarPx = h - 20 - t["0b"] - 24;
      const m = Math.min(1, ((dasarPx - nav - 12 - t["0a"] - 84) * satuan) / 4.85); // 84px untuk gelembungnya
      a = { cx: 0, base: yd(dasarPx), g: yd(dasarPx) + 1.7 * m, w: 1.25 * skala, j: 1.72 * skala, s: 0.68 * skala * m };
    } else {
      a = { cx: x(0.55), base: y(-0.98), g: y(-0.3), w: 2.15 * skala, j: 2.75 * skala, s: 0 };
      a.s = muat(1.18 * skala, a.base + 1.05 * LOGO[1] * (a.g - a.base));
    }
    g0 = a;
    const p0: Pose = { ...dasar, lantai: a.base, potong: batang(a.cx, a.base, a.g, a.w, a.j, LOGO), garis: mendatar(a.g, a.w / 2 + 0.18), ambi: { x: a.cx, y: a.base + LOGO[1] * (a.g - a.base), z: 0, s: a.s, ry: hp ? 0 : -0.16 } };

    // 1 ambang: tinggi batang = nilai dibagi ambangnya, jadi garisnya sama untuk ketiganya
    if (hp) {
      const dasarPx = h - 20 - t["1b"] - 10 - t["1c"] - 18;
      const ruang = (dasarPx - nav - 8 - t["1a"] - 10) * satuan;
      const s = Math.min(0.6 * skala, (ruang * 0.42) / 2.62);
      const base = yd(dasarPx);
      a = { cx: 0, base, g: base + Math.min(2.4, (ruang - s * 2.62) / 1.4), w: 1.2 * skala, j: 1.8 * skala, s };
    } else {
      const garisPx = Math.min(Math.max(0.56 * h, nav + t["1a"] + 20 + t["1c"] + 26), h - t["1b"] - 50);
      a = { cx: x(0.5), base: y(-0.98), g: yd(garisPx), w: 2.3 * skala, j: 3.05 * skala, s: 1.0 * skala };
    }
    atap = Math.max(1.12, ((hp ? a.base + 1.4 * (a.g - a.base) : yd(nav + 62) - 2.62 * a.s) - a.base) / (a.g - a.base));
    g1 = a;
    const p1: Pose = { ...dasar, lantai: a.base, pitch: 0.16, potong: batang(a.cx, a.base, a.g, a.w, a.j, [1, 1, 1]), garis: mendatar(a.g, a.w / 2 + 0.18), ambi: { x: a.cx, y: a.g, z: 0, s: a.s, ry: hp ? 0 : -0.14 } };

    // 2 cermin
    const alasPx = h - 20 - t["2b"] - 34;
    const c = hp ? Math.min(0.62 * skala, ((alasPx - nav - 12 - t["2a"]) * satuan) / 4.9) : 1.22 * skala;
    const mx = hp ? 0 : x(-0.5);
    const sela = hp ? 0.2 : 0.42;
    const alas = hp ? yd(alasPx) : y(-0.62);
    g2 = { mx, c };
    const p2: Pose = {
      ...dasar,
      lantai: alas,
      potong: SEL.map(([r, k]) => ({ x: mx - sela - (3.5 - k) * c, y: alas + (2.5 - r) * c, z: 0, w: c * 0.96, h: c * 0.96, d: c * 0.96, rx: 0, ry: 0, rz: 0, ...warna(P.batang) })),
      garis: { x: mx, y: hp ? alas + 2.08 * c : 0, z: 0, rx: 0, ry: 0, L: hp ? 5.6 * c : 2.7 * H, tebal: hp ? 0.12 : 0.2, dalam: c * 1.3 },
      arah: lurus(Math.PI / 2),
      ambi: { x: mx + sela + c * 2.9, y: alas, z: 0.4, s: hp ? c * 0.8 : 0.86 * skala, ry: -0.45 },
    };

    // 3 rak: tebal buku = jumlah sub-materinya
    const jumlahSub = modul.reduce((n, m) => n + m.jumlah, 0);
    const rakPx = h - 20 - t["3b"] - 18 - t["3c"] - 16;
    const rak = hp ? yd(rakPx) : y(-0.36);
    let kx = hp ? -W + 0.35 : Math.max(x(-0.21), (tepi + blok["3a"].offsetWidth + 44 - w / 2) * satuan);
    const perSub = (hp ? (2 * W - 1.75 * skala) / 1.12 : Math.min(10.08 * skala, W - kx - 2.9 * skala)) / jumlahSub;
    const tBuku = hp ? Math.min(3.2 * skala, ((rakPx - nav - 12 - t["3a"] - 14) * satuan - 0.3) / 1.12) : Math.min(4.6 * skala, (yd(nav + 24) - rak - 0.7) / 1.08); // disisakan ruang untuk buku yang ditarik
    const TB = [1, 1.08, 0.93, 0.98, 1.05, 0.95];
    const rakBuku: Kotak[] = modul.slice(0, 6).map(({ jumlah }, i) => {
      const wb = jumlah * perSub;
      const o = { x: kx + wb / 2, y: rak + tbl / 2 + (tBuku * TB[i]) / 2, z: 0, w: wb, h: tBuku * TB[i], d: hp ? 1.2 : 2.2, rx: 0, ry: 0, rz: 0, ...warna(P.buku[i % P.buku.length]) };
      kx += wb + (hp ? 0.06 : 0.1);
      return o;
    });
    while (rakBuku.length < 6) {
      const o = rakBuku[modul.length - 1];
      rakBuku.push({ ...o, w: o.w * 0.9, h: o.h * 0.9, d: o.d * 0.9 });
    }
    const p3: Pose = { ...dasar, lantai: rak + tbl / 2 - 0.06, pitch: 0.17, potong: rakBuku, garis: { ...mendatar(rak, 0), dalam: hp ? 1.7 : 3.6 }, ambi: { x: kx + (hp ? 0.62 : 1.0) * skala, y: rak + tbl / 2, z: 0.3, s: hp ? Math.min(0.55 * skala, tBuku * 0.45) : muat(0.9 * skala, rak), ry: -0.35 } };

    // 4 jam
    const atasJam = nav + 6;
    const ruangJam = h - 16 - t["4a"] - 16 - atasJam;
    const r = hp ? Math.min(0.75 * W, (ruangJam * satuan) / 2 - 0.1) : 0.63 * H;
    const pusat = hp ? [0, yd(atasJam + ruangJam / 2)] : [x(0.47), y(-0.09)];
    const jatuh = rakBuku.map((b, i) => ({ ...b, y: b.y - 2.9 * H - i * 0.4, rz: [0.5, -0.35, 0.3, -0.6, 0.4, 0.2][i], rx: 0.5 }));
    const p4: Pose = { ...dasar, dalam: 1, cincin: 1, lantai: y(-2.4), pitch: 0.05, potong: jatuh, garis: { x: pusat[0], y: pusat[1], z: 0, rx: 0, ry: 0, L: 2 * Math.PI * r, tebal: hp ? 0.17 : 0.34, dalam: hp ? 0.6 : 1.3 }, arah: cincin, ambi: { x: pusat[0], y: pusat[1] - r + (hp ? 0.08 : 0.16), z: 0, s: hp ? Math.min(0.8 * skala, r * 0.43) : 1.75 * skala, ry: hp ? 0 : -0.12 } };

    // 5 lembar kerja
    const rasio = LH / LW;
    const sA = (hp ? 0.52 : 0.82) * skala;
    const bawahLembar = h - 20 - t["5a"] - 18;
    const lbr = hp ? Math.min(1.78 * W, ((bawahLembar - nav - 6) * satuan - 2.62 * sA) / rasio) : Math.min(W, (yd(nav + 16) - y(-0.96) - 2.62 * sA) / rasio);
    const sk = lbr / LW;
    const l5: Letak = { x: hp ? 0 : x(-0.4), y: hp ? yd(bawahLembar) + (lbr * rasio) / 2 : Math.min(y(-0.2), yd(nav + 16) - 2.62 * sA - (lbr * rasio) / 2), z: 0, rx: -0.06, ry: hp ? 0.12 : 0.3 };
    const sel = new Vector3(((KOL[4] + KOL[5]) / 2 - LW / 2) * sk, (LH / 2 - (BRS[6] + BRS[7]) / 2) * sk, 0.14).applyEuler(new Euler(l5.rx, l5.ry, 0));
    const sw = (KOL[5] - KOL[4]) * sk;
    const sh = (BRS[7] - BRS[6]) * sk;
    const p5: Pose = { ...dasar, lantai: l5.y - (lbr * rasio) / 2 - 0.05, pitch: 0.1, potong: jatuh, lembar: l5, garis: { x: l5.x + sel.x, y: l5.y + sel.y, z: sel.z, rx: l5.rx, ry: l5.ry, L: 2 * (sw + sh), tebal: hp ? 0.07 : 0.13, dalam: 0.12 }, arah: bingkai(sw, sh), ambi: { x: l5.x + lbr * 0.2, y: l5.y + (lbr * rasio) / 2 + 0.04, z: hp ? -0.1 : -0.6, s: sA, ry: 0.35 } };
    papan.ukuran.set(lbr + 0.12, lbr * rasio + 0.12, 0.16);
    kertas.scale.set(lbr, lbr * rasio, 1);

    // 6 penutup: garisnya menebal menjadi lantai, setinggi kaki halaman yang nanti naik ke atasnya
    const g6 = yd(h - tinggiKaki - 16);
    const p6: Pose = { ...dasar, lantai: g6 - 0.06, pitch: 0.1, potong: jatuh, garis: { x: 0, y: g6 - 1.2 * H, z: 0, rx: 0, ry: 0, L: penuh, tebal: 2.4 * H, dalam: 5 }, ambi: { x: hp ? 0 : x(0.56), y: g6, z: 0.2, s: hp ? muat(1.05 * skala, g6, nav + 28 + t["6a"] + 56) : muat(2.15 * skala, g6), ry: hp ? 0 : -0.2 } };
    pose = [p0, p1, p2, p3, p4, p5, p6];
    kini ??= structuredClone(p0);
    for (const b of bayang) (b.m.material as MeshLambertMaterial).color.set(P.bayang);

    // teks, diletakkan terhadap garisnya
    const di = (p: Pose, geser = 0, sisi = 1) => (arahkan(p.pitch, p.yaw), layar(0, p.garis.y + p.garis.tebal / 2 + geser, p.garis.z + (sisi * p.garis.dalam) / 2).y);
    if (hp) {
      letakkan("0a", { top: nav + 12 });
      letakkan("0b", { bottom: 20 });
      letakkan("1a", { top: nav + 8 });
      letakkan("1b", { bottom: 20 });
      letakkan("1c", { bottom: 30 + t["1b"] });
      letakkan("2a", { top: nav + 12 });
      letakkan("2b", { bottom: 20 });
      letakkan("3a", { top: nav + 12 });
      letakkan("3c", { bottom: 38 + t["3b"] });
      letakkan("3b", { bottom: 20 });
      letakkan("4a", { bottom: 16 });
      letakkan("5a", { bottom: 20 });
      letakkan("6a", { top: nav + 28 });
      dom.punggung.forEach((e) => gaya(e, { transform: "none", width: "100%" }));
    } else {
      const garis1 = di(p1);
      const rakAtas = di(p3, 0, -1);
      letakkan("0a", { bottom: h - di(p0) + 6 });
      letakkan("0b", { top: di(p0, -tbl) + 34 });
      letakkan("1a", { top: Math.max(nav, Math.min(h * 0.17, garis1 - 26 - t["1c"] - 20 - t["1a"])) });
      letakkan("1b", { top: garis1 + 34 });
      letakkan("1c", { bottom: h - garis1 + 26 });
      letakkan("2a", { left: w * 0.52, top: h * 0.2 });
      letakkan("2b", { left: w * 0.52, top: h * 0.2 + t["2a"] + 30 });
      letakkan("3a", { bottom: h - rakAtas + 104 });
      letakkan("3b", { bottom: h - rakAtas + 30 });
      letakkan("3c", { left: 0, top: 0 });
      letakkan("4a", { top: "calc(50% + 36px)", translate: "0 -50%" });
      letakkan("5a", { left: "auto", right: tepi, top: "calc(50% + 30px)", translate: "0 -50%" });
      letakkan("6a", { bottom: h - di(p6, 0, -1) + 36 });
      arahkan(p3.pitch, p3.yaw);
      dom.punggung.forEach((e, i) => {
        const b = p3.potong[i];
        const kiri = layar(b.x - b.w / 2, rak - tbl / 2, p3.garis.dalam / 2);
        const kanan = layar(b.x + b.w / 2, rak - tbl / 2, p3.garis.dalam / 2);
        gaya(e, { transform: `translate(${kiri.x + 2}px, ${kiri.y + 16}px)`, width: `${Math.max(92, kanan.x - kiri.x - 4)}px`, "--isi": `${tepi - kiri.x - 2}px`, "--lebar-isi": `${blok["3a"].offsetWidth}px` });
      });
    }
  }

  /* ---------- Satu bingkai ---------- */
  const kata = (n: number, q: number) => {
    if (n === 0) {
      const s = subtes[Math.round(q * 3) - 1];
      return s ? `${s.nama.replace("Tes ", "")}, ${s.soal} soal.` : "Hai, aku Ambi.";
    }
    if (n === 1) {
      if (hp) return ""; // tidak ada ruang di atas kepalanya
      const kurang = subtes.find((s, i) => nilai[i] < s.ambang);
      return kurang ? `${kurang.kode} masih di bawah garis.` : "Nah, lewat semua.";
    }
    if (n === 2) return dijawab === null && q < 0.86 ? "Di sisi sini." : dijawab ? "Tepat." : "Ini bayangannya.";
    if (n === 4) return q < 0.08 ? "Siap?" : q < 0.95 ? `Soal ${Math.max(1, Math.round(q * totalSoal))}.` : "Selesai.";
    return n === 6 ? "Ayo." : "";
  };

  // dari terang ke gelap lewat biru, seperti hari yang menjelang malam; campuran langsungnya abu-abu
  const sa = new Color();
  const sb = new Color();
  const senja = (P: typeof TERANG, d: number) => {
    const [dari, ke, k] = d < 0.5 ? [P.latar, P.senja, d * 2] : [P.senja, P.malam, d * 2 - 1];
    return sa.set(dari).convertLinearToSRGB().lerp(sb.set(ke).convertLinearToSRGB(), k).convertSRGBToLinear();
  };

  function maju(dt: number, terjaga: boolean) {
    if (!dom || !pose.length || terpecah) return;
    const dekat = (a: number, b: number, laju: number) => (dt ? redam(a, b, laju, dt) : a);
    if (!menunggu) tb = Math.min(9, tb + dt / LAMA);
    g = dekat(g, tujuan, 9);
    const { i, q, k } = letak(g);
    const e = halus(k);
    const buka = halus(jepit(tb));
    const P = temaKini();

    // Tiap babak bergerak sepanjang waktu diamnya, jadi tidak ada guliran yang tidak mengubah apa pun.
    const selama = (n: number) => (n < i ? 1 : n > i ? 0 : q);

    // 0: Ambi menghampiri TWK, TIU, lalu TKP sambil mengenalkannya; batang yang dipijak sedikit meninggi
    const t0 = selama(0) * 3;
    const ke = Math.min(2, Math.floor(t0));
    const loncat = t0 - ke;
    pose[0].potong.forEach((o, n) => {
      const tg = LOGO[n % 3] * (1 + 0.05 * Math.max(0, 1 - Math.abs(t0 - (n % 3) - 1))) * (g0.g - g0.base);
      o.h = tg * (n > 2 ? 0.96 : 1);
      o.y = g0.base + tg / 2;
    });
    const dari = pose[0].potong[[1, 0, 1][ke]];
    const tuju = pose[0].potong[ke];
    pose[0].ambi.x = lerp(dari.x, tuju.x, halus(loncat));
    pose[0].ambi.y = g0.base + lerp(dari.h, tuju.h, halus(loncat)) + Math.sin(Math.PI * halus(loncat)) * (hp ? 0.5 : 1.1);

    // 1: ketiga nilai naik seiring guliran, sampai pengunjung menggesernya sendiri
    const contoh = peragaan(selama(1));
    if (!disentuh) {
      const bulat = contoh.map((n, j) => (subtes[j].min ? Math.round(n) : 5 * Math.round(n / 5)));
      // angkanya cukup 12 kali per detik: menggambar ulang teks di tiap bingkai menyendatkan ponsel lambat
      if ((jedaAngka -= dt) <= 0 && bulat.some((n, j) => n !== nilai[j])) ((jedaAngka = 0.08), saatNilai((nilai = bulat)));
    }
    // titik penggeser meluncur bersama batangnya, tidak meloncat per 5 poin seperti angkanya
    dom.titik.forEach((e, j) => {
      const t = ((disentuh ? nilai : tampil)[j] - subtes[j].min) / (subtes[j].maks - subtes[j].min);
      gaya(e, { transform: `translateX(${(t * panjangAlur).toFixed(2)}px)` });
      gaya(dom!.alur[j], { transform: `scaleX(${t.toFixed(4)})` });
    });
    // 1, 2, 5: kamera menyusuri bendanya pelan-pelan, jadi tetap ada gerak setelah pengunjung menggeser atau menjawab
    pose[1].yaw = (hp ? 0.12 : 0.06) * (2 * selama(1) - 1);
    pose[2].yaw = lerp(-0.14, 0.14, selama(2));
    pose[5].yaw = lerp(-0.1, 0.1, selama(5));

    pose[1].potong.forEach((o, n) => {
      const j = n % 3;
      if (n < 3) tampil[j] = dekat(tampil[j], (disentuh ? nilai : contoh)[j], 9);
      const tg = tinggiBatang(tampil[j] / subtes[j].ambang, atap) * (g1.g - g1.base);
      o.h = Math.max(0.2, tg * (n > 2 ? 0.96 : 1));
      o.y = g1.base + tg / 2;
      if (n === 1) pose[1].ambi.y = g1.base + tg;
    });

    campur(kini, pose[i], pose[Math.min(6, i + 1)], e);
    const G = kini.garis;
    if (i === 5 && k) {
      // bingkai membuka jadi garis dulu, baru menebal ke bawah menjadi lantai
      const B = pose[5];
      const C = pose[6];
      const kt = halus(antara(k, 0.5, 1));
      const ka = halus(antara(k, 0, 0.72));
      for (let n = 0; n < N; n++) kini.arah[n] = lerp(B.arah[n], cincin[n], jepit(ka * 5)) * (1 - ka);
      G.L = lerp(B.garis.L, C.garis.L, ka);
      G.tebal = lerp(B.garis.tebal, C.garis.tebal, kt);
      G.dalam = lerp(B.garis.dalam, C.garis.dalam, kt);
      G.y = lerp(B.garis.y + B.garis.tebal / 2, C.garis.y + C.garis.tebal / 2, ka) - G.tebal / 2;
    }
    if (buka < 1) campur(kini, logo, kini, buka);

    lx = dekat(lx, px, 5);
    ly = dekat(ly, py, 5);
    arahkan(kini.pitch, kini.yaw + lx * 0.045 * buka);

    // 3: buku ditarik satu per satu dari raknya, bersama keterangan isinya
    const urutBuku = lerp(0, modul.length - 1, selama(3));
    const ditarik = Math.min(1, buku.reduce((t, b) => t + b.naik, 0)); // seberapa jauh ada buku yang sedang ditarik
    const adaBuku = i === 3 || i === 4 ? 1 : i === 2 ? antara(k, 0.6, 1) : 0;
    potong.forEach(({ m, ukuran }, n) => {
      const o = kini.potong[n];
      const b = buku[n];
      if (b) b.naik = dekat(b.naik, !(i === 3 || (i === 2 && k > 0.7)) ? 0 : disorot < 0 ? Math.max(0, 1 - Math.abs(urutBuku - n)) : disorot === n ? 1 : 0, 10);
      m.visible = o.y > -3 * H;
      ukuran.set(o.w, o.h, o.d);
      const { naik } = b ?? buku[buku.length - 1]; // potongan keenam bersembunyi di dalam buku terakhir, jadi ikut maju
      m.position.set(o.x, o.y + naik * (hp ? 0.4 : 0.8), o.z + naik * (hp ? 0.9 : 1.7));
      m.rotation.set(o.rx, o.ry, o.rz);
      (m.material as MeshLambertMaterial).color.setRGB(o.r, o.g, o.b);
      if (!b) return;
      // buku yang ditarik menjadi emas bertulisan gelap, yang lain meredup
      const emas = halus(antara(b.naik, 0.45, 0.9));
      (m.material as MeshLambertMaterial).color.multiplyScalar(1 - 0.45 * ditarik * (1 - emas)).lerp(EMAS, emas);
      b.muka.material.color.setScalar(1 - 0.35 * ditarik).lerp(TINTA, emas);
      b.pita.material.color.copy(EMAS).lerp(TINTA, emas);
      const s = Math.min(o.w * 1.5, 2.9 * (hp ? 0.45 : 1));
      for (const x of [b.muka, b.lembaran, b.pita]) ((x.visible = adaBuku > 0.01), (x.material.opacity = adaBuku));
      b.muka.scale.set(s, s, 1);
      b.muka.position.set(0, o.h * 0.06, o.d / 2 + 0.012);
      b.lembaran.scale.set(o.w * 0.84, o.d * 0.9, 1);
      b.lembaran.position.set(0, o.h / 2 + 0.006, -o.d * 0.03);
      b.pita.scale.set(o.w * 0.985, hp ? 0.03 : 0.055, 1);
      b.pita.position.set(0, -o.h * 0.36, o.d / 2 + 0.01);
    });

    garis.bengkokkan(kini.arah, G.L, G.tebal, G.dalam);
    garis.m.position.set(G.x, G.y, G.z);
    garis.m.rotation.set(G.rx, G.ry, 0);
    garis.m.castShadow = !(i === 0 || (i === 1 && k < 0.5));
    const jam = i === 4 ? q : i > 4 ? 1 : 0;
    garis.u.uCincin.value = kini.cincin;
    garis.u.uPakai.value = i === 5 ? 0 : i === 4 && k ? 1 - antara(k, 0, 0.35) : jam;

    // bayangan soal berputar 180 derajat mengelilingi garis: sama persis dengan hasil pencerminannya
    const terjawab = dijawab !== null;
    const terbuka = (i === 2 && k <= 0.02) || (i === 1 && k > 0.9 && terjawab) ? (terjawab ? 1 : jepit(selama(2) / 0.86)) : 0;
    sudut = dekat(sudut, terbuka, terjawab && i === 2 ? 3.4 : 9);
    const putar = jepit(sudut * 1.02) * Math.PI;
    const buka2 = Math.min(5, Math.floor(selama(2) / 0.172));
    if (buka2 !== langkah) saatPetunjuk((langkah = buka2));
    bayang.forEach(({ m, ukuran }, n) => {
      const o = pose[2].potong[n];
      m.visible = putar > 0.03;
      ukuran.set(o.w * 0.995, o.h * 0.995, o.d * 0.995);
      m.position.set(g2.mx + (o.x - g2.mx) * Math.cos(putar), o.y, -(o.x - g2.mx) * Math.sin(putar));
      m.rotation.y = putar;
    });

    lembar.position.set(kini.lembar.x, kini.lembar.y, kini.lembar.z);
    lembar.rotation.set(kini.lembar.rx, kini.lembar.ry, 0);
    lembar.visible = kini.lembar.y > -2.9 * H;
    if (i >= 4) {
      const huruf = Math.round(antara(selama(5), 0, 0.72) * RUMUS.length);
      const jadi = i > 5 || (i === 5 && q > 0.78);
      const ulangTabel = jadi !== hasil || huruf > 4 !== ketik > 4;
      if (huruf !== ketik) ((ketik = huruf), teksRumus.ulang());
      if (ulangTabel) ((hasil = jadi), teksLembar.ulang());
    }
    lantai.visible = garis.m.visible = true;
    lantai.position.y = kini.lantai;
    lantai.material.opacity = P.bayangan * (1 - kini.dalam) * buka * (i === 1 && k ? jepit(Math.abs(2 * k - 1) * 1.4) : 1);
    p.perender.setClearColor(senja(P, kini.dalam), 1);

    // Ambi
    const naikSoal = halus(jepit(sudut)) * (i === 2 ? 1 - e : 0);
    const lompatan = i === 3 ? 0 : Math.sin(Math.PI * e) * (hp ? 1.1 : 2.1);
    const A = kini.ambi; // di rak ia bergeser memberi jalan saat buku terakhir ditarik
    dudukan.position.set(A.x + (hp ? 0 : buku[buku.length - 1].naik * A.s * 0.75), A.y + lompatan + naikSoal * g2.c, A.z * (1 - naikSoal));
    dudukan.rotation.y = A.ry;
    dudukan.scale.setScalar(Math.max(0.001, A.s));
    dudukan.visible = buka > 0.3;
    const lolos = !subtes.some((s, j) => nilai[j] < s.ambang);
    const senang = (i === 1 && lolos) || (i === 2 && dijawab) || i === 6 || (i === 4 && q > 0.95) || (k > 0.12 && k < 0.88 && lompatan > 0);
    ambi.suasana(senang ? "bangga" : (i === 4 && q > 0.05) || (i === 2 && dijawab === false) || i === 1 ? "semangat" : "senang");
    const babak = i + (k > 0.94 ? 1 : 0);
    if (babak !== tadi && buka >= 1) {
      if (tadi < 0) ambi.lambaikan();
      else if (babak > tadi) ambi.lompatKe(undefined, 0.12, 0.2);
      tadi = babak;
      kataSapa = "";
    }
    ambi.lihat(lx, ly);
    ambi.perbarui(dt, terjaga);

    // teks
    const { lapis, blok, label, balon, sapa, kepala } = dom;
    const judulMuncul = halus(antara(tb, 0.5, 1.02));
    const isiMuncul = antara(tb, 0.75, 1.15);
    lapis.forEach((l, n) => {
      const o = (n === i ? 1 - antara(k, 0, 0.3) : n === i + 1 ? antara(k, 0.72, 1) : 0) * (n ? judulMuncul : 1);
      const geser = n === i ? -k * 90 : (1 - antara(k, 0.6, 1)) * 34;
      gaya(l, { opacity: o < 0.004 ? "0" : o.toFixed(3), translate: o < 0.004 ? "none" : `0 ${geser.toFixed(1)}px` });
    });
    const depan = k > 0.86 ? i + 1 : k > 0.15 ? -1 : i;
    if (depan !== aktif) {
      aktif = depan;
      lapis.forEach((l, n) => l.classList.toggle("aktif", n === depan));
      html.toggleAttribute("data-akhir", depan === 6);
    }
    gaya(blok["0a"], { opacity: judulMuncul.toFixed(3), transform: `translateY(${((1 - judulMuncul) * 28).toFixed(1)}px)` });
    gaya(blok["0b"], { opacity: isiMuncul.toFixed(3) });
    malam = dekat(malam, kini.dalam > 0.5 ? 1 : 0, 16);
    if (kepala) gaya(kepala, { opacity: isiMuncul.toFixed(3), translate: isiMuncul < 1 ? `0 ${((1 - halus(isiMuncul)) * -14).toFixed(1)}px` : "none", "--d": `${(malam * 100).toFixed(1)}%` });

    label.forEach((l, j) => {
      const o = (i === 0 ? 1 : i === 1 ? 1 - antara(k, 0, 0.2) : 0) * antara(tb, 0.85, 1.15) * (i === 0 && k ? Math.abs(1 - 2 * antara(k, 0.2, 0.8)) : 1);
      gaya(l, { opacity: o.toFixed(3) });
      if (!o) return;
      const nilaimu = i === 1 || k > 0.5;
      const b = kini.potong[j];
      // ikut turun bersama batangnya, supaya tidak tertutup kaki Ambi
      const t = layar(b.x, Math.min(hp ? (G.y - G.tebal / 2 + b.y - b.h / 2) / 2 : G.y - 1.25, b.y + b.h / 2 - ((hp ? 54 : 100) * H) / h), b.d / 2);
      isiTeks(l.children[1], String(nilaimu ? nilai[j] : subtes[j].ambang));
      isiTeks(l.children[2], nilaimu ? "nilaimu" : "ambang");
      gaya(l, { transform: `translate(${t.x.toFixed(1)}px, ${t.y.toFixed(1)}px) translate(-50%, ${hp ? -50 : -30}%)` });
    });

    sisaSapa -= dt;
    if (sisaSapa <= 0) kataSapa = "";
    const n = k > 0.5 ? i + 1 : i;
    const ucap = kataSapa || kata(n, n === i ? q : 0);
    if (ucap && balon.textContent !== ucap) {
      balon.textContent = ucap;
      lebarBalon = balon.offsetWidth; // hanya diukur saat kalimatnya berganti
    }
    gaya(balon, { opacity: ((ucap ? 1 : 0) * (1 - antara(k, 0, 0.15) * (1 - antara(k, 0.88, 1))) * (i ? 1 : antara(Math.abs(2 * loncat - 1), 0.25, 0.6)) * antara(tb, 1.1, 1.3)).toFixed(3) });
    const atasnya = layar(dudukan.position.x, dudukan.position.y + 2.62 * A.s, 0);
    const paruh = lebarBalon / 2 + 14;
    const kiri = jepit(atasnya.x, paruh, w - paruh);
    gaya(balon, { transform: `translate(${kiri.toFixed(1)}px, ${(atasnya.y - 14).toFixed(1)}px) translate(-50%, -100%)`, "--ekor": `${(atasnya.x - kiri).toFixed(1)}px` });
    const kakinya = layar(dudukan.position.x, dudukan.position.y, 0);
    const besar = Math.round(kakinya.y - atasnya.y);
    gaya(sapa, { width: `${besar}px`, height: `${besar}px`, transform: `translate(${kakinya.x.toFixed(0)}px, ${atasnya.y.toFixed(0)}px) translateX(-50%)` });

    const detik = Math.round(menit * 60 * (1 - jam));
    isiTeks(dom.waktu, `${String(Math.floor(detik / 60)).padStart(2, "0")}:${String(detik % 60).padStart(2, "0")}`);
    const soalKe = jam * totalSoal;
    const bagian = jam <= 0 || jam >= 1 ? -1 : soalKe < subtes[0].soal ? 0 : soalKe < subtes[0].soal + subtes[1].soal ? 1 : 2;
    dom.punggung.forEach((e, j) => gaya(e, { "--naik": buku[j].naik.toFixed(3), "z-index": buku[j].naik > 0.5 ? "1" : "0" }));
    dom.barisSubtes.forEach((l, j) => gaya(l, { opacity: bagian < 0 || bagian === j ? "1" : "0.7" }));
  }

  const p = pasang(kanvas, adegan, kamera, maju, susun);
  p.perender.shadowMap.enabled = true;
  p.perender.shadowMap.type = PCFShadowMap;
  arahkan(0.1, 0);

  /* ---------- Masukan ---------- */
  const keGulir = () => (tujuan = (scrollY / h) * 100);
  const gulir = () => (keGulir(), p.bangunkan(1500));
  const tunjuk = (e: PointerEvent) => {
    px = ((e.clientX / innerWidth) * 2 - 1) * 0.8;
    py = ((e.clientY / innerHeight) * 2 - 1) * 0.6;
    p.bangunkan(1400);
  };
  // teks babak lain tetap bisa dicapai papan ketik; begitu difokus, halaman bergulir ke babaknya
  const fokus = (e: FocusEvent) => {
    const el = e.target as HTMLElement;
    const n = dom?.lapis.findIndex((l) => l.contains(el)) ?? -1;
    if (n >= 0 && n !== aktif && el.matches(":focus-visible")) scrollTo({ top: (AWAL[n] * h) / 100, behavior: "instant" });
  };
  const tema = new MutationObserver(() => dom && (susun(w, hl), p.bangunkan(600)));
  let hentikanIseng = () => {};

  const padam = () => {
    if (!dom) return;
    hentikanIseng();
    tema.disconnect();
    removeEventListener("scroll", gulir);
    removeEventListener("pointermove", tunjuk);
    dom.akar.removeEventListener("focusin", fokus);
    for (const [el, c] of ingat) for (const n in c) el.style.removeProperty(n);
    ingat.clear();
    dom.lapis.forEach((l) => l.classList.remove("aktif"));
    dom.waktu.textContent = `${menit}:00`;
    html.removeAttribute("data-akhir");
    aktif = -1;
    dom = null;
  };

  return {
    kanvas,
    /** Memasang panggung pada halaman yang sedang tampil. `tunggu` = diam sebagai logo sampai layar pembuka tersingkir. */
    sambung(akar: HTMLElement, isi: { nilai: number[]; disentuh: boolean; dijawab: boolean | null; lapor: (nilai: number[]) => void; petunjuk: (langkah: number) => void; tunggu?: boolean }) {
      padam();
      terpecah = false;
      const semua = (s: string) => [...akar.querySelectorAll<HTMLElement>(s)];
      dom = {
        akar,
        lapis: semua("[data-babak]"),
        blok: Object.fromEntries(semua("[data-blok]").map((b) => [b.dataset.blok!, b])),
        label: semua(".label-batang"),
        punggung: semua(".punggung"),
        barisSubtes: semua(".baris-subtes"),
        alur: semua(".alur"),
        titik: semua(".titik"),
        waktu: semua(".waktu")[0],
        balon: semua(".balon-ambi")[0],
        sapa: semua(".sapa-ambi")[0],
        kepala: document.querySelector<HTMLElement>(".vt-header"),
        kaki: document.querySelector<HTMLElement>("footer"),
      };
      saatNilai = isi.lapor;
      saatPetunjuk = isi.petunjuk;
      langkah = -1;
      nilai = [...isi.nilai];
      tampil = [...isi.nilai];
      ({ disentuh, dijawab } = isi);
      menunggu = !!isi.tunggu;
      tb = menunggu ? 0 : 9;
      tadi = -1;
      sudut = 0;
      disorot = -1;
      lx = ly = px = py = 0;
      addEventListener("scroll", gulir, { passive: true });
      addEventListener("pointermove", tunjuk, { passive: true });
      akar.addEventListener("focusin", fokus);
      tema.observe(html, { attributeFilter: ["class"] });
      hentikanIseng = iseng(ambi, p.bangunkan, () => !ambi.terbang && !menunggu);
      h = dom.lapis[0].offsetHeight;
      g = keGulir();
      p.bangun();
    },
    /** Layar pembuka sudah menyingkir: logo membuka menjadi halaman, dalam satu gerakan. */
    mulai() {
      menunggu = false;
      g = keGulir();
      p.bangunkan(5000);
    },
    /** Nilai dari penggeser; peragaannya berhenti. */
    nilai(n: number[]) {
      nilai = [...n];
      disentuh = true;
      p.bangunkan(1600);
    },
    jawab(benar: boolean) {
      dijawab = benar;
      if (benar) ambi.lompatKe(undefined, 0.5, 0.5);
      p.bangunkan(3200);
    },
    sorot(i: number) {
      disorot = i;
      p.bangunkan(1200);
    },
    sapa() {
      kataSapa = pilihUcapan(UCAPAN.umum, kataSapa);
      sisaSapa = 5;
      if (!ambi.terbang) ambi.lompatKe(undefined, 0.55, 0.5);
      ambi.lambaikan();
      ambi.bicarakan(kataSapa.length / 34);
      p.bangunkan(6000);
      return kataSapa;
    },
    /** Tiap benda di kanvasnya sendiri, tepat di posisinya, supaya masing-masing bisa meluncur saat halaman menjelma.
        Di luar babak pertama hanya Ambi; benda lain di sana tidak punya pasangan di halaman lain. */
    pecah(): HTMLCanvasElement[] {
      if (!dom) return [];
      terpecah = false;
      g = keGulir();
      maju(0, false);
      const { i, k } = letak(g);
      const A = dudukan.position;
      const s = kini.ambi.s;
      const pusat = layar(A.x, A.y + 1.26 * s, A.z); // sebanding dengan bingkai kamera pasangAmbi, jadi ukurannya pas di halaman lain
      const sisi = 2 * Math.abs(pusat.y - layar(A.x, A.y + 2.9 * s, A.z).y);
      type Benda = { nama: string; o: Mesh | Group; x: number; y: number; w: number; h: number };
      const benda: Benda[] = [{ nama: "ambi", o: dudukan, x: pusat.x - sisi / 2, y: pusat.y - sisi / 2, w: sisi, h: sisi }];
      if (i === 0 && k < 0.05) {
        const kotakLayar = (o: { x: number; y: number; z: number }, lbr: number, tg: number, dlm: number) => {
          const t = [-1, 1].flatMap((a) => [-1, 1].flatMap((b) => [-1, 1].map((c) => layar(o.x + (a * lbr) / 2, o.y + (b * tg) / 2, o.z + (c * dlm) / 2))));
          const x0 = Math.max(0, Math.min(...t.map((q) => q.x)) - 1);
          const y0 = Math.max(0, Math.min(...t.map((q) => q.y)) - 1);
          return { x: x0, y: y0, w: Math.min(w, Math.max(...t.map((q) => q.x)) + 1) - x0, h: Math.min(hl, Math.max(...t.map((q) => q.y)) + 1) - y0 };
        };
        benda.unshift(
          ...kini.potong.slice(0, 3).map((o, n) => ({ nama: `batang-${n + 1}`, o: potong[n].m, ...kotakLayar(o, o.w, o.h, o.d) })),
          { nama: "garis", o: garis.m, ...kotakLayar(kini.garis, kini.garis.L, kini.garis.tebal, kini.garis.dalam) },
        );
        potong.slice(3).forEach(({ m }) => (m.visible = false));
      }
      const rasio = p.perender.getPixelRatio();
      const tampak = adegan.children.filter((o) => o.visible && !(o === langit || o === surya));
      p.perender.setClearAlpha(0);
      const potongan = benda.map(({ nama, o, ...k }) => {
        for (const lain of tampak) lain.visible = lain === o;
        p.gambar();
        const c = document.createElement("canvas");
        c.width = Math.ceil(k.w * rasio);
        c.height = Math.ceil(k.h * rasio);
        c.getContext("2d")!.drawImage(kanvas, k.x * rasio, k.y * rasio, k.w * rasio, k.h * rasio, 0, 0, c.width, c.height);
        c.style.cssText = `position:absolute;left:${k.x}px;top:${k.y}px;width:${k.w}px;height:${k.h}px`;
        c.dataset.jelma = nama;
        return c;
      });
      p.perender.setClearAlpha(1);
      for (const o of tampak) o.visible = !benda.some((b) => b.o === o);
      p.gambar();
      terpecah = true;
      return potongan;
    },
    /** Setelah menjelma: semua benda kembali ke satu kanvas. */
    satukan() {
      if (!terpecah) return;
      terpecah = false;
      maju(0, false);
      p.gambar();
      p.bangunkan(2000);
    },
    padam,
    tidur: () => (padam(), p.tidur()),
    lepas: () => (padam(), p.lepas()),
    async siapkan() {
      await Promise.all([`600 100px ${JUDUL}`, ...[400, 500, 600, 700].map((b) => `${b} 40px ${TEKS}`)].map((f) => document.fonts.load(f))).catch(() => {});
      buku.forEach((b) => b.tulisan.ulang());
      teksLembar.ulang();
      teksRumus.ulang();
      // bingkai pertama menggambar semua benda sekaligus, jadi bahannya siap sebelum pertama kali terlihat
      await new Promise<void>((ok) => void p.nyalakan(2500, ok));
    },
  };
}
export type KendaliBeranda = ReturnType<typeof pasangBeranda>;
