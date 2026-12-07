import { cache } from "react";
import { cookies } from "next/headers";
import {
  FEATURE_FLAGS,
  FEATURE_FLAGS_COOKIE,
  parseFlagOverridesCookie,
  type FeatureFlagKey,
  type FeatureFlagOverrides,
  type FeatureFlags,
} from "@/constants/flags";

export function getFeatureDefaults(): FeatureFlags {
  const resolved = {} as FeatureFlags;
  for (const key of Object.keys(FEATURE_FLAGS) as FeatureFlagKey[]) {
    const def = FEATURE_FLAGS[key];
    const envValue = process.env[def.envVar];
    resolved[key] = envValue !== undefined ? envValue === "true" : def.defaultValue;
  }
  return resolved;
}

export const getFeatureFlagState = cache(
  async (): Promise<{
    flags: FeatureFlags;
    defaults: FeatureFlags;
    overrides: FeatureFlagOverrides;
  }> => {
    const defaults = getFeatureDefaults();
    const cookieStore = await cookies();
    const overrides = parseFlagOverridesCookie(cookieStore.get(FEATURE_FLAGS_COOKIE)?.value);

    const flags = { ...defaults };
    for (const key of Object.keys(FEATURE_FLAGS) as FeatureFlagKey[]) {
      const override = overrides[key];
      if (override !== undefined) {
        flags[key] = override;
      }
    }

    return { flags, defaults, overrides };
  },
);

export async function getFeatureFlags(): Promise<FeatureFlags> {
  const { flags } = await getFeatureFlagState();
  return flags;
}

export async function isFeatureEnabled(key: FeatureFlagKey): Promise<boolean> {
  const flags = await getFeatureFlags();
  return flags[key];
}
