"use client";

import { useState } from "react";
import { FieldLabel, FormField, OptionalMark, RequiredMark } from "@/components/forms/form-field";
import { FormShell } from "@/components/forms/form-shell";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { FORM_PAGE_CONFIGS, ORGANIZER_AREA_OPTIONS } from "@/constants/forms";
import { cva } from "@/utils/theme";

const styles = {
  grid: cva("grid gap-5 sm:grid-cols-2"),
};

export function OrganizerForm() {
  // hooks
  const [areaOfInterest, setAreaOfInterest] = useState(ORGANIZER_AREA_OPTIONS[0].value);
  const [intro, setIntro] = useState("");
  const [slackHandle, setSlackHandle] = useState("");
  const [profileUrl, setProfileUrl] = useState("");

  // jsx
  return (
    <FormShell
      config={FORM_PAGE_CONFIGS.organizer}
      emailLabel="Your email"
      buildPayload={(name, email) => ({
        kind: "organizer",
        name,
        email,
        content: { areaOfInterest, intro, slackHandle, profileUrl },
      })}
    >
      <FormField>
        <FieldLabel htmlFor="organizer-area">
          Area of interest <RequiredMark />
        </FieldLabel>
        <Select
          id="organizer-area"
          name="areaOfInterest"
          options={ORGANIZER_AREA_OPTIONS}
          value={areaOfInterest}
          onChange={(e) => setAreaOfInterest(e.target.value as (typeof ORGANIZER_AREA_OPTIONS)[number]["value"])}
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
          value={intro}
          onChange={(e) => setIntro(e.target.value)}
          required
        />
      </FormField>

      <div className={styles.grid()}>
        <FormField>
          <FieldLabel htmlFor="organizer-slack">
            Slack handle <OptionalMark />
          </FieldLabel>
          <Input
            id="organizer-slack"
            name="slackHandle"
            placeholder="@yourname"
            value={slackHandle}
            onChange={(e) => setSlackHandle(e.target.value)}
          />
        </FormField>

        <FormField>
          <FieldLabel htmlFor="organizer-profile">
            LinkedIn or GitHub <OptionalMark />
          </FieldLabel>
          <Input
            id="organizer-profile"
            name="profileUrl"
            placeholder="https://..."
            value={profileUrl}
            onChange={(e) => setProfileUrl(e.target.value)}
          />
        </FormField>
      </div>
    </FormShell>
  );
}
