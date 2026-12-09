import type { NextConfig } from "next";

// Set by the GitHub Pages workflow ("/skaira" for a project page,
// empty for a custom domain or local builds).
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Static HTML export for GitHub Pages (writes to ./out).
  output: "export",
  basePath,
  // Emit /route/index.html so Pages serves /route/ without rewrites.
  trailingSlash: true,
  // Pages has no image optimization server.
  images: { unoptimized: true },
  // Cache Components and Partial Prefetching are not supported with
  // output: "export" (see node_modules/next/dist/docs/app/guides/static-exports.md).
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
