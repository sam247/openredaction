/**
 * Regression tests for PII inside ordinary sentences.
 *
 * Found while writing integration tutorials against 2.0.4: values were only caught when they sat
 * directly after a label ("SSN 457-55-5462"), phones were dropped whenever the sentence held a
 * word like "on" or "after", and capitalised sentence openers ("Refund request") became NAME.
 */

import { describe, expect, it } from "vitest";
import { OpenRedaction } from "../src/detector";

const types = async (detector: OpenRedaction, text: string) =>
  (await detector.detect(text)).detections.map((d) => d.type);

describe("values inside sentences", () => {
  const detector = new OpenRedaction({ patterns: ["SSN", "PHONE_US"] });

  it.each([
    ["SSN is 457-55-5462", "SSN"],
    ["my SSN was 457-55-5462", "SSN"],
    ["Social security number is 457-55-5462", "SSN"],
    ["SSN: 457-55-5462", "SSN"],
    ["please call 415-555-0123 after 5", "PHONE_US"],
    ["Call me on 415-555-0123", "PHONE_US"],
    ["Five stars, call me on Phone: 415-555-0123", "PHONE_US"],
    ["reach me at 415-555-0123 before noon", "PHONE_US"],
    ["call (415) 867-5309 since you asked", "PHONE_US"],
  ])("finds %s", async (text, type) => {
    expect(await types(detector, text)).toContain(type);
  });

  it.each(["updated on 12-05-2024", "born on 2024-12-05", "since 05/12/24"])(
    "still treats %s as a date",
    async (text) => {
      expect(await types(detector, text)).not.toContain("PHONE_US");
    },
  );
});

describe("NAME does not fire on everyday phrases", () => {
  const detector = new OpenRedaction();

  it.each([
    "Refund request",
    "Call me on 415-555-0123",
    "Charge on card 4111 1111 1111 1111",
    "Patient SSN 457-55-5462",
    "Ship to 221B Baker Street, London NW1 6XE",
    "Five stars, call me on Phone: 415-555-0123",
  ])("%s", async (text) => {
    expect(await types(detector, text)).not.toContain("NAME");
  });

  it.each([
    ["Please send it to Maria Gonzalez today", "Maria Gonzalez"],
    ["Signed, Dr. Priya Raman", "Priya Raman"],
    ["Contact Jan van der Berg for access", "Jan van der Berg"],
  ])("still finds the name in %s", async (text, name) => {
    const result = await detector.detect(text);
    expect(
      result.detections.some(
        (d) => d.type === "NAME" && d.value.includes(name),
      ),
    ).toBe(true);
  });
});

describe("includeNames with a preset", () => {
  it("drops NAME when includeNames is false, even with a preset", async () => {
    const detector = new OpenRedaction({ preset: "gdpr", includeNames: false });
    expect(
      await types(detector, "Please send it to Maria Gonzalez today"),
    ).not.toContain("NAME");
  });
});

describe("US phone numbers without a preset", () => {
  const detector = new OpenRedaction();

  it("labels a NANP number as PHONE_US", async () => {
    expect(await types(detector, "Phone: 415-555-0123")).toEqual(["PHONE_US"]);
  });

  it("keeps the opening parenthesis inside the match", async () => {
    const result = await detector.detect("call (415) 867-5309 today");
    expect(result.redacted).not.toContain("([");
    expect(result.redacted).not.toMatch(/\(\s*\[PHONE/);
  });
});
