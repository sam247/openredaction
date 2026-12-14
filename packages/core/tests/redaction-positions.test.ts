import { describe, expect, it } from "vitest";
import { OpenRedaction } from "../src";
import { applyRedactions } from "../src/detector/RedactionUtils";

const nordChecksum = (value: string) => {
  const digits = value.replace(/\D/g, "");
  const sum = [...digits.slice(0, 7)].reduce((t, d) => t + Number(d), 0);
  return digits.length === 8 && sum % 10 === Number(digits[7]);
};

describe("Redaction replaces detected spans, not substrings", () => {
  it("leaves a longer identifier that merely contains a detected value", async () => {
    const detector = new OpenRedaction({
      includeNames: false,
      patterns: ["NORD_ID"],
      customPatterns: [
        {
          type: "NORD_ID",
          regex: /\bNORD-\d{8}\b/g,
          priority: 80,
          placeholder: "[NORD_ID_{n}]",
          severity: "low",
          validator: nordChecksum,
        },
      ],
    });

    const { redacted } = await detector.detect(
      "Ref NORD-12345678. Longer NORD-123456789.",
    );

    expect(redacted).toMatch(/^Ref \[NORD_ID_\w+\]\. Longer NORD-123456789\.$/);
  });

  it("still redacts a standalone repeat of a detected value", async () => {
    const detector = new OpenRedaction({ patterns: ["SSN"] });
    const { redacted } = await detector.detect(
      "SSN: 457-55-5462. Confirmed 457-55-5462 on file.",
    );

    expect(redacted).not.toContain("457-55-5462");
  });

  it("does not double-apply overlapping detections", () => {
    const text = "card 4111111111111111 end";
    const value = "4111111111111111";
    const d = {
      value,
      placeholder: "[CARD]",
      position: [5, 21] as [number, number],
    };

    expect(applyRedactions(text, [d, { ...d }])).toBe("card [CARD] end");
  });
});
