"use server";

import { formSubmissionSchema, type FormSubmissionInput } from "@techtank/shared/forms";
import { createServiceRoleClient } from "@/utils/supabase/service";

/** Outcome returned to the form UI; never thrown so production error messages survive Next.js redaction. */
export type SubmitFormResult = { status: "submitted" } | { status: "error"; message: string };

/**
 * Validates and persists a `/form/<kind>` submission into `public.form_submissions`.
 *
 * @param input - Raw form payload keyed by `kind`.
 * @returns Structured submission status for the client form.
 */
export async function submitForm(input: FormSubmissionInput): Promise<SubmitFormResult> {
  const parsed = formSubmissionSchema.safeParse(input);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return { status: "error", message: firstIssue?.message ?? "Please check your entries and try again." };
  }

  try {
    const supabase = createServiceRoleClient();
    const { kind, name, email, content } = parsed.data;
    const { error } = await supabase.from("form_submissions").insert({
      kind,
      name,
      email,
      content,
    });

    if (error) {
      console.error("[submitForm] insert failed:", error.message);
      return { status: "error", message: "Could not save your submission. Please try again." };
    }

    return { status: "submitted" };
  } catch (err) {
    console.error("[submitForm] unexpected error:", err);
    return { status: "error", message: "Something went wrong. Please try again." };
  }
}
