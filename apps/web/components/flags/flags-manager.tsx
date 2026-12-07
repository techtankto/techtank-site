"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { RotateCcw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FEATURE_FLAGS, type FeatureFlagKey, type FeatureFlagOverrides, type FeatureFlags } from "@/constants/flags";
import { resetAllFeatureFlags, setFeatureFlagOverride } from "@/app/(site)/flags/actions";

interface FlagsManagerProps {
  flags: FeatureFlags;
  defaults: FeatureFlags;
  overrides: FeatureFlagOverrides;
}

export function FlagsManager({ flags, defaults, overrides }: FlagsManagerProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const keys = Object.keys(FEATURE_FLAGS) as FeatureFlagKey[];
  const hasAnyOverride = Object.keys(overrides).length > 0;

  function handleSetFlag(key: FeatureFlagKey, value: boolean | null) {
    startTransition(async () => {
      await setFeatureFlagOverride(key, value);
      router.refresh();
    });
  }

  function handleResetAll() {
    startTransition(async () => {
      await resetAllFeatureFlags();
      router.refresh();
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          Overrides are stored in a cookie for this browser only and do not affect other visitors.
        </p>
        {hasAnyOverride && (
          <Button type="button" variant="outline" size="sm" disabled={isPending} onClick={handleResetAll}>
            <RotateCcw className="mr-2 size-4" aria-hidden="true" />
            Reset all to defaults
          </Button>
        )}
      </div>

      <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
        {keys.map((key) => {
          const def = FEATURE_FLAGS[key];
          const active = flags[key];
          const defaultValue = defaults[key];
          const override = overrides[key];
          const isOverridden = override !== undefined;

          return (
            <li key={key} className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-display text-lg font-semibold text-foreground">{def.label}</h2>
                  <code className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground">{key}</code>
                  <Badge variant={active ? "success" : "secondary"} size="sm">
                    {active ? "On" : "Off"}
                  </Badge>
                  {isOverridden && (
                    <Badge variant="warning" size="sm">
                      Overridden
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{def.description}</p>
                <p className="text-xs text-muted-foreground">
                  Default: <span className="font-medium text-foreground">{defaultValue ? "On" : "Off"}</span>
                </p>
              </div>

              <fieldset className="flex shrink-0 flex-wrap items-center gap-2">
                <legend className="sr-only">{def.label}</legend>
                <Button
                  type="button"
                  size="sm"
                  variant={override === true ? "primary" : "outline"}
                  disabled={isPending}
                  aria-pressed={override === true}
                  onClick={() => handleSetFlag(key, true)}
                >
                  On
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant={override === false ? "destructive" : "outline"}
                  disabled={isPending}
                  aria-pressed={override === false}
                  onClick={() => handleSetFlag(key, false)}
                >
                  Off
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  disabled={isPending || !isOverridden}
                  onClick={() => handleSetFlag(key, null)}
                >
                  Default
                </Button>
              </fieldset>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
