import { describe, expect, it } from "vitest";
import { buildShareUrl } from "@/lib/share";

describe("buildShareUrl", () => {
  const url = "https://example.com/publicaciones/abc";
  const text = "Una publicación sobre mindfulness";

  it("builds a WhatsApp share URL with encoded text and link", () => {
    const result = buildShareUrl("whatsapp", url, text);
    expect(result).toContain("https://wa.me/?text=");
    expect(result).toContain(encodeURIComponent(text));
    expect(result).toContain(encodeURIComponent(url));
  });

  it("builds an X (Twitter) intent URL", () => {
    const result = buildShareUrl("x", url, text);
    expect(result).toBe(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`
    );
  });

  it("builds a Facebook sharer URL", () => {
    const result = buildShareUrl("facebook", url, text);
    expect(result).toBe(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`);
  });
});
