import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="grid min-h-svh place-items-center bg-night px-6 text-center text-paper">
      <div>
        <p className="label text-brass-light">Page not found</p>
        <h1 className="mt-6 text-5xl sm:text-7xl">This page has moved</h1>
        <p className="mx-auto mt-6 max-w-md text-paper/70">The page you were looking for no longer exists. Shraddha and saburi: let us take you back.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/" variant="brass">Home</Button>
          <Button href="/rooms/" variant="light">Rooms</Button>
        </div>
      </div>
    </section>
  );
}
