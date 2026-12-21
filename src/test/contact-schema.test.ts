import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact-schema";

const valid = {
  name: "Priya",
  email: "priya@example.com",
  subject: "Hackathon team",
  message: "Would you like to team up for the next hackathon?",
};

describe("contact form rules", () => {
  it("accepts a message with name, email, subject and message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects a missing name, subject or message", () => {
    expect(contactSchema.safeParse({ ...valid, name: "  " }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, subject: "" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, message: "" }).success).toBe(false);
  });

  it("rejects an invalid email address", () => {
    expect(contactSchema.safeParse({ ...valid, email: "priya@" }).success).toBe(false);
  });
});
