import Link from "next/link";
import { site, fullAddress, whatsappLink } from "@/lib/site";

const columns = [
  {
    title: "Stay",
    links: [
      { href: "/rooms/", label: "Rooms" },
      { href: "/amenities/", label: "Amenities" },
      { href: "/packages/", label: "Darshan Tours" },
      { href: "/terms/", label: "Hotel Policies" },
    ],
  },
  {
    title: "Discover",
    links: [
      { href: "/dining/", label: "Aroma Restaurant" },
      { href: "/ananta-gallery/", label: "Ananta Gallery" },
      { href: "/temple-timings/", label: "Aarti Timings" },
      { href: "/see-and-do/", label: "Explore Shirdi" },
      { href: "/shirdi-guide/", label: "Shirdi Guide" },
    ],
  },
  {
    title: "Hotel",
    links: [
      { href: "/about-us/", label: "About" },
      { href: "/faq/", label: "FAQs" },
      { href: "/contact/", label: "Contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-night pb-28 pt-20 text-paper/65 lg:sticky lg:bottom-0 lg:z-0 lg:pb-10">
      <div className="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
        <div className="grid gap-14 border-b border-paper/15 pb-16 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <p className="font-display text-5xl tracking-[0.18em] text-paper">ALAUKIK</p>
            <p className="label mt-3 text-brass-light">Hotel · Shirdi</p>
            <address className="mt-10 space-y-2 not-italic">
              <a href={site.mapsUrl} target="_blank" rel="noopener" className="block max-w-xs hover:text-paper">{fullAddress}</a>
              <a href={`tel:${site.phone.tel}`} className="block hover:text-paper">{site.phone.display}</a>
              <a href={whatsappLink()} target="_blank" rel="noopener" className="block hover:text-paper">WhatsApp {site.phoneAlt.display}</a>
              <a href={`mailto:${site.email}`} className="block hover:text-paper">{site.email}</a>
            </address>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {columns.map((c) => (
              <div key={c.title}>
                <p className="label text-brass-light">{c.title}</p>
                <ul className="mt-5 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="hover:text-paper">{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <p aria-hidden className="select-none pt-10 text-center font-display text-[17vw] leading-[0.8] tracking-[0.06em] text-paper/[0.06] lg:text-[14.5vw]">
          ALAUKIK
        </p>
        <div className="flex flex-col gap-5 pt-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.legalName}</p>
          <div className="label flex flex-wrap gap-6 text-[0.7rem]">
            <a href={site.social.instagram} target="_blank" rel="noopener" className="hover:text-paper">Instagram</a>
            <a href={site.social.facebook} target="_blank" rel="noopener" className="hover:text-paper">Facebook</a>
            <a href={site.social.tripadvisor} target="_blank" rel="noopener" className="hover:text-paper">Tripadvisor</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
