import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Make sure the font files read by src/launchframe/server.tsx ship with every image route.
  outputFileTracingIncludes: {
    "/api/og": ["./public/fonts/*.woff"],
    "/opengraph-image": ["./public/fonts/*.woff"],
    "/twitter-image": ["./public/fonts/*.woff"],
  },
  turbopack: {
    // Pin the project root (prevents picking up a lockfile from a parent folder).
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
