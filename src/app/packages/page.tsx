import { PageHero } from "@/components/page-hero";
import { Container, Reveal, Label, Button } from "@/components/ui";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { tourItinerary } from "@/data/content";
import { pageMeta } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";

export const metadata = pageMeta({
  title: "Shirdi Darshan Tour Packages | 3 Days / 2 Nights with Ellora & Shani Shingnapur",
  description:
    "3 days / 2 nights Shirdi package from Bangalore, Chennai or Hyderabad: stay at Alaukik Hotel, airport transfers, Sai Baba darshan, Ellora, Grishneshwar and Shani Shingnapur.",
  path: "/packages/",
  image: "/images/hotel-exterior-1280.webp",
});

const includes = [
  "Deluxe room at Alaukik Hotel",
  "Shirdi airport pick-up and drop",
  "Car and driver for sightseeing",
  "Breakfast and dinner at Aroma",
  "Darshan guidance from our team",
  "Free parking and driver stay",
];

export default function PackagesPage() {
  return (
    <>
      <PageHero
        photo="family-1"
        photoAlt="Deluxe Family Room with two king beds at Alaukik Hotel Shirdi"
        label="Darshan Tours"
        title="Three days in Shirdi, planned for you"
        intro="Your stay, airport transfers, darshan at the Samadhi Mandir and a day to Ellora, Grishneshwar Jyotirlinga and Shani Shingnapur."
        crumbs={[{ name: "Darshan Tours", path: "/packages/" }]}
      />

      <section className="py-20 lg:py-32">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <aside className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <Label>Signature package</Label>
            <h2 className="mt-6 text-5xl">3 days, 2 nights</h2>
            <p className="mt-6 text-ink-2">
              Popular with families flying in from Bangalore, Chennai and Hyderabad. Groups of any size, and the route can be changed to suit you.
            </p>
            <div className="mt-10 flex flex-col gap-3">
              <Button href={whatsappLink("Om Sai Ram 🙏 I'm interested in the 3 Days / 2 Nights Shirdi darshan package. Please share details.")}>
                Enquire on WhatsApp
              </Button>
              <Button href={`tel:${site.phone.tel}`} variant="outline">Call {site.phone.display}</Button>
            </div>
          </aside>

          <div className="lg:col-span-7 lg:col-start-6">
            <ol className="border-t border-line">
              {tourItinerary.map((d) => (
                <Reveal key={d.day} as="li" className="grid gap-4 border-b border-line py-10 sm:grid-cols-[8rem_1fr]">
                  <p className="font-display text-2xl text-brass">{d.day}</p>
                  <div>
                    <h3 className="text-3xl">{d.title}</h3>
                    <p className="mt-4 text-ink-2">{d.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>

            <Reveal className="mt-16">
              <h3 className="text-2xl">Usually included</h3>
              <ul className="mt-5 grid border-t border-line sm:grid-cols-2 sm:gap-x-8">
                {includes.map((x) => <li key={x} className="border-b border-line py-3.5 text-ink-2">{x}</li>)}
              </ul>
              <p className="mt-6 text-sm text-stone">
                Final inclusions and price are confirmed at booking. Flights, entry tickets and darshan passes are not included unless agreed.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-sand py-20">
        <Container className="max-w-3xl">
          <Label>Other trips</Label>
          <h2 className="mt-6 text-4xl">Nashik, Trimbakeshwar and more</h2>
          <p className="mt-6 text-ink-2">
            Our travel desk also arranges day trips to Nashik and Trimbakeshwar, half-days to Shani Shingnapur and local Shirdi
            darshan by car. Ask at reception or call ahead.
          </p>
        </Container>
      </section>

      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristTrip",
          name: "Shirdi Darshan Package: 3 Days / 2 Nights",
          description: metadata.description,
          touristType: ["Pilgrims", "Families", "Groups"],
          provider: { "@id": `${site.url}/#hotel` },
          itinerary: {
            "@type": "ItemList",
            itemListElement: tourItinerary.map((d, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: { "@type": "TouristAttraction", name: d.title, description: d.text },
            })),
          },
        }}
      />
    </>
  );
}
