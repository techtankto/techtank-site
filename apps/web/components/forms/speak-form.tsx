"use client";

import { useState } from "react";
import { FieldLabel, FormField, OptionalMark, RequiredMark } from "@/components/forms/form-field";
import { FormShell } from "@/components/forms/form-shell";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FORM_PAGE_CONFIGS } from "@/constants/forms";

export function SpeakForm() {
  // hooks
  const [linkedin, setLinkedin] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("");
  const [links, setLinks] = useState("");

  // jsx
  return (
    <FormShell
      config={FORM_PAGE_CONFIGS.speak}
      emailLabel="Your email"
      buildPayload={(name, email) => ({
        kind: "speak",
        name,
        email,
        content: { linkedin, phone, topic, links },
      })}
    >
      <FormField>
        <FieldLabel htmlFor="speak-linkedin">
          Your LinkedIn <RequiredMark />
        </FieldLabel>
        <Input
          id="speak-linkedin"
          name="linkedin"
          placeholder="https://linkedin.com/in/..."
          value={linkedin}
          onChange={(e) => setLinkedin(e.target.value)}
          required
        />
      </FormField>

      <FormField>
        <FieldLabel htmlFor="speak-phone">
          Your phone number <OptionalMark />
        </FieldLabel>
        <Input
          id="speak-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="(416) 555-0199"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </FormField>

      <FormField>
        <FieldLabel htmlFor="speak-topic">
          What do you want to talk about (in a sentence or title) <RequiredMark />
        </FieldLabel>
        <Input
          id="speak-topic"
          name="topic"
          placeholder="e.g. Lessons from migrating our monolith to Next.js"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          required
        />
      </FormField>

      <FormField>
        <FieldLabel htmlFor="speak-links">
          Any other relevant links/socials that showcase your work/previous presentations <OptionalMark />
        </FieldLabel>
        <Textarea
          id="speak-links"
          name="links"
          rows={3}
          placeholder="YouTube, podcast, GitHub repo, slides…"
          value={links}
          onChange={(e) => setLinks(e.target.value)}
        />
      </FormField>
    </FormShell>
  );
}
