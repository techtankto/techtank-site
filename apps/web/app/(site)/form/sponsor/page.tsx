import type { Metadata } from "next";
import { FieldLabel, FormField, OptionalMark, RequiredMark } from "@/components/forms/form-field";
import { FormShell } from "@/components/forms/form-shell";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { FORM_PAGE_CONFIGS, SPONSOR_TIER_OPTIONS, SPONSORSHIP_TYPE_OPTIONS } from "@/constants/forms";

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
    <FormShell config={config} emailLabel="Work email">
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField>
          <FieldLabel htmlFor="sponsor-company">
            Company <RequiredMark />
          </FieldLabel>
          <Input id="sponsor-company" name="company" autoComplete="organization" placeholder="Acme Inc." required />
        </FormField>

        <FormField>
          <FieldLabel htmlFor="sponsor-type">
            Sponsorship type <RequiredMark />
          </FieldLabel>
          <Select
            id="sponsor-type"
            name="sponsorshipType"
            options={SPONSORSHIP_TYPE_OPTIONS}
            defaultValue={initialSponsorshipType}
            required
          />
        </FormField>
      </div>

      <FormField>
        <FieldLabel htmlFor="sponsor-tier">
          Tier interest <OptionalMark />
        </FieldLabel>
        <Select id="sponsor-tier" name="tier" options={SPONSOR_TIER_OPTIONS} defaultValue="" />
      </FormField>

      <FormField>
        <FieldLabel htmlFor="sponsor-website">
          Company website <OptionalMark />
        </FieldLabel>
        <Input id="sponsor-website" name="website" placeholder="https://..." />
      </FormField>

      <FormField>
        <FieldLabel htmlFor="sponsor-notes">
          Tell us about your goals <RequiredMark />
        </FieldLabel>
        <Textarea
          id="sponsor-notes"
          name="notes"
          rows={4}
          placeholder="What you're looking to support, timeline, or product details…"
          required
        />
      </FormField>
    </FormShell>
  );
}
