import { beforeEach, describe, expect, it, vi } from "vitest";
import { submitForm } from "./actions";

const mockInsert = vi.fn();
const mockFrom = vi.fn(() => ({ insert: mockInsert }));

vi.mock("@/utils/supabase/service", () => ({
  createServiceRoleClient: vi.fn(() => ({ from: mockFrom })),
}));

describe("submitForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockInsert.mockResolvedValue({ error: null });
  });

  it("returns an error without calling Supabase when validation fails", async () => {
    const result = await submitForm({
      kind: "general",
      name: "Jane",
      email: "bad-email",
      content: { message: "Hello" },
    });

    expect(result).toEqual({ status: "error", message: "Enter a valid email address." });
    expect(mockFrom).not.toHaveBeenCalled();
  });

  it("inserts a validated submission into form_submissions", async () => {
    const result = await submitForm({
      kind: "speak",
      name: "Jane Doe",
      email: "jane@example.com",
      content: {
        linkedin: "https://linkedin.com/in/janedoe",
        phone: "",
        topic: "Testing Next.js Server Actions",
        links: "https://github.com/janedoe",
      },
    });

    expect(result).toEqual({ status: "submitted" });
    expect(mockFrom).toHaveBeenCalledWith("form_submissions");
    expect(mockInsert).toHaveBeenCalledWith({
      kind: "speak",
      name: "Jane Doe",
      email: "jane@example.com",
      content: {
        linkedin: "https://linkedin.com/in/janedoe",
        phone: undefined,
        topic: "Testing Next.js Server Actions",
        links: "https://github.com/janedoe",
      },
    });
  });

  it("returns a friendly error when the database insert fails", async () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    mockInsert.mockResolvedValueOnce({ error: { message: "permission denied" } });

    const result = await submitForm({
      kind: "general",
      name: "Jane",
      email: "jane@example.com",
      content: { message: "Hello" },
    });

    expect(result).toEqual({ status: "error", message: "Could not save your submission. Please try again." });
    errorSpy.mockRestore();
  });
});
