import { PageHero } from "@/components/page-hero";
import { Container, Reveal } from "@/components/ui";
import { EnquiryForm } from "@/components/enquiry-form";
import { pageMeta } from "@/lib/seo";
import { site, fullAddress, whatsappLink } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact & Directions | Alaukik Hotel Shirdi",
  description: `Contact Alaukik Hotel Shirdi: call ${site.phone.display}, WhatsApp ${site.phoneAlt.display} or email ${site.email}. ${fullAddress}. Open 24 hours.`,
  path: "/contact/",
});

export default function ContactPage() {
  const rows = [
    { label: "Reservations", value: site.phone.display, href: `tel:${site.phone.tel}` },
    { label: "WhatsApp", value: site.phoneAlt.display, href: whatsappLink() },
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: "Address", value: fullAddress, href: site.mapsUrl },
    { label: "Front desk", value: "Open 24 hours, 365 days", href: undefined },
  ];
  return (
    <>
      <PageHero
        photo="hotel-exterior"
        photoAlt="Alaukik Hotel building on New Pimpalwadi Road, Shirdi, at dusk"
        label="Contact"
        title="Contact and directions"
        intro="Call, WhatsApp or write to us for bookings, group stays, airport pick-ups or help with darshan. The front desk is open 24 hours."
        crumbs={[{ name: "Contact", path: "/contact/" }]}
      />

      <section className="py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <h2 className="text-4xl">Reach us</h2>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {rows.map(({ label, value, href }) => (
                <li key={label} className="py-5">
                  <div>
                    <p className="label text-stone">{label}</p>
                    {href ? (
                      <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})} className="mt-1 block font-display text-2xl hover:text-brass">
                        {value}
                      </a>
                    ) : (
                      <p className="mt-1 font-display text-2xl">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="bg-sand p-8 sm:p-12 lg:col-span-6 lg:col-start-7">
            <h2 className="text-4xl">Send an enquiry</h2>
            <p className="mt-3 text-ink-2">Fill this in and it opens WhatsApp or email with your message ready to send.</p>
            <div className="mt-8">
              <EnquiryForm />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <div className="border border-line">
            <iframe
              title="Map showing Alaukik Hotel, Shirdi"
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapsEmbedQuery)}&output=embed`}
              className="block h-[28rem] w-full grayscale"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
