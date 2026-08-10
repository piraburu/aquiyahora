/**
 * Renders a 0–5 rating (rounded to the nearest half) as a fixed-width star
 * string, e.g. 4.3 -> "★★★★☆".
 */
export function starString(rating: number): string {
  const clamped = Math.max(0, Math.min(5, rating));
  const full = Math.round(clamped);
  return "★".repeat(full) + "☆".repeat(5 - full);
}
