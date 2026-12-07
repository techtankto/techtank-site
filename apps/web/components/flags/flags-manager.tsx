import { RotateCcw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FEATURE_FLAGS, type FeatureFlagKey, type FeatureFlagOverrides, type FeatureFlags } from "@/constants/flags";
import { cn } from "@/utils/theme";

interface FlagsManagerProps {
  defaults: FeatureFlags;
  overrides: FeatureFlagOverrides;
}

export function FlagsManager({ defaults, overrides }: FlagsManagerProps) {
  const keys = Object.keys(FEATURE_FLAGS) as FeatureFlagKey[];
  const hasAnyOverride = Object.keys(overrides).length > 0;

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-foreground">Feature Flags</h1>
          <p className="mt-1 text-sm text-muted-foreground">Browser-local overrides for previewing features.</p>
        </div>
        <form method="POST" action="/api/flags">
          <input type="hidden" name="action" value="reset" />
          <Button type="submit" variant="outline" size="sm" disabled={!hasAnyOverride}>
            <RotateCcw className="mr-2 size-4" aria-hidden="true" />
            Reset all
          </Button>
        </form>
      </div>

      <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
        {keys.map((key) => {
          const def = FEATURE_FLAGS[key];
          const isOverridden = overrides[key] !== undefined;
          const active = isOverridden ? Boolean(overrides[key]) : defaults[key];
          const labelId = `flag-label-${key}`;

          return (
            <li
              key={key}
              className={cn(
                "flex items-center justify-between gap-6 p-6 transition-colors",
                isOverridden && "bg-accent/50",
              )}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <span id={labelId} className="font-display text-base font-semibold text-foreground">
                    {def.label}
                  </span>
                  {isOverridden && (
                    <Badge variant="warning" size="sm">
                      Overridden
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{def.description}</p>
              </div>

              <form method="POST" action="/api/flags">
                <input type="hidden" name="key" value={key} />
                <input type="hidden" name="value" value={String(!active)} />
                <button
                  type="submit"
                  role="switch"
                  aria-checked={active}
                  aria-labelledby={labelId}
                  className={cn(
                    "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none",
                    active ? "bg-primary" : "bg-foreground/20",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none size-5 rounded-full shadow-sm transition-transform",
                      active ? "translate-x-5 bg-primary-foreground" : "translate-x-0 bg-white",
                    )}
                  />
                </button>
              </form>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
