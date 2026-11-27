import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Photo } from "@/components/photo";
import { Container, Reveal } from "@/components/ui";
import { CtaBand } from "@/components/cta-band";
import { guides } from "@/data/guides";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Shirdi Travel Guide | Plan Your Sai Baba Darshan",
  description:
    "Plan your Shirdi pilgrimage: how to reach Shirdi, the best time to visit, temple and aarti timings, festivals and places to see, from a hotel 200 m from Sai Baba Temple.",
  path: "/shirdi-guide/",
});

const extra = [
  { href: "/temple-timings/", title: "Sai Baba Temple Timings & Aarti Schedule", description: "The full daily schedule with a live countdown to the next aarti.", photo: "samadhi-mandir" as const },
  { href: "/see-and-do/", title: "Places to Visit in & around Shirdi", description: "Dwarkamai, Chavadi, Lendi Baug, Shani Shingnapur and more.", photo: "shani-shingnapur" as const },
];

export default function GuideIndex() {
  const items = [
    ...guides.map((g) => ({ href: `/shirdi-guide/${g.slug}/`, title: g.title, description: g.description, photo: g.photo })),
    ...extra,
  ];
  return (
    <>
      <PageHero
        photo="samadhi-mandir"
        photoAlt="Shri Sai Baba idol in the Samadhi Mandir, Shirdi"
        label="Shirdi Guide"
        title="Plan your pilgrimage to Shirdi"
        intro="Practical advice from a team that works 200 metres from the Samadhi Mandir."
        crumbs={[{ name: "Shirdi Guide", path: "/shirdi-guide/" }]}
      />
      <section className="py-20 lg:py-28">
        <Container className="grid gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {items.map((g, i) => (
            <Reveal key={g.href} delay={(i % 3) * 100} as="article">
              <Link href={g.href} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                  <Photo name={g.photo} alt={g.title} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <h2 className="mt-6 text-3xl">{g.title}</h2>
                <p className="mt-3 text-ink-2">{g.description}</p>
                <span className="link mt-5">Read →</span>
              </Link>
            </Reveal>
          ))}
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
