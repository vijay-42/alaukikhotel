import { RedirectPage, redirectMeta } from "@/components/redirect-page";

export const metadata = redirectMeta("/dining/");

export default function Moved() {
  return <RedirectPage to="/dining/" label="Aroma Dining" />;
}
