import Link from "next/link";
import { ViewTransition, type ReactNode } from "react";
import { Photo, type PhotoName } from "./photo";
import { JsonLd } from "./json-ld";
import { CineLayers } from "./cine-layers";
import { breadcrumbSchema } from "@/lib/schema";

/** Full-bleed photographic banner for inner pages. */
export function PageHero({
  photo,
  photoAlt,
  label,
  title,
  intro,
  crumbs,
  children,
  morph,
}: {
  photo: PhotoName;
  photoAlt: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  crumbs: { name: string; path: string }[];
  children?: ReactNode;
  /** Shared-element name so a photo on the previous page can morph into this hero */
  morph?: string;
}) {
  const image = (
    <div className={`absolute inset-0 z-0 overflow-hidden ${morph ? "cine-drift" : "hero-photo cine-open"}`}>
      <Photo name={photo} alt={photoAlt} fill preload sizes="100vw" className="object-cover" />
    </div>
  );
  return (
    <>
      <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-night text-paper">
        {morph ? (
          <ViewTransition name={morph} share="morph" default="none">
            {image}
          </ViewTransition>
        ) : (
          image
        )}
        <div aria-hidden className="hero-shade pointer-events-none absolute inset-0 z-[1]" />
        <CineLayers />
        <div className="hero-drift hero-text relative z-10 mx-auto w-full max-w-[90rem] px-6 pb-24 pt-36 sm:px-10 lg:px-16 lg:pb-20">
          <p className="label fade-in text-brass-light" style={{ "--d": "0.1s" } as React.CSSProperties}>{label}</p>
          <h1 className="line-mask mt-5 max-w-5xl text-[2.7rem] sm:text-6xl lg:text-[5.2rem]">
            <span style={{ "--i": 1 } as React.CSSProperties}>{title}</span>
          </h1>
          {intro && <div className="fade-in mt-6 max-w-2xl text-lg text-paper/80" style={{ "--d": "0.45s" } as React.CSSProperties}>{intro}</div>}
          {children && <div className="fade-in" style={{ "--d": "0.6s" } as React.CSSProperties}>{children}</div>}
        </div>
      </section>
      <nav aria-label="Breadcrumb" className="border-b border-line">
        <ol className="mx-auto flex max-w-[90rem] flex-wrap items-center gap-3 px-6 py-4 text-[0.7rem] font-medium uppercase tracking-[0.16em] text-stone sm:px-10 lg:px-16">
          <li><Link href="/" className="hover:text-ink">Home</Link></li>
          {crumbs.map((c, i) => (
            <li key={c.path} className="flex items-center gap-3">
              <span aria-hidden>/</span>
              {i === crumbs.length - 1 ? (
                <span aria-current="page" className="text-ink">{c.name}</span>
              ) : (
                <Link href={c.path} className="hover:text-ink">{c.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
