"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SlackIcon } from "@/components/ui/icons";
import { cva } from "@/utils/theme";

const styles = {
  root: cva("relative"),
  chevron: cva("ml-1.5 size-4 transition-transform", {
    variants: {
      open: { true: "rotate-180", false: "" },
    },
  }),
  menu: cva(
    "shadow-soft-lg absolute top-full right-0 mt-2 w-fit min-w-max rounded-md border border-border bg-background p-1",
  ),
  menuItem: cva(
    "flex items-center gap-2 rounded-sm px-3 py-2 text-sm font-medium whitespace-nowrap text-foreground transition-colors hover:bg-foreground/5",
  ),
  icon: cva("size-4"),
};

export function JoinDropdown() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [open]);

  return (
    <div ref={containerRef} className={styles.root()}>
      <Button variant="primary" size="sm" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        Join us
        <ChevronDown className={styles.chevron({ open })} aria-hidden="true" />
      </Button>

      {open && (
        <div role="menu" className={styles.menu()}>
          <Link role="menuitem" href="/get-involved" onClick={() => setOpen(false)} className={styles.menuItem()}>
            <Users className={styles.icon()} aria-hidden="true" />
            Get Involved
          </Link>
          <a
            role="menuitem"
            href="/links/slack"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className={styles.menuItem()}
          >
            <SlackIcon className={styles.icon()} />
            Join Slack
          </a>
        </div>
      )}
    </div>
  );
}
