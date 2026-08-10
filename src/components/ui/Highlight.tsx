/** Inline word-highlight — a specific word in a headline gets its own
 * color/weight treatment rather than the whole line, per the reference
 * site's headline styling. */
export function Highlight({ children }: { children: React.ReactNode }) {
  return <span className="font-serif text-accent-600 italic">{children}</span>;
}
