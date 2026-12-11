import type { Metadata } from "next";
import { FieldLabel, FormField, OptionalMark, RequiredMark } from "@/components/forms/form-field";
import { FormShell } from "@/components/forms/form-shell";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FORM_PAGE_CONFIGS } from "@/constants/forms";

const config = FORM_PAGE_CONFIGS.speak;

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
  alternates: { canonical: config.path },
};

export default function SpeakFormPage() {
  return (
    <FormShell config={config} emailLabel="Your email">
      <FormField>
        <FieldLabel htmlFor="speak-linkedin">
          Your LinkedIn <RequiredMark />
        </FieldLabel>
        <Input id="speak-linkedin" name="linkedin" placeholder="https://linkedin.com/in/..." required />
      </FormField>

      <FormField>
        <FieldLabel htmlFor="speak-phone">
          Your phone number <OptionalMark />
        </FieldLabel>
        <Input id="speak-phone" name="phone" type="tel" autoComplete="tel" placeholder="(416) 555-0199" />
      </FormField>

      <FormField>
        <FieldLabel htmlFor="speak-topic">
          What do you want to talk about (in a sentence or title) <RequiredMark />
        </FieldLabel>
        <Input
          id="speak-topic"
          name="topic"
          placeholder="e.g. Lessons from migrating our monolith to Next.js"
          required
        />
      </FormField>

      <FormField>
        <FieldLabel htmlFor="speak-links">
          Any other relevant links/socials that showcase your work/previous presentations <OptionalMark />
        </FieldLabel>
        <Textarea id="speak-links" name="links" rows={3} placeholder="YouTube, podcast, GitHub repo, slides…" />
      </FormField>
    </FormShell>
  );
}
