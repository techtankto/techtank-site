import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { FlagsManager } from "@/components/flags/flags-manager";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { getFeatureFlagState } from "@/utils/flags";

export const metadata: Metadata = {
  title: "Feature Flags",
  description: "Browser-local feature flag overrides for previewing work in progress.",
  robots: { index: false, follow: false },
};

export default async function FlagsPage() {
  const { defaults, overrides } = await getFeatureFlagState();

  return (
    <div className="min-h-screen">
      <header className="border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to site
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-12">
        <FlagsManager defaults={defaults} overrides={overrides} />
      </main>
    </div>
  );
}
