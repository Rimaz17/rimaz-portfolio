import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page here is static and every project path is known at build time,
  // so Cache Components and Partial Prefetching are left off.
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
