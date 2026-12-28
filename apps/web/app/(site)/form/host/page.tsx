import type { Metadata } from "next";
import { FieldLabel, FormField, OptionalMark, RequiredMark } from "@/components/forms/form-field";
import { FormShell } from "@/components/forms/form-shell";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { FORM_PAGE_CONFIGS, HOST_CAPACITY_OPTIONS } from "@/constants/forms";

const config = FORM_PAGE_CONFIGS.host;

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
  alternates: { canonical: config.path },
};

export default function HostFormPage() {
  return (
    <FormShell config={config} emailLabel="Work email">
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField>
          <FieldLabel htmlFor="host-company">
            Company <RequiredMark />
          </FieldLabel>
          <Input id="host-company" name="company" autoComplete="organization" placeholder="Acme Inc." required />
        </FormField>

        <FormField>
          <FieldLabel htmlFor="host-capacity">
            Estimated capacity <RequiredMark />
          </FieldLabel>
          <Select
            id="host-capacity"
            name="capacity"
            options={HOST_CAPACITY_OPTIONS}
            defaultValue={HOST_CAPACITY_OPTIONS[0].value}
            required
          />
        </FormField>
      </div>

      <FormField>
        <FieldLabel htmlFor="host-location">
          Venue location <RequiredMark />
        </FieldLabel>
        <Input id="host-location" name="location" placeholder="Downtown Toronto — nearest TTC station" required />
      </FormField>

      <FormField>
        <FieldLabel htmlFor="host-dates">
          Preferred dates <OptionalMark />
        </FieldLabel>
        <Input id="host-dates" name="preferredDates" placeholder="e.g. Late May or June, weeknight evening" />
      </FormField>

      <FormField>
        <FieldLabel htmlFor="host-notes">
          Notes <OptionalMark />
        </FieldLabel>
        <Textarea
          id="host-notes"
          name="notes"
          rows={4}
          placeholder="AV setup, building access, food, or if you have a speaker in mind…"
        />
      </FormField>
    </FormShell>
  );
}
