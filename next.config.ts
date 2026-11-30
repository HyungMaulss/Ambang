import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // NEXT_DIST_DIR memungkinkan build produksi berjalan berdampingan dengan `next dev` tanpa saling menimpa folder .next
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
