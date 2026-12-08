import { describe, expect, it } from "vitest";

import { describeContactSubmissionResult } from "./submission";

describe("describeContactSubmissionResult", () => {
  it("AC-4 The page shows a clear result after submission without claiming delivery when no working destination is configured", () => {
    const message = describeContactSubmissionResult({
      destinationConfigured: false,
    });

    expect(message.length).toBeGreaterThan(0);
    expect(message).toMatch(/thank|received|saved|noted|submitted/i);
    expect(message.toLowerCase()).not.toMatch(
      /\b(sent to|emailed|delivered|in your inbox)\b/,
    );
  });
});