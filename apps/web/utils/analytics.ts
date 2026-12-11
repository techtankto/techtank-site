"use client";

import type { PostHog } from "posthog-js";

const MAX_PENDING_EVENTS = 25;

interface PendingEvent {
  name: string;
  properties?: Record<string, unknown>;
}

let client: PostHog | null = null;
let initPromise: Promise<void> | null = null;
const pendingEvents: PendingEvent[] = [];

function getPostHogKey(): string | undefined {
  return process.env.NEXT_PUBLIC_POSTHOG_KEY;
}

function isAnalyticsEnabled(): boolean {
  return Boolean(getPostHogKey()) && process.env.NODE_ENV === "production";
}

function flushPendingEvents(posthog: PostHog): void {
  if (pendingEvents.length === 0) return;

  for (const event of pendingEvents.splice(0)) {
    posthog.capture(event.name, event.properties);
  }
}

/**
 * Lazily loads and initializes the PostHog client in production when
 * `NEXT_PUBLIC_POSTHOG_KEY` is configured, flushing any queued events.
 *
 * @returns A promise that resolves once initialization finishes or no-ops when disabled.
 */
export function initAnalytics(): Promise<void> {
  const key = getPostHogKey();
  if (!key || process.env.NODE_ENV !== "production" || client) {
    return Promise.resolve();
  }

  if (!initPromise) {
    initPromise = import("posthog-js")
      .then(({ default: posthog }) => {
        if (!posthog.__loaded) {
          posthog.init(key, {
            api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com",
            person_profiles: "identified_only",
            capture_pageview: false,
            capture_pageleave: true,
          });
        }
        client = posthog;
        flushPendingEvents(posthog);
      })
      .catch(() => {
        initPromise = null;
        pendingEvents.length = 0;
      });
  }

  return initPromise;
}

/**
 * Captures a PostHog event, buffering calls made while the lazy client initializes.
 *
 * @param name - The event name to capture.
 * @param properties - Optional event metadata payload.
 */
export function trackEvent(name: string, properties?: Record<string, unknown>): void {
  if (!isAnalyticsEnabled()) return;

  if (client) {
    client.capture(name, properties);
    return;
  }

  if (pendingEvents.length < MAX_PENDING_EVENTS) {
    pendingEvents.push({ name, properties });
  }
}
