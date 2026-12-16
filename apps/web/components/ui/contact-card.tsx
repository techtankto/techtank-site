"use client";

import type { ReactNode } from "react";
import { Copy, Check } from "lucide-react";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { trackEvent } from "@/utils/analytics";
import { cva } from "@/utils/theme";

const styles = {
  root: cva("glass space-y-4 rounded-2xl p-6 lg:p-8"),
  description: cva("text-sm text-muted-foreground"),
  row: cva("flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4"),
  badge: cva("flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground"),
  emailActions: cva("flex flex-1 items-center gap-3"),
  link: cva("font-display text-base font-semibold text-foreground transition-colors hover:text-overline", {
    variants: {
      breakAll: { true: "break-all", false: "" },
    },
    defaultVariants: { breakAll: false },
  }),
  copyButton: cva(
    "inline-flex size-7 items-center justify-center rounded-lg bg-card/50 text-muted-foreground transition-colors hover:bg-secondary hover:text-secondary-foreground",
  ),
  copyIcon: cva("size-3.5"),
};

interface ContactCardProps {
  children: ReactNode;
}

export function ContactCard({ children }: ContactCardProps) {
  return <div className={styles.root()}>{children}</div>;
}

interface ContactCardDescriptionProps {
  children: ReactNode;
}

export function ContactCardDescription({ children }: ContactCardDescriptionProps) {
  return <p className={styles.description()}>{children}</p>;
}

interface ContactCardRowProps {
  icon: ReactNode;
  children: ReactNode;
}

export function ContactCardRow({ icon, children }: ContactCardRowProps) {
  return (
    <div className={styles.row()}>
      <div className={styles.badge()}>{icon}</div>
      {children}
    </div>
  );
}

interface ContactCardEmailProps {
  email: string;
  context: string;
}

export function ContactCardEmail({ email, context }: ContactCardEmailProps) {
  const { copied, copy } = useCopyToClipboard();

  return (
    <div className={styles.emailActions()}>
      <a
        href={`mailto:${email}`}
        onClick={() => trackEvent("intake_cta_click", { context })}
        className={styles.link({ breakAll: true })}
      >
        {email}
      </a>
      <button type="button" onClick={() => copy(email)} className={styles.copyButton()}>
        <span className="sr-only">{copied ? "Copied" : "Copy email"}</span>
        {copied ? (
          <Check className={styles.copyIcon()} aria-hidden="true" />
        ) : (
          <Copy className={styles.copyIcon()} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}

interface ContactCardLinkProps {
  href: string;
  children: ReactNode;
}

export function ContactCardLink({ href, children }: ContactCardLinkProps) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={styles.link()}>
      {children}
    </a>
  );
}
