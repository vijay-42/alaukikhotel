"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { Photo, type PhotoName } from "./photo";

export type HeroSlide = { name: PhotoName; alt: string; chapter: string; caption: string };

const INTERVAL = 6500; // ms each photo stays on screen

/**
 * Homepage banner: one screen tall, photos crossfade on a timer with a slow
 * settle-in zoom, and a row of bars shows the timer. Pauses on hover/focus.
 * Text passed as children stays on top throughout.
 */
export function ScrollHero({ slides, children }: { slides: HeroSlide[]; children: ReactNode }) {
  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const n = slides.length;

  useEffect(() => {
    const raf = requestAnimationFrame(() => setStarted(true));
    const t = setTimeout(() => setReady(true), 900); // load the other photos after the first
    return () => { cancelAnimationFrame(raf); clearTimeout(t); };
  }, []);

  const next = () => setActive((a) => (a + 1) % n);
  const play = { "--hs-time": `${INTERVAL}ms`, animationPlayState: paused ? "paused" : "running" } as CSSProperties;

  return (
    <section
      className="relative isolate h-svh min-h-[36rem] overflow-hidden bg-night text-paper"
      aria-label="Alaukik Hotel"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Photos, stacked; the active one fades in and slowly settles (own layer, always under the shade) */}
      <div className="absolute inset-0 z-0">
      {slides.map((s, k) => (
        <div
          key={s.name}
          className={`hs-slide absolute inset-0 overflow-hidden ${k === active ? "on" : ""} ${started && k === active ? "zoom" : ""}`}
          aria-hidden={k !== active}
        >
          {(k === 0 || ready) && <Photo name={s.name} alt={s.alt} fill preload={k === 0} sizes="100vw" className="object-cover" />}
        </div>
      ))}
      </div>

      <div aria-hidden className="hero-shade pointer-events-none absolute inset-0 z-[1]" />
      <div aria-hidden className="cine-vignette pointer-events-none absolute inset-0 z-[1]" />

      {children}

      {/* Drives autoplay (always rendered, so it also runs where the bars are hidden) */}
      <span key={`timer-${active}`} aria-hidden className="hs-timer" style={play} onAnimationEnd={next} />

      {/* Slide indicator: one bar per photo; the current one fills with the timer */}
      <nav
        aria-label="Banner photos"
        className="fade-in absolute right-6 top-24 z-10 hidden sm:right-10 sm:block lg:right-16 xl:right-[max(4rem,calc((100vw-90rem)/2+4rem))] xl:bottom-[8.5rem] xl:top-auto xl:w-[19rem]"
        style={{ "--d": "0.8s" } as CSSProperties}
      >
        <p className="label hidden text-[0.62rem] text-paper/60 xl:block" aria-live="polite">
          <span className="text-brass-light">{String(active + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")} · {slides[active].chapter}
        </p>
        <p key={active} className="caption-swap mt-2 hidden font-display text-xl leading-snug xl:block">
          {slides[active].caption}
        </p>
        <ol className="flex gap-1.5 xl:mt-5">
          {slides.map((s, k) => (
            <li key={s.name} className="flex-1">
              <button
                type="button"
                onClick={() => setActive(k)}
                aria-current={k === active}
                aria-label={`${s.chapter}: ${s.caption}`}
                className="group block w-8 py-2 xl:w-full"
              >
                <span className="relative block h-[2px] overflow-hidden bg-paper/25 transition-colors group-hover:bg-paper/45">
                  {k < active && <span className="absolute inset-0 bg-brass-light" />}
                  {k === active && <span key={`fill-${active}`} className="hs-fill absolute inset-0 origin-left bg-brass-light" style={play} />}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </nav>
    </section>
  );
}
