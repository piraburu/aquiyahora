import { describe, expect, it } from "vitest";
import { formatDayLabel, formatTime, groupByDay } from "@/lib/date";

describe("formatTime", () => {
  it("formats a Date in 24h Spanish locale style", () => {
    const d = new Date("2026-08-10T09:05:00");
    expect(formatTime(d)).toMatch(/09:05/);
  });
});

describe("formatDayLabel", () => {
  it("capitalizes the weekday", () => {
    const label = formatDayLabel(new Date("2026-08-10T09:00:00"));
    expect(label[0]).toBe(label[0].toUpperCase());
  });
});

describe("groupByDay", () => {
  it("groups items into buckets keyed by local calendar day", () => {
    const items = [
      { id: "a", when: "2026-08-10T09:00:00" },
      { id: "b", when: "2026-08-10T18:00:00" },
      { id: "c", when: "2026-08-11T08:00:00" },
    ];

    const groups = groupByDay(items, (item) => item.when);

    expect(groups).toHaveLength(2);
    expect(groups[0].items.map((i) => i.id)).toEqual(["a", "b"]);
    expect(groups[1].items.map((i) => i.id)).toEqual(["c"]);
  });

  it("preserves first-appearance order of days", () => {
    const items = [
      { id: "a", when: "2026-08-12T09:00:00" },
      { id: "b", when: "2026-08-10T09:00:00" },
      { id: "c", when: "2026-08-12T11:00:00" },
    ];

    const groups = groupByDay(items, (item) => item.when);

    expect(groups.map((g) => g.items.map((i) => i.id))).toEqual([["a", "c"], ["b"]]);
  });

  it("returns an empty array for an empty input", () => {
    expect(groupByDay([], () => "2026-08-10T09:00:00")).toEqual([]);
  });
});
