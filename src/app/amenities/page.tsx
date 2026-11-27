import { PageHero } from "@/components/page-hero";
import { Photo, type PhotoName } from "@/components/photo";
import { Container, Reveal, Label } from "@/components/ui";
import { CtaBand } from "@/components/cta-band";
import { amenityGroups } from "@/data/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Hotel Amenities in Shirdi | Free Parking, Driver Stay & Wi-Fi",
  description:
    "Amenities at Alaukik Hotel Shirdi: free parking, free driver accommodation, free Wi-Fi, lift, 24×7 power backup, doctor on call, airport transfers and darshan tours.",
  path: "/amenities/",
});

// One photo per amenity group, in the same order as amenityGroups
const photos: { name: PhotoName; alt: string }[] = [
  { name: "tea-tray", alt: "In-room tea and coffee tray with snacks and drinking water" },
  { name: "check-in", alt: "Guest checking in at the 24-hour front desk" },
  { name: "hotel-exterior", alt: "Alaukik Hotel building with parking in front" },
];

const highlights: { name: PhotoName; alt: string; title: string; text: string }[] = [
  { name: "wifi", alt: "Wi-Fi symbol", title: "Free high-speed Wi-Fi", text: "In every room and across the hotel." },
  { name: "parking", alt: "Car key held up beside a parked car", title: "Free parking & driver rooms", text: "Secure parking under CCTV, and a free room for your driver." },
  { name: "smoking-area", alt: "Ashtray in a designated smoking area", title: "Smoking area on every floor", text: "Rooms stay smoke-free; a designated area is close by." },
];

export default function AmenitiesPage() {
  return (
    <>
      <PageHero
        photo="lobby"
        photoAlt="Marble lobby with crystal chandelier at Alaukik Hotel Shirdi"
        label="Amenities"
        title="Everything taken care of"
        intro="Free parking and driver rooms, a doctor on call and a front desk that never closes, so the only thing to plan is your darshan."
        crumbs={[{ name: "Amenities", path: "/amenities/" }]}
      />

      <section className="border-b border-line pt-20 pb-16 lg:pt-28 lg:pb-24">
        <Container className="grid gap-10 sm:grid-cols-3 sm:gap-6">
          {highlights.map((h, i) => (
            <Reveal key={h.name} delay={i * 100}>
              <div className="relative aspect-[16/10] overflow-hidden bg-sand">
                <Photo name={h.name} alt={h.alt} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
              </div>
              <h2 className="mt-5 text-2xl">{h.title}</h2>
              <p className="mt-2 text-ink-2">{h.text}</p>
            </Reveal>
          ))}
        </Container>
      </section>

      <section className="py-20 lg:py-32">
        <Container className="space-y-20 lg:space-y-28">
          {amenityGroups.map((g, i) => (
            <div key={g.title} className="grid gap-10 lg:grid-cols-12 lg:gap-8">
              <Reveal variant="photo" className="relative aspect-[3/2] overflow-hidden bg-sand lg:col-span-5">
                <Photo name={photos[i].name} alt={photos[i].alt} fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" />
              </Reveal>
              <Reveal className="lg:col-span-6 lg:col-start-7">
                <Label n={`0${i + 1}`}>{g.title}</Label>
                <ul className="mt-6 grid border-t border-line sm:grid-cols-2 sm:gap-x-8">
                  {g.items.map((it) => (
                    <li key={it} className="border-b border-line py-3.5 text-ink-2">{it}</li>
                  ))}
                </ul>
              </Reveal>
            </div>
          ))}
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
