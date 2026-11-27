import { Photo } from "./photo";
import { Button, Reveal } from "./ui";
import { site, whatsappLink, fullAddress } from "@/lib/site";

/** Closing section on every page: book, call, or find us. */
export function CtaBand({ title = "Stay close to Baba." }: { title?: string }) {
  return (
    <section className="grid bg-sand lg:grid-cols-2">
      <div className="relative aspect-[4/3] lg:aspect-auto">
        <Photo name="alaukik-signage" alt="Alaukik Hotel signage lit up in the evening" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
      <Reveal className="px-6 py-20 sm:px-12 lg:px-20 lg:py-28">
        <p className="label text-brass">Reservations</p>
        <h2 className="mt-5 max-w-md text-4xl sm:text-5xl">{title}</h2>
        <p className="mt-6 max-w-md text-ink-2">
          Book directly for our best rate. Our front desk is open 24 hours for early arrivals, darshan advice and airport pick-ups.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href={site.bookingUrl}>Book a Room</Button>
          <Button href={whatsappLink()} variant="outline">WhatsApp</Button>
        </div>
        <dl className="mt-14 grid gap-6 border-t border-ink/15 pt-8 text-sm sm:grid-cols-2">
          <div>
            <dt className="label text-stone">Telephone</dt>
            <dd className="mt-1"><a href={`tel:${site.phone.tel}`} className="font-display text-2xl">{site.phone.display}</a></dd>
          </div>
          <div>
            <dt className="label text-stone">Address</dt>
            <dd className="mt-1 text-ink-2"><a href={site.mapsUrl} target="_blank" rel="noopener">{fullAddress}</a></dd>
          </div>
        </dl>
      </Reveal>
    </section>
  );
}
