import type { MetadataRoute } from "next";

// Warna diambil dari token tema terang di app/globals.css (--bg) agar bilah sistem menyatu dengan halaman.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ambang · Latihan SKD & Excel",
    short_name: "Ambang",
    description: "Latihan SKD & Excel sampai lewat ambang batas.",
    lang: "id",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f4f7fb",
    theme_color: "#f4f7fb",
    icons: [
      { src: "/ikon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/ikon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/ikon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
