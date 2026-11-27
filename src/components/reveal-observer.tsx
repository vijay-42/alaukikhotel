"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * One observer for the whole page: adds `.in` to [data-reveal] elements as they
 * scroll into view. Photo reveals start fully clipped (which the browser treats
 * as invisible), so for those we watch the parent element instead.
 */
export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    const targets = new Map<Element, HTMLElement[]>();
    document.querySelectorAll<HTMLElement>("[data-reveal]:not(.in)").forEach((el) => {
      const watch = el.dataset.reveal === "photo" && el.parentElement ? el.parentElement : el;
      targets.set(watch, [...(targets.get(watch) ?? []), el]);
    });
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          targets.get(e.target)?.forEach((el) => el.classList.add("in"));
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    targets.forEach((_, t) => io.observe(t));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
