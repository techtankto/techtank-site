import type { Metadata } from "next";
import { FieldLabel, FormField, RequiredMark } from "@/components/forms/form-field";
import { FormShell } from "@/components/forms/form-shell";
import { Textarea } from "@/components/ui/textarea";
import { FORM_PAGE_CONFIGS } from "@/constants/forms";

const config = FORM_PAGE_CONFIGS.general;

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
  alternates: { canonical: config.path },
};

export default function GeneralFormPage() {
  return (
    <FormShell config={config} emailLabel="Your email">
      <FormField>
        <FieldLabel htmlFor="general-message">
          Message <RequiredMark />
        </FieldLabel>
        <Textarea id="general-message" name="message" rows={5} placeholder="How can we help?" required />
      </FormField>
    </FormShell>
  );
}
