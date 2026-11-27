import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Hotel Policies, Terms & Conditions",
  description:
    "Alaukik Hotel Shirdi policies: check-in 2 PM, check-out 12 noon, child and extra bed charges, ID requirements, 72-hour cancellation policy and house rules.",
  path: "/terms/",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        photo="corridor"
        photoAlt="Lift lobby at Alaukik Hotel Shirdi"
        label="Policies"
        title="Hotel policies & terms"
        
        crumbs={[{ name: "Policies & Terms", path: "/terms/" }]}
      />
      <section className="py-20 lg:py-28">
        <Container className="prose-hotel max-w-3xl">
          <h2>Arrival & departure</h2>
          <ul>
            <li><strong>Check-in:</strong> 2:00 PM (14:00)</li>
            <li><strong>Check-out:</strong> 12:00 noon</li>
            <li><strong>Early arrival:</strong> subject to availability. For guaranteed early check-in, book from the previous night. Extra charges may apply.</li>
            <li><strong>Late check-out:</strong> on request, subject to availability. Extra charges may apply.</li>
          </ul>

          <h2>Children & extra beds</h2>
          <ul>
            <li>Up to two children below 5 years stay free in the parents&apos; room (room only).</li>
            <li>One child&apos;s bed can be placed free of charge for children under 6.</li>
            <li>Children above 6 years are charged ₹1,500 + GST.</li>
            <li>Additional extra bed: ₹1,500 + GST (maximum one per room).</li>
          </ul>

          <h2>Identity proof</h2>
          <p>All guests must present valid photo identity and address proof at check-in.</p>
          <ul>
            <li><strong>Indian nationals:</strong> Driving licence, passport, Aadhaar card or voter ID. PAN card is not accepted.</li>
            <li><strong>Foreign nationals:</strong> valid passport and visa.</li>
            <li>IDs showing a local (Shirdi) address are not accepted for stay.</li>
            <li>Corporate guests should carry proof of company affiliation where applicable.</li>
          </ul>

          <h2>Cancellation & refunds</h2>
          <ul>
            <li><strong>Standard:</strong> cancel at least 72 hours before arrival for no charge.</li>
            <li><strong>Late cancellation:</strong> cancellations within 72 hours of arrival are charged in full.</li>
            <li><strong>Non-refundable rates:</strong> promotional and non-cancellable packages require 100% advance payment and cannot be refunded or amended.</li>
            <li><strong>Groups & conferences:</strong> changes or cancellations must be made 30 days before arrival to avoid retention charges. Early check-outs incur retention charges for released nights.</li>
            <li><strong>Refunds:</strong> usually reflect in the next billing cycle; may take 30–45 business days depending on your bank.</li>
          </ul>

          <h2>House rules</h2>
          <ul>
            <li><strong>No smoking</strong> inside rooms or indoor areas (Government of India guidelines). Designated smoking zones are on every floor.</li>
            <li>Bed-type preferences are subject to availability.</li>
            <li>Outside visitors are not permitted in guest rooms after permitted hours.</li>
            <li>Illegal substances, gambling, loud music, parties and any unlawful activity are prohibited. Damage to hotel property will be charged.</li>
            <li>Please respect other guests&apos; peace and privacy. Misconduct may lead to cancellation of stay without refund.</li>
            <li>Please keep valuables in the in-room safe. The hotel is not responsible for loss of personal belongings.</li>
            <li>Weapons, hazardous and inflammable materials are strictly prohibited.</li>
            <li>Complimentary parking is at the owner&apos;s risk.</li>
            <li>Pets are not allowed unless specifically permitted by management.</li>
            <li>Right of admission reserved, in line with hotel policy and government regulations.</li>
          </ul>

          <h2>Website terms</h2>
          <p>
            This website is operated by {site.legalName}. By using it you agree to these terms. We may update these terms and
            policies at any time; changes take effect when published here.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about a booking or these policies? Email <a href={`mailto:${site.email}`}>{site.email}</a> or call{" "}
            <a href={`tel:${site.phone.tel}`}>{site.phone.display}</a> / <a href={`tel:${site.phoneAlt.tel}`}>{site.phoneAlt.display}</a>.
          </p>
        </Container>
      </section>
    </>
  );
}
