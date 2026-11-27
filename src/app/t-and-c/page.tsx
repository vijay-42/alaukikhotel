import { RedirectPage, redirectMeta } from "@/components/redirect-page";

export const metadata = redirectMeta("/terms/");

export default function Moved() {
  return <RedirectPage to="/terms/" label="Policies & Terms" />;
}
