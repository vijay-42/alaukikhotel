import type { NextConfig } from "next";

// Fully static site: `npm run build` writes plain HTML/CSS/JS to ./out,
// which can be uploaded to any web host.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [384, 640, 960, 1280, 1600, 2000],
    imageSizes: [96, 192, 256],
  },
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
