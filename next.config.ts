import type { NextConfig } from "next";

/**
 * Next.js configuration for static-export portfolio site.
 * Configured for Firebase Hosting (static files in `out/`).
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
