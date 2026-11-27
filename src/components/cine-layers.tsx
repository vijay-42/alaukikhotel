/**
 * Film-style overlays for hero banners: a one-time golden light sweep,
 * an edge vignette and fine film grain. Place above the photo, below the text.
 */
export function CineLayers() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
      <div className="cine-vignette absolute inset-0" />
      <div className="cine-sweep absolute inset-0" />
      <div className="cine-grain absolute -inset-1/2" />
    </div>
  );
}
