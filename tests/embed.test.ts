import { describe, expect, it } from "vitest";
import { toEmbedUrl } from "@/lib/embed";

describe("toEmbedUrl", () => {
  it("converts a YouTube watch URL", () => {
    expect(toEmbedUrl("https://www.youtube.com/watch?v=abc123XYZ")).toBe(
      "https://www.youtube.com/embed/abc123XYZ"
    );
  });

  it("converts a youtu.be short URL", () => {
    expect(toEmbedUrl("https://youtu.be/abc123XYZ")).toBe(
      "https://www.youtube.com/embed/abc123XYZ"
    );
  });

  it("converts a YouTube shorts URL", () => {
    expect(toEmbedUrl("https://www.youtube.com/shorts/abc123XYZ")).toBe(
      "https://www.youtube.com/embed/abc123XYZ"
    );
  });

  it("passes through an already-embed YouTube URL", () => {
    expect(toEmbedUrl("https://www.youtube.com/embed/abc123XYZ")).toBe(
      "https://www.youtube.com/embed/abc123XYZ"
    );
  });

  it("converts a Vimeo watch URL", () => {
    expect(toEmbedUrl("https://vimeo.com/123456789")).toBe(
      "https://player.vimeo.com/video/123456789"
    );
  });

  it("passes through an already-embed Vimeo URL", () => {
    expect(toEmbedUrl("https://player.vimeo.com/video/123456789")).toBe(
      "https://player.vimeo.com/video/123456789"
    );
  });

  it("returns null for a YouTube watch URL without a video id", () => {
    expect(toEmbedUrl("https://www.youtube.com/watch")).toBeNull();
  });

  it("returns null for an unrelated URL", () => {
    expect(toEmbedUrl("https://example.com/video/123")).toBeNull();
  });

  it("returns null for an invalid URL string", () => {
    expect(toEmbedUrl("not a url")).toBeNull();
  });
});
