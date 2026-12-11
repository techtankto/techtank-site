import { describe, expect, it } from "vitest";
import { formSubmissionSchema } from "./schema";

describe("formSubmissionSchema", () => {
  it("accepts a valid speaker submission and omits blank optional fields", () => {
    const result = formSubmissionSchema.safeParse({
      kind: "speak",
      name: "  Jane Doe ",
      email: "jane@example.com ",
      content: {
        linkedin: "https://linkedin.com/in/janedoe",
        phone: "   ",
        topic: "Building Accessible Design Systems",
        links: "",
      },
    });

    expect(result.success).toBe(true);
    if (result.success && result.data.kind === "speak") {
      expect(result.data.name).toBe("Jane Doe");
      expect(result.data.email).toBe("jane@example.com");
      expect(result.data.content.phone).toBeUndefined();
      expect(result.data.content.links).toBeUndefined();
    }
  });

  it("rejects invalid email and missing required fields", () => {
    const result = formSubmissionSchema.safeParse({
      kind: "general",
      name: "",
      email: "not-an-email",
      content: { message: "" },
    });

    expect(result.success).toBe(false);
  });

  it("validates host, sponsor, and organizer payloads", () => {
    expect(
      formSubmissionSchema.safeParse({
        kind: "host",
        name: "Alex",
        email: "alex@acme.com",
        content: {
          company: "Acme",
          location: "King & Spadina",
          capacity: "60-90",
        },
      }).success,
    ).toBe(true);

    expect(
      formSubmissionSchema.safeParse({
        kind: "sponsor",
        name: "Sam",
        email: "sam@tool.dev",
        content: {
          company: "ToolDev",
          sponsorshipType: "Tool / Product",
          notes: "Would love to sponsor with team licenses.",
        },
      }).success,
    ).toBe(true);

    expect(
      formSubmissionSchema.safeParse({
        kind: "organizer",
        name: "Chris",
        email: "chris@example.com",
        content: {
          areaOfInterest: "Events & Logistics",
          intro: "Happy to help run monthly meetups.",
        },
      }).success,
    ).toBe(true);
  });
});
