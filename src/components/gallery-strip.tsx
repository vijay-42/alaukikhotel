"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Photo, type PhotoName } from "./photo";

type Item = { name: PhotoName; alt: string; caption: string };

/** Horizontal photo strip (drag, swipe or arrows) that opens a full-screen viewer on click. */
export function GalleryStrip({ items, title }: { items: Item[]; title: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => setProgress(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth));
    el.addEventListener("scroll", onScroll, { passive: true });

    let down = false, startX = 0, startLeft = 0;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      down = true; dragged.current = false; startX = e.clientX; startLeft = el.scrollLeft;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5 && !dragged.current) { dragged.current = true; el.classList.add("dragging"); }
      if (dragged.current) el.scrollLeft = startLeft - dx;
    };
    const onUp = () => { down = false; el.classList.remove("dragging"); };
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  // Viewer: keyboard controls and scroll lock
  useEffect(() => {
    if (open === null) return;
    window.__lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((n) => (n === null ? n : (n + 1) % items.length));
      if (e.key === "ArrowLeft") setOpen((n) => (n === null ? n : (n - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      window.__lenis?.start();
    };
  }, [open, items.length]);

  const go = (dir: number) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.7, behavior: "smooth" });
  const arrow = "grid h-12 w-12 place-items-center border border-ink/25 text-lg transition-colors duration-300 hover:bg-ink hover:text-paper disabled:opacity-30";
  const lbBtn = "grid h-14 w-14 place-items-center border border-paper/30 text-xl text-paper transition-colors hover:bg-paper hover:text-ink";

  return (
    <div>
      <div className="mx-auto flex max-w-[90rem] items-end justify-between gap-6 px-6 sm:px-10 lg:px-16">
        {title}
        <div className="hidden gap-2 sm:flex">
          <button type="button" className={arrow} onClick={() => go(-1)} disabled={progress <= 0.01} aria-label="Previous photos">←</button>
          <button type="button" className={arrow} onClick={() => go(1)} disabled={progress >= 0.99} aria-label="Next photos">→</button>
        </div>
      </div>

      <div
        ref={ref}
        className="strip mt-12 flex snap-x snap-mandatory scroll-pl-6 gap-5 overflow-x-auto px-6 sm:scroll-pl-10 sm:px-10 lg:scroll-pl-16 lg:px-16"
        aria-label="Photos of the hotel"
      >
        {items.map((g, n) => (
          <figure key={g.name} className="w-[78vw] shrink-0 snap-start sm:w-[30rem] lg:w-[36rem]">
            <button
              type="button"
              className="group relative block aspect-[4/3] w-full overflow-hidden bg-paper"
              onClick={() => !dragged.current && setOpen(n)}
              aria-label={`Open photo: ${g.caption}`}
            >
              <Photo name={g.name} alt={g.alt} fill sizes="(min-width: 1024px) 36rem, (min-width: 640px) 30rem, 78vw" className="object-cover transition-[scale] duration-[1.4s] ease-[var(--ease-out-soft)] group-hover:scale-[1.05]" />
            </button>
            <figcaption className="mt-3 flex justify-between text-sm text-stone">
              <span>{g.caption}</span>
              <span className="tabular-nums">{String(n + 1).padStart(2, "0")}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mx-auto mt-10 max-w-[90rem] px-6 sm:px-10 lg:px-16">
        <div className="h-px bg-ink/15">
          <div className="h-px origin-left bg-ink transition-transform duration-200" style={{ transform: `scaleX(${Math.max(0.12, progress)})` }} />
        </div>
      </div>

      {open !== null && (
        <div className="lightbox fixed inset-0 z-[80] flex flex-col bg-night/95 text-paper" role="dialog" aria-modal="true" aria-label="Photo viewer">
          <div className="flex items-center justify-between px-6 py-5 sm:px-10">
            <p className="label tabular-nums text-paper/60">{String(open + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</p>
            <button type="button" onClick={() => setOpen(null)} className="label text-paper/80 hover:text-paper" autoFocus>Close ✕</button>
          </div>
          <div className="relative flex-1" onClick={() => setOpen(null)}>
            <div key={open} className="lightbox-img absolute inset-4 sm:inset-x-24 sm:inset-y-4">
              <Photo name={items[open].name} alt={items[open].alt} fill sizes="90vw" className="object-contain" />
            </div>
          </div>
          <div className="flex items-center justify-between gap-6 px-6 py-6 sm:px-10">
            <button type="button" className={lbBtn} onClick={() => setOpen((open - 1 + items.length) % items.length)} aria-label="Previous photo">←</button>
            <p className="font-display text-2xl">{items[open].caption}</p>
            <button type="button" className={lbBtn} onClick={() => setOpen((open + 1) % items.length)} aria-label="Next photo">→</button>
          </div>
        </div>
      )}
    </div>
  );
}
