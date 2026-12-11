import type { Metadata } from "next";
import { FieldLabel, FormField, OptionalMark, RequiredMark } from "@/components/forms/form-field";
import { FormShell } from "@/components/forms/form-shell";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { FORM_PAGE_CONFIGS, ORGANIZER_AREA_OPTIONS } from "@/constants/forms";

const config = FORM_PAGE_CONFIGS.organizer;

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
  alternates: { canonical: config.path },
};

export default function OrganizerFormPage() {
  return (
    <FormShell config={config} emailLabel="Your email">
      <FormField>
        <FieldLabel htmlFor="organizer-area">
          Area of interest <RequiredMark />
        </FieldLabel>
        <Select
          id="organizer-area"
          name="areaOfInterest"
          options={ORGANIZER_AREA_OPTIONS}
          defaultValue={ORGANIZER_AREA_OPTIONS[0].value}
          required
        />
      </FormField>

      <FormField>
        <FieldLabel htmlFor="organizer-intro">
          Introduce yourself <RequiredMark />
        </FieldLabel>
        <Textarea
          id="organizer-intro"
          name="intro"
          rows={4}
          placeholder="What you'd want to own and why TechTank matters to you…"
          required
        />
      </FormField>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField>
          <FieldLabel htmlFor="organizer-slack">
            Slack handle <OptionalMark />
          </FieldLabel>
          <Input id="organizer-slack" name="slackHandle" placeholder="@yourname" />
        </FormField>

        <FormField>
          <FieldLabel htmlFor="organizer-profile">
            LinkedIn or GitHub <OptionalMark />
          </FieldLabel>
          <Input id="organizer-profile" name="profileUrl" placeholder="https://..." />
        </FormField>
      </div>
    </FormShell>
  );
}
