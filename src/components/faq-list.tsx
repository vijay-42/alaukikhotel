import type { Faq } from "@/data/content";
import { JsonLd } from "./json-ld";
import { faqSchema } from "@/lib/schema";

/** FAQ accordion built on <details> (no JavaScript), with optional FAQPage data. */
export function FaqList({ faqs, withSchema = true, light = false }: { faqs: Faq[]; withSchema?: boolean; light?: boolean }) {
  const line = light ? "border-paper/15" : "border-line";
  return (
    <div className={`border-t ${line}`}>
      {faqs.map((f) => (
        <details key={f.q} className={`group border-b ${line}`}>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-8 py-6 [&::-webkit-details-marker]:hidden">
            <h3 className={`font-display text-xl sm:text-[1.6rem] ${light ? "text-paper" : "text-ink"}`}>{f.q}</h3>
            <span className="relative mt-3 block h-3 w-3 shrink-0 text-brass" aria-hidden>
              <span className="absolute left-0 top-1/2 h-px w-3 bg-current" />
              <span className="absolute left-1/2 top-0 h-3 w-px bg-current transition-transform duration-300 group-open:scale-y-0" />
            </span>
          </summary>
          <p className={`max-w-3xl pb-7 pr-10 ${light ? "text-paper/70" : "text-ink-2"}`}>{f.a}</p>
        </details>
      ))}
      {withSchema && <JsonLd data={faqSchema(faqs)} />}
    </div>
  );
}
