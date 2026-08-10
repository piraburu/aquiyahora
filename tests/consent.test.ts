import { beforeEach, describe, expect, it, vi } from "vitest";
import { getConsent, onConsentChange, setConsent } from "@/lib/consent";

describe("consent", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("returns null when no decision has been made", () => {
    expect(getConsent()).toBeNull();
  });

  it("persists a granted decision", () => {
    setConsent("granted");
    expect(getConsent()).toBe("granted");
  });

  it("persists a denied decision", () => {
    setConsent("denied");
    expect(getConsent()).toBe("denied");
  });

  it("ignores an unrelated or corrupted localStorage value", () => {
    window.localStorage.setItem("cookie-consent", "yes-please");
    expect(getConsent()).toBeNull();
  });

  it("notifies subscribers when consent changes", () => {
    const callback = vi.fn();
    const unsubscribe = onConsentChange(callback);

    setConsent("granted");
    expect(callback).toHaveBeenCalledWith("granted");

    unsubscribe();
    setConsent("denied");
    expect(callback).toHaveBeenCalledTimes(1);
  });
});
