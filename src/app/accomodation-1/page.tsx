import { RedirectPage, redirectMeta } from "@/components/redirect-page";

export const metadata = redirectMeta("/rooms/");

export default function Moved() {
  return <RedirectPage to="/rooms/" label="Rooms" />;
}
