"use client";

import { useEffect, useState } from "react";
import { aartiSchedule, formatMinutes, toMinutes } from "@/data/aarti";

/** Current minutes past midnight in Shirdi (IST), whatever the visitor's timezone. */
function istNow() {
  const now = new Date();
  const ist = new Date(now.getTime() + (now.getTimezoneOffset() + 330) * 60000);
  return { date: ist, minutes: ist.getHours() * 60 + ist.getMinutes() };
}

function nextAarti() {
  const { date, minutes } = istNow();
  const aartis = aartiSchedule.filter((a) => a.isAarti && a.time !== "06:20");
  for (const a of aartis) {
    const m = toMinutes(a.time, date);
    if (m > minutes) return { name: a.name, at: formatMinutes(m), wait: m - minutes };
  }
  const first = aartis[0];
  const m = toMinutes(first.time, new Date(date.getTime() + 86400000));
  return { name: first.name, at: formatMinutes(m), wait: 1440 - minutes + m };
}

function inWords(mins: number) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return h ? `${h} hr ${m} min` : `${m} min`;
}

/** One quiet line: "Next: Shej Aarti at 10:00 PM, in 3 hr 12 min". Updates every 30 s. */
export function NextAarti({ className = "" }: { className?: string }) {
  const [next, setNext] = useState<ReturnType<typeof nextAarti> | null>(null);
  useEffect(() => {
    const tick = () => setNext(nextAarti());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 30000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  return (
    <p className={className}>
      {next ? (
        <>
          Next at the Samadhi Mandir: <span className="text-brass-light">{next.name}</span> at {next.at}, in {inWords(next.wait)}
        </>
      ) : (
        <>Four aartis daily: Kakad 5:15 AM · Madhyan 12 noon · Dhoop at sunset · Shej 10 PM</>
      )}
    </p>
  );
}
