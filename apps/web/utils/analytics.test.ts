import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

function createMockPostHog(loaded = false) {
  return {
    __loaded: loaded,
    init: vi.fn(),
    capture: vi.fn(),
  };
}

describe("analytics", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.unstubAllEnvs();
  });

  afterEach(() => {
    vi.doUnmock("posthog-js");
    vi.unstubAllEnvs();
  });

  it("does not load posthog-js outside production", async () => {
    const mockPostHog = createMockPostHog();
    const factory = vi.fn(() => ({ default: mockPostHog }));
    vi.doMock("posthog-js", factory);
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_KEY", "phc_test");

    const { initAnalytics, trackEvent } = await import("./analytics");
    trackEvent("cta_click", { id: "hero" });
    await initAnalytics();

    expect(factory).not.toHaveBeenCalled();
    expect(mockPostHog.init).not.toHaveBeenCalled();
    expect(mockPostHog.capture).not.toHaveBeenCalled();
  });

  it("does not load posthog-js when NEXT_PUBLIC_POSTHOG_KEY is missing", async () => {
    const mockPostHog = createMockPostHog();
    const factory = vi.fn(() => ({ default: mockPostHog }));
    vi.doMock("posthog-js", factory);
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_KEY", "");

    const { initAnalytics, trackEvent } = await import("./analytics");
    trackEvent("$pageview", { $current_url: "https://www.techtankto.com/" });
    await initAnalytics();

    expect(factory).not.toHaveBeenCalled();
    expect(mockPostHog.init).not.toHaveBeenCalled();
    expect(mockPostHog.capture).not.toHaveBeenCalled();
  });

  it("lazily initializes once and flushes queued events in order", async () => {
    const mockPostHog = createMockPostHog();
    const factory = vi.fn(() => ({ default: mockPostHog }));
    vi.doMock("posthog-js", factory);
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_KEY", "phc_prod_key");
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_HOST", "https://custom.posthog.example");

    const { initAnalytics, trackEvent } = await import("./analytics");

    const p1 = initAnalytics();
    const p2 = initAnalytics();
    trackEvent("$pageview", { $current_url: "https://www.techtankto.com/" });
    trackEvent("cta_click", { id: "get-involved" });

    await Promise.all([p1, p2]);
    trackEvent("role_card_click", { role: "speaker" });

    expect(factory).toHaveBeenCalledTimes(1);
    expect(mockPostHog.init).toHaveBeenCalledTimes(1);
    expect(mockPostHog.init).toHaveBeenCalledWith("phc_prod_key", {
      api_host: "https://custom.posthog.example",
      person_profiles: "identified_only",
      capture_pageview: false,
      capture_pageleave: true,
    });
    expect(mockPostHog.capture.mock.calls).toEqual([
      ["$pageview", { $current_url: "https://www.techtankto.com/" }],
      ["cta_click", { id: "get-involved" }],
      ["role_card_click", { role: "speaker" }],
    ]);
  });

  it("recovers cleanly if dynamic import fails", async () => {
    vi.doMock("posthog-js", () => {
      throw new Error("Chunk load failed");
    });
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_KEY", "phc_prod_key");

    const { initAnalytics, trackEvent } = await import("./analytics");
    trackEvent("$pageview", { $current_url: "https://www.techtankto.com/" });
    await expect(initAnalytics()).resolves.toBeUndefined();
  });
});
