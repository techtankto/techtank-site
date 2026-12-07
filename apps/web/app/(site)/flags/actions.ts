"use server";

import { cookies } from "next/headers";
import {
  FEATURE_FLAGS_COOKIE,
  isFeatureFlagKey,
  parseFlagOverridesCookie,
  type FeatureFlagKey,
} from "@/constants/flags";

const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;

export async function setFeatureFlagOverride(key: FeatureFlagKey, value: boolean | null): Promise<void> {
  if (!isFeatureFlagKey(key)) {
    throw new Error(`Unknown feature flag: ${String(key)}`);
  }

  const cookieStore = await cookies();
  const overrides = parseFlagOverridesCookie(cookieStore.get(FEATURE_FLAGS_COOKIE)?.value);

  if (value === null) {
    delete overrides[key];
  } else {
    overrides[key] = value;
  }

  if (Object.keys(overrides).length === 0) {
    cookieStore.delete(FEATURE_FLAGS_COOKIE);
    return;
  }

  cookieStore.set(FEATURE_FLAGS_COOKIE, JSON.stringify(overrides), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: COOKIE_MAX_AGE_SECONDS,
  });
}

export async function resetAllFeatureFlags(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(FEATURE_FLAGS_COOKIE);
}
