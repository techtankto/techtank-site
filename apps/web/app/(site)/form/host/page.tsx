import type { Metadata } from "next";
import { FormPageShell } from "@/components/forms/form-page-shell";
import { FORM_PAGE_CONFIGS } from "@/constants/forms";

const config = FORM_PAGE_CONFIGS.host;

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
  alternates: { canonical: config.path },
};

export default function HostFormPage() {
  return <FormPageShell kind="host" />;
}
