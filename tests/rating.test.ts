import { describe, expect, it } from "vitest";
import { starString } from "@/lib/rating";

describe("starString", () => {
  it("renders a perfect 5 rating", () => {
    expect(starString(5)).toBe("★★★★★");
  });

  it("renders a 0 rating", () => {
    expect(starString(0)).toBe("☆☆☆☆☆");
  });

  it("rounds to the nearest whole star", () => {
    expect(starString(4.3)).toBe("★★★★☆");
    expect(starString(4.6)).toBe("★★★★★");
  });

  it("clamps values outside the 0-5 range", () => {
    expect(starString(7)).toBe("★★★★★");
    expect(starString(-2)).toBe("☆☆☆☆☆");
  });
});
