import type { CSSProperties, ElementType } from "react";

function parseWords(text: string) {
  const out: { w: string; isItalic: boolean }[] = [];
  let italic = false;
  for (const raw of text.split(" ")) {
    let w = raw;
    if (w.startsWith("*")) { italic = true; w = w.slice(1); }
    const end = w.endsWith("*");
    if (end) w = w.slice(0, -1);
    out.push({ w, isItalic: italic });
    if (end) italic = false;
  }
  return out;
}

/**
 * Heading whose words rise out of a mask when its parent <Reveal> comes into view.
 * Wrap words in *asterisks* to set them in italic, e.g. "Three ways *to stay*".
 */
export function SplitText({ text, as: Tag = "h2", className = "", accentClass = "" }: { text: string; as?: ElementType; className?: string; accentClass?: string }) {
  const words = parseWords(text);
  return (
    <Tag className={className}>
      <span className="sr-only">{words.map((x) => x.w).join(" ")}</span>
      <span aria-hidden>
        {words.map(({ w, isItalic }, i) => (
          <span key={i}>
            <span className="split-word">
              <span style={{ "--i": i } as CSSProperties} className={isItalic ? `accent ${accentClass}` : undefined}>{w}</span>
            </span>{" "}
          </span>
        ))}
      </span>
    </Tag>
  );
}
