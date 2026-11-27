import { PageHero } from "@/components/page-hero";
import { Container, Label } from "@/components/ui";
import { FaqList } from "@/components/faq-list";
import { CtaBand } from "@/components/cta-band";
import { hotelFaqs, shirdiFaqs } from "@/data/content";
import { pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { faqSchema } from "@/lib/schema";

export const metadata = pageMeta({
  title: "FAQs | Alaukik Hotel Shirdi & Sai Baba Temple",
  description:
    "Answers about Alaukik Hotel Shirdi (distance to temple, rooms, check-in, food, parking, policies) and planning a visit to Sai Baba Temple: timings, aarti, passes and travel.",
  path: "/faq/",
});

export default function FaqPage() {
  return (
    <>
      <PageHero
        photo="lobby-lounge"
        photoAlt="Marble lobby and lounge at Alaukik Hotel Shirdi"
        label="Questions"
        title="Frequently asked questions"
        crumbs={[{ name: "FAQs", path: "/faq/" }]}
      />
      <section className="py-20 lg:py-28">
        <Container className="space-y-20 lg:space-y-28">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4"><Label n="01">Your Stay</Label><h2 className="mt-6 text-4xl">About Alaukik Hotel</h2></div>
            <div className="lg:col-span-7 lg:col-start-6">
              <FaqList faqs={hotelFaqs} withSchema={false} />
            </div>
          </div>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4"><Label n="02">Your Darshan</Label><h2 className="mt-6 text-4xl">Visiting Shirdi & Sai Baba Temple</h2></div>
            <div className="lg:col-span-7 lg:col-start-6">
              <FaqList faqs={shirdiFaqs} withSchema={false} />
            </div>
          </div>
          <JsonLd data={faqSchema([...hotelFaqs, ...shirdiFaqs])} />
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
