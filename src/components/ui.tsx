import Link from "next/link";
import type { ReactNode, ElementType, CSSProperties } from "react";

const isExternal = (href: string) => /^(https?:|tel:|mailto:)/.test(href) || href.endsWith(".pdf");

function SmartLink({ href, className, children, style, magnetic }: { href: string; className: string; children: ReactNode; style?: CSSProperties; magnetic?: boolean }) {
  const m = magnetic ? { "data-magnetic": "" } : {};
  if (isExternal(href)) {
    const newTab = href.startsWith("http") || href.endsWith(".pdf");
    return (
      <a href={href} className={className} style={style} {...m} {...(newTab ? { target: "_blank", rel: "noopener" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} style={style} {...m}>
      {children}
    </Link>
  );
}

// [base classes, fill colour on hover]
const buttonStyles = {
  solid: ["bg-ink text-paper", "var(--color-brass)"],
  brass: ["bg-brass text-paper hover:text-ink", "var(--color-paper)"],
  outline: ["border border-ink/30 text-ink hover:text-paper hover:border-ink", "var(--color-ink)"],
  light: ["border border-paper/50 text-paper hover:text-ink hover:border-paper", "var(--color-paper)"],
} as const;

export function Button({
  href,
  children,
  variant = "solid",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof buttonStyles;
  className?: string;
}) {
  const [base, fill] = buttonStyles[variant];
  return (
    <SmartLink
      href={href}
      magnetic
      style={{ "--fill": fill } as CSSProperties}
      className={`btn inline-flex items-center justify-center gap-3 px-7 py-4 text-[0.76rem] font-medium uppercase tracking-[0.16em] ${base} ${className}`}
    >
      {children}
    </SmartLink>
  );
}

export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <SmartLink href={href} className={`link ${className}`}>
      {children}
      <span className="arrow" aria-hidden>→</span>
    </SmartLink>
  );
}

/** Small numbered section label, e.g. "02 —— Rooms". */
export function Label({ n, children, light = false }: { n?: string; children: ReactNode; light?: boolean }) {
  return (
    <p className={`label flex items-center gap-4 ${light ? "text-brass-light" : "text-brass"}`}>
      {n && <span className="tabular-nums">{n}</span>}
      {n && <span className={`h-px w-10 ${light ? "bg-brass-light/60" : "bg-brass/50"}`} aria-hidden />}
      <span>{children}</span>
    </p>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[90rem] px-6 sm:px-10 lg:px-16 ${className}`}>{children}</div>;
}

/**
 * Animates in when scrolled into view (see RevealObserver).
 * variant "fade" rises gently; "photo" wipes the frame open. Don't use above the fold.
 */
export function Reveal({
  children,
  as: Tag = "div",
  className = "",
  delay = 0,
  variant = "fade",
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  variant?: "fade" | "photo";
}) {
  return (
    <Tag data-reveal={variant === "photo" ? "photo" : ""} className={className} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </Tag>
  );
}

/** Headline whose lines rise out of a mask on load. Pass one string per line. */
export function MaskedLines({ lines, as: Tag = "h1", className = "" }: { lines: ReactNode[]; as?: ElementType; className?: string }) {
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={i} className="line-mask">
          <span style={{ "--i": i } as CSSProperties}>{line}</span>
        </span>
      ))}
    </Tag>
  );
}

/** Statement whose words light up as it scrolls through the screen. */
export function ScrollWords({ text, className = "", accent = [] }: { text: string; className?: string; accent?: string[] }) {
  return (
    <p className={`scroll-words ${className}`}>
      {text.split(" ").map((w, i) => (
        <span key={i} className={accent.includes(w.replace(/[.,]/g, "")) ? "accent text-brass" : undefined}>
          {w}{" "}
        </span>
      ))}
    </p>
  );
}

/** Slow scrolling band of words. */
export function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className="px-8 sm:px-12">{t}</span>
          <span className="h-1.5 w-1.5 rotate-45 bg-current opacity-50" aria-hidden />
        </span>
      ))}
    </div>
  );
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="marquee">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
