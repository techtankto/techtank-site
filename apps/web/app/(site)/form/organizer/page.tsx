import type { Metadata } from "next";
import { FormPageShell } from "@/components/forms/form-page-shell";
import { OrganizerForm } from "@/components/forms/organizer-form";
import { FORM_PAGE_CONFIGS } from "@/constants/forms";

const config = FORM_PAGE_CONFIGS.organizer;

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
  alternates: { canonical: config.path },
};

export default function OrganizerFormPage() {
  return (
    <FormPageShell config={config}>
      <OrganizerForm />
    </FormPageShell>
  );
}
