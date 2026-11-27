import { PageHero } from "@/components/page-hero";
import { Photo } from "@/components/photo";
import { Container, Reveal, Label } from "@/components/ui";
import { CtaBand } from "@/components/cta-band";
import { distances } from "@/data/content";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "About Alaukik Hotel | Family-Friendly Hotel Near Sai Baba Temple",
  description:
    "About Alaukik Hotel Shirdi: a family-friendly, pure-vegetarian hotel 200 m from Sai Baba Temple that has welcomed 20,000+ devotees with warm, personal hospitality.",
  path: "/about-us/",
  image: "/images/lobby-1280.webp",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        photo="alaukik-signage"
        photoAlt="Glowing Alaukik Hotel signage at the entrance in Shirdi"
        label="About the Hotel"
        title="A hotel for pilgrims, run like a home"
        crumbs={[{ name: "About", path: "/about-us/" }]}
      />

      <section className="py-20 lg:py-32">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <Label n="01">Our story</Label>
          </Reveal>
          <Reveal className="lg:col-span-8">
            <p className="font-display text-3xl leading-[1.3] sm:text-[2.5rem]">
              <span className="text-brass">Alaukik</span> is the Marathi and Sanskrit word for something beyond the everyday.
              Devotees use it to describe darshan. We try to make the rest of the visit feel the same way.
            </p>
            <div className="mt-12 grid gap-8 text-ink-2 sm:grid-cols-2">
              <p>
                In more than {site.yearsOpen.replace("+", "")} years we have welcomed {site.guestsServed} guests: families travelling
                with grandparents, couples on their first pilgrimage together, and groups who come back every Guru Purnima.
              </p>
              <p>
                Our rooms are clean and quiet, our kitchen is pure vegetarian, and someone is at the front desk at every hour, for an
                early check-in, a darshan pass, or a car to Shani Shingnapur.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="pb-20 lg:pb-32">
        <Container className="grid grid-cols-2 gap-4 lg:grid-cols-12">
          <Reveal variant="photo" className="relative col-span-2 aspect-[3/2] overflow-hidden bg-sand lg:col-span-7">
            <Photo name="reception" alt="Reception desk with marble counter" fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
          </Reveal>
          <Reveal variant="photo" className="relative aspect-[4/5] overflow-hidden bg-sand lg:col-span-5 lg:aspect-auto">
            <Photo name="sai-portrait-lobby" alt="Portrait of Sai Baba in the hotel lobby" fill sizes="(min-width: 1024px) 40vw, 50vw" className="object-cover" />
          </Reveal>
          <Reveal variant="photo" className="relative aspect-[4/5] overflow-hidden bg-sand lg:hidden">
            <Photo name="guests" alt="Guests and families at Alaukik Hotel" fill sizes="50vw" className="object-cover" />
          </Reveal>
        </Container>
      </section>

      <section className="bg-night py-20 text-paper lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Label n="02" light>Getting here</Label>
            <h2 className="mt-6 text-4xl">Distances from the hotel</h2>
          </div>
          <dl className="border-t border-paper/15 lg:col-span-7 lg:col-start-6">
            {distances.map((d) => (
              <div key={d.place} className="grid grid-cols-[6rem_1fr] gap-4 border-b border-paper/15 py-5 sm:grid-cols-[8rem_1fr_auto]">
                <dd className="font-display text-2xl text-brass-light sm:text-3xl">{d.distance}</dd>
                <dt className="self-center">{d.place}</dt>
                <dd className="col-start-2 text-sm text-paper/60 sm:col-start-auto sm:self-center">{d.time}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Label n="03">Recognition</Label>
            <h2 className="mt-6 text-4xl">Awards from Agoda and Booking.com</h2>
            <p className="mt-6 text-ink-2">
              Rated {site.ratings.google} on Google and {site.ratings.tripadvisor} on Tripadvisor, with traveller review awards from
              Agoda ({site.ratings.agoda}) and Booking.com ({site.ratings.bookingCom}).
            </p>
          </div>
          <Reveal variant="photo" className="relative aspect-[3/2] overflow-hidden bg-sand lg:col-span-7 lg:col-start-6">
            <Photo name="awards" alt="Agoda and Booking.com traveller review award certificates for Alaukik Hotel" fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
          </Reveal>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
