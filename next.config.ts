import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // ponytail: images go out as-is from /public (largest ~220 KB). Vercel's Image Optimization
  // quota ran out and every uncached /_next/image answered 402, so covers vanished.
  // Pre-resize thumbnails at build time if page weight ever matters more than the quota.
  images: { unoptimized: true },
  // Route changes run as React view transitions: a work cover morphs into its case hero
  // (components/media/cover-morph.tsx). Browsers without the API just navigate.
  experimental: { viewTransition: true },
};

export default nextConfig;
