/**
 * Tests for Russian SNILS (insurance number of an individual personal account)
 * detection and validation. All values are synthetic numbers constructed for
 * these tests. They do not belong to real people and do not copy official
 * documentation examples (the PFR/ESKS example 112-233-445 95 is not used).
 *
 * Official rules: SFR Order No. 1462 of 17 November 2025, section 33 (formats
 * XXX-XXX-XXX-XX and XXX-XXX-XXX XX); PFR information message of 21 February
 * 2013, Annex section 8, and ESKS validation page (check number and all-zero
 * exclusion). The low-number threshold is a documented design choice.
 */

import { describe, expect, it } from "vitest";
import { validateRussianSNILS } from "../src";
import { OpenRedaction } from "../src/detector";

// Synthetic values covering the check-number branches. None is the official
// 112-233-445 95 example.
const VALID = {
  // Weighted sum 9 (below 100): check number 09.
  sumBelow100: "100-000-000-09",
  sumBelow100Space: "100-000-000 09",
  // Weighted sum 100: remainder 100 maps to 00.
  sum100: "032-420-448-00",
  // Weighted sum 101: 101 mod 101 = 0, check number 00.
  sum101: "110-371-293-00",
  // Weighted sum 201: 201 mod 101 = 100 maps to 00.
  sum201Remainder100: "713-493-618-00",
  // Weighted sum 138: 138 mod 101 = 37, check number 37.
  ordinary: "141-651-623-37",
  // Just above the threshold: weighted sum 65, check number 65.
  aboveThreshold: "001-001-999-65",
  // At the threshold: check digits are skipped.
  atThreshold: "001-001-998-00",
  // Contains three identical consecutive digits and has a valid check number
  // (weighted sum 72); accepted because the three-identical rule is unofficial.
  threeIdentical: "111-222-333-72",
  // Another valid value for multiple-value and punctuation tests.
  another: "141-651-623 37",
};

const ALL_ZERO_HYPHEN = "000-000-000-00";
const ALL_ZERO_SPACE = "000-000-000 00";
const INVALID_CHECK = "100-000-000-08";

const shield = new OpenRedaction({ patterns: ["RUSSIAN_SNILS"] });

async function detect(text: string) {
  const result = await shield.detect(text);
  return result.detections
    .filter((d) => d.type === "RUSSIAN_SNILS")
    .map((d) => d.value);
}

describe("validateRussianSNILS", () => {
  it.each(Object.values(VALID))("accepts synthetic valid SNILS %s", (value) => {
    expect(validateRussianSNILS(value)).toBe(true);
  });

  it("accepts the space layout for the 00 check-number branches", () => {
    expect(validateRussianSNILS("032-420-448 00")).toBe(true);
    expect(validateRussianSNILS("110-371-293 00")).toBe(true);
  });

  it("covers the highest below-100 sum and the 102 to 01 boundary", () => {
    expect(validateRussianSNILS("106-105-248-99")).toBe(true);
    expect(validateRussianSNILS("100-089-162-01")).toBe(true);
  });

  it("skips the check digits at or below 001-001-998", () => {
    expect(validateRussianSNILS("001-001-998-00")).toBe(true);
    expect(validateRussianSNILS("001-001-998-99")).toBe(true);
    expect(validateRussianSNILS("001-001-998 42")).toBe(true);
    expect(validateRussianSNILS("000-000-001-99")).toBe(true);
    // Only the exact all-zero value is rejected; a zero first-nine body with
    // non-zero check digits is below the threshold and the check is skipped.
    expect(validateRussianSNILS("000-000-000-01")).toBe(true);
    // Just above the threshold the check applies.
    expect(validateRussianSNILS("001-001-999-00")).toBe(false);
    expect(validateRussianSNILS("001-001-999-65")).toBe(true);
  });

  it("rejects the all-zero value in both layouts", () => {
    expect(validateRussianSNILS(ALL_ZERO_HYPHEN)).toBe(false);
    expect(validateRussianSNILS(ALL_ZERO_SPACE)).toBe(false);
  });

  it("does not enforce the unofficial three-identical-digit rule", () => {
    expect(validateRussianSNILS(VALID.threeIdentical)).toBe(true);
  });

  it.each([
    ["wrong check number", INVALID_CHECK],
    ["swapped check digits", "100-000-000-90"],
    ["single body-digit change", "200-000-000-09"],
    ["adjacent body transposition", "010-000-000-09"],
    ["above threshold with wrong check", "001-001-999-00"],
    ["compact eleven digits", "10000000009"],
    ["tab before check digits", "100-000-000\t09"],
    ["LF before check digits", "100-000-000\n09"],
    ["CR before check digits", "100-000-000\r09"],
    ["Unicode line separator before check digits", "100-000-000\u202809"],
    ["Unicode paragraph separator before check digits", "100-000-000\u202909"],
    ["double space before check digits", "100-000-000  09"],
    ["non-breaking space before check digits", "100-000-000\u00a009"],
    ["missing first hyphen", "100000-000-09"],
    ["missing second hyphen", "100-000000-09"],
    ["missing separator before check digits", "100-000-00009"],
    ["one check digit", "100-000-000-0"],
    ["ten digits", "100-000-000"],
    ["twelve digits", "100-000-000-009"],
    ["letter in the value", "100-000-00A-09"],
    ["hyphen after the third group replaced by dot", "100-000-000.09"],
    ["empty value", ""],
  ])("rejects %s", (_reason, value) => {
    expect(validateRussianSNILS(value)).toBe(false);
  });
});

describe("RUSSIAN_SNILS detection", () => {
  describe("valid examples and contexts", () => {
    it.each([
      [
        "SNILS label with hyphen layout",
        `SNILS: ${VALID.sumBelow100}`,
        VALID.sumBelow100,
      ],
      [
        "SNILS label with space layout",
        `SNILS: ${VALID.sumBelow100Space}`,
        VALID.sumBelow100Space,
      ],
      ["Cyrillic СНИЛС label", `СНИЛС: ${VALID.ordinary}`, VALID.ordinary],
      ["lowercase snils label", `snils: ${VALID.another}`, VALID.another],
      [
        "Russian pension context",
        `Russian pension ${VALID.sum100}`,
        VALID.sum100,
      ],
      ["pension context", `pension account ${VALID.sum101}`, VALID.sum101],
      [
        "пенсионный context",
        `пенсионный номер ${VALID.sum201Remainder100}`,
        VALID.sum201Remainder100,
      ],
      ["ПФР context", `ПФР: ${VALID.aboveThreshold}`, VALID.aboveThreshold],
      ["СФР context", `СФР: ${VALID.atThreshold}`, VALID.atThreshold],
      [
        "страховой номер context",
        `страховой номер: ${VALID.sumBelow100}`,
        VALID.sumBelow100,
      ],
      ["ЕФС-1 context", `ЕФС-1: ${VALID.ordinary}`, VALID.ordinary],
      [
        "индивидуальный лицевой счёт context",
        `индивидуальный лицевой счёт: ${VALID.sum100}`,
        VALID.sum100,
      ],
      [
        "индивидуальный лицевой счет context without ё",
        `индивидуальный лицевой счет: ${VALID.sum101}`,
        VALID.sum101,
      ],
      [
        "three identical consecutive digits",
        `СНИЛС: ${VALID.threeIdentical}`,
        VALID.threeIdentical,
      ],
    ])("detects a synthetic SNILS in %s", async (_label, text, expected) => {
      expect(await detect(text)).toEqual([expected]);
    });

    it("detects multiple SNILS values in one text", async () => {
      const text = `СНИЛС: ${VALID.sumBelow100}; SNILS: ${VALID.another}`;
      expect(await detect(text)).toEqual([VALID.sumBelow100, VALID.another]);
    });

    it("detects a SNILS followed by punctuation and digits", async () => {
      expect(await detect(`СНИЛС: ${VALID.ordinary}, issued 2026`)).toEqual([
        VALID.ordinary,
      ]);
    });

    it("detects SNILS values across line breaks", async () => {
      const text = `СНИЛС: ${VALID.sumBelow100}\nSNILS: ${VALID.another}\nПФР: ${VALID.sum100}`;
      expect(await detect(text)).toEqual([
        VALID.sumBelow100,
        VALID.another,
        VALID.sum100,
      ]);
    });

    it("redacts the detected value", async () => {
      const result = await shield.detect(`СНИЛС: ${VALID.sumBelow100}`);
      expect(result.redacted).not.toContain(VALID.sumBelow100);
    });

    it("is available in the government category", async () => {
      const government = new OpenRedaction({ categories: ["government"] });
      const result = await government.detect(`СНИЛС: ${VALID.sumBelow100}`);
      expect(
        result.detections.some(
          (d) => d.type === "RUSSIAN_SNILS" && d.value === VALID.sumBelow100,
        ),
      ).toBe(true);
    });
  });

  describe("documented limitations", () => {
    it("accepts low numbers with non-matching check digits per the threshold", async () => {
      // The 2013 PFR rule skips the check at or below 001-001-998.
      expect(await detect("СНИЛС: 001-001-998-99")).toEqual(["001-001-998-99"]);
      expect(await detect("SNILS: 000-000-001-42")).toEqual(["000-000-001-42"]);
      expect(await detect("SNILS: 000-000-000 01")).toEqual(["000-000-000 01"]);
    });

    it("rejects a low number that is all zero", async () => {
      expect(await detect(`СНИЛС: ${ALL_ZERO_HYPHEN}`)).toEqual([]);
      expect(await detect(`СНИЛС: ${ALL_ZERO_SPACE}`)).toEqual([]);
    });

    it("accepts a checksum-valid value with three identical consecutive digits", async () => {
      expect(await detect(`СНИЛС: ${VALID.threeIdentical}`)).toEqual([
        VALID.threeIdentical,
      ]);
    });
  });

  describe("invalid examples and false positives", () => {
    it.each([
      ["no context", `Reference ${VALID.sumBelow100}`],
      ["wrong check number", `СНИЛС: ${INVALID_CHECK}`],
      ["swapped check digits", `СНИЛС: 100-000-000-90`],
      ["single body-digit change", `СНИЛС: 200-000-000-09`],
      ["adjacent body transposition", `СНИЛС: 010-000-000-09`],
      ["above threshold with wrong check", `СНИЛС: 001-001-999-00`],
      ["compact eleven digits", `СНИЛС: 10000000009`],
      ["tab before check digits", `СНИЛС: 100-000-000\t09`],
      ["line break before check digits", `СНИЛС: 100-000-000\n09`],
      ["double space before check digits", `СНИЛС: 100-000-000  09`],
      ["non-breaking space before check digits", `СНИЛС: 100-000-000\u00a009`],
      ["missing first hyphen", `СНИЛС: 100000-000-09`],
      ["missing second hyphen", `СНИЛС: 100-000000-09`],
      ["missing separator before check digits", `СНИЛС: 100-000-00009`],
      ["one check digit", `СНИЛС: 100-000-000-0`],
      ["ten digits", `СНИЛС: 100-000-000`],
      ["twelve digits", `СНИЛС: 100-000-000-009`],
      ["letter in the value", `СНИЛС: 100-000-00A-09`],
      ["dot before check digits", `СНИЛС: 100-000-000.09`],
      [
        "Unicode line separator before check digits",
        `СНИЛС: 100-000-000\u202809`,
      ],
      [
        "Unicode paragraph separator before check digits",
        `СНИЛС: 100-000-000\u202909`,
      ],
    ])("rejects %s", async (_reason, text) => {
      expect(await detect(text)).toEqual([]);
    });
  });

  describe("boundaries", () => {
    it.each([
      ["prefix digit", `СНИЛС: 9${VALID.sumBelow100}`],
      ["suffix digit", `СНИЛС: ${VALID.sumBelow100}9`],
      ["prefix letter", `СНИЛС: A${VALID.sumBelow100}`],
      ["suffix letter", `СНИЛС: ${VALID.sumBelow100}A`],
      ["prefix underscore", `СНИЛС: _${VALID.sumBelow100}`],
      ["suffix underscore", `СНИЛС: ${VALID.sumBelow100}_1`],
      ["leading digit and space", `СНИЛС: 9 ${VALID.sumBelow100}`],
      ["leading digit and hyphen", `СНИЛС: 9-${VALID.sumBelow100}`],
      ["trailing extra grouped digits", `СНИЛС: ${VALID.sumBelow100} 123`],
      ["hyphen and digit continuation", `СНИЛС: ${VALID.sumBelow100}-9`],
      ["space and digit continuation", `СНИЛС: ${VALID.sumBelow100} 9`],
    ])("does not match with %s", async (_label, text) => {
      expect(await detect(text)).toEqual([]);
    });
  });

  describe("resources", () => {
    it("scales roughly linearly on many near-matching SNILS candidates", async () => {
      // Each block matches the regex and validator then fails the check
      // number. Verified with a bounded test command (256 MiB heap via
      // NODE_OPTIONS, 30 s timeout); this test reports relative scaling only.
      const build = (count: number) => `СНИЛС: ${INVALID_CHECK} `.repeat(count);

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
