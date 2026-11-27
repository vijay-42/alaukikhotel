import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { Container, Button } from "@/components/ui";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { guides, getGuide } from "@/data/guides";
import { articleSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shirdi-guide/[slug]">) {
  const g = getGuide((await params).slug);
  if (!g) return {};
  return pageMeta({ title: g.title, description: g.description, path: `/shirdi-guide/${g.slug}/`, image: `/images/${g.photo}-1280.webp` });
}

export default async function GuidePage({ params }: PageProps<"/shirdi-guide/[slug]">) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const path = `/shirdi-guide/${g.slug}/`;
  const others = guides.filter((x) => x.slug !== g.slug);

  return (
    <>
      <PageHero
        photo={g.photo}
        photoAlt={g.title}
        label="Shirdi Guide"
        title={g.title}
        crumbs={[
          { name: "Shirdi Guide", path: "/shirdi-guide/" },
          { name: g.title, path },
        ]}
      />
      <article className="py-16 lg:py-24">
        <Container className="max-w-3xl">
          <p className="label text-stone">
            Updated <time dateTime={g.updated}>{new Date(g.updated).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</time> · by the Alaukik Hotel team
          </p>
          <div className="mt-8 border-y border-line py-8">
            <p className="label text-brass">In short</p>
            <p className="mt-4 font-display text-2xl leading-snug sm:text-[1.75rem]">{g.answer}</p>
          </div>
          <div className="prose-hotel mt-4">
            {g.sections.map((s) => (
              <section key={s.h}>
                <h2>{s.h}</h2>
                {s.p?.map((t) => <p key={t}>{t}</p>)}
                {s.list && (
                  <ul>
                    {s.list.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                )}
              </section>
            ))}
            <h2>Stay 200 metres from the temple</h2>
            <p>
              Alaukik Hotel is a pure-vegetarian hotel about 200 metres from Shri Sai Baba Samadhi Mandir, with family rooms, free
              parking and free driver accommodation. See our <Link href="/rooms/">rooms</Link> or the{" "}
              <Link href="/temple-timings/">daily aarti schedule</Link>.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href={site.bookingUrl}>Book a room</Button>
            <Button href="/shirdi-guide/" variant="outline">More guides</Button>
          </div>

          <aside className="mt-20 border-t border-line pt-10">
            <p className="label text-brass">Keep reading</p>
            <ul className="mt-5 space-y-3">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/shirdi-guide/${o.slug}/`} className="font-display text-2xl hover:text-brass">{o.title}</Link>
                </li>
              ))}
            </ul>
          </aside>
        </Container>
      </article>
      <CtaBand />
      <JsonLd data={articleSchema({ title: g.title, description: g.description, path, image: g.photo, updated: g.updated })} />
    </>
  );
}
