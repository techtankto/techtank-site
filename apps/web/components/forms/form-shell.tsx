"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import type { FormSubmissionInput } from "@techtank/shared/forms";
import { submitForm } from "@/app/(site)/form/actions";
import { FieldLabel, FormField, RequiredMark } from "@/components/forms/form-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { FormPageConfig } from "@/constants/forms";
import { useMutation } from "@/hooks/use-mutation";
import { trackEvent } from "@/utils/analytics";
import { cva } from "@/utils/theme";

const styles = {
  hero: cva("gradient-hero texture-grain relative overflow-hidden"),
  heroInner: cva("relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16"),
  heroBackLink: cva(
    "mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
  ),
  heroBackIcon: cva("size-4"),
  overline: cva("mb-3 block text-xs font-semibold tracking-widest text-ring uppercase"),
  title: cva("mb-4 font-display text-3xl font-semibold text-balance text-foreground md:text-4xl lg:text-5xl"),
  description: cva("max-w-2xl text-lg leading-relaxed text-muted-foreground"),
  formSection: cva("py-8 sm:py-10 lg:py-14"),
  formInner: cva("mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"),
  card: cva("glass-sm mx-auto max-w-2xl sm:rounded-2xl sm:p-8"),
  form: cva("space-y-5"),
  baseGrid: cva("grid gap-5 sm:grid-cols-2"),
  alert: cva("text-sm text-destructive"),
  footer: cva("flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between"),
  slackNote: cva("text-xs text-muted-foreground"),
  slackLink: cva("font-medium text-foreground underline underline-offset-2 transition-colors hover:text-ring"),
  successCard: cva("glass mx-auto max-w-2xl rounded-2xl p-6 text-center sm:p-8"),
  successBadge: cva(
    "mx-auto mb-4 inline-flex size-11 items-center justify-center rounded-full bg-success text-success-foreground",
  ),
  successTitle: cva("font-display text-2xl font-semibold text-foreground"),
  successBody: cva("mt-2 text-sm leading-relaxed text-muted-foreground"),
  successActions: cva("mt-6 flex flex-wrap items-center justify-center gap-3"),
  backIcon: cva("mr-2 size-4"),
};

interface FormShellProps {
  config: FormPageConfig;
  emailLabel: string;
  children: ReactNode;
}

export function FormShell({ config, emailLabel, children }: FormShellProps) {
  // hooks
  const [submittedName, setSubmittedName] = useState("");

  const submit = useMutation(async (payload: FormSubmissionInput) => {
    const result = await submitForm(payload);
    if (result.status === "error") throw new Error(result.message);
    trackEvent("form_submit", { kind: config.kind });
    return result;
  });

  // render vars
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const content: Record<string, string> = {};
    let name = "";
    let email = "";

    for (const [key, value] of data.entries()) {
      if (typeof value !== "string") continue;
      if (key === "name") name = value;
      else if (key === "email") email = value;
      else content[key] = value;
    }

    setSubmittedName(name.trim());
    submit.mutate({ kind: config.kind, name, email, content } as FormSubmissionInput);
  }

  // jsx
  return (
    <>
      <section className={styles.hero()}>
        <div className={styles.heroInner()}>
          <Link href={config.backHref} className={styles.heroBackLink()}>
            <ArrowLeft className={styles.heroBackIcon()} aria-hidden="true" />
            {config.backLabel}
          </Link>
          <span className={styles.overline()}>{config.overline}</span>
          <h1 className={styles.title()}>{config.title}</h1>
          <p className={styles.description()}>{config.description}</p>
        </div>
      </section>

      <section className={styles.formSection()}>
        <div className={styles.formInner()}>
          {submit.data?.status === "submitted" ? (
            <div className={styles.successCard()}>
              <span className={styles.successBadge()} aria-hidden="true">
                <Check className="size-5" />
              </span>
              <h2 className={styles.successTitle()}>Thanks, {submittedName || "friend"}.</h2>
              <p className={styles.successBody()}>
                We&apos;ve received your submission and an organizer will follow up within a week.
              </p>
              <div className={styles.successActions()}>
                <Button variant="outline" size="sm" asChild>
                  <Link href={config.backHref}>
                    <ArrowLeft className={styles.backIcon()} aria-hidden="true" />
                    {config.backLabel}
                  </Link>
                </Button>
              </div>
            </div>
          ) : (
            <div className={styles.card()}>
              <form onSubmit={handleSubmit} className={styles.form()}>
                <div className={styles.baseGrid()}>
                  <FormField>
                    <FieldLabel htmlFor={`${config.kind}-name`}>
                      Your name <RequiredMark />
                    </FieldLabel>
                    <Input id={`${config.kind}-name`} name="name" autoComplete="name" placeholder="Jane Doe" required />
                  </FormField>

                  <FormField>
                    <FieldLabel htmlFor={`${config.kind}-email`}>
                      {emailLabel} <RequiredMark />
                    </FieldLabel>
                    <Input
                      id={`${config.kind}-email`}
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="jane@example.com"
                      required
                    />
                  </FormField>
                </div>

                {children}

                {submit.error && (
                  <p role="alert" className={styles.alert()}>
                    {submit.error}
                  </p>
                )}

                <div className={styles.footer()}>
                  <p className={styles.slackNote()}>
                    Prefer Slack?{" "}
                    <a href="/links/slack" target="_blank" rel="noopener noreferrer" className={styles.slackLink()}>
                      Join our Slack community
                    </a>
                  </p>
                  <Button type="submit" variant="primary" size="md" disabled={submit.isPending}>
                    {submit.isPending ? "Sending…" : config.submitLabel}
                  </Button>
                </div>
              </form>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
