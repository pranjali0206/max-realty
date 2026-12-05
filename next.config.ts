import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Cache Components / Partial Prefetching are off: they make every page hang on Cloudflare Workers
  // ("Error 1101"). All pages are prerendered, so the site does not need them.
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
