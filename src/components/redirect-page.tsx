import type { Metadata } from "next";
import Link from "next/link";

/**
 * Fallback for old URLs from the previous website. The real 301 redirects live
 * in public/.htaccess, public/_redirects and vercel.json; this page covers
 * any host that ignores those files.
 */
export function redirectMeta(to: string): Metadata {
  return { title: "Page moved", robots: { index: false, follow: true }, alternates: { canonical: to } };
}

export function RedirectPage({ to, label }: { to: string; label: string }) {
  return (
    <section className="grid min-h-svh place-items-center bg-night px-6 text-center text-paper">
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <div>
        <p className="label text-brass-light">This page has moved</p>
        <Link href={to} className="mt-6 block font-display text-4xl hover:text-brass-light">Continue to {label} →</Link>
      </div>
    </section>
  );
}
