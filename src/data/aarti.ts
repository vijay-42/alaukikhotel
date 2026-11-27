// Daily schedule at Shri Sai Baba Samadhi Mandir (Indian Standard Time).
// Set by Shri Saibaba Sansthan Trust; may change on festivals.
export type AartiItem = {
  time: string; // "HH:MM" 24h IST, or "sunset"
  name: string;
  note: string;
  isAarti: boolean;
};

export const aartiSchedule: AartiItem[] = [
  { time: "04:45", name: "Temple Opens", note: "The Samadhi Mandir doors open before dawn.", isAarti: false },
  { time: "05:00", name: "Bhupali", note: "Morning devotional song to awaken the day.", isAarti: false },
  { time: "05:15", name: "Kakad Aarti", note: "The first aarti of the day, sung at dawn.", isAarti: true },
  { time: "05:50", name: "Mangal Snan", note: "Holy bath of Baba's idol in the Samadhi Mandir.", isAarti: false },
  { time: "06:20", name: "Aarti 'Shirdi Majhe Pandharpur'", note: "Short aarti after the holy bath.", isAarti: true },
  { time: "06:25", name: "Darshan Begins", note: "General darshan in the Samadhi Mandir (till about 9:00 PM).", isAarti: false },
  { time: "12:00", name: "Madhyan Aarti", note: "Noon aarti, followed by naivedya.", isAarti: true },
  { time: "sunset", name: "Dhoop Aarti", note: "Evening aarti at sunset; the time shifts with the seasons.", isAarti: true },
  { time: "22:00", name: "Shej Aarti", note: "Night aarti as Baba is put to rest.", isAarti: true },
  { time: "23:15", name: "Temple Closes", note: "Doors close after the final prayers.", isAarti: false },
];

const SHIRDI = { lat: 19.7667, lng: 74.4771 };

/** Approximate sunset for Shirdi on a given date, in minutes after IST midnight. */
export function shirdiSunsetMinutes(date: Date): number {
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  const day = Math.floor((date.getTime() - start) / 86400000);
  const rad = Math.PI / 180;
  const g = ((2 * Math.PI) / 365) * (day - 1);
  const eqTime =
    229.18 *
    (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const decl =
    0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const ha = Math.acos(Math.cos(90.833 * rad) / (Math.cos(SHIRDI.lat * rad) * Math.cos(decl)) - Math.tan(SHIRDI.lat * rad) * Math.tan(decl)) / rad;
  const sunsetUtc = 720 - 4 * (SHIRDI.lng - ha) - eqTime;
  return Math.round(sunsetUtc + 330); // IST = UTC + 5:30
}

export function toMinutes(time: string, date: Date) {
  if (time === "sunset") return shirdiSunsetMinutes(date);
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

export function formatMinutes(mins: number) {
  const h = Math.floor(mins / 60) % 24;
  const m = mins % 60;
  const ampm = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${ampm}`;
}
