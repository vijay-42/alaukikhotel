import { PageHero } from "@/components/page-hero";
import { Photo } from "@/components/photo";
import { Container, Reveal, Label, Button } from "@/components/ui";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { attractions } from "@/data/content";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Places to Visit in Shirdi & Nearby | Things to Do",
  description:
    "Top places to visit in and around Shirdi: Samadhi Mandir, Dwarkamai, Chavadi, Lendi Baug, Sai Heritage Village, Prasadalaya, Shani Shingnapur and the Godavari river.",
  path: "/see-and-do/",
  image: "/images/temple-shikhar-960.webp",
});

export default function SeeAndDoPage() {
  return (
    <>
      <PageHero
        photo="godavari"
        photoAlt="Coracle boat on the Godavari river at sunset, near Shirdi"
        label="Explore Shirdi"
        title="Places to visit in and around Shirdi"
        intro="Most of Shirdi's sacred places are a short walk from the hotel. For Shani Shingnapur, Nashik and Ellora, our travel desk arranges a car."
        crumbs={[{ name: "Explore Shirdi", path: "/see-and-do/" }]}
      />

      <section className="py-20 lg:py-32">
        <Container>
          <ol className="border-t border-line">
            {attractions.map((a, i) => (
              <Reveal key={a.name} as="li" className="grid gap-6 border-b border-line py-10 sm:grid-cols-[12rem_1fr] lg:grid-cols-[4rem_18rem_1fr_14rem] lg:items-center lg:gap-10">
                <span className="hidden font-display text-2xl text-stone lg:block">{String(i + 1).padStart(2, "0")}</span>
                <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                  <Photo name={a.photo} alt={a.name} fill sizes="(min-width: 1024px) 18rem, (min-width: 640px) 12rem, 100vw" className="object-cover" />
                </div>
                <div>
                  <h2 className="text-3xl">{a.name}</h2>
                  <p className="mt-3 max-w-xl text-ink-2">{a.description}</p>
                </div>
                <p className="text-sm text-stone sm:col-start-2 lg:col-start-auto lg:text-right">{a.distance}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-sand py-20">
        <Container className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Label>Travel desk</Label>
            <h2 className="mt-6 text-4xl sm:text-5xl">Day trips, arranged for you</h2>
            <p className="mt-6 max-w-xl text-ink-2">
              Shani Shingnapur, Nashik and Trimbakeshwar, Ellora and Grishneshwar Jyotirlinga. Tell us where you would like to go
              and we will arrange a car and driver.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Button href="/packages/">Darshan tours</Button>
            <Button href={`tel:${site.phone.tel}`} variant="outline">Call the desk</Button>
          </div>
        </Container>
      </section>

      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Places to visit in and around Shirdi",
          itemListElement: attractions.map((a, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: { "@type": "TouristAttraction", name: a.name, description: a.description },
          })),
        }}
      />
    </>
  );
}
