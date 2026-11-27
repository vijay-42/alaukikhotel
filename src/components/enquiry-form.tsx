"use client";

import { useState } from "react";
import { site, whatsappLink } from "@/lib/site";

/** Static-site enquiry form: composes the message and opens WhatsApp or email. */
export function EnquiryForm() {
  const [f, setF] = useState({ name: "", phone: "", dates: "", guests: "", message: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  const body = `Om Sai Ram 🙏\nName: ${f.name}\nPhone: ${f.phone}\nDates: ${f.dates}\nGuests: ${f.guests}\n\n${f.message}`;

  const input =
    "mt-2 w-full border-0 border-b border-ink/25 bg-transparent px-0 py-3 text-ink outline-none transition-colors focus:border-ink";
  const label = "label text-[0.68rem] text-stone";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        window.open(whatsappLink(body), "_blank", "noopener");
      }}
      className="grid gap-x-8 gap-y-7 sm:grid-cols-2"
    >
      <label className="block">
        <span className={label}>Your name</span>
        <input required autoComplete="name" className={input} value={f.name} onChange={set("name")} />
      </label>
      <label className="block">
        <span className={label}>Phone</span>
        <input required type="tel" autoComplete="tel" className={input} value={f.phone} onChange={set("phone")} />
      </label>
      <label className="block">
        <span className={label}>Travel dates</span>
        <input placeholder="e.g. 12–14 Dec" className={input} value={f.dates} onChange={set("dates")} />
      </label>
      <label className="block">
        <span className={label}>Guests</span>
        <input placeholder="e.g. 2 adults, 1 child" className={input} value={f.guests} onChange={set("guests")} />
      </label>
      <label className="block sm:col-span-2">
        <span className={label}>Message</span>
        <textarea rows={4} className={input} value={f.message} onChange={set("message")} placeholder="Room preference, airport pick-up, darshan help…" />
      </label>
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <button
          type="submit"
          className="label bg-ink px-8 py-4 text-paper transition-colors duration-300 hover:bg-brass"
        >
          Send on WhatsApp
        </button>
        <a
          href={`mailto:${site.emailReservations}?subject=${encodeURIComponent("Room enquiry – Alaukik Hotel")}&body=${encodeURIComponent(body)}`}
          className="label border border-ink/30 px-8 py-4 text-ink transition-colors duration-300 hover:bg-ink hover:text-paper"
        >
          Send by Email
        </a>
      </div>
    </form>
  );
}
