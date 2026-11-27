import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Alaukik Hotel Shirdi",
    short_name: "Alaukik",
    description: "Premium pure-veg hotel 200 m from Sai Baba Temple, Shirdi.",
    start_url: "/",
    display: "standalone",
    background_color: "#fbf7ef",
    theme_color: "#15110e",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
