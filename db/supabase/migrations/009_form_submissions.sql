-- ────────────────────────────────────────────────────────────
-- Owned form submissions (replacing external Google Form and
-- intake mailto links).
--
-- Public routes insert through a Next.js Server Action backed by
-- SUPABASE_SERVICE_ROLE_KEY, so RLS stays deny-all with no public
-- policies or RPCs.
-- ────────────────────────────────────────────────────────────

CREATE TYPE public.form_submission_kind AS ENUM (
  'speak',
  'host',
  'sponsor',
  'organizer',
  'general'
);

CREATE TABLE public.form_submissions (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kind       public.form_submission_kind NOT NULL,
  name       text NOT NULL,
  email      text NOT NULL,
  content    jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_form_submissions_created_at
  ON public.form_submissions (created_at DESC);

ALTER TABLE public.form_submissions ENABLE ROW LEVEL SECURITY;
