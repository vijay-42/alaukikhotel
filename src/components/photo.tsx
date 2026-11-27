import Image from "next/image";
import manifest from "@/data/image-manifest.json";

type Entry = { width: number; height: number };
const images = manifest as Record<string, Entry>;
export type PhotoName = keyof typeof manifest;

type Props = {
  name: PhotoName;
  alt: string;
  sizes?: string;
  preload?: boolean;
  fill?: boolean;
  className?: string;
};

/** Responsive WebP photo from public/images (built by `npm run images`). */
export function Photo({ name, alt, sizes = "100vw", preload, fill, className }: Props) {
  const img = images[name];
  const common = {
    src: name,
    sizes,
    preload,
    fetchPriority: preload ? ("high" as const) : undefined,
    loading: preload ? ("eager" as const) : ("lazy" as const),
    className,
  };
  return fill ? (
    <Image {...common} alt={alt} fill />
  ) : (
    <Image {...common} alt={alt} width={img.width} height={img.height} />
  );
}
