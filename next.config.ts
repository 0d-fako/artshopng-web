import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Pin the workspace root (a stray lockfile in the user's home dir otherwise
  // confuses Next's auto-detection).
  turbopack: { root: path.resolve(".") },
  images: {
    // Remote imagery from the original mockups (Google-hosted). Add your own
    // CMS/asset-host patterns here once the backend is connected.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**",
      },
    ],
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
