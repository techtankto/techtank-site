"use client";

import { useEffect } from "react";
import { initAnalytics } from "@/utils/analytics";

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    void initAnalytics();
  }, []);

  return <>{children}</>;
}
