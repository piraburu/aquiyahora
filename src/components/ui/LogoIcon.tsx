/**
 * The brand mark (a spiral traced from the client's logo artwork) as a
 * static SVG file — kept external rather than inlined so it isn't
 * duplicated into every page's HTML. Color comes from `mask-image` +
 * `background-color` rather than `currentColor` fill, since an <img>-style
 * reference to an external SVG can't inherit CSS color directly; pass a
 * `bg-*` class (not `text-*`) to set the visible color.
 */
export function LogoIcon({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="Aquí y Ahora"
      className={className}
      style={{
        display: "inline-block",
        WebkitMaskImage: "url(/logo-icon.svg)",
        maskImage: "url(/logo-icon.svg)",
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
      }}
    />
  );
}
