"use client";

import Link from "next/link";
import { Mail, MessageSquare } from "lucide-react";
import { trackEvent } from "@/utils/analytics";
import { cva } from "@/utils/theme";

const styles = {
  root: cva("glass space-y-4 rounded-2xl p-6 lg:p-8"),
  row: cva("flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4"),
  badge: cva("flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground"),
  link: cva("font-display text-base font-semibold text-foreground transition-colors hover:text-overline"),
  icon: cva("size-5"),
};

interface ContactCardProps {
  context?: string;
  href?: string;
  actionLabel?: string;
}

export function ContactCard({
  context = "For hosting, sponsorship, speaking, and community inquiries.",
  href = "/form/general",
  actionLabel = "Send us a message",
}: ContactCardProps) {
  const slackUrl = "/links/slack";

  return (
    <div className={styles.root()}>
      <p className="text-sm text-muted-foreground">{context}</p>

      {/* Contact form */}
      <div className={styles.row()}>
        <div className={styles.badge()}>
          <Mail className={styles.icon()} aria-hidden="true" />
        </div>
        <Link href={href} onClick={() => trackEvent("intake_cta_click", { context, href })} className={styles.link()}>
          {actionLabel}
        </Link>
      </div>

      {/* Slack */}
      <div className={styles.row()}>
        <div className={styles.badge()}>
          <MessageSquare className={styles.icon()} aria-hidden="true" />
        </div>
        <a href={slackUrl} target="_blank" rel="noopener noreferrer" className={styles.link()}>
          Join our Slack community
        </a>
      </div>
    </div>
  );
}
