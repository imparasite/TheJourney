import type { NextConfig } from "next";

/**
 * Static export (no server). `out/` is the deployable folder.
 *
 * For GitHub Pages project sites (https://<user>.github.io/<repo>/) build with
 *   NEXT_PUBLIC_BASE_PATH=/<repo> npm run build
 * Leave it unset for Vercel, Netlify or a custom domain.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  // Let `npm run dev` be opened from the LAN address (e.g. http://192.168.x.x:3000, or a phone
  // on the same Wi-Fi). Without this, Next.js blocks the dev scripts and the page never hydrates.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*"],
  // Cache Components / Partial Prefetching are not supported with static export.
  cacheComponents: false,
  partialPrefetching: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
