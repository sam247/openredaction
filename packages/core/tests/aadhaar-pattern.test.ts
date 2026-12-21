/**
 * Tests for Indian Aadhaar detection.
 * All numbers are synthetic values constructed for these tests.
 */

import { describe, expect, it } from "vitest";
import { OpenRedaction } from "../src/detector";
import { validateAadhaar, validateVerhoeff } from "../src/validators";

// Synthetic numbers with valid Verhoeff check digits (first digit 2-9).
const VALID = {
  compact: "234567890124",
  spaced: "2345 6789 0124",
  hyphenated: "9876-5432-1096",
  nonBreaking: "4567\u00A08901\u00A02341",
  another: "512345678903",
};

const shield = new OpenRedaction({ patterns: ["INDIAN_AADHAAR"] });

async function detect(text: string) {
  const result = await shield.detect(text);
  return result.detections
    .filter((d) => d.type === "INDIAN_AADHAAR")
    .map((d) => d.value);
}

describe("Verhoeff checksum validator", () => {
  it("accepts the standard valid example", () => {
    expect(validateVerhoeff("2363")).toBe(true);
  });

  it("rejects a wrong check digit", () => {
    expect(validateVerhoeff("2364")).toBe(false);
  });

  it("rejects non-digit input", () => {
    expect(validateVerhoeff("")).toBe(false);
    expect(validateVerhoeff("12a3")).toBe(false);
  });

  it("detects every single-digit error", () => {
    const base = VALID.compact;
    for (let i = 0; i < base.length; i++) {
      for (let digit = 0; digit <= 9; digit++) {
        if (String(digit) === base[i]) {
          continue;
        }
        const altered = base.slice(0, i) + digit + base.slice(i + 1);
        expect(validateVerhoeff(altered)).toBe(false);
      }
    }
  });

  it("detects adjacent transpositions of different digits", () => {
    const base = VALID.compact;
    for (let i = 0; i < base.length - 1; i++) {
      if (base[i] === base[i + 1]) {
        continue;
      }
      const swapped =
        base.slice(0, i) +
        base[i + 1] +
        base[i] +
        base.slice(i + 2, base.length);
      expect(validateVerhoeff(swapped)).toBe(false);
    }
  });
});

describe("validateAadhaar", () => {
  it.each(Object.values(VALID))(
    "accepts synthetic valid number %s",
    (value) => {
      expect(validateAadhaar(value)).toBe(true);
    },
  );

  it.each([
    ["123456789010", "leading 1"],
    ["023456789014", "leading 0"],
  ])("rejects Verhoeff-valid %s (%s)", (value) => {
    expect(validateVerhoeff(value)).toBe(true);
    expect(validateAadhaar(value)).toBe(false);
  });

  it.each([
    ["234567890125", "wrong check digit"],
    ["234567890123", "wrong check digit"],
    ["23456789012", "11 digits"],
    ["2345678901245", "13 digits"],
    ["23456789O124", "letter O instead of zero"],
  ])("rejects %s (%s)", (value) => {
    expect(validateAadhaar(value)).toBe(false);
  });
});

describe("INDIAN_AADHAAR detection", () => {
  describe("valid examples and formatting", () => {
    it.each([
      [`Aadhaar: ${VALID.compact}`, VALID.compact],
      [`Aadhaar number ${VALID.spaced}`, VALID.spaced],
      [`Aadhaar: ${VALID.hyphenated}`, VALID.hyphenated],
      [`Aadhaar: ${VALID.nonBreaking}`, VALID.nonBreaking],
    ])("detects %s", async (text, expected) => {
      expect(await detect(text)).toEqual([expected]);
    });

    it("detects multiple Aadhaar numbers in one text", async () => {
      const text = `Aadhaar: ${VALID.spaced}; UIDAI: ${VALID.hyphenated}`;
      expect(await detect(text)).toEqual([VALID.spaced, VALID.hyphenated]);
    });

    it("detects a valid number followed by punctuation and digits", async () => {
      expect(await detect(`Aadhaar: ${VALID.spaced}, issued 2026`)).toEqual([
        VALID.spaced,
      ]);
    });

    it("detects numbers separated by line breaks", async () => {
      const text = `Aadhaar: ${VALID.spaced}\n2. Address line\nUIDAI: ${VALID.hyphenated}\n${VALID.compact}`;
      expect(await detect(text)).toEqual([
        VALID.spaced,
        VALID.hyphenated,
        VALID.compact,
      ]);
    });

    it("redacts the detected value", async () => {
      const result = await shield.detect(`Aadhaar: ${VALID.spaced}`);
      expect(result.redacted).not.toContain(VALID.spaced);
      expect(result.redacted).not.toContain("6789");
    });

    it.each([
      ["UIDAI", `UIDAI ${VALID.spaced}`],
      ["Hindi आधार", `आधार संख्या: ${VALID.spaced}`],
      ["standalone UID", `UID: ${VALID.spaced}`],
      ["Indian", `Indian ID ${VALID.spaced}`],
    ])("accepts %s context", async (_label, text) => {
      expect(await detect(text)).toEqual([VALID.spaced]);
    });
  });

  describe("invalid examples and false positives", () => {
    it("requires Aadhaar or Indian context", async () => {
      expect(await detect(`Reference ${VALID.spaced}`)).toEqual([]);
    });

    it("does not treat words containing 'uid' as UID context", async () => {
      expect(await detect(`Guidance for field 1234: ${VALID.spaced}`)).toEqual(
        [],
      );
    });

    it.each([
      ["wrong check digit", `Aadhaar: 2345 6789 0125`],
      ["middle digit changed", `Aadhaar: 2345 6780 0124`],
      ["leading 1", `Aadhaar: 1234 5678 9010`],
      ["leading 0", `Aadhaar: 0234 5678 9014`],
      ["11 digits", `Aadhaar: 2345 6789 012`],
      ["13 digits", `Aadhaar: 2345 6789 0124 5`],
    ])("rejects %s", async (_label, text) => {
      expect(await detect(text)).toEqual([]);
    });

    it("does not detect a random 12-digit number in Aadhaar context", async () => {
      expect(await detect("Aadhaar: 100000000000")).toEqual([]);
    });
  });

  describe("boundaries", () => {
    it("does not match inside a longer compact number", async () => {
      expect(await detect(`Aadhaar: ${VALID.compact}99`)).toEqual([]);
      expect(await detect(`Aadhaar: 99${VALID.compact}`)).toEqual([]);
    });

    it.each([
      // Trailing 12 digits (6789 0124 5673) are a syntactically valid
      // Aadhaar-like number; the leading group must block the match even when
      // the separator between groups is repeated, mixed or a tab.
      "Aadhaar: 2345 6789 0124 5673",
      "Aadhaar: 2345  6789 0124 5673",
      "Aadhaar: 1234  2345 6789 0124",
      "Aadhaar: 2345 6789 0124  5",
      "Aadhaar: 2345 - 6789 0124 5673",
      "Aadhaar: 2345\t6789 0124 5673",
    ])("does not match inside a longer grouped sequence: %s", async (text) => {
      expect(await detect(text)).toEqual([]);
    });

    it("does not match when adjacent to letters", async () => {
      expect(await detect(`Aadhaar: A${VALID.compact}`)).toEqual([]);
      expect(await detect(`Aadhaar: ${VALID.compact}B`)).toEqual([]);
    });
  });

  describe("resources", () => {
    it("handles many near-matching digit groups quickly", async () => {
      // Every group matches the regex shape but has an invalid Verhoeff check
      // digit, so the regex and validator both run for each candidate.
      const filler = "Aadhaar".padEnd(5000, "x");
      const digits = "2345 6789 0125, ".repeat(1000);
      const start = performance.now();
      const result = await shield.detect(`${filler} ${digits}`);
      const elapsed = performance.now() - start;

      expect(result.detections).toEqual([]);
      expect(elapsed).toBeLessThan(1000);
    });
  });
});
