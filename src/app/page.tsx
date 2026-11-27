import Link from "next/link";
import { ViewTransition, type CSSProperties } from "react";
import { Photo, type PhotoName } from "@/components/photo";
import { Button, Container, Label, Reveal, TextLink, MaskedLines, ScrollWords, Marquee } from "@/components/ui";
import { SplitText } from "@/components/split-text";
import { ScrollHero } from "@/components/scroll-hero";
import { HorizontalDay, type DayMoment } from "@/components/horizontal-day";
import { NextAarti } from "@/components/next-aarti";
import { BookingBar } from "@/components/booking-bar";
import { FaqList } from "@/components/faq-list";
import { CtaBand } from "@/components/cta-band";
import { CountUp } from "@/components/count-up";
import { GalleryStrip } from "@/components/gallery-strip";
import { AartiDay } from "@/components/aarti-day";
import { rooms } from "@/data/rooms";
import { hotelFaqs } from "@/data/content";
import { site } from "@/lib/site";

const gallery: { name: PhotoName; alt: string; caption: string }[] = [
  { name: "lobby-lounge", alt: "Lobby lounge with marble reception desk", caption: "The lobby" },
  { name: "triple-2", alt: "Deluxe Triple Room with king and single bed", caption: "Deluxe Triple Room" },
  { name: "aroma-dining", alt: "Dining room at Aroma restaurant", caption: "Aroma, the dining room" },
  { name: "ananta-gallery", alt: "Ananta Gallery Sai Baba gift shop", caption: "Ananta Gallery" },
  { name: "check-in", alt: "Guest checking in at the front desk", caption: "Check-in, any hour" },
  { name: "corridor", alt: "Lift lobby with dark marble floor", caption: "Lift lobby" },
  { name: "aroma-fruits", alt: "Fresh fruit at the Aroma breakfast buffet", caption: "Breakfast at Aroma" },
  { name: "tea-tray", alt: "In-room tea and coffee tray", caption: "In every room" },
];

const day: DayMoment[] = [
  { when: "Before dawn", title: "Kakad Aarti", text: "Leave at five and walk two quiet minutes to the Samadhi Mandir for the first aarti of the day at 5:15.", photo: "sai-baba-shrine", alt: "Shri Sai Baba idol during aarti" },
  { when: "Morning", title: "Breakfast at Aroma", text: "Fresh fruit, South Indian breakfasts and hot chai, then back to the temple or out on a trip.", photo: "aroma-spread", alt: "Breakfast spread at Aroma" },
  { when: "Noon", title: "Madhyan Aarti", text: "The noon aarti, followed by a thali at Aroma or prasad at the Sansthan Prasadalaya.", photo: "temple-day", alt: "Samadhi Mandir dome by day" },
  { when: "Afternoon", title: "Shani Shingnapur", text: "Our travel desk arranges a car to Shani Shingnapur, about an hour and a half away.", photo: "shani-shingnapur", alt: "Shani Shingnapur shrine" },
  { when: "Sunset", title: "Dhoop Aarti", text: "The evening aarti as the shikhar lights up gold against the sky.", photo: "temple-dusk", alt: "Temple shikhar at dusk" },
  { when: "Night", title: "Shej Aarti, then rest", text: "The night aarti at ten, a short walk home, and a quiet room.", photo: "family-1", alt: "Deluxe Family Room at night" },
];

const d = (s: string) => ({ "--d": s }) as CSSProperties;

export default function Home() {
  return (
    <>
      {/* ── Hero: pinned, scroll-triggered photo transitions ── */}
      <ScrollHero
        slides={[
          { name: "lobby-lounge", alt: "Marble lobby and lounge at Alaukik Hotel", chapter: "Welcome", caption: "A front desk open day and night" },
          { name: "temple-dusk", alt: "Shri Sai Baba Samadhi Mandir shikhar lit up at dusk", chapter: "Darshan", caption: "The Samadhi Mandir, a two-minute walk" },
          { name: "double-4", alt: "Softly lit Deluxe Double Room at Alaukik Hotel Shirdi", chapter: "Rest", caption: "Quiet rooms, made for early mornings" },
          { name: "aroma-buffet", alt: "Aroma pure vegetarian restaurant", chapter: "Dine", caption: "Aroma, pure vegetarian" },
        ]}
      >
        <Container className="hero-text absolute inset-x-0 bottom-0 z-10 pb-24 lg:pb-0">
          <div className="max-w-4xl">
            <div className="fade-in flex flex-wrap items-center gap-x-4 gap-y-2" style={d("0.05s")}>
              <p className="label text-brass-light">Hotel · Shirdi, Maharashtra</p>
              <span className="hidden h-px w-8 bg-paper/30 sm:block" aria-hidden />
              <p className="flex items-center gap-2 text-[0.78rem] text-paper/80">
                <span className="text-brass-light" aria-hidden>★</span>
                {site.ratings.google} Google · {site.ratings.tripadvisor} Tripadvisor
              </p>
            </div>
            <MaskedLines
              className="mt-5 text-[2.5rem] leading-[1.02] max-[359px]:text-[2.05rem] [@media(max-height:680px)]:mt-3 sm:mt-6 sm:text-6xl lg:text-[5.4rem]"
              lines={[
                "Two hundred metres",
                <>from <em className="text-brass-light">Shri Sai Baba</em></>,
                "Samadhi Mandir.",
              ]}
            />
            <p className="fade-in mt-6 hidden max-w-xl text-base leading-relaxed text-paper/80 sm:block sm:text-lg" style={d("0.5s")}>
              A calm, pure-vegetarian hotel for Sai devotees. Walk to Kakad Aarti before dawn, then come back to a quiet room.
            </p>
            <div className="fade-in mt-8 flex gap-3 [@media(max-height:680px)]:mt-6 sm:mt-9" style={d("0.65s")}>
              <Button href="#booking" variant="brass" className="flex-1 px-4 sm:flex-none sm:px-7">Check availability</Button>
              <Button href="/rooms/" variant="light" className="flex-1 px-4 sm:flex-none sm:px-7">View rooms</Button>
            </div>
          </div>

          {/* Facts strip */}
          <dl className="fade-in mt-12 hidden grid-cols-4 border-t border-paper/20 text-paper/80 lg:grid" style={d("0.85s")}>
            {(
              [
                ["Walk to darshan", "2 minutes"],
                ["Front desk", "Open 24 hours"],
                ["Restaurant", "Pure vegetarian"],
              ] as const
            ).map(([k, v]) => (
              <div key={k} className="border-r border-paper/15 py-6 pr-6 [&:not(:first-child)]:pl-6">
                <dt className="label text-[0.6rem] text-paper/50">{k}</dt>
                <dd className="mt-1.5 font-display text-lg text-paper">{v}</dd>
              </div>
            ))}
            <div className="py-6 pl-6">
              <dt className="label text-[0.6rem] text-paper/50">Today at the temple</dt>
              <dd className="mt-1.5 text-sm leading-snug"><NextAarti /></dd>
            </div>
          </dl>
          <NextAarti className="fade-in mt-10 [@media(max-height:680px)]:mt-6 border-t border-paper/20 pt-5 text-sm text-paper/75 lg:hidden" />
        </Container>
      </ScrollHero>

      {/* ── Booking ──────────────────────────────────────── */}
      <div id="booking" className="scroll-mt-24 border-b border-line bg-paper py-6 lg:py-8">
        <Container>
          <BookingBar />
        </Container>
      </div>

      {/* ── Introduction ─────────────────────────────────── */}
      <section className="overflow-hidden py-24 lg:py-36">
        <Container className="grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Photo pair: lobby, with the temple overlapping */}
          <div className="relative lg:col-span-5">
            <Reveal variant="photo" className="relative aspect-[4/5] overflow-hidden bg-sand">
              <Photo name="sai-portrait-lobby" alt="Shri Sai Baba portrait in the Alaukik Hotel lobby" fill sizes="(min-width: 1024px) 38vw, 90vw" className="object-cover" />
            </Reveal>
            <Reveal variant="photo" delay={200} className="absolute -bottom-10 -right-2 aspect-square w-[46%] overflow-hidden border-[6px] border-paper bg-sand shadow-[0_30px_60px_-25px_rgba(20,19,17,0.45)] sm:-right-8 lg:-right-14">
              <Photo name="temple-dusk" alt="Samadhi Mandir shikhar at dusk" fill sizes="(min-width: 1024px) 18vw, 45vw" className="object-cover" />
            </Reveal>
            <Reveal delay={350} className="absolute left-5 top-5 bg-night/85 px-4 py-3 text-paper backdrop-blur-sm">
              <p className="font-display text-2xl leading-none">2 min</p>
              <p className="label mt-1.5 text-[0.58rem] text-brass-light">Walk to darshan</p>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <Label n="01">The Hotel</Label>
            </Reveal>
            <ScrollWords
              className="mt-8 font-display text-[1.9rem] leading-[1.2] sm:text-[2.4rem] lg:text-[2.75rem]"
              accent={["Alaukik"]}
              text="Alaukik means beyond the ordinary. A calm, well-kept hotel for Sai devotees, close to the Samadhi Mandir."
            />
            <Reveal delay={100}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-stone">
                Close enough to walk to Kakad Aarti before dawn, and quiet enough to rest properly afterwards. Pure-vegetarian dining, a front desk open day and night, and a travel desk for darshan and day trips.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Button href="/about-us/" variant="solid">Our story</Button>
                <TextLink href="/rooms/">See the rooms</TextLink>
              </div>
            </Reveal>

            <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line">
              {(
                [
                  [<CountUp key="a" value={200} suffix=" m" />, "to the Samadhi Mandir"],
                  [<CountUp key="b" value={20000} suffix="+" />, "guests since opening"],
                  [<CountUp key="c" value={site.ratings.google} decimals={1} />, "Google rating"],
                  [<CountUp key="d" value={site.ratings.tripadvisor} decimals={1} />, "Tripadvisor rating"],
                ] as const
              ).map(([v, l], i) => (
                <Reveal key={l} delay={i * 80} className="flex flex-col-reverse bg-paper p-6 sm:p-7">
                  <dt className="mt-2 text-sm text-stone">{l}</dt>
                  <dd className="font-display text-[2.4rem] leading-none tabular-nums lg:text-5xl">
                    {i > 1 && <span className="mr-1.5 align-[0.35em] text-xl text-brass" aria-hidden>★</span>}
                    {v}
                  </dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* ── Marquee ──────────────────────────────────────── */}
      <Marquee
        className="border-y border-line py-7 font-display text-3xl italic text-brass sm:text-5xl"
        items={["Shraddha", "Saburi", "Two minutes to darshan", "Om Sai Ram", "Pure vegetarian", "Open day and night"]}
      />

      {/* ── Exterior ─────────────────────────────────────── */}
      <figure>
        <Reveal variant="photo" className="parallax relative aspect-[4/3] overflow-hidden bg-sand sm:aspect-[21/9]">
          <Photo name="hotel-exterior" alt="Alaukik Hotel building in Shirdi at dusk" fill sizes="100vw" className="object-cover" />
        </Reveal>
        <Container>
          <figcaption className="py-4 text-sm text-stone">Alaukik Hotel and Ananta Gallery, New Pimpalwadi Road, Shirdi</figcaption>
        </Container>
      </figure>

      {/* ── Rooms ────────────────────────────────────────── */}
      <section className="py-24 lg:py-36">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <Label n="02">Rooms</Label>
              <SplitText className="mt-6 text-5xl sm:text-6xl lg:text-7xl" text="Three ways *to stay*" />
            </Reveal>
            <Reveal className="lg:col-span-5" delay={100}>
              <p className="text-ink-2">
                Every room is air-conditioned, with king-size bedding, a tea and coffee tray, a safe and housekeeping every day.
                One extra bed can be added to any room.
              </p>
            </Reveal>
          </div>

          <Reveal className="panels mt-16 grid gap-4">
            {rooms.map((room) => (
              <Link key={room.slug} href={`/rooms/${room.slug}/`} className="panel group relative block aspect-[4/5] overflow-hidden bg-ink text-paper lg:aspect-auto lg:h-full">
                <ViewTransition name={`room-${room.slug}`} share="morph" default="none">
                  <div className="absolute inset-0">
                    <Photo
                      name={room.photos[0].name}
                      alt={room.photos[0].alt}
                      fill
                      sizes="(min-width: 1024px) 55vw, 100vw"
                      className="object-cover transition-[scale] duration-[1.4s] ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
                    />
                  </div>
                </ViewTransition>
                <div aria-hidden className="card-shade pointer-events-none absolute inset-0 z-[1]" />
                <div className="hero-text absolute inset-x-0 bottom-0 z-10 p-7 lg:p-9">
                  <p className="label truncate text-brass-light">{room.guests} guests · {room.beds}</p>
                  <h3 className="mt-3 text-3xl lg:text-[2.1rem]">{room.name}</h3>
                  <div className="panel-more mt-4 max-w-md">
                    <p className="text-paper/75">{room.description}</p>
                    <span className="link mt-5">View room <span className="arrow" aria-hidden>→</span></span>
                  </div>
                </div>
              </Link>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* ── Temple ───────────────────────────────────────── */}
      <section className="bg-night py-24 text-paper lg:py-36">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <Label n="03" light>The Temple</Label>
              <SplitText className="mt-6 text-5xl sm:text-6xl lg:text-7xl" accentClass="text-brass-light" text="A two-minute walk *to darshan*" />
            </Reveal>
            <Reveal className="lg:col-span-5 lg:col-start-8 lg:pt-14" delay={100}>
              <p className="text-paper/70">
                Leave the hotel at five and you are in line for Kakad Aarti while traffic is still arriving from the highway.
                Our front desk keeps the current schedule and can help with darshan and aarti passes.
              </p>
              <div className="mt-8">
                <TextLink href="/temple-timings/">Full temple schedule</TextLink>
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-16 border-t border-paper/15 pt-12 lg:mt-24">
            <AartiDay />
          </Reveal>

          <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-12">
            <Reveal variant="photo" className="parallax relative col-span-2 aspect-[16/10] overflow-hidden bg-ink lg:col-span-8">
              <Photo name="samadhi-mandir" alt="Shri Sai Baba idol in the Samadhi Mandir, Shirdi" fill sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover" />
            </Reveal>
            <Reveal variant="photo" delay={150} className="parallax relative col-span-2 aspect-[16/10] overflow-hidden bg-ink lg:col-span-4 lg:aspect-auto">
              <Photo name="temple-shikhar-sky" alt="Golden shikhar of the Samadhi Mandir against a clear blue sky" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ── A day at Alaukik ─────────────────────────────── */}
      <HorizontalDay
        moments={day}
        intro={
          <div>
            <Label n="04" light>A day at Alaukik</Label>
            <h2 className="mt-6 text-5xl sm:text-6xl">From Kakad Aarti <em className="text-brass-light">to Shej Aarti</em></h2>
            <p className="mt-6 max-w-sm text-paper/65">How most of our guests spend a day in Shirdi. Keep scrolling.</p>
          </div>
        }
      />

      {/* ── Dining ───────────────────────────────────────── */}
      <section className="py-24 lg:py-36">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal variant="photo" className="parallax relative aspect-[4/5] overflow-hidden bg-sand lg:col-span-7 lg:aspect-auto lg:min-h-[46rem]">
            <Photo name="aroma-buffet" alt="Aroma restaurant with green walls and warm wood panelling" fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
          </Reveal>
          <div className="flex flex-col justify-between lg:col-span-4 lg:col-start-9">
            <Reveal>
              <Label n="05">Aroma</Label>
              <SplitText className="mt-6 text-5xl sm:text-6xl" text="Pure vegetarian, *cooked fresh*" />
              <p className="mt-6 text-ink-2">
                Our restaurant serves a breakfast buffet, thalis and Punjabi, South Indian and Jain dishes from morning to night.
                Room service is available during restaurant hours.
              </p>
              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
                <TextLink href="/dining/">The restaurant</TextLink>
                <TextLink href="/aroma-menu.pdf">Menu</TextLink>
              </div>
            </Reveal>
            <Reveal variant="photo" delay={150} className="relative mt-12 aspect-[4/3] overflow-hidden bg-sand">
              <Photo name="aroma-table" alt="Table set for a meal at Aroma" fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ── Services ─────────────────────────────────────── */}
      <section className="border-t border-line py-24 lg:py-32">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <Label n="06">Services</Label>
            <SplitText className="mt-6 text-4xl sm:text-5xl" text="Looked *after*" />
          </Reveal>
          <ul className="grid border-t border-line sm:grid-cols-2 lg:col-span-9">
            {[
              ["Parking & driver rooms", "Secure parking under CCTV, and a free room for your driver."],
              ["Darshan tours", "Cars and drivers for Shani Shingnapur, Nashik, Ellora and Grishneshwar."],
              ["Airport transfers", "Pick-up and drop at Shirdi International Airport, on request."],
              ["Ananta Gallery", "Our gift shop for Sai Baba idols, frames, books and pooja items."],
              ["For families", "Family rooms, a lift to every floor and a doctor on call."],
              ["Front desk", "Staffed 24 hours, with power backup through the night."],
            ].map(([t, desc], i) => (
              <Reveal as="li" key={t} delay={(i % 2) * 80} className={`group border-b border-line py-8 ${i % 2 ? "sm:border-l sm:pl-8" : "sm:pr-8"}`}>
                <h3 className="flex items-baseline gap-4 text-2xl sm:text-3xl">
                  <span className="font-sans text-xs tracking-[0.14em] text-brass">{String(i + 1).padStart(2, "0")}</span>
                  <span className="transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:translate-x-1.5">{t}</span>
                </h3>
                <p className="mt-2 pl-9 text-ink-2">{desc}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* ── Gallery ──────────────────────────────────────── */}
      <section className="bg-sand py-20 lg:py-28">
        <GalleryStrip items={gallery} title={<h2 className="text-5xl sm:text-6xl">Inside <em>the hotel</em></h2>} />
      </section>

      {/* ── Reel + Sai Shishir Tours ─────────────────────── */}
      <section className="overflow-hidden bg-night py-24 text-paper lg:py-32">
        <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          <Reveal className="order-2 lg:order-1 lg:col-span-5">
            <div className="relative mx-auto w-[21rem] max-w-full">
              <div aria-hidden className="absolute -inset-3 border border-brass-light/30" />
              <div className="relative overflow-hidden bg-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]">
                <iframe
                  src="https://www.instagram.com/reel/DgNKD-9IfPv/embed/"
                  title="Instagram reel from Alaukik Hotel Shirdi"
                  loading="lazy"
                  allow="autoplay; encrypted-media; picture-in-picture; clipboard-write"
                  allowFullScreen
                  className="block h-[38rem] w-full border-0 bg-paper"
                />
              </div>
            </div>
            <p className="mt-6 text-center text-sm text-paper/55">Jyotirlinga darshan: Trimbakeshwar, Grishneshwar and Bhimashankar</p>
          </Reveal>

          <div className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
            <Reveal>
              <p className="label text-brass-light">On Instagram · Sai Shishir Tours</p>
              <h2 className="mt-6 text-5xl leading-[1.05] sm:text-6xl">
                Travel with safety, <em className="text-brass-light">travel with comfort</em>, travel the way you want.
              </h2>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-paper/70">
                Sai Shishir Tours began in 2013 with a single Shirdi package and a 9-seater tempo. Today they plan pilgrimage,
                domestic and international trips from Bangalore, with priority darshan arrangements at Shirdi.
              </p>
            </Reveal>
            <Reveal as="ul" delay={100} className="mt-10 grid grid-cols-3 border-y border-paper/15">
              {(
                [
                  ["2013", "Trusted since"],
                  ["1 Lakh+", "Travellers"],
                  ["Darshan", "Priority at Shirdi"],
                ] as const
              ).map(([v, l], i) => (
                <li key={l} className={`py-6 ${i ? "border-l border-paper/15 pl-5 sm:pl-7" : "pr-4"}`}>
                  <p className="font-display text-2xl text-paper sm:text-3xl">{v}</p>
                  <p className="label mt-2 text-[0.58rem] text-paper/50">{l}</p>
                </li>
              ))}
            </Reveal>
            <Reveal delay={200} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Button href="https://saishishirtours.in" variant="brass">Plan a Shirdi tour</Button>
              <a href="https://wa.me/919809090994" className="link text-paper" target="_blank" rel="noopener">
                WhatsApp +91 98090 90994 <span className="arrow" aria-hidden>→</span>
              </a>
            </Reveal>
            <Reveal delay={250}>
              <a href="https://www.instagram.com/reel/DgNKD-9IfPv/" target="_blank" rel="noopener" className="mt-8 inline-block text-sm text-paper/50 underline-offset-4 hover:text-paper hover:underline">
                Watch on Instagram
              </a>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ── Guests ───────────────────────────────────────── */}
      <section className="py-24 lg:py-36">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <Label n="07">Guests</Label>
            <p aria-hidden className="mt-6 hidden font-display text-[9rem] leading-[0.8] text-brass/25 lg:block">“</p>
          </Reveal>
          <div className="lg:col-span-9">
            <p className="mb-6 text-lg tracking-[0.3em] text-brass" aria-label="Five stars">★★★★★</p>
            <blockquote>
              <ScrollWords
                className="font-display text-3xl leading-snug sm:text-[2.8rem]"
                text="“Aroma made our stay at Alaukik Hotel more comfortable. Highly recommended for Sai devotees visiting Shirdi.”"
              />
              <footer className="mt-6 text-sm text-stone">Guest review</footer>
            </blockquote>
            <Reveal as="dl" className="mt-16 grid grid-cols-2 gap-y-8 border-t border-line pt-8 sm:grid-cols-4">
              {(
                [
                  [site.ratings.google, "/ 5", "Google"],
                  [site.ratings.tripadvisor, "/ 5", "Tripadvisor"],
                  [site.ratings.agoda, "/ 10", "Agoda"],
                  [site.ratings.bookingCom, "/ 10", "Booking.com"],
                ] as const
              ).map(([v, out, l]) => (
                <div key={l} className="flex flex-col-reverse">
                  <dt className="mt-1 text-sm text-stone">{l}</dt>
                  <dd className="font-display text-4xl tabular-nums">
                    <CountUp value={v} decimals={1} /> <span className="text-xl text-stone">{out}</span>
                  </dd>
                </div>
              ))}
            </Reveal>
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {(
                [
                  ["google-rating", `Rated ${site.ratings.google} on Google`, site.mapsUrl, "Read reviews on Google"],
                  ["tripadvisor-rating", `Rated ${site.ratings.tripadvisor} on Tripadvisor`, site.social.tripadvisor, "Read reviews on Tripadvisor"],
                ] as const
              ).map(([name, alt, href, cta], i) => (
                <Reveal key={name} delay={i * 120}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="group block">
                    <span className="relative block aspect-[16/9] overflow-hidden bg-sand">
                      <Photo name={name} alt={alt} fill sizes="(min-width: 1024px) 36vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-[scale] duration-[1.2s] ease-[var(--ease-out-soft)] group-hover:scale-[1.03]" />
                    </span>
                    <span className="link mt-4">{cta} <span className="arrow" aria-hidden>→</span></span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ── FAQ ──────────────────────────────────────────── */}
      <section className="border-t border-line py-24 lg:py-32">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Label n="08">Questions</Label>
            <SplitText className="mt-6 text-5xl" text="Before *you arrive*" />
            <p className="mt-6 text-ink-2">
              Anything else, call{" "}
              <a href={`tel:${site.phone.tel}`} className="underline decoration-brass underline-offset-4">{site.phone.display}</a>.
            </p>
            <div className="mt-8">
              <Button href="/faq/" variant="outline">All questions</Button>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7 lg:col-start-6" delay={100}>
            <FaqList faqs={hotelFaqs.slice(0, 6)} withSchema={false} />
          </Reveal>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
