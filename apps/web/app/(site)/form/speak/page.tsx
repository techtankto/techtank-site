import type { Metadata } from "next";
import { FormPageShell } from "@/components/forms/form-page-shell";
import { SpeakForm } from "@/components/forms/speak-form";
import { FORM_PAGE_CONFIGS } from "@/constants/forms";

const config = FORM_PAGE_CONFIGS.speak;

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
  alternates: { canonical: config.path },
};

export default function SpeakFormPage() {
  return (
    <FormPageShell config={config}>
      <SpeakForm />
    </FormPageShell>
  );
}
