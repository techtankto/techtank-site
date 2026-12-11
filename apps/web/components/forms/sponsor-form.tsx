"use client";

import { useState } from "react";
import { FieldLabel, FormField, OptionalMark, RequiredMark } from "@/components/forms/form-field";
import { FormShell } from "@/components/forms/form-shell";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { FORM_PAGE_CONFIGS, SPONSOR_TIER_OPTIONS, SPONSORSHIP_TYPE_OPTIONS } from "@/constants/forms";
import { cva } from "@/utils/theme";

const styles = {
  grid: cva("grid gap-5 sm:grid-cols-2"),
};

type SponsorshipType = (typeof SPONSORSHIP_TYPE_OPTIONS)[number]["value"];

interface SponsorFormProps {
  initialSponsorshipType: SponsorshipType;
}

export function SponsorForm({ initialSponsorshipType }: SponsorFormProps) {
  // hooks
  const [company, setCompany] = useState("");
  const [sponsorshipType, setSponsorshipType] = useState<SponsorshipType>(initialSponsorshipType);
  const [tier, setTier] = useState(SPONSOR_TIER_OPTIONS[0].value);
  const [website, setWebsite] = useState("");
  const [notes, setNotes] = useState("");

  // jsx
  return (
    <FormShell
      config={FORM_PAGE_CONFIGS.sponsor}
      emailLabel="Work email"
      buildPayload={(name, email) => ({
        kind: "sponsor",
        name,
        email,
        content: {
          company,
          sponsorshipType,
          tier: sponsorshipType === "Event / Annual" ? tier : undefined,
          website,
          notes,
        },
      })}
    >
      <div className={styles.grid()}>
        <FormField>
          <FieldLabel htmlFor="sponsor-company">
            Company <RequiredMark />
          </FieldLabel>
          <Input
            id="sponsor-company"
            name="company"
            autoComplete="organization"
            placeholder="Acme Inc."
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            required
          />
        </FormField>

        <FormField>
          <FieldLabel htmlFor="sponsor-type">
            Sponsorship type <RequiredMark />
          </FieldLabel>
          <Select
            id="sponsor-type"
            name="sponsorshipType"
            options={SPONSORSHIP_TYPE_OPTIONS}
            value={sponsorshipType}
            onChange={(e) => setSponsorshipType(e.target.value as SponsorshipType)}
            required
          />
        </FormField>
      </div>

      {sponsorshipType === "Event / Annual" && (
        <FormField>
          <FieldLabel htmlFor="sponsor-tier">
            Tier interest <OptionalMark />
          </FieldLabel>
          <Select
            id="sponsor-tier"
            name="tier"
            options={SPONSOR_TIER_OPTIONS}
            value={tier}
            onChange={(e) => setTier(e.target.value as (typeof SPONSOR_TIER_OPTIONS)[number]["value"])}
          />
        </FormField>
      )}

      <FormField>
        <FieldLabel htmlFor="sponsor-website">
          Company website <OptionalMark />
        </FieldLabel>
        <Input
          id="sponsor-website"
          name="website"
          placeholder="https://..."
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </FormField>

      <FormField>
        <FieldLabel htmlFor="sponsor-notes">
          Tell us about your goals <RequiredMark />
        </FieldLabel>
        <Textarea
          id="sponsor-notes"
          name="notes"
          rows={4}
          placeholder={
            sponsorshipType === "Tool / Product"
              ? "Tell us about your product and how the community can use it…"
              : "What you're looking to support, timeline, or questions…"
          }
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          required
        />
      </FormField>
    </FormShell>
  );
}
