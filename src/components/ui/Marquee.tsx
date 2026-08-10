const MARQUEE_KEYFRAMES = `
@keyframes marquee-scroll {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}`;

/**
 * A CSS-only infinite ticker: the content is duplicated once and the whole
 * track slides exactly 50% (one copy's width) in a seamless loop — no JS
 * measurement, no rAF loop, just a keyframe animation with the duplication
 * baked into the markup.
 */
export function Marquee({ text, className }: { text: string; className?: string }) {
  return (
    <div className={`overflow-hidden ${className ?? ""}`}>
      <style>{MARQUEE_KEYFRAMES}</style>
      <div
        className="flex w-max shrink-0 items-center"
        style={{ animation: "marquee-scroll 26s linear infinite" }}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
            {Array.from({ length: 4 }).map((_, i) => (
              <span
                key={i}
                className="font-display px-6 text-4xl font-black tracking-tight text-sage-800 uppercase md:text-6xl"
              >
                {text} <span className="text-accent-500">·</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
