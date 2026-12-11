import { z } from "zod";

/** Supported public intake form identifiers, matching `/form/<kind>`. */
const FORM_KINDS = ["speak", "host", "sponsor", "organizer", "general"] as const;
export type FormKind = (typeof FORM_KINDS)[number];

/** Capacity ranges shown on `/form/host`. */
export const HOST_CAPACITIES = ["40-60", "60-90", "90-120+"] as const;

/** Sponsorship tracks shown on `/form/sponsor`. */
export const SPONSORSHIP_TYPES = ["Event / Annual", "Tool / Product"] as const;

/** Optional sponsorship tiers shown for event/annual inquiries on `/form/sponsor`. */
export const SPONSOR_TIERS = ["Not sure yet", "Friend of the Community", "Event Sponsor", "Annual Partner"] as const;

/** Focus areas shown on `/form/organizer`. */
export const ORGANIZER_AREAS = [
  "Events & Logistics",
  "Sponsorships & Partnerships",
  "Social Media & Design",
  "Website & Engineering",
  "Operations & Community",
  "Other",
] as const;

const requiredText = (label: string, max: number) =>
  z.string().trim().min(1, `${label} is required.`).max(max, `${label} must be ${max} characters or fewer.`);

const optionalText = (label: string, max: number) =>
  z
    .string()
    .trim()
    .max(max, `${label} must be ${max} characters or fewer.`)
    .optional()
    .transform((value) => (value && value.length > 0 ? value : undefined));

const baseFields = {
  name: requiredText("Name", 120),
  email: z.string().trim().pipe(z.email("Enter a valid email address.")).pipe(z.string().max(254)),
};

/** Schema for `/form/speak` (matches the legacy speaker Google Form). */
const speakSubmissionSchema = z.object({
  kind: z.literal("speak"),
  ...baseFields,
  content: z.object({
    linkedin: requiredText("LinkedIn", 300),
    phone: optionalText("Phone number", 40),
    topic: requiredText("Topic", 500),
    links: optionalText("Links", 1000),
  }),
});

/** Schema for `/form/host`. */
const hostSubmissionSchema = z.object({
  kind: z.literal("host"),
  ...baseFields,
  content: z.object({
    company: requiredText("Company", 150),
    location: requiredText("Venue location", 200),
    capacity: z.enum(HOST_CAPACITIES, { error: "Select an estimated capacity." }),
    preferredDates: optionalText("Preferred dates", 200),
    notes: optionalText("Notes", 2000),
  }),
});

/** Schema for `/form/sponsor`. */
const sponsorSubmissionSchema = z.object({
  kind: z.literal("sponsor"),
  ...baseFields,
  content: z.object({
    company: requiredText("Company", 150),
    sponsorshipType: z.enum(SPONSORSHIP_TYPES, { error: "Select a sponsorship type." }),
    tier: optionalText("Tier", 80),
    website: optionalText("Website", 300),
    notes: requiredText("Notes", 2000),
  }),
});

/** Schema for `/form/organizer`. */
const organizerSubmissionSchema = z.object({
  kind: z.literal("organizer"),
  ...baseFields,
  content: z.object({
    areaOfInterest: z.enum(ORGANIZER_AREAS, { error: "Select an area of interest." }),
    intro: requiredText("Introduction", 2000),
    slackHandle: optionalText("Slack handle", 80),
    profileUrl: optionalText("Profile link", 300),
  }),
});

/** Schema for `/form/general` (matches the v1 contact form). */
const generalSubmissionSchema = z.object({
  kind: z.literal("general"),
  ...baseFields,
  content: z.object({
    message: requiredText("Message", 3000),
  }),
});

/** Discriminated union validating any `/form/<kind>` submission payload. */
export const formSubmissionSchema = z.discriminatedUnion("kind", [
  speakSubmissionSchema,
  hostSubmissionSchema,
  sponsorSubmissionSchema,
  organizerSubmissionSchema,
  generalSubmissionSchema,
]);

export type FormSubmissionInput = z.input<typeof formSubmissionSchema>;
