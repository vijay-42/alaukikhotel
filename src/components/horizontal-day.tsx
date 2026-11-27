"use client";

import { useEffect, useRef } from "react";
import { Photo, type PhotoName } from "./photo";

export type DayMoment = { when: string; title: string; text: string; photo: PhotoName; alt: string };

/**
 * "A day at Alaukik": on desktop the section pins while vertical scrolling
 * slides the story sideways. On phones it is a simple swipeable row.
 */
export function HorizontalDay({ moments, intro }: { moments: DayMoment[]; intro: React.ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = section.current!, t = track.current!, b = bar.current!;
    const mq = matchMedia("(min-width: 1024px)");
    let distance = 0, raf = 0;

    const measure = () => {
      if (!mq.matches) {
        s.style.height = "";
        t.style.transform = "";
        return;
      }
      distance = Math.max(0, t.scrollWidth - window.innerWidth);
      s.style.height = `${window.innerHeight + distance}px`;
      update();
    };
    const update = () => {
      raf = 0;
      if (!mq.matches) return;
      const top = s.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, -top / Math.max(1, distance)));
      t.style.transform = `translate3d(${-p * distance}px,0,0)`;
      b.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    mq.addEventListener("change", measure);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      mq.removeEventListener("change", measure);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={section} className="relative bg-night text-paper" aria-label="A day at Alaukik">
      <div className="overflow-hidden lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-center">
        <div
          ref={track}
          className="strip flex snap-x snap-mandatory scroll-pl-6 gap-6 overflow-x-auto px-6 py-24 sm:scroll-pl-10 will-change-transform sm:px-10 lg:snap-none lg:gap-10 lg:overflow-visible lg:px-16 lg:py-0"
          style={{ cursor: "auto" }}
        >
          <div className="w-[82vw] shrink-0 snap-start self-center sm:w-[26rem] lg:w-[30rem]">{intro}</div>
          {moments.map((m, i) => (
            <article key={m.title} className="w-[78vw] shrink-0 snap-start sm:w-[24rem] lg:w-[28rem]">
              <div className={`relative overflow-hidden bg-ink ${i % 2 ? "aspect-[4/5] lg:mt-16" : "aspect-[4/5] lg:mb-16"}`}>
                <Photo name={m.photo} alt={m.alt} fill sizes="(min-width: 1024px) 28rem, 78vw" className="object-cover" />
              </div>
              <p className="label mt-6 text-brass-light">{String(i + 1).padStart(2, "0")} · {m.when}</p>
              <h3 className="mt-3 text-3xl">{m.title}</h3>
              <p className="mt-3 text-paper/65">{m.text}</p>
            </article>
          ))}
          <div className="w-6 shrink-0 lg:w-16" aria-hidden />
        </div>
        <div className="mx-6 mt-10 hidden h-px bg-paper/15 sm:mx-10 lg:mx-16 lg:block">
          <div ref={bar} className="h-px origin-left scale-x-0 bg-brass-light" />
        </div>
      </div>
    </section>
  );
}
