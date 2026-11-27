import { PageHero } from "@/components/page-hero";
import { Photo } from "@/components/photo";
import { Container, Reveal, Label, TextLink } from "@/components/ui";
import { CtaBand } from "@/components/cta-band";
import { pageMeta } from "@/lib/seo";
import { whatsappLink } from "@/lib/site";

export const metadata = pageMeta({
  title: "Ananta Gallery | Sai Baba Gift Shop in Shirdi",
  description:
    "Shop Sai Baba idols, photo frames, pooja items, religious books and Shirdi souvenirs at Ananta Gallery, the gift shop inside Alaukik Hotel near Sai Baba Temple.",
  path: "/ananta-gallery/",
  image: "/images/ananta-gallery-1280.webp",
});

const items = [
  "Sai Baba idols and statues",
  "Photographs and frames",
  "Religious books",
  "Pooja materials",
  "Devotional gifts",
  "Shirdi souvenirs",
  "Handicrafts and décor",
  "Travel essentials",
];

export default function AnantaGalleryPage() {
  return (
    <>
      <PageHero
        photo="ananta-gallery"
        photoAlt="Shelves of Sai Baba idols and devotional gifts at Ananta Gallery, Alaukik Hotel"
        label="Ananta Gallery"
        title="A Sai Baba gift shop, inside the hotel"
        intro="Idols, frames, pooja items and keepsakes to take home, chosen with care and fairly priced."
        crumbs={[{ name: "Ananta Gallery", path: "/ananta-gallery/" }]}
      />

      <section className="py-20 lg:py-32">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal variant="photo" className="relative aspect-[4/5] overflow-hidden bg-sand lg:col-span-6">
            <Photo name="sai-baba-murti" alt="Shri Sai Baba murti adorned with garlands" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-8 lg:pt-12">
            <Label n="01">In the shop</Label>
            <h2 className="mt-6 text-4xl sm:text-5xl">Browse calmly, before or after darshan</h2>
            <p className="mt-6 text-ink-2">
              There is no need to bargain through crowded lanes. Ananta Gallery is on the hotel premises and open to guests and visitors.
            </p>
            <ul className="mt-10 grid border-t border-line sm:grid-cols-2">
              {items.map((i) => (
                <li key={i} className="border-b border-line py-3">{i}</li>
              ))}
            </ul>
            <div className="mt-10">
              <TextLink href={whatsappLink("Om Sai Ram 🙏 I'd like to know about items available at Ananta Gallery.")}>Ask about an item</TextLink>
            </div>
          </Reveal>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
