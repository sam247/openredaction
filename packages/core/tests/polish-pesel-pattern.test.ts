/**
 * Tests for Polish PESEL detection and validation.
 * All values are synthetic numbers constructed for these tests. They do not
 * belong to real people and do not copy official documentation examples.
 */

import { describe, expect, it } from "vitest";
import { OpenRedaction } from "../src/detector";
import { validatePolishPESEL } from "../src/validators";

// Synthetic values with valid checksums and valid encoded birth dates.
const VALID = {
  end1800: "00923103518", // 1800-12-31, month offset +80
  leap1800s: "96822904264", // 1896-02-29, month offset +80
  start1900: "00010102024", // 1900-01-01, month offset 0
  twentieth: "54071203815", // 1954-07-12, month offset 0
  end1999: "99123108179", // 1999-12-31, month offset 0
  start2000: "00210104046", // 2000-01-01, month offset +20
  leap2000: "04222902467", // 2004-02-29, month offset +20
  twentyFirst: "00422801023", // 2100-02-28, month offset +40
  twentySecond: "00723105798", // 2200-12-31, month offset +60
};

const shield = new OpenRedaction({ patterns: ["POLISH_PESEL"] });

async function detect(text: string) {
  const result = await shield.detect(text);
  return result.detections
    .filter((d) => d.type === "POLISH_PESEL")
    .map((d) => d.value);
}

describe("validatePolishPESEL", () => {
  it.each(Object.values(VALID))(
    "accepts synthetic PESEL %s with a valid date and checksum",
    (value) => {
      expect(validatePolishPESEL(value)).toBe(true);
    },
  );

  it("accepts synthetic dates for every official century month offset", () => {
    expect(validatePolishPESEL("96822904264")).toBe(true); // 1896 +80
    expect(validatePolishPESEL("54071203815")).toBe(true); // 1954 +0
    expect(validatePolishPESEL("04222902467")).toBe(true); // 2004 +20
    expect(validatePolishPESEL("00422801023")).toBe(true); // 2100 +40
    expect(validatePolishPESEL("00723105798")).toBe(true); // 2200 +60
  });

  it.each([
    ["wrong check digit", "54071203816"],
    ["wrong check digit for a leap-day value", "04222902468"],
    ["tenth digit changes the checksum", "54071203825"],
    ["month code 00", "54001201113"],
    ["month code 13", "54131201119"],
    ["month code 20", "54201201119"],
    ["month code 33", "54331201115"],
    ["month code 40", "54401201115"],
    ["month code 53", "54531201111"],
    ["month code 60", "54601201111"],
    ["month code 73", "54731201117"],
    ["month code 80", "54801201117"],
    ["month code 93", "54931201113"],
    ["month code 99", "54991201119"],
    ["day 00", "54070001117"],
    ["day 32", "54073201118"],
    ["31 April", "04243101119"],
    ["30 February", "04223001110"],
    ["29 February 1900 (not a leap year)", "00022901110"],
    ["29 February 2100 (not a leap year)", "00422901112"],
    ["29 February 2200 (not a leap year)", "00622901118"],
    ["ten digits", "5407120381"],
    ["twelve digits", "540712038150"],
    ["letter in the serial", "5407120381A"],
    ["letters in the date", "5407120381A"],
    ["space separators", "540 712 038 15"],
    ["hyphen separators", "540-712-038-15"],
    ["dot separators", "540.712.038.15"],
    ["line break inside digits", "540712\n03815"],
    ["Unicode line separator", "540712\u202803815"],
    ["empty value", ""],
  ])("rejects %s", (_reason, value) => {
    expect(validatePolishPESEL(value)).toBe(false);
  });
});

describe("POLISH_PESEL detection", () => {
  describe("valid examples and contexts", () => {
    it.each([
      ["PESEL label", `PESEL: ${VALID.twentieth}`, VALID.twentieth],
      ["numer PESEL label", `numer PESEL ${VALID.leap2000}`, VALID.leap2000],
      [
        "Polish PESEL label",
        `Polish PESEL: ${VALID.leap1800s}`,
        VALID.leap1800s,
      ],
      ["Poland context", `Poland ${VALID.start1900}`, VALID.start1900],
      ["Polska context", `Polska ${VALID.end1999}`, VALID.end1999],
      [
        "official full registry name",
        `Powszechny Elektroniczny System Ewidencji Ludności ${VALID.end1800}`,
        VALID.end1800,
      ],
      ["lowercase label", `pesel: ${VALID.twentyFirst}`, VALID.twentyFirst],
      [
        "twenty-second century value",
        `PESEL: ${VALID.twentySecond}`,
        VALID.twentySecond,
      ],
      ["start 2000 value", `PESEL: ${VALID.start2000}`, VALID.start2000],
    ])("detects a synthetic PESEL in %s", async (_label, text, expected) => {
      expect(await detect(text)).toEqual([expected]);
    });

    it("detects multiple PESEL values in one text", async () => {
      const text = `PESEL: ${VALID.twentieth}; Polish PESEL: ${VALID.leap2000}`;
      expect(await detect(text)).toEqual([VALID.twentieth, VALID.leap2000]);
    });

    it("detects a PESEL followed by punctuation and digits", async () => {
      expect(await detect(`PESEL: ${VALID.twentieth}, issued 2026`)).toEqual([
        VALID.twentieth,
      ]);
    });

    it("detects PESEL values across line breaks", async () => {
      const text = `PESEL: ${VALID.twentieth}\nPolish PESEL: ${VALID.leap2000}\nPoland: ${VALID.leap1800s}`;
      expect(await detect(text)).toEqual([
        VALID.twentieth,
        VALID.leap2000,
        VALID.leap1800s,
      ]);
    });

    it("redacts the detected value", async () => {
      const result = await shield.detect(`PESEL: ${VALID.twentieth}`);
      expect(result.redacted).not.toContain(VALID.twentieth);
      expect(result.redacted).not.toContain("54071203815");
    });

    it("is available in the government category", async () => {
      const government = new OpenRedaction({ categories: ["government"] });
      const result = await government.detect(`PESEL: ${VALID.twentieth}`);
      expect(
        result.detections.some(
          (d) => d.type === "POLISH_PESEL" && d.value === VALID.twentieth,
        ),
      ).toBe(true);
    });
  });

  describe("invalid examples and false positives", () => {
    it("requires Polish or PESEL context", async () => {
      expect(await detect(`Reference ${VALID.twentieth}`)).toEqual([]);
    });

    it("does not let a word containing pesel unlock the pattern", async () => {
      expect(await detect(`peselka ${VALID.twentieth}`)).toEqual([]);
    });

    it.each([
      ["wrong check digit", `PESEL: 54071203816`],
      ["wrong check digit for a leap-day value", `PESEL: 04222902468`],
      ["tenth digit changes the checksum", `PESEL: 54071203825`],
      ["month code 13", `PESEL: 54131201119`],
      ["month code 40", `PESEL: 54401201115`],
      ["month code 99", `PESEL: 54991201119`],
      ["day 00", `PESEL: 54070001117`],
      ["day 32", `PESEL: 54073201118`],
      ["31 April", `PESEL: 04243101119`],
      ["30 February", `PESEL: 04223001110`],
      ["29 February 1900", `PESEL: 00022901110`],
      ["29 February 2100", `PESEL: 00422901112`],
      ["29 February 2200", `PESEL: 00622901118`],
      ["ten digits", `PESEL: 5407120381`],
      ["twelve digits", `PESEL: 540712038150`],
      ["letter in the value", `PESEL: 5407120381A`],
      ["space separators", `PESEL: 540 712 038 15`],
      ["hyphen separators", `PESEL: 540-712-038-15`],
      ["dot separators", `PESEL: 540.712.038.15`],
      ["line break inside the value", `PESEL: 540712\n03815`],
      ["Unicode line separator inside the value", `PESEL: 540712\u202803815`],
      [
        "Unicode paragraph separator inside the value",
        `PESEL: 540712\u202903815`,
      ],
    ])("rejects %s", async (_reason, text) => {
      expect(await detect(text)).toEqual([]);
    });
  });

  describe("boundaries", () => {
    it.each([
      ["prefix digit", `PESEL: 9${VALID.twentieth}`],
      ["suffix digit", `PESEL: ${VALID.twentieth}9`],
      ["prefix letter", `PESEL: A${VALID.twentieth}`],
      ["suffix letter", `PESEL: ${VALID.twentieth}A`],
      ["prefix underscore", `PESEL: _${VALID.twentieth}`],
      ["suffix underscore", `PESEL: ${VALID.twentieth}_1`],
      ["leading extra grouped digit", `PESEL: 9 ${VALID.twentieth}`],
      ["trailing extra grouped digits", `PESEL: ${VALID.twentieth} 123`],
      ["hyphen and digit continuation", `PESEL: ${VALID.twentieth}-9`],
      ["space and digit continuation", `PESEL: ${VALID.twentieth} 9`],
    ])("does not match with %s", async (_label, text) => {
      expect(await detect(text)).toEqual([]);
    });
  });

  describe("resources", () => {
    it("scales roughly linearly on many near-matching PESEL candidates", async () => {
      // Each block matches the regex and validator then fails the checksum.
      // Verified with a bounded test command (256 MiB heap via NODE_OPTIONS,
      // 30 s timeout); this test reports relative scaling only.
      const build = (count: number) => "PESEL: 54071203816 ".repeat(count);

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
