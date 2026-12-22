// Membuat ikon PWA dari LogoMark (components/ui.tsx) agar ikon dan logo tidak pernah berbeda.
// Jalankan: node scripts/buat-ikon.mjs
import sharp from "sharp";

const BG = "#0b1626"; // --bg gelap
const FG = "#f4f7fb"; // --fg gelap
const AKSEN = "#e8b13a"; // --accent terang

// Lebar mark 68x64 persis seperti viewBox LogoMark; isi mengambil `porsi` bagian dari kanvas.
const svg = (porsi, radius) => {
  const s = (512 * porsi) / 68;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="${radius}" fill="${BG}"/>
  <g transform="translate(${(512 - 68 * s) / 2} ${(512 - 64 * s) / 2}) scale(${s})">
    <rect x="7" y="14" width="12" height="50" fill="${FG}"/>
    <rect x="28" y="0" width="12" height="64" fill="${FG}"/>
    <rect x="49" y="7" width="12" height="57" fill="${FG}"/>
    <rect x="0" y="24" width="68" height="4.5" fill="${AKSEN}"/>
  </g>
</svg>`;
};

const tulis = (jalur, sumber, ukuran) =>
  sharp(Buffer.from(sumber)).resize(ukuran, ukuran).png().toFile(jalur);

// Ikon biasa diberi sudut tumpul; ikon maskable harus penuh dan isinya kecil agar tidak terpotong topeng.
await tulis("public/ikon-192.png", svg(0.62, 96), 192);
await tulis("public/ikon-512.png", svg(0.62, 96), 512);
await tulis("public/ikon-maskable-512.png", svg(0.46, 0), 512);
// iOS membulatkan sendiri sudut ikon layar utama dan tidak menopengnya: latar penuh persegi, isi sebesar ikon biasa.
await tulis("app/apple-icon.png", svg(0.62, 0), 180);
console.log("Ikon PWA dibuat di public/ dan app/apple-icon.png");
