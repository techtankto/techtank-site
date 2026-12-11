import type { Metadata } from "next";
import { FormPageShell } from "@/components/forms/form-page-shell";
import { GeneralForm } from "@/components/forms/general-form";
import { FORM_PAGE_CONFIGS } from "@/constants/forms";

const config = FORM_PAGE_CONFIGS.general;

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
  alternates: { canonical: config.path },
};

export default function GeneralFormPage() {
  return (
    <FormPageShell config={config}>
      <GeneralForm />
    </FormPageShell>
  );
}
