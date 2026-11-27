"use client";

import { useState, useSyncExternalStore } from "react";
import { site, whatsappLink } from "@/lib/site";
import { rooms } from "@/data/rooms";

const noop = () => () => {};

function iso(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function addDay(date: string) {
  const d = new Date(`${date}T12:00:00`);
  d.setDate(d.getDate() + 1);
  return iso(d);
}

/** Dates + guests, then a ready-written enquiry on WhatsApp (or straight to online booking). */
export function BookingBar() {
  // "Today" is read in the browser so the static HTML never shows a stale day.
  const today = useSyncExternalStore(noop, () => iso(new Date()), () => "");
  const [pickedIn, setCheckIn] = useState<string>();
  const [pickedOut, setCheckOut] = useState<string>();
  const [guests, setGuests] = useState("2 Adults");
  const [room, setRoom] = useState(rooms[0].name);
  const checkIn = pickedIn ?? today;
  const checkOut = pickedOut ?? (checkIn ? addDay(checkIn) : "");

  const message = `Om Sai Ram 🙏\nI'd like to check availability at Alaukik Hotel, Shirdi.\n\nRoom: ${room}\nCheck-in: ${checkIn}\nCheck-out: ${checkOut}\nGuests: ${guests}`;

  const cell = "flex min-w-0 flex-1 flex-col justify-center px-6 py-4 lg:py-0";
  const lab = "label text-[0.68rem] text-stone";
  const input = "mt-1 w-full bg-transparent font-display text-xl text-ink outline-none";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        window.open(whatsappLink(message), "_blank", "noopener");
      }}
      className="flex flex-col divide-y divide-line border border-line bg-paper lg:h-24 lg:flex-row lg:divide-x lg:divide-y-0"
      aria-label="Check availability"
    >
      <label className={cell}>
        <span className={lab}>Arrive</span>
        <input type="date" className={input} value={checkIn} min={today} onChange={(e) => setCheckIn(e.target.value)} required />
      </label>
      <label className={cell}>
        <span className={lab}>Depart</span>
        <input type="date" className={input} value={checkOut} min={checkIn} onChange={(e) => setCheckOut(e.target.value)} required />
      </label>
      <label className={`${cell} lg:flex-[1.3]`}>
        <span className={lab}>Room</span>
        <select className={input} value={room} onChange={(e) => setRoom(e.target.value)}>
          {rooms.map((r) => <option key={r.slug}>{r.name}</option>)}
        </select>
      </label>
      <label className={cell}>
        <span className={lab}>Guests</span>
        <select className={input} value={guests} onChange={(e) => setGuests(e.target.value)}>
          {["1 Adult", "2 Adults", "2 Adults, 1 Child", "3 Adults", "2 Adults, 2 Children", "4 Adults", "Group (5+)"].map((g) => <option key={g}>{g}</option>)}
        </select>
      </label>
      <div className="flex">
        <button type="submit" className="label flex-1 bg-ink px-8 py-5 text-paper transition-colors duration-300 hover:bg-brass lg:py-0">
          Enquire
        </button>
        <a href={site.bookingUrl} target="_blank" rel="noopener" className="label flex flex-1 items-center justify-center bg-brass px-8 py-5 text-paper transition-colors duration-300 hover:bg-ink lg:py-0">
          Book Online
        </a>
      </div>
    </form>
  );
}
