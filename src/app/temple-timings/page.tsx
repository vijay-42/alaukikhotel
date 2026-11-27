import { PageHero } from "@/components/page-hero";
import { Photo } from "@/components/photo";
import { Container, Reveal, Label, TextLink } from "@/components/ui";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { NextAarti } from "@/components/next-aarti";
import { aartiSchedule, formatMinutes, toMinutes } from "@/data/aarti";
import { shirdiFaqs } from "@/data/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Shirdi Sai Baba Temple Timings & Aarti Schedule (Daily)",
  description:
    "Sai Baba Temple, Shirdi timings: opens 4:45 AM, Kakad Aarti 5:15 AM, Madhyan Aarti 12 noon, Dhoop Aarti at sunset, Shej Aarti 10 PM, closes 11:15 PM. See the next aarti time.",
  path: "/temple-timings/",
  image: "/images/samadhi-mandir-1080.webp",
});

const poojas = [
  {
    name: "Shri Sai Satyanarayan Pooja",
    text: "Inspired by a healing described in the Shri Sai Satcharita. Held in the Satyanarayan Hall in four batches daily, with extra sessions on full-moon days. Devotees receive a coconut and sheera prasad.",
  },
  {
    name: "Abhishek Pooja",
    text: "Performed on the idol of Shri Sai in the Mukhdarshan Hall, in two batches daily. Devotees receive laddoo prasad and a coconut.",
  },
  {
    name: "Vehicle Pooja",
    text: "A blessing for new vehicles at Gate No. 4, usually 9:00–11:30 AM and 1:00–5:00 PM. Bring prasad, fruit and a garland. Waiting times vary.",
  },
];

export default function TempleTimingsPage() {
  const today = new Date();
  return (
    <>
      <PageHero
        photo="temple-dusk"
        photoAlt="Shri Sai Baba Samadhi Mandir shikhar lit up at dusk, Shirdi"
        label="Shri Sai Baba Samadhi Mandir"
        title="Shirdi temple timings and daily aarti schedule"
        intro="The Samadhi Mandir opens at 4:45 AM and closes at about 11:15 PM. Four aartis are held daily: Kakad at 5:15 AM, Madhyan at noon, Dhoop at sunset and Shej at 10 PM."
        crumbs={[{ name: "Temple Timings", path: "/temple-timings/" }]}
      >
        <NextAarti className="mt-8 border-t border-paper/20 pt-5 text-sm text-paper/75" />
      </PageHero>

      <section className="py-20 lg:py-32">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <Label n="01">Daily schedule · IST</Label>
            <h2 className="mt-6 text-4xl sm:text-5xl">From Kakad Aarti to Shej Aarti</h2>
            <table className="mt-12 w-full border-t border-line text-left">
              <caption className="sr-only">Daily schedule at Shri Sai Baba Samadhi Mandir</caption>
              <tbody>
                {aartiSchedule.map((a) => (
                  <tr key={a.name} className="border-b border-line align-top">
                    <th scope="row" className="w-32 py-5 pr-4 font-display text-xl font-normal text-brass sm:w-44 sm:text-2xl">
                      {a.time === "sunset" ? `Sunset (≈ ${formatMinutes(toMinutes("sunset", today))})` : formatMinutes(toMinutes(a.time, today))}
                    </th>
                    <td className="py-5">
                      <span className="block font-display text-xl sm:text-2xl">{a.name}</span>
                      <span className="mt-1 block text-sm text-stone">{a.note}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-8 text-sm text-stone">
              Timings are set by Shri Saibaba Sansthan Trust and can change on Thursdays, festivals and special occasions.
              Our front desk keeps the latest schedule.
            </p>
          </div>

          <aside className="space-y-10 lg:sticky lg:top-28 lg:col-span-4 lg:col-start-9 lg:self-start">
            <div className="relative aspect-[4/5] overflow-hidden bg-sand">
              <Photo name="temple-day" alt="Golden dome of Shri Sai Baba Samadhi Mandir, Shirdi" fill sizes="(min-width: 1024px) 32vw, 100vw" className="object-cover" />
            </div>
            <div className="border-t border-line pt-6">
              <h2 className="text-2xl">Darshan and aarti passes</h2>
              <p className="mt-3 text-ink-2">
                Paid passes are issued by Shri Saibaba Sansthan Trust on its official website. Aarti passes sell out quickly,
                especially for Thursdays and festivals.
              </p>
              <div className="mt-6">
                <TextLink href="https://online.sai.org.in/">Official Sansthan website</TextLink>
              </div>
            </div>
          </aside>
        </Container>
      </section>

      <section className="bg-sand py-20 lg:py-28">
        <Container>
          <Label n="02">Poojas</Label>
          <div className="mt-10 grid border-t border-ink/15 md:grid-cols-3">
            {poojas.map((p, i) => (
              <Reveal key={p.name} className={`border-b border-ink/15 py-8 md:border-b-0 ${i ? "md:border-l md:pl-8" : ""} md:pr-8`}>
                <h3 className="text-2xl">{p.name}</h3>
                <p className="mt-3 text-ink-2">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-night py-20 text-paper lg:py-28">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Label n="03" light>Festivals</Label>
          </div>
          <div className="lg:col-span-8">
            <h2 className="text-4xl sm:text-5xl">Ram Navami, Guru Purnima and Vijayadashami</h2>
            <p className="mt-6 max-w-2xl text-paper/70">
              Shirdi&apos;s three great festivals bring palkhi processions, bhajans, readings of the Sai Satcharita and a chariot
              procession. The Samadhi Mandir stays open all night and Dwarkamai hosts bhajans until dawn. Rooms fill months ahead.
            </p>
            <div className="mt-8">
              <TextLink href="/shirdi-guide/shirdi-festivals/">Festival guide</TextLink>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Label n="04">Questions</Label>
            <h2 className="mt-6 text-4xl">Planning your darshan</h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <FaqList faqs={shirdiFaqs} />
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
