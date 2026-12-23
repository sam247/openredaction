/**
 * Tests for French social security number (NIR) detection.
 * All values are synthetic strings constructed from the INSEE shape and key
 * formula for these tests. They are not real NIRs and do not copy the INSEE
 * documentation examples.
 */

import { describe, expect, it } from "vitest";
import { OpenRedaction } from "../src/detector";
import { validateFrenchSocialSecurity } from "../src/validators";

// Synthetic 15-character NIRs with a valid mod-97 key.
const VALID = {
  metropolitan: "185057512345673",
  corsica2A: "294092A12345691",
  corsica2B: "187122B05078988",
  overseas: "288119712345657",
  foreignBorn: "190039912345621",
  specialMonth: "201207512345614",
  schemaLetter: "185057A12345641",
};

const shield = new OpenRedaction({ patterns: ["FRENCH_SOCIAL_SECURITY"] });

async function detect(text: string) {
  const result = await shield.detect(text);
  return result.detections
    .filter((d) => d.type === "FRENCH_SOCIAL_SECURITY")
    .map((d) => d.value);
}

describe("validateFrenchSocialSecurity", () => {
  it.each(Object.values(VALID))(
    "accepts synthetic NIR with a valid key %s",
    (value) => {
      expect(validateFrenchSocialSecurity(value)).toBe(true);
    },
  );

  it("accepts contiguous and grouped forms", () => {
    expect(validateFrenchSocialSecurity("1 85 05 75 123 456 73")).toBe(true);
    expect(validateFrenchSocialSecurity("1 85 05 75 123 456 - 73")).toBe(true);
    expect(validateFrenchSocialSecurity("1 85 05 75 123 456-73")).toBe(true);
    expect(validateFrenchSocialSecurity("1-85-05-75-123-456-73")).toBe(true);
    expect(
      validateFrenchSocialSecurity(
        "1\u00A085\u00A005\u00A075\u00A0123\u00A0456\u00A073",
      ),
    ).toBe(true);
  });

  it("accepts lowercase A/B and hyphens or spaces in the grouped form", () => {
    expect(validateFrenchSocialSecurity("2 94 09 2a 123 456 91")).toBe(true);
    expect(validateFrenchSocialSecurity("1 87 12 2B 050 789 88")).toBe(true);
    expect(validateFrenchSocialSecurity("1 87 12 2b 050 789 88")).toBe(true);
    expect(validateFrenchSocialSecurity("2-94-09-2A-123-456-91")).toBe(true);
  });

  it.each([
    ["wrong key", "185057512345672"],
    ["wrong key for a 2A number", "294092A12345692"],
    ["zero key", "185057512345600"],
    ["key 98", "185057512345698"],
    ["13-digit body only", "1850575123456"],
    ["14 digits", "18505751234567"],
    ["16 digits", "1850575123456739"],
    ["letter in sex position", "A85057512345673"],
    ["letter C in department position", "185057C12345673"],
    ["letter A in commune position", "1850575A2345673"],
    ["letter in order position", "18505751234A673"],
    ["letter in key position", "1850575123456A3"],
    ["dot separators", "1.85.05.75.123.456.73"],
    ["individually spaced digits", "1 8 5 0 5 7 5 1 2 3 4 5 6 7 3"],
    ["hyphens inside groups", "1850-5751-2345-673"],
    ["Unicode line separator in the groups", "1 85 05 75\u2028123 456 73"],
    ["empty value", ""],
    ["spaces only", "   "],
  ])("rejects %s", (_reason, value) => {
    expect(validateFrenchSocialSecurity(value)).toBe(false);
  });
});

describe("FRENCH_SOCIAL_SECURITY detection", () => {
  describe("valid examples and contexts", () => {
    it.each([
      ["NIR label", `NIR: ${VALID.metropolitan}`, VALID.metropolitan],
      [
        "full French label",
        `Numéro de sécurité sociale : ${VALID.corsica2A}`,
        VALID.corsica2A,
      ],
      [
        "accentless French label",
        `Securite sociale ${VALID.corsica2B}`,
        VALID.corsica2B,
      ],
      [
        "English label",
        `French social security number: ${VALID.overseas}`,
        VALID.overseas,
      ],
      ["INSEE context", `INSEE ${VALID.foreignBorn}`, VALID.foreignBorn],
      ["CPAM context", `CPAM ${VALID.specialMonth}`, VALID.specialMonth],
      ["Ameli context", `Ameli ${VALID.schemaLetter}`, VALID.schemaLetter],
      ["France context", `France ${VALID.metropolitan}`, VALID.metropolitan],
      [
        "spaced official layout",
        `NIR: 1 85 05 75 123 456 73`,
        "1 85 05 75 123 456 73",
      ],
      [
        "spaced layout with hyphen before the key",
        `NIR: 1 85 05 75 123 456 - 73`,
        "1 85 05 75 123 456 - 73",
      ],
      [
        "spaced layout with a compact hyphen before the key",
        `NIR: 1 85 05 75 123 456-73`,
        "1 85 05 75 123 456-73",
      ],
      [
        "all groups separated by hyphens",
        `NIR: 1-85-05-75-123-456-73`,
        "1-85-05-75-123-456-73",
      ],
      [
        "grouped non-breaking spaces",
        `NIR: 1\u00A085\u00A005\u00A075\u00A0123\u00A0456\u00A073`,
        "1\u00A085\u00A005\u00A075\u00A0123\u00A0456\u00A073",
      ],
      [
        "grouped Corsica 2A form",
        `NIR: 2 94 09 2A 123 456 91`,
        "2 94 09 2A 123 456 91",
      ],
      [
        "grouped Corsica 2B form",
        `NIR: 1 87 12 2B 050 789 88`,
        "1 87 12 2B 050 789 88",
      ],
      [
        "lowercase department letter",
        `NIR: 2 94 09 2a 123 456 91`,
        "2 94 09 2a 123 456 91",
      ],
    ])("detects a synthetic NIR in %s", async (_label, text, expected) => {
      expect(await detect(text)).toEqual([expected]);
    });

    it("detects multiple NIR values in one text", async () => {
      const text = `NIR: ${VALID.metropolitan}; INSEE: ${VALID.corsica2A}`;
      expect(await detect(text)).toEqual([VALID.metropolitan, VALID.corsica2A]);
    });

    it("detects an NIR followed by punctuation and digits", async () => {
      expect(await detect(`NIR: ${VALID.metropolitan}, file 2026`)).toEqual([
        VALID.metropolitan,
      ]);
    });

    it("detects grouped NIR values across line breaks", async () => {
      const text = "NIR: 1 85 05 75 123 456 73\nINSEE: 2 94 09 2A 123 456 91";
      expect(await detect(text)).toEqual([
        "1 85 05 75 123 456 73",
        "2 94 09 2A 123 456 91",
      ]);
    });

    it("redacts the detected value", async () => {
      const result = await shield.detect(`NIR: ${VALID.metropolitan}`);
      expect(result.redacted).not.toContain(VALID.metropolitan);
      expect(result.redacted).not.toContain("45673");
    });

    it("is available in the government category", async () => {
      const government = new OpenRedaction({ categories: ["government"] });
      const result = await government.detect(`NIR: ${VALID.metropolitan}`);
      expect(
        result.detections.some(
          (d) =>
            d.type === "FRENCH_SOCIAL_SECURITY" &&
            d.value === VALID.metropolitan,
        ),
      ).toBe(true);
    });
  });

  describe("invalid examples and false positives", () => {
    it("requires French or social-security context", async () => {
      expect(await detect(`Reference ${VALID.metropolitan}`)).toEqual([]);
    });

    it("does not treat a word containing nir as context", async () => {
      expect(await detect(`nirvana ${VALID.metropolitan}`)).toEqual([]);
    });

    it.each([
      ["wrong key", `NIR: 185057512345672`],
      ["zero key", `NIR: 185057512345600`],
      ["13-digit body without key", `NIR: 1850575123456`],
      ["invalid department letter", `NIR: 1 85 05 7C 123 456 73`],
      ["dot separators", `NIR: 1.85.05.75.123.456.73`],
      ["line break after the department", `NIR: 1 85 05 75\n123 456 73`],
      ["line break before the key", `NIR: 1 85 05 75 123 456\n73`],
      [
        "Unicode line separator after the department",
        `NIR: 1 85 05 75\u2028123 456 73`,
      ],
      [
        "Unicode paragraph separator after the year",
        `NIR: 1\u202985 05 75 123 456 73`,
      ],
      ["letter in the key", `NIR: 1850575123456A3`],
    ])("rejects %s", async (_reason, text) => {
      expect(await detect(text)).toEqual([]);
    });

    it.each([
      "123456789012345",
      "000000000000000",
      "111111111111111",
      "987654321098765",
      "123456789012340",
      "555555555555555",
    ])(
      "rejects arbitrary 15-digit value %s with a failed key",
      async (value) => {
        expect(await detect(`NIR: ${value}`)).toEqual([]);
      },
    );
  });

  describe("boundaries", () => {
    it.each([
      ["prefix digit", `NIR: 9${VALID.metropolitan}`],
      ["suffix digit", `NIR: ${VALID.metropolitan}9`],
      ["prefix letter", `NIR: A${VALID.metropolitan}`],
      ["suffix letter", `NIR: ${VALID.metropolitan}B`],
      ["prefix underscore", `NIR: _${VALID.metropolitan}`],
      ["suffix underscore", `NIR: ${VALID.metropolitan}_X`],
      ["leading grouped digit", "NIR: 9 1 85 05 75 123 456 73"],
      ["trailing grouped digit", "NIR: 1 85 05 75 123 456 73 9"],
      ["leading hyphenated digit", "NIR: 9-1-85-05-75-123-456-73"],
      ["trailing hyphenated digit", "NIR: 1-85-05-75-123-456-73-9"],
    ])("does not match with %s", async (_label, text) => {
      expect(await detect(text)).toEqual([]);
    });
  });

  describe("resources", () => {
    it("scales roughly linearly on many near-matching NIR candidates", async () => {
      // Each block matches the regex shape but fails the mod-97 key, so the
      // regex and validator run for every candidate. Verified with a bounded
      // test command (256 MiB heap via NODE_OPTIONS, 30 s timeout); this test
      // reports relative scaling only.
      const build = (count: number) => "NIR: 185057512345672 ".repeat(count);

      const measure = async (count: number) => {
        const start = performance.now();
        const result = await shield.detect(build(count));
        const elapsed = performance.now() - start;

        expect(result.detections).toEqual([]);
        return elapsed;
      };

      await measure(100);
      const small = await measure(2_000);
      const large = await measure(8_000);

      expect(large / Math.max(small, 0.5)).toBeLessThan(10);
    });
  });
});
