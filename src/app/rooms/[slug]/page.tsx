import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { Photo } from "@/components/photo";
import { Container, Button, Reveal, Label } from "@/components/ui";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { rooms, getRoom } from "@/data/rooms";
import { pageMeta } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return rooms.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps<"/rooms/[slug]">) {
  const room = getRoom((await params).slug);
  if (!room) return {};
  return pageMeta({
    title: `${room.name} in Shirdi | ${room.idealFor}`,
    description: `${room.name} at Alaukik Hotel Shirdi, 200 m from Sai Baba Temple: ${room.beds.toLowerCase()}, up to ${room.guests} guests, AC, free Wi-Fi, tea/coffee maker and safe locker. Book direct.`,
    path: `/rooms/${room.slug}/`,
    image: `/images/${room.photos[0].name}-1280.webp`,
  });
}

export default async function RoomPage({ params }: PageProps<"/rooms/[slug]">) {
  const room = getRoom((await params).slug);
  if (!room) notFound();
  const others = rooms.filter((r) => r.slug !== room.slug);

  const faqs = [
    {
      q: `How many guests can stay in the ${room.name}?`,
      a: `The ${room.name} is designed for ${room.guests} guests with ${room.beds.toLowerCase()}. One extra guest can be added with an extra bed for ₹1,500 + GST, and up to two children under 5 stay free.`,
    },
    {
      q: `How far is the ${room.name} from Sai Baba Temple?`,
      a: "Alaukik Hotel is about 200 metres from Shri Sai Baba Samadhi Mandir, a 2–3 minute walk, so you can reach Kakad Aarti at dawn without a car.",
    },
    {
      q: `What is included in the ${room.name}?`,
      a: `${room.highlights.slice(0, 7).join(", ")}. Free parking and free driver accommodation are also included with your stay.`,
    },
  ];

  return (
    <>
      <PageHero
        photo={room.photos[0].name}
        photoAlt={room.photos[0].alt}
        label={room.idealFor}
        morph={`room-${room.slug}`}
        title={room.name}
        intro={room.description}
        crumbs={[
          { name: "Rooms", path: "/rooms/" },
          { name: room.name, path: `/rooms/${room.slug}/` },
        ]}
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href={site.bookingUrl} variant="brass">Book this room</Button>
          <Button href={whatsappLink(`Om Sai Ram 🙏 I'd like to check availability for the ${room.name} at Alaukik Hotel.`)} variant="light">
            Ask on WhatsApp
          </Button>
        </div>
      </PageHero>

      <section className="py-20 lg:py-28">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="grid grid-cols-2 gap-4 lg:col-span-8">
            {room.photos.map((p, i) => {
              const wide = i === 0 || (i === room.photos.length - 1 && i % 2 === 1);
              return (
                <Reveal key={p.name} variant="photo" className={`relative overflow-hidden bg-sand ${wide ? "col-span-2 aspect-[3/2]" : "aspect-[4/5]"}`}>
                  <Photo name={p.name} alt={p.alt} fill sizes={wide ? "(min-width: 1024px) 64vw, 100vw" : "(min-width: 1024px) 32vw, 50vw"} className="object-cover" />
                </Reveal>
              );
            })}
          </div>

          <aside className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <Label>The room</Label>
            <dl className="mt-6 border-t border-line text-sm">
              {[
                ["Guests", `${room.guests}, max ${room.maxGuests} with extra bed`],
                ["Beds", room.beds],
                ...(room.size ? [["Size", room.size]] : []),
                ["Check-in", "2:00 PM"],
                ["Check-out", "12:00 noon"],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[6.5rem_1fr] border-b border-line py-3">
                  <dt className="text-stone">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <h2 className="mt-10 text-2xl">In the room</h2>
            <ul className="mt-4 space-y-2 text-ink-2">
              {room.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
            <div className="mt-10 flex flex-col gap-3">
              <Button href={site.bookingUrl}>Check availability</Button>
              <Button href={`tel:${site.phone.tel}`} variant="outline">Call {site.phone.display}</Button>
            </div>
          </aside>
        </Container>
      </section>

      <section className="border-t border-line py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Label>Questions</Label>
            <h2 className="mt-6 text-4xl">About this room</h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <FaqList faqs={faqs} />
          </div>
        </Container>
      </section>

      <section className="bg-sand py-20 lg:py-28">
        <Container>
          <h2 className="text-4xl">Other rooms</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {others.map((r) => (
              <Link key={r.slug} href={`/rooms/${r.slug}/`} className="group grid grid-cols-[9rem_1fr] items-center gap-6 sm:grid-cols-[12rem_1fr]">
                <div className="relative aspect-[4/5] overflow-hidden bg-paper">
                  <Photo name={r.photos[0].name} alt={r.photos[0].alt} fill sizes="12rem" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <div>
                  <h3 className="text-3xl">{r.name}</h3>
                  <p className="mt-2 text-sm text-stone">{r.idealFor} · {r.beds}</p>
                  <span className="link mt-5">View room →</span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
