import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { rooms } from "@/data/rooms";
import { guides } from "@/data/guides";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "monthly" | "yearly" = "monthly", images?: string[]) => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
    ...(images ? { images: images.map((i) => `${site.url}/images/${i}-1280.webp`) } : {}),
  });

  return [
    page("/", 1, "weekly", ["hotel-exterior", "lobby", "double-1"]),
    page("/rooms/", 0.9, "monthly", ["double-4"]),
    ...rooms.map((r) => page(`/rooms/${r.slug}/`, 0.85, "monthly", r.photos.map((p) => p.name))),
    page("/temple-timings/", 0.9, "weekly", ["samadhi-mandir"]),
    page("/dining/", 0.8, "monthly", ["aroma-buffet", "aroma-spread"]),
    page("/packages/", 0.8),
    page("/see-and-do/", 0.7),
    page("/amenities/", 0.7),
    page("/ananta-gallery/", 0.6, "monthly", ["ananta-gallery"]),
    page("/about-us/", 0.6),
    page("/contact/", 0.7),
    page("/faq/", 0.7),
    page("/shirdi-guide/", 0.7, "weekly"),
    ...guides.map((g) => page(`/shirdi-guide/${g.slug}/`, 0.7, "monthly", [g.photo])),
    page("/terms/", 0.3, "yearly"),
  ];
}
