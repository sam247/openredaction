/**
 * Tests for Dutch Burgerservicenummer (BSN) detection and validation.
 * All values are synthetic numbers constructed for these tests. They do not
 * belong to real people and do not copy official documentation examples.
 */

import { describe, expect, it } from "vitest";
import { OpenRedaction } from "../src/detector";
import { validateDutchBSN } from "../src/validators";

// Synthetic values that satisfy the Dutch 11-proof.
const VALID = {
  doubleDigit: "142857002",
  leadingZero: "047125305",
  twoLeadingZeros: "004827168",
  highDigits: "999999990",
  another: "271828109",
  checkDigitZero: "999999990",
  zeroInside: "048271639",
  piDigits: "314159265",
  product: "482716393",
  golden: "161803398",
  sequential: "012345672",
  other: "271828183",
};

const shield = new OpenRedaction({ patterns: ["DUTCH_BSN"] });

async function detect(text: string) {
  const result = await shield.detect(text);
  return result.detections
    .filter((d) => d.type === "DUTCH_BSN")
    .map((d) => d.value);
}

describe("validateDutchBSN", () => {
  it.each(Object.values(VALID))(
    "accepts synthetic BSN %s that satisfies the 11-proof",
    (value) => {
      expect(validateDutchBSN(value)).toBe(true);
    },
  );

  it("accepts valid leading-zero BSNs as official Dutch guidance allows", () => {
    expect(validateDutchBSN("047125305")).toBe(true);
    expect(validateDutchBSN("004827168")).toBe(true);
    expect(validateDutchBSN("012345672")).toBe(true);
  });

  it.each([
    ["000 prefix with a valid 11-proof", "000123456"],
    ["all zeros", "000000000"],
    ["wrong check digit", "142857003"],
    ["single body digit change", "142857012"],
    ["adjacent transposition", "124857002"],
    ["body with remainder 10 has no valid check digit", "990000009"],
    ["eight digits", "14285700"],
    ["ten digits", "1428570021"],
    ["twelve digits", "142857002111"],
    ["letter instead of a digit", "14285700A"],
    ["space separators", "142 857 002"],
    ["hyphen separators", "142-857-002"],
    ["dot separators", "142.857.002"],
    ["line break inside digits", "142857\n002"],
    ["Unicode line separator", "142857\u2028002"],
    ["empty value", ""],
  ])("rejects %s", (_reason, value) => {
    expect(validateDutchBSN(value)).toBe(false);
  });
});

describe("DUTCH_BSN detection", () => {
  describe("valid examples and contexts", () => {
    it.each([
      ["BSN label", `BSN: ${VALID.doubleDigit}`, VALID.doubleDigit],
      [
        "burgerservicenummer label",
        `burgerservicenummer ${VALID.leadingZero}`,
        VALID.leadingZero,
      ],
      [
        "Dutch citizen service number label",
        `Dutch citizen service number: ${VALID.twoLeadingZeros}`,
        VALID.twoLeadingZeros,
      ],
      [
        "Netherlands context",
        `Netherlands BSN ${VALID.another}`,
        VALID.another,
      ],
      ["Nederland context", `Nederland ${VALID.highDigits}`, VALID.highDigits],
      [
        "Belastingdienst context",
        `Belastingdienst ${VALID.zeroInside}`,
        VALID.zeroInside,
      ],
      ["RvIG context", `RvIG ${VALID.piDigits}`, VALID.piDigits],
      ["SVB context", `SVB ${VALID.product}`, VALID.product],
      [
        "BSN with sequential leading zero",
        `BSN: ${VALID.sequential}`,
        VALID.sequential,
      ],
      [
        "BSN with repeated product digits",
        `BSN: ${VALID.golden}`,
        VALID.golden,
      ],
    ])("detects a synthetic BSN in %s", async (_label, text, expected) => {
      expect(await detect(text)).toEqual([expected]);
    });

    it("detects multiple BSN values in one text", async () => {
      const text = `BSN: ${VALID.doubleDigit}; Dutch BSN: ${VALID.another}`;
      expect(await detect(text)).toEqual([VALID.doubleDigit, VALID.another]);
    });

    it("detects a BSN followed by punctuation and digits", async () => {
      expect(await detect(`BSN: ${VALID.doubleDigit}, issued 2026`)).toEqual([
        VALID.doubleDigit,
      ]);
    });

    it("detects BSN values across line breaks", async () => {
      const text = `BSN: ${VALID.doubleDigit}\nDutch BSN: ${VALID.another}\nNetherlands: ${VALID.leadingZero}`;
      expect(await detect(text)).toEqual([
        VALID.doubleDigit,
        VALID.another,
        VALID.leadingZero,
      ]);
    });

    it("redacts the detected value", async () => {
      const result = await shield.detect(`BSN: ${VALID.doubleDigit}`);
      expect(result.redacted).not.toContain(VALID.doubleDigit);
      expect(result.redacted).not.toContain("142857002");
    });

    it("is available in the government category", async () => {
      const government = new OpenRedaction({ categories: ["government"] });
      const result = await government.detect(`BSN: ${VALID.doubleDigit}`);
      expect(
        result.detections.some(
          (d) => d.type === "DUTCH_BSN" && d.value === VALID.doubleDigit,
        ),
      ).toBe(true);
    });
  });

  describe("invalid examples and false positives", () => {
    it("requires Dutch BSN context", async () => {
      expect(await detect(`Reference ${VALID.doubleDigit}`)).toEqual([]);
    });

    it("does not let a word ending in burger unlock the pattern", async () => {
      expect(await detect(`hamburger ${VALID.doubleDigit}`)).toEqual([]);
    });

    it("does not let a word containing BSN unlock the pattern", async () => {
      expect(await detect(`subsn ${VALID.doubleDigit}`)).toEqual([]);
    });

    it.each([
      ["wrong check digit", `BSN: 142857003`],
      ["single body digit change", `BSN: 142857012`],
      ["adjacent transposition", `BSN: 124857002`],
      ["body with remainder 10", `BSN: 990000009`],
      ["000 prefix", `BSN: 000123456`],
      ["all zeros", `BSN: 000000000`],
      ["eight digits", `BSN: 14285700`],
      ["ten digits", `BSN: 1428570021`],
      ["letter in the value", `BSN: 14285700A`],
      ["space separators", `BSN: 142 857 002`],
      ["hyphen separators", `BSN: 142-857-002`],
      ["dot separators", `BSN: 142.857.002`],
      ["line break inside the value", `BSN: 142857\n002`],
      ["Unicode line separator inside the value", `BSN: 142857\u2028002`],
      ["Unicode paragraph separator inside the value", `BSN: 142857\u2029002`],
    ])("rejects %s", async (_reason, text) => {
      expect(await detect(text)).toEqual([]);
    });
  });

  describe("boundaries", () => {
    it.each([
      ["prefix digit", `BSN: 9${VALID.doubleDigit}`],
      ["suffix digit", `BSN: ${VALID.doubleDigit}9`],
      ["prefix letter", `BSN: A${VALID.doubleDigit}`],
      ["suffix letter", `BSN: ${VALID.doubleDigit}A`],
      ["prefix underscore", `BSN: _${VALID.doubleDigit}`],
      ["suffix underscore", `BSN: ${VALID.doubleDigit}_1`],
      ["leading extra grouped digit", `BSN: 9 ${VALID.doubleDigit}`],
      ["trailing extra grouped digits", `BSN: ${VALID.doubleDigit} 123`],
      ["hyphen and digit continuation", `BSN: ${VALID.doubleDigit}-9`],
      ["space and digit continuation", `BSN: ${VALID.doubleDigit} 9`],
    ])("does not match with %s", async (_label, text) => {
      expect(await detect(text)).toEqual([]);
    });
  });

  describe("resources", () => {
    it("scales roughly linearly on many near-matching BSN candidates", async () => {
      // Each block matches the regex and validator then fails the 11-proof.
      // Verified with a bounded test command (256 MiB heap via NODE_OPTIONS,
      // 30 s timeout); this test reports relative scaling only.
      const build = (count: number) => "BSN: 142857003 ".repeat(count);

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
