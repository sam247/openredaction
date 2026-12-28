/**
 * Tests for German tax identification number (IdNr) detection.
 * All values are synthetic strings constructed from the ELSTER check-digit
 * algorithm for these tests. They are not real IdNr values and do not copy the
 * ELSTER/ITZ example IDs.
 */

import { describe, expect, it } from "vitest";
import { OpenRedaction } from "../src/detector";
import { validateGermanTaxId } from "../src/validators";

// Synthetic values with valid check digits. The first ten digits satisfy the
// ELSTER rules; the eleventh digit is calculated with the ELSTER algorithm.
const VALID = {
  doubleDigit: "11234567890", // repeated 1; check digit 0 from 10 -> 0
  doubleAtEnds: "12345678911",
  repeatedZero: "12034567808", // repeated 0 in the body; check digit not counted
  tripleSpread: "12131456787", // 1 three times, none consecutive
  tripleAdjacentPair: "12114567890", // two of the three 1s are adjacent
  tripleHighDigit: "92345678991", // starts with 9; last two 9s are adjacent
};

const shield = new OpenRedaction({ patterns: ["GERMAN_TAX_ID"] });

async function detect(text: string) {
  const result = await shield.detect(text);
  return result.detections
    .filter((d) => d.type === "GERMAN_TAX_ID")
    .map((d) => d.value);
}

describe("validateGermanTaxId", () => {
  it.each(Object.values(VALID))(
    "accepts synthetic IdNr with valid check digit %s",
    (value) => {
      expect(validateGermanTaxId(value)).toBe(true);
    },
  );

  it("accepts the official 2-3-3-3 grouping with inline spaces", () => {
    expect(validateGermanTaxId("11 234 567 890")).toBe(true);
    expect(validateGermanTaxId("11\u00A0234\u00A0567\u00A0890")).toBe(true);
    expect(validateGermanTaxId("11\t234\t567\t890")).toBe(true);
    expect(validateGermanTaxId("11  234  567  890")).toBe(true);
  });

  it.each([
    ["leading zero with a valid check digit", "01234567804"],
    ["wrong check digit", "11234567891"],
    ["wrong check digit for the triple case", "12131456788"],
    ["adjacent transposition", "12134567890"],
    ["single digit change in the body", "21234567890"],
    ["ten digits", "1123456789"],
    ["twelve digits", "112345678901"],
    ["letter instead of a digit", "1123456789A"],
    ["hyphen separators", "11-234-567-890"],
    ["dot separators", "11.234.567.890"],
    ["digits separated outside the official groups", "1 1 2 3 4 5 6 7 8 9 0"],
    ["wrong group split", "1123 45 678 90"],
    ["Unicode line separator in the groups", "11\u2028234 567 890"],
    ["empty value", ""],
    ["all ten body digits distinct", "12345678903"],
    ["two digits repeated", "11223345675"],
    ["one digit appears four times", "11123456719"],
    ["three equal consecutive digits", "11123456786"],
  ])("rejects %s", (_reason, value) => {
    expect(validateGermanTaxId(value)).toBe(false);
  });

  it("returns only a boolean for a failed check", () => {
    expect(validateGermanTaxId("11234567891")).toBe(false);
  });
});

describe("GERMAN_TAX_ID detection", () => {
  describe("valid examples and contexts", () => {
    it.each([
      ["Steuer-ID label", `Steuer-ID: ${VALID.doubleDigit}`, VALID.doubleDigit],
      [
        "Steueridentifikationsnummer label",
        `Steueridentifikationsnummer ${VALID.doubleAtEnds}`,
        VALID.doubleAtEnds,
      ],
      ["IdNr label", `IdNr: ${VALID.tripleSpread}`, VALID.tripleSpread],
      [
        "Identifikationsnummer label",
        `Identifikationsnummer: ${VALID.tripleAdjacentPair}`,
        VALID.tripleAdjacentPair,
      ],
      [
        "Finanzamt context",
        `Finanzamt München, ${VALID.tripleHighDigit}`,
        VALID.tripleHighDigit,
      ],
      ["ELSTER context", `ELSTER ${VALID.repeatedZero}`, VALID.repeatedZero],
      ["BZSt context", `BZSt IdNr ${VALID.doubleDigit}`, VALID.doubleDigit],
      [
        "Lohnsteuer context",
        `Lohnsteuer ${VALID.doubleAtEnds}`,
        VALID.doubleAtEnds,
      ],
      [
        "German tax ID label",
        `German tax ID: ${VALID.tripleSpread}`,
        VALID.tripleSpread,
      ],
      [
        "Deutschland context",
        `Deutschland Steuer ${VALID.tripleAdjacentPair}`,
        VALID.tripleAdjacentPair,
      ],
      [
        "Tax ID label",
        `Tax ID ${VALID.tripleHighDigit}`,
        VALID.tripleHighDigit,
      ],
      ["grouped 2-3-3-3 form", "Steuer-ID: 11 234 567 890", "11 234 567 890"],
      [
        "grouped non-breaking spaces",
        "Steuer-ID: 11\u00A0234\u00A0567\u00A0890",
        "11\u00A0234\u00A0567\u00A0890",
      ],
      [
        "grouped with extra spaces",
        "Steuer-ID: 11  234  567  890",
        "11  234  567  890",
      ],
    ])("detects a synthetic IdNr in %s", async (_label, text, expected) => {
      expect(await detect(text)).toEqual([expected]);
    });

    it("detects multiple IdNr values in one text", async () => {
      const text = `Steuer-ID: ${VALID.doubleDigit}; ELSTER: ${VALID.doubleAtEnds}`;
      expect(await detect(text)).toEqual([
        VALID.doubleDigit,
        VALID.doubleAtEnds,
      ]);
    });

    it("detects an IdNr followed by punctuation and digits", async () => {
      expect(
        await detect(`Steuer-ID: ${VALID.doubleDigit}, issued 2026`),
      ).toEqual([VALID.doubleDigit]);
    });

    it("detects IdNr values across line breaks", async () => {
      const text = `Steuer-ID: ${VALID.doubleDigit}\nELSTER: ${VALID.doubleAtEnds}\nIdNr: ${VALID.tripleSpread}`;
      expect(await detect(text)).toEqual([
        VALID.doubleDigit,
        VALID.doubleAtEnds,
        VALID.tripleSpread,
      ]);
    });

    it("redacts the detected value", async () => {
      const result = await shield.detect(`Steuer-ID: ${VALID.doubleDigit}`);
      expect(result.redacted).not.toContain(VALID.doubleDigit);
      expect(result.redacted).not.toContain("4567890");
    });

    it("is available in the government category", async () => {
      const government = new OpenRedaction({ categories: ["government"] });
      const result = await government.detect(
        `German tax ID: ${VALID.doubleDigit}`,
      );
      expect(
        result.detections.some(
          (d) => d.type === "GERMAN_TAX_ID" && d.value === VALID.doubleDigit,
        ),
      ).toBe(true);
    });
  });

  describe("invalid examples and false positives", () => {
    it("requires German or tax context", async () => {
      expect(await detect(`Reference ${VALID.doubleDigit}`)).toEqual([]);
    });

    it("does not let Steuernummer alone unlock the pattern", async () => {
      expect(await detect(`Steuernummer: ${VALID.doubleDigit}`)).toEqual([]);
    });

    it.each([
      ["wrong check digit", `Steuer-ID: 11234567891`],
      ["leading zero", `Steuer-ID: 01234567804`],
      ["two repeated digits", `Steuer-ID: 11223345675`],
      ["three equal consecutive digits", `Steuer-ID: 11123456786`],
      ["all digits distinct", `Steuer-ID: 12345678903`],
      ["letter in the value", `Steuer-ID: 1123456789A`],
      ["hyphenated groups", `Steuer-ID: 11-234-567-890`],
      ["dotted groups", `Steuer-ID: 11.234.567.890`],
      ["wrong grouping 3-2-3-3", `Steuer-ID: 112 34 567 890`],
      ["line break inside the groups", `Steuer-ID: 11 234 567\n890`],
      [
        "Unicode line separator inside the groups",
        `Steuer-ID: 11\u2028234 567 890`,
      ],
      [
        "Unicode paragraph separator inside the groups",
        `Steuer-ID: 11 234\u2029567 890`,
      ],
    ])("rejects %s", async (_reason, text) => {
      expect(await detect(text)).toEqual([]);
    });
  });

  describe("boundaries", () => {
    it.each([
      ["prefix digit", `Steuer-ID: 9${VALID.doubleDigit}`],
      ["suffix digit", `Steuer-ID: ${VALID.doubleDigit}9`],
      ["prefix letter", `Steuer-ID: A${VALID.doubleDigit}`],
      ["suffix letter", `Steuer-ID: ${VALID.doubleDigit}A`],
      ["prefix underscore", `Steuer-ID: _${VALID.doubleDigit}`],
      ["suffix underscore", `Steuer-ID: ${VALID.doubleDigit}_X`],
      ["leading extra grouped digit", "Steuer-ID: 9 11 234 567 890"],
      ["trailing extra grouped digits", "Steuer-ID: 11 234 567 890 123"],
    ])("does not match with %s", async (_label, text) => {
      expect(await detect(text)).toEqual([]);
    });
  });

  describe("resources", () => {
    it("scales roughly linearly on many near-matching IdNr candidates", async () => {
      // Each block matches the regex and passes the digit rules but fails the
      // ELSTER check digit, so regex, validator and rules run for every
      // candidate. Verified with a bounded test command (256 MiB heap via
      // NODE_OPTIONS, 30 s timeout); this test reports relative scaling only.
      const build = (count: number) => "Steuer-ID: 11234567891 ".repeat(count);

      const measure = async (count: number) => {
        const start = performance.now();
        const result = await shield.detect(build(count));
        const elapsed = performance.now() - start;

        expect(result.detections).toEqual([]);
        return elapsed;
      };

      await measure(100);
      const small = await measure(4_000);
      const large = await measure(16_000);

      expect(large / Math.max(small, 0.5)).toBeLessThan(10);
    });
  });
});
