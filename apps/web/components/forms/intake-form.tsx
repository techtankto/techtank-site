"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import type { FormKind, FormSubmissionInput } from "@techtank/shared/forms";
import { submitForm } from "@/app/(site)/form/actions";
import { FormField } from "@/components/forms/form-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  FORM_PAGE_CONFIGS,
  HOST_CAPACITY_OPTIONS,
  ORGANIZER_AREA_OPTIONS,
  SPONSOR_TIER_OPTIONS,
  SPONSORSHIP_TYPE_OPTIONS,
} from "@/constants/forms";
import { useMutation } from "@/hooks/use-mutation";
import { trackEvent } from "@/utils/analytics";
import { cva } from "@/utils/theme";

const styles = {
  card: cva("mx-auto max-w-2xl sm:rounded-2xl sm:border sm:border-border sm:bg-card sm:p-8 sm:backdrop-blur-xl"),
  form: cva("space-y-5"),
  baseGrid: cva("grid gap-5 sm:grid-cols-2"),
  alert: cva("text-sm text-destructive"),
  footer: cva("flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between"),
  slackNote: cva("text-xs text-muted-foreground"),
  slackLink: cva("font-medium text-foreground underline underline-offset-2 transition-colors hover:text-ring"),
  successCard: cva("glass mx-auto max-w-2xl rounded-2xl p-6 text-center sm:p-8"),
  successBadge: cva(
    "mx-auto mb-4 inline-flex size-11 items-center justify-center rounded-full bg-success text-success-foreground",
  ),
  successTitle: cva("font-display text-2xl font-semibold text-foreground"),
  successBody: cva("mt-2 text-sm leading-relaxed text-muted-foreground"),
  successActions: cva("mt-6 flex flex-wrap items-center justify-center gap-3"),
  backIcon: cva("mr-2 size-4"),
};

interface IntakeFormProps {
  kind: FormKind;
  initialSponsorshipType?: (typeof SPONSORSHIP_TYPE_OPTIONS)[number]["value"];
}

export function IntakeForm({ kind, initialSponsorshipType }: IntakeFormProps) {
  // props
  const config = FORM_PAGE_CONFIGS[kind];

  // hooks
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // speak
  const [linkedin, setLinkedin] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("");
  const [links, setLinks] = useState("");

  // host
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [capacity, setCapacity] = useState(HOST_CAPACITY_OPTIONS[0].value);
  const [preferredDates, setPreferredDates] = useState("");

  // sponsor
  const [sponsorshipType, setSponsorshipType] = useState(initialSponsorshipType ?? SPONSORSHIP_TYPE_OPTIONS[0].value);
  const [tier, setTier] = useState(SPONSOR_TIER_OPTIONS[0].value);
  const [website, setWebsite] = useState("");

  // organizer
  const [areaOfInterest, setAreaOfInterest] = useState(ORGANIZER_AREA_OPTIONS[0].value);
  const [intro, setIntro] = useState("");
  const [slackHandle, setSlackHandle] = useState("");
  const [profileUrl, setProfileUrl] = useState("");

  // shared notes / message
  const [notes, setNotes] = useState("");
  const [message, setMessage] = useState("");

  const submit = useMutation(async (payload: FormSubmissionInput) => {
    const result = await submitForm(payload);
    if (result.status === "error") throw new Error(result.message);
    trackEvent("form_submit", { kind });
    return result;
  });

  // render vars
  function buildPayload(): FormSubmissionInput {
    switch (kind) {
      case "speak":
        return { kind, name, email, content: { linkedin, phone, topic, links } };
      case "host":
        return { kind, name, email, content: { company, location, capacity, preferredDates, notes } };
      case "sponsor":
        return {
          kind,
          name,
          email,
          content: {
            company,
            sponsorshipType,
            tier: sponsorshipType === "Event / Annual" ? tier : undefined,
            website,
            notes,
          },
        };
      case "organizer":
        return { kind, name, email, content: { areaOfInterest, intro, slackHandle, profileUrl } };
      case "general":
        return { kind, name, email, content: { message } };
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submit.mutate(buildPayload());
  }

  // jsx
  if (submit.data?.status === "submitted") {
    return (
      <div className={styles.successCard()}>
        <span className={styles.successBadge()} aria-hidden="true">
          <Check className="size-5" />
        </span>
        <h2 className={styles.successTitle()}>Thanks, {name.trim() || "friend"}.</h2>
        <p className={styles.successBody()}>
          We&apos;ve received your submission and an organizer will follow up within a week.
        </p>
        <div className={styles.successActions()}>
          <Button variant="outline" size="sm" asChild>
            <Link href={config.backHref}>
              <ArrowLeft className={styles.backIcon()} aria-hidden="true" />
              {config.backLabel}
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.card()}>
      <form onSubmit={handleSubmit} className={styles.form()}>
        <div className={styles.baseGrid()}>
          <FormField id={`${kind}-name`} label="Your name" required>
            <Input
              id={`${kind}-name`}
              name="name"
              autoComplete="name"
              placeholder="Jane Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </FormField>

          <FormField
            id={`${kind}-email`}
            label={kind === "host" || kind === "sponsor" ? "Work email" : "Your email"}
            required
          >
            <Input
              id={`${kind}-email`}
              name="email"
              type="email"
              autoComplete="email"
              placeholder="jane@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </FormField>
        </div>

        {kind === "speak" && (
          <>
            <FormField id="speak-linkedin" label="Your LinkedIn" required>
              <Input
                id="speak-linkedin"
                name="linkedin"
                placeholder="https://linkedin.com/in/..."
                value={linkedin}
                onChange={(e) => setLinkedin(e.target.value)}
                required
              />
            </FormField>

            <FormField id="speak-phone" label="Your phone number" optional>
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

            <FormField id="speak-topic" label="What do you want to talk about (in a sentence or title)" required>
              <Input
                id="speak-topic"
                name="topic"
                placeholder="e.g. Lessons from migrating our monolith to Next.js"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                required
              />
            </FormField>

            <FormField
              id="speak-links"
              label="Any other relevant links/socials that showcase your work/previous presentations"
              optional
            >
              <Textarea
                id="speak-links"
                name="links"
                rows={3}
                placeholder="YouTube, podcast, GitHub repo, slides…"
                value={links}
                onChange={(e) => setLinks(e.target.value)}
              />
            </FormField>
          </>
        )}

        {kind === "host" && (
          <>
            <div className={styles.baseGrid()}>
              <FormField id="host-company" label="Company" required>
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

              <FormField id="host-capacity" label="Estimated capacity" required>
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

            <FormField id="host-location" label="Venue location" required>
              <Input
                id="host-location"
                name="location"
                placeholder="Downtown Toronto — nearest TTC station"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
              />
            </FormField>

            <FormField id="host-dates" label="Preferred dates" optional>
              <Input
                id="host-dates"
                name="preferredDates"
                placeholder="e.g. Late May or June, weeknight evening"
                value={preferredDates}
                onChange={(e) => setPreferredDates(e.target.value)}
              />
            </FormField>

            <FormField id="host-notes" label="Notes" optional>
              <Textarea
                id="host-notes"
                name="notes"
                rows={4}
                placeholder="AV setup, building access, food, or if you have a speaker in mind…"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </FormField>
          </>
        )}

        {kind === "sponsor" && (
          <>
            <div className={styles.baseGrid()}>
              <FormField id="sponsor-company" label="Company" required>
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

              <FormField id="sponsor-type" label="Sponsorship type" required>
                <Select
                  id="sponsor-type"
                  name="sponsorshipType"
                  options={SPONSORSHIP_TYPE_OPTIONS}
                  value={sponsorshipType}
                  onChange={(e) =>
                    setSponsorshipType(e.target.value as (typeof SPONSORSHIP_TYPE_OPTIONS)[number]["value"])
                  }
                  required
                />
              </FormField>
            </div>

            {sponsorshipType === "Event / Annual" && (
              <FormField id="sponsor-tier" label="Tier interest" optional>
                <Select
                  id="sponsor-tier"
                  name="tier"
                  options={SPONSOR_TIER_OPTIONS}
                  value={tier}
                  onChange={(e) => setTier(e.target.value as (typeof SPONSOR_TIER_OPTIONS)[number]["value"])}
                />
              </FormField>
            )}

            <FormField id="sponsor-website" label="Company website" optional>
              <Input
                id="sponsor-website"
                name="website"
                placeholder="https://..."
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </FormField>

            <FormField id="sponsor-notes" label="Tell us about your goals" required>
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
          </>
        )}

        {kind === "organizer" && (
          <>
            <FormField id="organizer-area" label="Area of interest" required>
              <Select
                id="organizer-area"
                name="areaOfInterest"
                options={ORGANIZER_AREA_OPTIONS}
                value={areaOfInterest}
                onChange={(e) => setAreaOfInterest(e.target.value as (typeof ORGANIZER_AREA_OPTIONS)[number]["value"])}
                required
              />
            </FormField>

            <FormField id="organizer-intro" label="Introduce yourself" required>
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

            <div className={styles.baseGrid()}>
              <FormField id="organizer-slack" label="Slack handle" optional>
                <Input
                  id="organizer-slack"
                  name="slackHandle"
                  placeholder="@yourname"
                  value={slackHandle}
                  onChange={(e) => setSlackHandle(e.target.value)}
                />
              </FormField>

              <FormField id="organizer-profile" label="LinkedIn or GitHub" optional>
                <Input
                  id="organizer-profile"
                  name="profileUrl"
                  placeholder="https://..."
                  value={profileUrl}
                  onChange={(e) => setProfileUrl(e.target.value)}
                />
              </FormField>
            </div>
          </>
        )}

        {kind === "general" && (
          <FormField id="general-message" label="Message" required>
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
        )}

        {submit.error && (
          <p role="alert" className={styles.alert()}>
            {submit.error}
          </p>
        )}

        <div className={styles.footer()}>
          <p className={styles.slackNote()}>
            Prefer Slack?{" "}
            <a href="/links/slack" target="_blank" rel="noopener noreferrer" className={styles.slackLink()}>
              Join our Slack community
            </a>
          </p>
          <Button type="submit" variant="primary" size="md" disabled={submit.isPending}>
            {submit.isPending ? "Sending…" : config.submitLabel}
          </Button>
        </div>
      </form>
    </div>
  );
}
