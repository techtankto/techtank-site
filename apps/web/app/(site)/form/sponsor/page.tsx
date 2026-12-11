import type { Metadata } from "next";
import { FormPageShell } from "@/components/forms/form-page-shell";
import { SponsorForm } from "@/components/forms/sponsor-form";
import { FORM_PAGE_CONFIGS } from "@/constants/forms";

const config = FORM_PAGE_CONFIGS.sponsor;

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
  alternates: { canonical: config.path },
};

export default async function SponsorFormPage({
  searchParams,
}: {
  searchParams: Promise<{ kind?: string | string[] }>;
}) {
  const params = await searchParams;
  const kindParam = Array.isArray(params.kind) ? params.kind[0] : params.kind;
  const initialSponsorshipType = kindParam === "tool" ? "Tool / Product" : "Event / Annual";

  return (
    <FormPageShell config={config}>
      <SponsorForm initialSponsorshipType={initialSponsorshipType} />
    </FormPageShell>
  );
}
