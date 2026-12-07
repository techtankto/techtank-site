import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { FlagsManager } from "@/components/flags/flags-manager";
import { getFeatureFlagState } from "@/utils/flags";

export const metadata: Metadata = {
  title: "Feature Flags",
  description: "Browser-local feature flag overrides for previewing work in progress.",
  robots: { index: false, follow: false },
};

export default async function FlagsPage() {
  const { flags, defaults, overrides } = await getFeatureFlagState();

  return (
    <Section>
      <div className="mx-auto max-w-3xl space-y-8">
        <div>
          <span className="mb-2 inline-block text-xs font-semibold tracking-widest text-ring uppercase">Preview</span>
          <h1 className="font-display text-3xl font-semibold text-foreground md:text-4xl">Feature Flags</h1>
          <p className="mt-2 text-base text-muted-foreground">
            Toggle in-progress features on or off in your browser before they launch.
          </p>
        </div>

        <FlagsManager flags={flags} defaults={defaults} overrides={overrides} />
      </div>
    </Section>
  );
}
