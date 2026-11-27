"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site, whatsappLink } from "@/lib/site";
import { Photo, type PhotoName } from "./photo";

type Item = { href: string; label: string; note: string; photo: PhotoName };

// Shown directly in the bar on large screens
const primary: { href: string; label: string }[] = [
  { href: "/rooms/", label: "Rooms" },
  { href: "/dining/", label: "Dining" },
  { href: "/temple-timings/", label: "Aarti Timings" },
  { href: "/packages/", label: "Darshan Tours" },
  { href: "/see-and-do/", label: "Explore Shirdi" },
];

// Full menu, grouped
const groups: { title: string; items: Item[] }[] = [
  {
    title: "Stay",
    items: [
      { href: "/rooms/", label: "Rooms", note: "Double, triple and family rooms", photo: "double-1" },
      { href: "/dining/", label: "Aroma Restaurant", note: "Pure vegetarian, all day", photo: "aroma-buffet" },
      { href: "/amenities/", label: "Amenities", note: "Parking, Wi-Fi, driver stay", photo: "lobby" },
      { href: "/packages/", label: "Darshan Tours", note: "Stays with darshan and travel", photo: "hotel-exterior" },
    ],
  },
  {
    title: "Shirdi",
    items: [
      { href: "/temple-timings/", label: "Aarti Timings", note: "Kakad to Shej, every day", photo: "samadhi-mandir" },
      { href: "/see-and-do/", label: "Explore Shirdi", note: "Dwarkamai, Lendi Baug, Shani Shingnapur", photo: "temple-shikhar" },
      { href: "/shirdi-guide/", label: "Shirdi Guide", note: "Plan your visit", photo: "temple-day" },
    ],
  },
  {
    title: "The Hotel",
    items: [
      { href: "/about-us/", label: "About Alaukik", note: "Our story", photo: "reception" },
      { href: "/ananta-gallery/", label: "Ananta Gallery", note: "Sai Baba gifts and idols", photo: "ananta-gallery" },
      { href: "/faq/", label: "FAQ", note: "Check-in, parking and more", photo: "check-in" },
      { href: "/contact/", label: "Contact", note: "Directions and enquiries", photo: "alaukik-signage" },
    ],
  },
];
const all = groups.flatMap((g) => g.items);

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState(0);
  const [everOpened, setEverOpened] = useState(false);
  const pathname = usePathname();

  // Close the menu after navigating
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    // Solid after the top of the page; slides away while scrolling down, returns on scroll up
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 400);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled && !open;
  const toggle = () => {
    setOpen((o) => !o);
    setEverOpened(true);
  };
  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,translate,box-shadow] duration-500 ease-[var(--ease-out-soft)] ${
        hidden && !open ? "-translate-y-full" : ""
      } ${
        solid
          ? "border-b border-line bg-paper/90 text-ink shadow-[0_10px_30px_-20px_rgba(0,0,0,0.35)] backdrop-blur-md"
          : open
            ? "border-b border-paper/10 bg-night text-paper"
            : "border-b border-paper/15 text-paper"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-[90rem] items-center gap-6 px-6 sm:px-10 lg:h-20 lg:px-16">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Alaukik Hotel Shirdi, home">
          <Image src="/logo-mark.png" alt="" width={33} height={32} unoptimized className="h-8 w-auto lg:h-9" />
          <span className="flex flex-col">
            <span className="font-display text-[1.15rem] leading-none tracking-[0.3em] lg:text-[1.3rem]">ALAUKIK</span>
            <span className={`mt-1.5 text-[0.56rem] uppercase leading-none tracking-[0.34em] ${solid ? "text-brass" : "text-brass-light"}`}>
              Hotel · Shirdi
            </span>
          </span>
        </Link>

        {/* Primary links (desktop) */}
        <nav aria-label="Primary" className="mx-auto hidden xl:block">
          <ul className="flex items-center gap-8">
            {primary.map((p) => (
              <li key={p.href}>
                <Link
                  href={p.href}
                  aria-current={isActive(p.href) ? "page" : undefined}
                  className={`group relative py-2 text-[0.78rem] font-medium uppercase tracking-[0.14em] transition-opacity ${
                    isActive(p.href) ? "opacity-100" : "opacity-80 hover:opacity-100"
                  }`}
                >
                  {p.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-current transition-transform duration-500 ease-[var(--ease-out-soft)] ${
                      isActive(p.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Actions */}
        <div className="ml-auto flex items-center gap-2 sm:gap-4 xl:ml-0">
          <a
            href={`tel:${site.phone.tel}`}
            className="hidden items-center gap-2 text-[0.78rem] tracking-[0.06em] opacity-80 transition-opacity hover:opacity-100 2xl:flex"
          >
            <PhoneIcon />
            {site.phone.display}
          </a>
          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noopener"
            data-magnetic=""
            className="label hidden bg-brass px-5 py-3 text-paper transition-colors duration-300 hover:bg-ink sm:inline-block"
          >
            Book now
          </a>
          <button
            type="button"
            onClick={toggle}
            className={`group flex items-center gap-3 border px-4 py-2.5 transition-colors duration-300 ${
              solid ? "border-ink/20 hover:border-ink" : "border-paper/30 hover:border-paper"
            }`}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span className="label hidden text-[0.68rem] sm:inline">{open ? "Close" : "Menu"}</span>
            <span className="relative block h-2.5 w-5" aria-hidden>
              <span className={`absolute left-0 top-0 h-px w-5 bg-current transition-transform duration-300 ${open ? "translate-y-[5px] rotate-45" : ""}`} />
              <span className={`absolute bottom-0 right-0 h-px bg-current transition-all duration-300 ${open ? "w-5 -translate-y-[4px] -rotate-45" : "w-3.5 group-hover:w-5"}`} />
            </span>
          </button>
        </div>
      </div>

      {/* Full-screen menu */}
      <div
        id="site-menu"
        className={`fixed inset-x-0 bottom-0 top-[4.5rem] bg-night text-paper transition-[clip-path,visibility] duration-700 ease-[var(--ease-in-out-soft)] lg:top-20 ${
          open ? "visible [clip-path:inset(0_0_0_0)]" : "invisible [clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <div className="mx-auto grid h-full max-w-[90rem] gap-10 overflow-y-auto px-6 pb-32 pt-8 sm:px-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-16 lg:pb-12 lg:pt-12">
          {/* Photo preview + contact (desktop) */}
          <div className="hidden flex-col lg:flex">
            <div className="relative min-h-0 flex-1 overflow-hidden bg-ink">
              {everOpened &&
                all.map((m, i) => (
                  <div key={m.href} className={`absolute inset-0 transition-opacity duration-700 ${i === preview ? "opacity-100" : "opacity-0"}`}>
                    <Photo
                      name={m.photo}
                      alt=""
                      fill
                      sizes="40vw"
                      className={`object-cover transition-transform duration-[1.6s] ease-[var(--ease-out-soft)] ${i === preview ? "scale-100" : "scale-110"}`}
                    />
                  </div>
                ))}
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(20,19,17,0.85),transparent_55%)]" />
              <div className="absolute inset-x-0 bottom-0 p-8">
                <p className="label text-brass-light">{all[preview].label}</p>
                <p className="mt-2 font-display text-2xl leading-snug">{all[preview].note}</p>
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-col">
            <nav aria-label="Main" className="grid gap-10 sm:grid-cols-2 lg:gap-x-12 lg:gap-y-12">
              {groups.map((g, gi) => (
                <div key={g.title} className={gi === 0 ? "sm:col-span-2 lg:col-span-1" : ""}>
                  <p className="label border-b border-paper/15 pb-3 text-[0.66rem] text-brass-light">{g.title}</p>
                  <ul className="mt-2">
                    {g.items.map((m) => {
                      const i = all.indexOf(m);
                      return (
                        <li key={m.href} className="overflow-hidden">
                          <Link
                            href={m.href}
                            onMouseEnter={() => setPreview(i)}
                            onFocus={() => setPreview(i)}
                            aria-current={isActive(m.href) ? "page" : undefined}
                            className={`group flex items-center justify-between gap-4 py-2 font-display text-[1.7rem] leading-tight transition-[translate,color] duration-700 ease-[var(--ease-out-soft)] hover:text-brass-light sm:text-[2rem] ${
                              open ? "translate-y-0" : "translate-y-full"
                            } ${isActive(m.href) ? "text-brass-light" : ""}`}
                            style={{ transitionDelay: open ? `${200 + i * 40}ms` : "0ms" }}
                          >
                            <span className="transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:translate-x-2">{m.label}</span>
                            <span aria-hidden className="font-sans text-base opacity-0 transition-[opacity,translate] duration-500 -translate-x-2 group-hover:translate-x-0 group-hover:opacity-100">
                              →
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </nav>

            {/* Contact */}
            <div className="mt-12 grid gap-6 border-t border-paper/15 pt-8 text-paper/70 sm:grid-cols-3 lg:mt-auto">
              <div>
                <p className="label text-[0.64rem] text-brass-light">Reservations</p>
                <a href={`tel:${site.phone.tel}`} className="mt-2 block font-display text-xl text-paper hover:text-brass-light">{site.phone.display}</a>
              </div>
              <div>
                <p className="label text-[0.64rem] text-brass-light">WhatsApp</p>
                <a href={whatsappLink()} target="_blank" rel="noopener" className="mt-2 block font-display text-xl text-paper hover:text-brass-light">{site.phoneAlt.display}</a>
              </div>
              <div>
                <p className="label text-[0.64rem] text-brass-light">Email</p>
                <a href={`mailto:${site.email}`} className="mt-2 block text-paper hover:text-brass-light">{site.email}</a>
              </div>
              <p className="text-sm sm:col-span-3">{site.address.street}, Shirdi {site.address.postalCode}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function PhoneIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}
