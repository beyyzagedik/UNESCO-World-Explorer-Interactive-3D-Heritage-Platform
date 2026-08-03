import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A stray lockfile in the home directory otherwise wins root inference.
  turbopack: { root: import.meta.dirname },
  images: {
    // Photography is resolved from Wikimedia; flags come from flagcdn.
    remotePatterns: [
      { protocol: "https", hostname: "upload.wikimedia.org" },
      { protocol: "https", hostname: "flagcdn.com" },
    ],
    formats: ["image/avif", "image/webp"],
    // Full-bleed hero images need a higher tier than the v16 default of [75].
    qualities: [70, 82],
  },
};

export default nextConfig;
