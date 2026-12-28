import {
  HOST_CAPACITIES,
  ORGANIZER_AREAS,
  SPONSOR_TIERS,
  SPONSORSHIP_TYPES,
  type FormKind,
} from "@techtank/shared/forms";

/** Page copy, routing, and CTA configuration for each `/form/<kind>` route. */
export interface FormPageConfig {
  /** Form identifier written to `form_submissions.kind`. */
  kind: FormKind;
  /** Route path under `/form/`. */
  path: `/form/${FormKind}`;
  /** Page `<title>` value. */
  metaTitle: string;
  /** Page meta description. */
  metaDescription: string;
  /** Destination for the back link above the hero heading and on the confirmation view. */
  backHref: string;
  /** Label for the back link. */
  backLabel: string;
  /** Short uppercase kicker above the heading. */
  overline: string;
  /** Main page heading. */
  title: string;
  /** Supporting subtitle under the heading. */
  description: string;
  /** Label for the primary submit button. */
  submitLabel: string;
}

/** Select options for estimated event capacity on `/form/host`. */
export const HOST_CAPACITY_OPTIONS = HOST_CAPACITIES.map((value) => ({
  value,
  label: `${value} attendees`,
}));

/** Select options for sponsorship track on `/form/sponsor`. */
export const SPONSORSHIP_TYPE_OPTIONS = SPONSORSHIP_TYPES.map((value) => ({
  value,
  label: value === "Event / Annual" ? "Event / Annual Sponsorship" : "Tool / Product Sponsorship",
}));

/** Select options for sponsorship tier on `/form/sponsor`. */
export const SPONSOR_TIER_OPTIONS = [
  { value: "", label: "Select a tier (if applicable)" },
  ...SPONSOR_TIERS.map((value) => ({
    value,
    label: value,
  })),
];

/** Select options for organizer team focus area on `/form/organizer`. */
export const ORGANIZER_AREA_OPTIONS = ORGANIZER_AREAS.map((value) => ({
  value,
  label: value,
}));

/** Copy and route metadata keyed by `FormKind`. */
export const FORM_PAGE_CONFIGS: Record<FormKind, FormPageConfig> = {
  speak: {
    kind: "speak",
    path: "/form/speak",
    metaTitle: "Submit a Talk Proposal",
    metaDescription: "Submit a speaker or facilitator proposal for an upcoming TechTank TO meetup.",
    backHref: "/get-involved/speak-or-facilitate",
    backLabel: "Back to Speak or Facilitate",
    overline: "Share what you know",
    title: "Submit a talk proposal",
    description: "Submit this quick form so we know you are interested and we can follow up with you.",
    submitLabel: "Submit proposal",
  },
  host: {
    kind: "host",
    path: "/form/host",
    metaTitle: "Host a TechTank Event",
    metaDescription: "Tell us about your Toronto venue and when your team would like to host TechTank TO.",
    backHref: "/get-involved/host",
    backLabel: "Back to Host",
    overline: "Bring us to your space",
    title: "Host a TechTank event",
    description: "Tell us about your venue and when you'd like to host. We'll get back to you within a week.",
    submitLabel: "Send host inquiry",
  },
  sponsor: {
    kind: "sponsor",
    path: "/form/sponsor",
    metaTitle: "Sponsor TechTank",
    metaDescription: "Partner with TechTank TO as an event sponsor, annual partner, or product/tool sponsor.",
    backHref: "/get-involved/sponsor",
    backLabel: "Back to Sponsor",
    overline: "Support the community",
    title: "Sponsor TechTank",
    description: "Tell us about your company and goals. We'll follow up within a week.",
    submitLabel: "Send sponsorship inquiry",
  },
  organizer: {
    kind: "organizer",
    path: "/form/organizer",
    metaTitle: "Join the Organizer Team",
    metaDescription: "Express interest in joining the TechTank TO volunteer organizer team.",
    backHref: "/get-involved/organizer",
    backLabel: "Back to Organizer Team",
    overline: "Organizer team",
    title: "Join the Organizer Team",
    description: "Introduce yourself and tell us what you'd want to own over a 6-month commitment.",
    submitLabel: "Submit interest",
  },
  general: {
    kind: "general",
    path: "/form/general",
    metaTitle: "Contact TechTank",
    metaDescription: "Send a message to the TechTank TO team about events, press, or general inquiries.",
    backHref: "/get-involved",
    backLabel: "Back to Get Involved",
    overline: "Get in touch",
    title: "Send us a message",
    description: "Questions about events, press, partnerships, or anything else? Drop us a note.",
    submitLabel: "Send message",
  },
};
