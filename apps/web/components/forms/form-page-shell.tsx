import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { FormKind } from "@techtank/shared/forms";
import { IntakeForm } from "@/components/forms/intake-form";
import { FORM_PAGE_CONFIGS, type SPONSORSHIP_TYPE_OPTIONS } from "@/constants/forms";
import { cva } from "@/utils/theme";

const styles = {
  hero: cva("gradient-hero texture-grain relative overflow-hidden"),
  heroInner: cva("relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16"),
  backLink: cva(
    "mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
  ),
  backIcon: cva("size-4"),
  overline: cva("mb-3 block text-xs font-semibold tracking-widest text-ring uppercase"),
  title: cva("mb-4 font-display text-3xl font-semibold text-balance text-foreground md:text-4xl lg:text-5xl"),
  description: cva("max-w-2xl text-lg leading-relaxed text-muted-foreground"),
  formSection: cva("py-8 sm:py-10 lg:py-14"),
  formInner: cva("mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"),
};

interface FormPageShellProps {
  kind: FormKind;
  initialSponsorshipType?: (typeof SPONSORSHIP_TYPE_OPTIONS)[number]["value"];
}

export function FormPageShell({ kind, initialSponsorshipType }: FormPageShellProps) {
  const config = FORM_PAGE_CONFIGS[kind];

  return (
    <>
      <section className={styles.hero()}>
        <div className={styles.heroInner()}>
          <Link href={config.backHref} className={styles.backLink()}>
            <ArrowLeft className={styles.backIcon()} aria-hidden="true" />
            {config.backLabel}
          </Link>
          <span className={styles.overline()}>{config.overline}</span>
          <h1 className={styles.title()}>{config.title}</h1>
          <p className={styles.description()}>{config.description}</p>
        </div>
      </section>

      <section className={styles.formSection()}>
        <div className={styles.formInner()}>
          <IntakeForm kind={kind} initialSponsorshipType={initialSponsorshipType} />
        </div>
      </section>
    </>
  );
}
