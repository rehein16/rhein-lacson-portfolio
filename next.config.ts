import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Plain static site (no server needed): `npm run build` writes the finished site to /out
  output: "export",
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
