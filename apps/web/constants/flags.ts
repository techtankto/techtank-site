interface FeatureFlagDefinition {
  label: string;
  description: string;
  envVar: string;
  defaultValue: boolean;
}

/**
 * Central registry for website feature flags.
 *
 * Naming conventions:
 * - `redesign_*`: temporary flags for incremental redesign rollout; remove after launch.
 * - Other keys: snake_case feature toggles (e.g. `pick_a_task`).
 */
export const FEATURE_FLAGS = {
  pick_a_task: {
    label: "Pick a Task",
    description: "Show the Pick a Task nav links, Get Involved teaser, and /tasks board.",
    envVar: "NEXT_PUBLIC_FEATURE_PICK_A_TASK",
    defaultValue: false,
  },
} satisfies Record<string, FeatureFlagDefinition>;

export type FeatureFlagKey = keyof typeof FEATURE_FLAGS;
export type FeatureFlags = Record<FeatureFlagKey, boolean>;
export type FeatureFlagOverrides = Partial<FeatureFlags>;

export const FEATURE_FLAGS_COOKIE = "tt_flags";

export function isFeatureFlagKey(key: string): key is FeatureFlagKey {
  return Object.hasOwn(FEATURE_FLAGS, key);
}

export const FEATURE_FLAG_KEYS: readonly FeatureFlagKey[] = Object.keys(FEATURE_FLAGS).filter(isFeatureFlagKey);

export function parseFlagOverridesCookie(rawValue: string | undefined): FeatureFlagOverrides {
  if (!rawValue) return {};

  try {
    const parsed: unknown = JSON.parse(rawValue);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};

    const overrides: FeatureFlagOverrides = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (isFeatureFlagKey(key) && typeof value === "boolean") {
        overrides[key] = value;
      }
    }
    return overrides;
  } catch {
    return {};
  }
}
