"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { trackEvent } from "@/utils/analytics";
import { cva } from "@/utils/theme";

const styles = {
  root: cva("glass space-y-4 rounded-2xl p-6 lg:p-8"),
  description: cva("text-sm text-muted-foreground"),
  row: cva("flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4"),
  badge: cva("flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground"),
  link: cva("font-display text-base font-semibold text-foreground transition-colors hover:text-overline"),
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

interface ContactCardActionProps {
  href: string;
  context: string;
  children: ReactNode;
}

export function ContactCardAction({ href, context, children }: ContactCardActionProps) {
  return (
    <Link href={href} onClick={() => trackEvent("intake_cta_click", { context, href })} className={styles.link()}>
      {children}
    </Link>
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
