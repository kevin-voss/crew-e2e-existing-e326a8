import { describe, expect, it } from "vitest";

import { validateContactForm } from "./validation";

describe("validateContactForm", () => {
  it("AC-3 The page shows clear validation feedback for missing fields or an invalid email address when all fields are empty", () => {
    const result = validateContactForm({
      name: "",
      email: "",
      message: "",
    });

    expect(result.ok).toBe(false);
    expect(result.errors.name).toMatch(/required|enter|provide/i);
    expect(result.errors.email).toMatch(/required|enter|provide/i);
    expect(result.errors.message).toMatch(/required|enter|provide/i);
  });

  it("AC-3 The page shows clear validation feedback for missing fields or an invalid email address when email is invalid", () => {
    const result = validateContactForm({
      name: "Jordan Lee",
      email: "not-valid-email",
      message: "I would like plant care tips.",
    });

    expect(result.ok).toBe(false);
    expect(result.errors.email).toMatch(/valid|format|address/i);
    expect(result.errors.name).toBeUndefined();
    expect(result.errors.message).toBeUndefined();
  });
});