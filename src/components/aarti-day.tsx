"use client";

import { useEffect, useRef, useState } from "react";
import { aartiSchedule, formatMinutes, toMinutes } from "@/data/aarti";

const START = 4 * 60; // 4:00 AM
const END = 24 * 60; // midnight

function istNow() {
  const now = new Date();
  const ist = new Date(now.getTime() + (now.getTimezoneOffset() + 330) * 60000);
  return { date: ist, minutes: ist.getHours() * 60 + ist.getMinutes() };
}

const pct = (m: number) => ((Math.min(END, Math.max(START, m)) - START) / (END - START)) * 100;

/**
 * A day at the Samadhi Mandir: a timeline from 4 AM to midnight with every
 * aarti marked and a live "now" marker (Shirdi time). Click a marker for details.
 */
export function AartiDay() {
  const [now, setNow] = useState<{ date: Date; minutes: number } | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const strip = useRef<HTMLDivElement>(null);
  const centred = useRef(false);

  // On narrow screens the timeline scrolls sideways: bring "now" into view once
  useEffect(() => {
    const el = strip.current;
    if (!now || !el || centred.current || el.scrollWidth <= el.clientWidth) return;
    centred.current = true;
    const x = (pct(now.minutes) / 100) * el.scrollWidth;
    el.scrollLeft = Math.max(0, x - el.clientWidth * 0.35);
  }, [now]);

  useEffect(() => {
    const tick = () => setNow(istNow());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 30000);
    return () => { clearTimeout(first); clearInterval(id); };
  }, []);

  const date = now?.date ?? new Date();
  const items = aartiSchedule
    .filter((a) => a.time !== "06:20" && a.name !== "Mangal Snan" && a.name !== "Bhupali")
    .map((a) => ({ ...a, m: toMinutes(a.time, date) }));

  const nextIndex = now ? items.findIndex((a) => a.isAarti && a.m > now.minutes) : -1;
  const active = picked ?? (nextIndex >= 0 ? nextIndex : 0);
  const sel = items[active];
  const wait = now && sel.m > now.minutes ? sel.m - now.minutes : null;

  return (
    <div>
      {/* Selected item */}
      <div className="grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <p className="label text-paper/50">
            {picked === null && nextIndex >= 0 ? "Next at the Samadhi Mandir" : picked === null ? "Tomorrow begins with" : "Daily schedule"}
          </p>
          <p className="mt-3 font-display text-4xl sm:text-5xl">
            {sel.name}
          </p>
          <p className="mt-2 max-w-md text-paper/60">{sel.note}</p>
        </div>
        <div className="sm:text-right">
          <p className="font-display text-4xl text-brass-light sm:text-5xl">
            {sel.time === "sunset" ? `≈ ${formatMinutes(sel.m)}` : formatMinutes(sel.m)}
          </p>
          {wait !== null && (
            <p className="mt-2 text-sm text-paper/60">in {Math.floor(wait / 60) ? `${Math.floor(wait / 60)} hr ` : ""}{wait % 60} min · Shirdi time</p>
          )}
        </div>
      </div>

      {/* Timeline */}
      <div ref={strip} className="strip timeline-fade -mx-6 mt-14 overflow-x-auto px-6 pb-2 sm:mx-0 sm:px-0" style={{ cursor: "auto" }}>
        <div className="relative min-w-[44rem] pb-24 pt-10">
          <div className="absolute inset-x-0 top-10 h-px bg-paper/20" />
          {now && (
            <div className="absolute top-10 h-px bg-brass-light transition-[width] duration-1000" style={{ width: `${pct(now.minutes)}%` }} />
          )}
          {/* Hour ticks */}
          {[4, 8, 12, 16, 20, 24].map((h) => (
            <span key={h} className={`absolute top-16 whitespace-nowrap text-[0.65rem] tracking-[0.14em] text-paper/35 ${h === 4 ? "" : h === 24 ? "-translate-x-full" : "-translate-x-1/2"}`} style={{ left: `${pct(h * 60)}%` }}>
              {h === 12 ? "NOON" : h === 24 ? "MIDNIGHT" : `${h > 12 ? h - 12 : h} ${h >= 12 ? "PM" : "AM"}`}
            </span>
          ))}
          {/* Markers */}
          {items.map((a, i) => (
            <button
              key={a.name}
              type="button"
              onClick={() => setPicked(i === picked ? null : i)}
              onMouseEnter={() => setPicked(i)}
              className="group absolute top-10 -translate-x-1/2 -translate-y-1/2 p-2"
              style={{ left: `${pct(a.m)}%` }}
              aria-label={`${a.name} at ${formatMinutes(a.m)}`}
              aria-pressed={i === active}
            >
              <span
                className={`block rotate-45 transition-all duration-500 ${
                  a.isAarti ? "h-3 w-3" : "h-2 w-2"
                } ${i === active ? "scale-150 bg-brass-light" : a.isAarti ? "bg-paper group-hover:bg-brass-light" : "bg-paper/40 group-hover:bg-paper"}`}
              />
              {a.isAarti && (
                <span className={`absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-xs transition-colors -top-6 ${i === active ? "text-brass-light" : "text-paper/60"}`}>
                  {a.name.replace(" Aarti", "").replace("Aarti 'Shirdi Majhe Pandharpur'", "")}
                </span>
              )}
            </button>
          ))}
          {/* Now marker */}
          {now && now.minutes >= START && (
            <div className="pointer-events-none absolute top-7 -translate-x-1/2" style={{ left: `${pct(now.minutes)}%` }}>
              <span className="block h-[3.6rem] w-px bg-brass-light" />
              <span className="label absolute top-[3.9rem] left-1/2 -translate-x-1/2 text-[0.6rem] text-brass-light">Now</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
