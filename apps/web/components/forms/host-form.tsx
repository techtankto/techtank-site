"use client";

import { useState } from "react";
import { FieldLabel, FormField, OptionalMark, RequiredMark } from "@/components/forms/form-field";
import { FormShell } from "@/components/forms/form-shell";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { FORM_PAGE_CONFIGS, HOST_CAPACITY_OPTIONS } from "@/constants/forms";
import { cva } from "@/utils/theme";

const styles = {
  grid: cva("grid gap-5 sm:grid-cols-2"),
};

export function HostForm() {
  // hooks
  const [company, setCompany] = useState("");
  const [capacity, setCapacity] = useState(HOST_CAPACITY_OPTIONS[0].value);
  const [location, setLocation] = useState("");
  const [preferredDates, setPreferredDates] = useState("");
  const [notes, setNotes] = useState("");

  // jsx
  return (
    <FormShell
      config={FORM_PAGE_CONFIGS.host}
      emailLabel="Work email"
      buildPayload={(name, email) => ({
        kind: "host",
        name,
        email,
        content: { company, location, capacity, preferredDates, notes },
      })}
    >
      <div className={styles.grid()}>
        <FormField>
          <FieldLabel htmlFor="host-company">
            Company <RequiredMark />
          </FieldLabel>
          <Input
            id="host-company"
            name="company"
            autoComplete="organization"
            placeholder="Acme Inc."
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            required
          />
        </FormField>

        <FormField>
          <FieldLabel htmlFor="host-capacity">
            Estimated capacity <RequiredMark />
          </FieldLabel>
          <Select
            id="host-capacity"
            name="capacity"
            options={HOST_CAPACITY_OPTIONS}
            value={capacity}
            onChange={(e) => setCapacity(e.target.value as (typeof HOST_CAPACITY_OPTIONS)[number]["value"])}
            required
          />
        </FormField>
      </div>

      <FormField>
        <FieldLabel htmlFor="host-location">
          Venue location <RequiredMark />
        </FieldLabel>
        <Input
          id="host-location"
          name="location"
          placeholder="Downtown Toronto — nearest TTC station"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />
      </FormField>

      <FormField>
        <FieldLabel htmlFor="host-dates">
          Preferred dates <OptionalMark />
        </FieldLabel>
        <Input
          id="host-dates"
          name="preferredDates"
          placeholder="e.g. Late May or June, weeknight evening"
          value={preferredDates}
          onChange={(e) => setPreferredDates(e.target.value)}
        />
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
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </FormField>
    </FormShell>
  );
}
