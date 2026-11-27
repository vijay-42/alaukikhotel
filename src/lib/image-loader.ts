import manifest from "@/data/image-manifest.json";

type Entry = { widths: number[] };
const images = manifest as Record<string, Entry>;

// `src` is a photo name like "lobby". Pick the smallest pre-built WebP
// that is at least as wide as the browser asked for.
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  const entry = images[src];
  if (!entry) return src;
  const w = entry.widths.find((x) => x >= width) ?? entry.widths[entry.widths.length - 1];
  return `/images/${src}-${w}.webp`;
}
