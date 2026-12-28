/**
 * Tests for Hungarian tax identification number (adóazonosító jel) detection
 * and validation. All values are synthetic numbers constructed for these
 * tests. They do not belong to real people and do not copy official examples.
 *
 * Official rule: Act XX of 1996, Annex 1, points 1-3. Ten digits; first digit
 * 8; digit 10 is sum(position × digit) for positions 1-9 modulo 11; a
 * remainder of 10 is never issued. Digits 2-6 are not checked as a date range
 * because the Annex publishes no range or day-0 convention.
 */

import { describe, expect, it } from "vitest";
import { validateHungarianTaxId } from "../src";
import { OpenRedaction } from "../src/detector";

// Synthetic values with check digits 0-9. Digits 2-6 are 00000 in all of
// them, so they also show that no birth-date range is enforced.
const VALID_BY_CHECK_DIGIT = [
  "8000000040", // check digit 0, weighted sum 44
  "8000000091", // check digit 1, weighted sum 89
  "8000000032", // check digit 2, weighted sum 35
  "8000000083", // check digit 3, weighted sum 80
  "8000000024", // check digit 4, weighted sum 26
  "8000000075", // check digit 5, weighted sum 71
  "8000000016", // check digit 6, weighted sum 17
  "8000000067", // check digit 7, weighted sum 62
  "8000000008", // check digit 8, weighted sum 8
  "8000000059", // check digit 9, weighted sum 53
];

// Synthetic unformatted value whose digits 2-6 are 99999; accepted because the
// Annex gives no date range. Weighted sum 404, remainder 8.
const NO_DATE_RANGE = "8999999998";

const INVALID_CHECK_DIGIT = "8000000000";

const shield = new OpenRedaction({ patterns: ["HUNGARIAN_TAX_ID"] });

async function detect(text: string) {
  const result = await shield.detect(text);
  return result.detections
    .filter((d) => d.type === "HUNGARIAN_TAX_ID")
    .map((d) => d.value);
}

describe("validateHungarianTaxId", () => {
  it.each(VALID_BY_CHECK_DIGIT)(
    "accepts synthetic valid tax ID %s",
    (value) => {
      expect(validateHungarianTaxId(value)).toBe(true);
    },
  );

  it("accepts digits 2-6 without a date range check", () => {
    expect(validateHungarianTaxId(NO_DATE_RANGE)).toBe(true);
  });

  it.each([
    ["first digit 0", "0000000000"],
    ["first digit 1", "1000000001"],
    ["first digit 2", "2000000002"],
    ["first digit 3", "3000000003"],
    ["first digit 4", "4000000004"],
    ["first digit 5", "5000000005"],
    ["first digit 6", "6000000006"],
    ["first digit 7", "7000000007"],
    ["first digit 9", "9000000009"],
  ])("rejects %s even with a matching generic check digit", (_label, value) => {
    expect(validateHungarianTaxId(value)).toBe(false);
  });

  it("rejects every wrong check digit for a valid first nine digits", () => {
    for (let check = 0; check <= 9; check++) {
      if (check === 8) {
        continue;
      }
      expect(validateHungarianTaxId(`800000000${check}`)).toBe(false);
    }
  });

  it("rejects a first-nine value with remainder 10 for every check digit", () => {
    // 810000000 gives weighted sum 10, remainder 10; such a value is never
    // issued and cannot have a valid check digit.
    for (let check = 0; check <= 9; check++) {
      expect(validateHungarianTaxId(`810000000${check}`)).toBe(false);
    }
  });

  it("rejects a single body-digit change and an adjacent transposition", () => {
    expect(validateHungarianTaxId("8000000081")).toBe(false);
    expect(validateHungarianTaxId("8000000901")).toBe(false);
  });

  it.each([
    ["nine digits", "800000008"],
    ["eleven digits", "80000000081"],
    ["letter in the value", "80000000A8"],
    ["space separator", "800 000 0008"],
    ["hyphen separator", "800-000-0008"],
    ["dot separator", "800.000.0008"],
    ["non-breaking space separator", "800\u00a0000\u00a00008"],
    ["LF line break inside digits", "800000\n0008"],
    ["CR line break inside digits", "800000\r0008"],
    ["Unicode line separator inside digits", "800000\u20280008"],
    ["Unicode paragraph separator inside digits", "800000\u20290008"],
    ["empty value", ""],
  ])("rejects %s", (_reason, value) => {
    expect(validateHungarianTaxId(value)).toBe(false);
  });
});

describe("HUNGARIAN_TAX_ID detection", () => {
  describe("valid examples and contexts", () => {
    it.each([
      [
        "adóazonosító jel label",
        `adóazonosító jel: ${VALID_BY_CHECK_DIGIT[0]}`,
        VALID_BY_CHECK_DIGIT[0],
      ],
      [
        "adóazonosító szám label",
        `adóazonosító szám: ${VALID_BY_CHECK_DIGIT[1]}`,
        VALID_BY_CHECK_DIGIT[1],
      ],
      [
        "adóazonosító label",
        `adóazonosító: ${VALID_BY_CHECK_DIGIT[2]}`,
        VALID_BY_CHECK_DIGIT[2],
      ],
      [
        "adóigazolvány label",
        `adóigazolvány: ${VALID_BY_CHECK_DIGIT[3]}`,
        VALID_BY_CHECK_DIGIT[3],
      ],
      [
        "NAV context",
        `NAV: ${VALID_BY_CHECK_DIGIT[4]}`,
        VALID_BY_CHECK_DIGIT[4],
      ],
      [
        "full Hungarian tax authority name",
        `Nemzeti Adó- és Vámhivatal: ${VALID_BY_CHECK_DIGIT[5]}`,
        VALID_BY_CHECK_DIGIT[5],
      ],
      [
        "Hungarian tax context",
        `Hungarian tax ID ${VALID_BY_CHECK_DIGIT[6]}`,
        VALID_BY_CHECK_DIGIT[6],
      ],
      [
        "Hungary tax context",
        `Hungary tax ${VALID_BY_CHECK_DIGIT[7]}`,
        VALID_BY_CHECK_DIGIT[7],
      ],
      [
        "magyar adó context",
        `magyar adó ${VALID_BY_CHECK_DIGIT[8]}`,
        VALID_BY_CHECK_DIGIT[8],
      ],
      [
        "uppercase adóazonosító label",
        `ADÓAZONOSÍTÓ JEL: ${VALID_BY_CHECK_DIGIT[9]}`,
        VALID_BY_CHECK_DIGIT[9],
      ],
      [
        "structurally plausible digits without a date check",
        `adóazonosító jel: ${NO_DATE_RANGE}`,
        NO_DATE_RANGE,
      ],
    ])("detects a synthetic tax ID in %s", async (_label, text, expected) => {
      expect(await detect(text)).toEqual([expected]);
    });

    it("detects multiple tax IDs in one text", async () => {
      const text = `adóazonosító jel: ${VALID_BY_CHECK_DIGIT[0]}; NAV: ${VALID_BY_CHECK_DIGIT[1]}`;
      expect(await detect(text)).toEqual([
        VALID_BY_CHECK_DIGIT[0],
        VALID_BY_CHECK_DIGIT[1],
      ]);
    });

    it("detects a tax ID followed by punctuation and digits", async () => {
      expect(
        await detect(`NAV: ${VALID_BY_CHECK_DIGIT[0]}, issued 2026`),
      ).toEqual([VALID_BY_CHECK_DIGIT[0]]);
    });

    it("detects tax IDs across line breaks", async () => {
      const text = `adóazonosító jel: ${VALID_BY_CHECK_DIGIT[0]}\nNAV: ${VALID_BY_CHECK_DIGIT[1]}\nadóigazolvány: ${VALID_BY_CHECK_DIGIT[2]}`;
      expect(await detect(text)).toEqual([
        VALID_BY_CHECK_DIGIT[0],
        VALID_BY_CHECK_DIGIT[1],
        VALID_BY_CHECK_DIGIT[2],
      ]);
    });

    it("redacts the detected value", async () => {
      const result = await shield.detect(`NAV: ${VALID_BY_CHECK_DIGIT[0]}`);
      expect(result.redacted).not.toContain(VALID_BY_CHECK_DIGIT[0]);
    });

    it("is available in the government category", async () => {
      const government = new OpenRedaction({ categories: ["government"] });
      const result = await government.detect(`NAV: ${VALID_BY_CHECK_DIGIT[0]}`);
      expect(
        result.detections.some(
          (d) =>
            d.type === "HUNGARIAN_TAX_ID" &&
            d.value === VALID_BY_CHECK_DIGIT[0],
        ),
      ).toBe(true);
    });
  });

  describe("documented context limitations", () => {
    it("still matches the broad adó context inside adószám", async () => {
      // adószám is a different, 11-digit tax number. The current context keeps
      // the word "adó" inside it; this is recorded for maintainer review.
      expect(await detect(`adószám: ${VALID_BY_CHECK_DIGIT[0]}`)).toEqual([
        VALID_BY_CHECK_DIGIT[0],
      ]);
    });

    it("still matches the generic tax context", async () => {
      expect(await detect(`tax reference ${VALID_BY_CHECK_DIGIT[0]}`)).toEqual([
        VALID_BY_CHECK_DIGIT[0],
      ]);
    });
  });

  describe("invalid examples and false positives", () => {
    it.each([
      ["no context", `Reference ${VALID_BY_CHECK_DIGIT[0]}`],
      ["wrong check digit", `NAV: ${INVALID_CHECK_DIGIT}`],
      ["first digit 7", "NAV: 7000000007"],
      ["first digit 9", "NAV: 9000000009"],
      ["remainder 10 with check digit 0", "NAV: 8100000000"],
      ["remainder 10 with check digit 9", "NAV: 8100000009"],
      ["single body-digit change", "NAV: 8000000081"],
      ["adjacent transposition", "NAV: 8000000901"],
      ["nine digits", "NAV: 800000008"],
      ["eleven digits", "NAV: 80000000081"],
      ["letter in the value", "NAV: 80000000A8"],
      ["space separator", "NAV: 800 000 0008"],
      ["hyphen separator", "NAV: 800-000-0008"],
      ["dot separator", "NAV: 800.000.0008"],
      ["non-breaking space separator", "NAV: 800\u00a0000\u00a00008"],
      ["line break inside the value", "NAV: 800000\n0008"],
      ["Unicode line separator inside the value", "NAV: 800000\u20280008"],
      ["Unicode paragraph separator inside the value", "NAV: 800000\u20290008"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detect(text)).toEqual([]);
    });
  });

  describe("boundaries", () => {
    it.each([
      ["prefix digit", `NAV: 9${VALID_BY_CHECK_DIGIT[0]}`],
      ["suffix digit", `NAV: ${VALID_BY_CHECK_DIGIT[0]}9`],
      ["prefix letter", `NAV: A${VALID_BY_CHECK_DIGIT[0]}`],
      ["suffix letter", `NAV: ${VALID_BY_CHECK_DIGIT[0]}A`],
      ["prefix underscore", `NAV: _${VALID_BY_CHECK_DIGIT[0]}`],
      ["suffix underscore", `NAV: ${VALID_BY_CHECK_DIGIT[0]}_1`],
      ["leading extra grouped digit", `NAV: 9 ${VALID_BY_CHECK_DIGIT[0]}`],
      ["hyphen and digit prefix", `NAV: 9-${VALID_BY_CHECK_DIGIT[0]}`],
      ["trailing extra grouped digits", `NAV: ${VALID_BY_CHECK_DIGIT[0]} 123`],
      ["hyphen and digit continuation", `NAV: ${VALID_BY_CHECK_DIGIT[0]}-9`],
      ["space and digit continuation", `NAV: ${VALID_BY_CHECK_DIGIT[0]} 9`],
    ])("does not match with %s", async (_label, text) => {
      expect(await detect(text)).toEqual([]);
    });
  });

  describe("resources", () => {
    it("scales roughly linearly on many near-matching tax ID candidates", async () => {
      // Each block matches the regex and validator then fails the check digit.
      // Verified with a bounded test command (256 MiB heap via NODE_OPTIONS,
      // 30 s timeout); this test reports relative scaling only.
      const build = (count: number) =>
        `NAV: ${INVALID_CHECK_DIGIT} `.repeat(count);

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
