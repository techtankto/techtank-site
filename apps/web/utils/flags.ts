import { cache } from "react";
import { cookies } from "next/headers";
import {
  FEATURE_FLAGS,
  FEATURE_FLAG_KEYS,
  FEATURE_FLAGS_COOKIE,
  parseFlagOverridesCookie,
  type FeatureFlagKey,
  type FeatureFlagOverrides,
  type FeatureFlags,
} from "@/constants/flags";

function resolveEnvFlag(envVar: string, fallback: boolean): boolean {
  const envValue = process.env[envVar];
  return envValue !== undefined ? envValue === "true" : fallback;
}

export function getFeatureDefaults(): FeatureFlags {
  return {
    pick_a_task: resolveEnvFlag(FEATURE_FLAGS.pick_a_task.envVar, FEATURE_FLAGS.pick_a_task.defaultValue),
  };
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

    const flags: FeatureFlags = { ...defaults };
    for (const key of FEATURE_FLAG_KEYS) {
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
