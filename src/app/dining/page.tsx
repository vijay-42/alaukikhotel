import { PageHero } from "@/components/page-hero";
import { Photo, type PhotoName } from "@/components/photo";
import { Container, Button, Reveal, Label } from "@/components/ui";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { reviews } from "@/data/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Aroma Pure Veg Restaurant Near Sai Baba Temple, Shirdi",
  description:
    "Aroma at Alaukik Hotel is a pure vegetarian restaurant near Sai Baba Temple, Shirdi, serving breakfast buffets, thalis, Punjabi, South Indian and Jain food. View the menu.",
  path: "/dining/",
  image: "/images/aroma-buffet-1280.webp",
});

const faqs = [
  {
    q: "Is Aroma restaurant pure vegetarian?",
    a: "Yes. Aroma at Alaukik Hotel is 100% pure vegetarian. It serves Punjabi, South Indian and Jain dishes, thalis and a breakfast buffet, prepared fresh in a hygienic kitchen.",
  },
  {
    q: "Is Jain food available at Aroma?",
    a: "Yes, Jain food without onion and garlic is available at Aroma. Please tell our team when ordering so it can be prepared separately.",
  },
  {
    q: "Can non-resident guests eat at Aroma?",
    a: "Yes. Aroma welcomes families and devotees who are not staying at the hotel, for breakfast, lunch and dinner. It is a short walk from Sai Baba Temple.",
  },
  {
    q: "Is room service available?",
    a: "Yes. Hotel guests can order from Aroma's menu through room service during restaurant hours.",
  },
];

// Grid of 3 columns on desktop, 2 on mobile; spans are chosen so both fill with no gaps
const photos: { name: PhotoName; alt: string; cls: string }[] = [
  { name: "aroma-entrance", alt: "Glass entrance to Aroma restaurant with plants and warm lighting", cls: "col-span-2" },
  { name: "aroma-buffet-counter", alt: "Breakfast buffet counter with fruit, cereals and juices", cls: "row-span-2" },
  { name: "aroma-fruits", alt: "Carved watermelon and fresh fruit", cls: "" },
  { name: "aroma-tea", alt: "Tea and coffee station at breakfast", cls: "" },
  { name: "aroma-buffet-2", alt: "Hot buffet line beside a green living wall", cls: "col-span-2" },
  { name: "aroma-spread", alt: "Breakfast counter with juices, fruit and cereals", cls: "col-span-2 lg:col-span-1 lg:row-span-2" },
  { name: "aroma-dining", alt: "Dining tables at Aroma restaurant", cls: "col-span-2" },
];

export default function DiningPage() {
  return (
    <>
      <PageHero
        photo="aroma-buffet"
        photoAlt="Aroma pure veg restaurant with green walls and warm wood at Alaukik Hotel"
        label="Aroma · Pure Vegetarian Restaurant"
        title="Pure vegetarian dining near Sai Baba Temple"
        intro="Breakfast before darshan, a thali at noon, dinner after Shej Aarti. Punjabi, South Indian and Jain food, cooked fresh."
        crumbs={[{ name: "Dining", path: "/dining/" }]}
      >
        <div className="mt-10">
          <Button href="/aroma-menu.pdf" variant="light">View the menu (PDF)</Button>
        </div>
      </PageHero>

      <section className="py-20 lg:py-32">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <Label n="01">The restaurant</Label>
          </Reveal>
          <Reveal className="lg:col-span-8">
            <p className="font-display text-3xl leading-[1.3] sm:text-[2.5rem]">
              Aroma is a calm room of warm wood and living green walls, a few minutes from the Samadhi Mandir.
            </p>
            <div className="mt-10 grid gap-8 text-ink-2 sm:grid-cols-2">
              <p>
                The kitchen is entirely vegetarian. We cook with good ingredients and keep the menu familiar: North Indian
                curries and breads, South Indian breakfasts, full thalis and Jain dishes on request.
              </p>
              <p>
                Families staying elsewhere are welcome for breakfast, lunch and dinner. Hotel guests can also order from the
                menu through room service during restaurant hours.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="pb-20 lg:pb-32">
        <Container className="grid auto-rows-[14rem] grid-cols-2 gap-4 sm:auto-rows-[20rem] lg:grid-cols-3 lg:auto-rows-[24rem]">
          {photos.map((p) => (
            <Reveal key={p.name} className={`relative overflow-hidden bg-sand ${p.cls}`}>
              <Photo name={p.name} alt={p.alt} fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover" />
            </Reveal>
          ))}
        </Container>
      </section>

      <section className="border-y border-line bg-sand py-16">
        <Container className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Kitchen", "100% vegetarian"],
            ["Cuisine", "North Indian, South Indian, Jain"],
            ["Meals", "Breakfast, lunch, dinner"],
            ["Room service", "During restaurant hours"],
          ].map(([k, v]) => (
            <div key={k}>
              <p className="label text-stone">{k}</p>
              <p className="mt-2 font-display text-2xl">{v}</p>
            </div>
          ))}
        </Container>
      </section>

      <section className="py-20 lg:py-32">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <Label n="02">Guests say</Label>
          </Reveal>
          <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:col-span-9">
            {reviews.slice(0, 4).map((r) => (
              <Reveal key={r.text} as="blockquote" className="border-t border-line pt-6 font-display text-2xl leading-snug">
                “{r.text}”
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-line py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Label n="03">Questions</Label>
            <h2 className="mt-6 text-4xl">Dining at Aroma</h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <FaqList faqs={faqs} />
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
