import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // Vercel's free image-optimization quota ran out (402 on /_next/image,
  // 2026-12-06). Files in /public are already small, so serve them as-is.
  images: { unoptimized: true },
};

export default nextConfig;
