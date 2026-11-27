import Link from "next/link";
import { ViewTransition } from "react";
import { PageHero } from "@/components/page-hero";
import { Photo } from "@/components/photo";
import { Container, Button, Reveal, TextLink } from "@/components/ui";
import { CtaBand } from "@/components/cta-band";
import { rooms } from "@/data/rooms";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Rooms Near Sai Baba Temple | Deluxe Double, Triple & Family Rooms",
  description:
    "Choose from Deluxe Double, Triple and Family rooms at Alaukik Hotel, 200 m from Sai Baba Temple, Shirdi. AC, king beds, tea/coffee maker, safe locker and free Wi-Fi.",
  path: "/rooms/",
});

export default function RoomsPage() {
  return (
    <>
      <PageHero
        photo="double-4"
        photoAlt="Softly lit Deluxe Double Room at Alaukik Hotel Shirdi"
        label="Rooms"
        title="Rooms near Sai Baba Temple"
        intro="Three room types, each air-conditioned and quiet, with king-size bedding, a tea and coffee tray and a safe."
        crumbs={[{ name: "Rooms", path: "/rooms/" }]}
      />

      <section className="py-20 lg:py-32">
        <Container className="space-y-24 lg:space-y-36">
          {rooms.map((room, i) => (
            <article key={room.slug} className="grid gap-10 lg:grid-cols-12 lg:gap-8">
              <Reveal variant="photo" className={`lg:col-span-7 ${i % 2 ? "lg:order-2 lg:col-start-6" : ""}`}>
                <Link href={`/rooms/${room.slug}/`} className="group relative block aspect-[4/3] overflow-hidden bg-sand">
                  <ViewTransition name={`room-${room.slug}`} share="morph" default="none">
                  <div className="absolute inset-0">
                  <Photo
                    name={room.photos[0].name}
                    alt={room.photos[0].alt}
                    fill
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover transition-[scale] duration-[1.4s] ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
                  />
                  </div>
                  </ViewTransition>
                </Link>
              </Reveal>
              <Reveal className={`flex flex-col justify-center lg:col-span-4 ${i % 2 ? "lg:order-1 lg:col-start-1" : "lg:col-start-9"}`}>
                <p className="label text-brass">{room.idealFor}</p>
                <h2 className="mt-4 text-5xl sm:text-6xl">{room.name}</h2>
                <p className="mt-6 text-ink-2">{room.description}</p>
                <dl className="mt-8 border-t border-line text-sm">
                  {[
                    ["Guests", `${room.guests}, or ${room.maxGuests} with an extra bed`],
                    ["Beds", room.beds],
                    ...(room.size ? [["Size", room.size]] : []),
                  ].map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[6rem_1fr] border-b border-line py-3">
                      <dt className="text-stone">{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-10 flex flex-wrap items-center gap-8">
                  <Button href={site.bookingUrl}>Check availability</Button>
                  <TextLink href={`/rooms/${room.slug}/`}>Details</TextLink>
                </div>
              </Reveal>
            </article>
          ))}
        </Container>
      </section>

      <section className="border-t border-line bg-sand py-16">
        <Container className="grid gap-8 sm:grid-cols-3">
          {[
            ["Check-in", "2:00 PM", "Early check-in on request"],
            ["Check-out", "12:00 noon", "Late check-out on request"],
            ["Children", "Under 5 stay free", "Extra bed ₹1,500 + GST"],
          ].map(([k, v, n]) => (
            <div key={k}>
              <p className="label text-stone">{k}</p>
              <p className="mt-2 font-display text-3xl">{v}</p>
              <p className="mt-1 text-sm text-stone">{n}</p>
            </div>
          ))}
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
