import type { CSSProperties } from "react";

/**
 * Opening curtain: logo, letters and a brass rule, then the curtain lifts.
 * Shown once per browser session (html.intro is set by the script in <head>).
 */
export function IntroCurtain() {
  return (
    <div aria-hidden className="intro-curtain fixed inset-0 z-[90] place-items-center bg-night text-paper">
      <div className="flex flex-col items-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-mark.png" alt="" width={66} height={64} className="intro-mark h-14 w-auto" />
        <p className="intro-letters mt-6 font-display text-4xl tracking-[0.42em] sm:text-5xl">
          {"ALAUKIK".split("").map((l, i) => (
            <span key={i} style={{ "--i": i } as CSSProperties}>{l}</span>
          ))}
        </p>
        <span className="intro-line mt-6 block h-px w-32 bg-brass-light" />
        <p className="intro-sub label mt-5 text-brass-light">Shirdi · Om Sai Ram</p>
      </div>
    </div>
  );
}

/** Runs before first paint: decides whether to play the curtain this session. */
export const introScript = `(function(){var d=document.documentElement;d.classList.add('js');try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!sessionStorage.getItem('alaukik-intro')){d.classList.add('intro');sessionStorage.setItem('alaukik-intro','1');setTimeout(function(){d.classList.remove('intro')},5000)}}catch(e){}})();`;
