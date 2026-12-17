"use client";

import { useState } from "react";
import { FieldLabel, FormField, RequiredMark } from "@/components/forms/form-field";
import { FormShell } from "@/components/forms/form-shell";
import { Textarea } from "@/components/ui/textarea";
import { FORM_PAGE_CONFIGS } from "@/constants/forms";

export function GeneralForm() {
  // hooks
  const [message, setMessage] = useState("");

  // jsx
  return (
    <FormShell
      config={FORM_PAGE_CONFIGS.general}
      emailLabel="Your email"
      buildPayload={(name, email) => ({
        kind: "general",
        name,
        email,
        content: { message },
      })}
    >
      <FormField>
        <FieldLabel htmlFor="general-message">
          Message <RequiredMark />
        </FieldLabel>
        <Textarea
          id="general-message"
          name="message"
          rows={5}
          placeholder="How can we help?"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
      </FormField>
    </FormShell>
  );
}
