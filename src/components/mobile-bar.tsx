import { site, whatsappLink } from "@/lib/site";

/** Fixed Call / WhatsApp / Book bar on phones. */
export function MobileBar() {
  const item = "label flex flex-1 items-center justify-center py-4 text-[0.7rem]";
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex border-t border-paper/10 bg-night text-paper lg:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)", viewTransitionName: "mobile-bar" }}>
      <a href={`tel:${site.phone.tel}`} className={item}>Call</a>
      <a href={whatsappLink()} target="_blank" rel="noopener" className={`${item} border-x border-paper/10`}>WhatsApp</a>
      <a href={site.bookingUrl} target="_blank" rel="noopener" className={`${item} bg-brass`}>Book a Room</a>
    </div>
  );
}
