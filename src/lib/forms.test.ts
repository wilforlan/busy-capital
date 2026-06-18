import { describe, expect, it } from "vitest";
import {
  validateFounderApplication,
  validateNewsletterSignup,
} from "@/lib/forms";

describe("Founder application", () => {
  it("accepts a complete valid application", () => {
    const result = validateFounderApplication({
      fullName: "Ada Lovelace",
      email: "ada@example.com",
      companyName: "Analytical Engines",
      region: "west-africa",
      sector: "healthcare",
      pitch:
        "We are building a platform to connect rural clinics with diagnostic labs across West Africa.",
    });

    expect(result.success).toBe(true);
  });

  it("rejects applications with missing required fields", () => {
    const result = validateFounderApplication({
      fullName: "",
      email: "not-an-email",
      companyName: "",
      region: "west-africa",
      sector: "healthcare",
      pitch: "Too short",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors.fullName).toBeDefined();
      expect(result.errors.email).toBeDefined();
      expect(result.errors.companyName).toBeDefined();
      expect(result.errors.pitch).toBeDefined();
    }
  });
});

describe("Newsletter signup", () => {
  it("accepts a valid newsletter signup", () => {
    const result = validateNewsletterSignup({
      email: "founder@example.com",
      audience: "founder",
    });

    expect(result.success).toBe(true);
  });

  it("rejects invalid email addresses", () => {
    const result = validateNewsletterSignup({
      email: "invalid",
      audience: "founder",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors.email).toBe("Enter a valid email address");
    }
  });
});

describe("Site content", () => {
  it("exposes fund positioning for marketing pages", async () => {
    const { siteContent } = await import("@/lib/content");

    expect(siteContent.fundName).toBe("Busy Capital");
    expect(siteContent.fundSize).toBe("$20MM");
    expect(siteContent.sectors).toHaveLength(4);
    expect(siteContent.regions).toContain("West Africa");
  });
});
