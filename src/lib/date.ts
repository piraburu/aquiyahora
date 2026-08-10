const dayFormatter = new Intl.DateTimeFormat("es-ES", {
  weekday: "long",
  day: "numeric",
  month: "long",
});

const timeFormatter = new Intl.DateTimeFormat("es-ES", {
  hour: "2-digit",
  minute: "2-digit",
});

const dateTimeFormatter = new Intl.DateTimeFormat("es-ES", {
  weekday: "short",
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
});

export function formatDayLabel(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  const label = dayFormatter.format(d);
  return label.charAt(0).toUpperCase() + label.slice(1);
}

export function formatTime(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return timeFormatter.format(d);
}

export function formatDateTime(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return dateTimeFormatter.format(d);
}

function dayKey(date: Date): string {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

/**
 * Groups a list of items into ordered day buckets, keyed by local calendar
 * day. Bucket order follows first appearance of each day among the (already
 * chronologically sorted) input items.
 */
export function groupByDay<T>(
  items: T[],
  getDate: (item: T) => Date | string
): { key: string; label: string; date: Date; items: T[] }[] {
  const buckets = new Map<string, { key: string; label: string; date: Date; items: T[] }>();

  for (const item of items) {
    const raw = getDate(item);
    const date = typeof raw === "string" ? new Date(raw) : raw;
    const key = dayKey(date);
    const existing = buckets.get(key);
    if (existing) {
      existing.items.push(item);
    } else {
      buckets.set(key, { key, label: formatDayLabel(date), date, items: [item] });
    }
  }

  return Array.from(buckets.values());
}
