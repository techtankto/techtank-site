"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { FeatureFlagKey, FeatureFlags } from "@/constants/flags";

const FeatureFlagsContext = createContext<FeatureFlags | null>(null);

export function FeatureFlagsProvider({ flags, children }: { flags: FeatureFlags; children: ReactNode }) {
  return <FeatureFlagsContext.Provider value={flags}>{children}</FeatureFlagsContext.Provider>;
}

export function useFeatureFlag(key: FeatureFlagKey): boolean {
  const flags = useContext(FeatureFlagsContext);
  if (!flags) {
    throw new Error("useFeatureFlag must be used within a FeatureFlagsProvider");
  }
  return flags[key];
}
