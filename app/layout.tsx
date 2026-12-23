import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Literata, Plus_Jakarta_Sans } from "next/font/google";
import { JejakMenu } from "@/components/jejak-menu";
import { Luring } from "@/components/luring";
import { Morph } from "@/components/morph";
import { Pasang } from "@/components/pasang";
import { Pembuka, PembukaJelma } from "@/components/pembuka";
import { Providers } from "@/components/providers";
import "./globals.css";

// Sistem logo v1: Bricolage Grotesque untuk wordmark & judul, Plus Jakarta Sans untuk teks antarmuka.
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
// Literata dirancang untuk membaca di layar; dipakai hanya pada badan bacaan materi.
const literata = Literata({ subsets: ["latin"], variable: "--font-literata", display: "swap", preload: false });

export const metadata: Metadata = {
  title: { default: "Ambang · Latihan SKD & Excel", template: "%s · Ambang" },
  description: "Latihan SKD & Excel sampai lewat ambang batas.",
  // iOS tidak membaca display:standalone dari manifest; tanpa tanda ini ikon layar utama tetap membuka Safari biasa.
  appleWebApp: { capable: true, title: "Ambang" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f7fb" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1626" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning className={`${bricolage.variable} ${jakarta.variable} ${literata.variable}`}>
      <body className="min-h-dvh">
        <Providers>
          <Pembuka />
          <JejakMenu />
          <Morph />
          {children}
          <PembukaJelma />
          <Luring />
          <Pasang />
        </Providers>
      </body>
    </html>
  );
}
