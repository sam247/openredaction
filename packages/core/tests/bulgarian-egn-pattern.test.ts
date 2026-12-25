/**
 * Tests for Bulgarian Personal Number (ЕГН / EGN) detection and validation.
 * All values are synthetic numbers constructed for these tests. They do not
 * belong to real people and do not copy official documentation examples.
 */

import { describe, expect, it } from "vitest";
import { OpenRedaction } from "../src/detector";
import { validateBulgarianEGN } from "../src/validators";

// Synthetic values that satisfy Ordinance RD-02-20-9 article 104.
const VALID = {
  first1900s: "0001010019",
  last1900s: "9912310017",
  first1800s: "0021010013",
  last1800s: "9932310011",
  first2000s: "0041010018",
  last2000s: "9952310016",
  leapDay2000: "0042290016",
  leapDay2004: "0442290010",
  leapDay1896: "9622290010",
  leapDay1904: "0402290011",
  remainderTen: "1201010050",
  remainderZero: "1201010070",
  serialOdd: "8506150016",
  serialEven: "8506150021",
  another: "8806151230",
  another2000s: "1243017896",
};

const MONTHS_1900S = [
  "8501150013",
  "8502150018",
  "8503150012",
  "8504150017",
  "8505150011",
  "8506150016",
  "8507150010",
  "8508150015",
  "8509150010",
  "8510150016",
  "8511150010",
  "8512150015",
];

const MONTHS_1800S = [
  "8021150010",
  "8022150014",
  "8023150019",
  "8024150013",
  "8025150018",
  "8026150012",
  "8027150017",
  "8028150011",
  "8029150016",
  "8030150012",
  "8031150017",
  "8032150011",
];

const MONTHS_2000S = [
  "0541150018",
  "0542150012",
  "0543150017",
  "0544150011",
  "0545150016",
  "0546150010",
  "0547150015",
  "0548150010",
  "0549150014",
  "0550150010",
  "0551150015",
  "0552150010",
];

const INVALID_CHECK_DIGIT = "0001010010";

const shield = new OpenRedaction({ patterns: ["BULGARIAN_PERSONAL_NUMBER"] });

async function detect(text: string) {
  const result = await shield.detect(text);
  return result.detections
    .filter((d) => d.type === "BULGARIAN_PERSONAL_NUMBER")
    .map((d) => d.value);
}

describe("validateBulgarianEGN", () => {
  it.each(Object.values(VALID))("accepts synthetic valid EGN %s", (value) => {
    expect(validateBulgarianEGN(value)).toBe(true);
  });

  it.each(MONTHS_1900S)("accepts 1900s month code in %s", (value) => {
    expect(validateBulgarianEGN(value)).toBe(true);
  });

  it.each(MONTHS_1800S)("accepts 1800s month code in %s", (value) => {
    expect(validateBulgarianEGN(value)).toBe(true);
  });

  it.each(MONTHS_2000S)("accepts 2000s month code in %s", (value) => {
    expect(validateBulgarianEGN(value)).toBe(true);
  });

  it("handles check digit zero for remainder 0 and remainder 10", () => {
    expect(validateBulgarianEGN(VALID.remainderZero)).toBe(true);
    expect(validateBulgarianEGN(VALID.remainderTen)).toBe(true);
    expect(validateBulgarianEGN("1201010071")).toBe(false);
    expect(validateBulgarianEGN("1201010051")).toBe(false);
  });

  it("accepts both sex parities because no separate sex value exists", () => {
    expect(validateBulgarianEGN(VALID.serialOdd)).toBe(true);
    expect(validateBulgarianEGN(VALID.serialEven)).toBe(true);
  });

  it.each([
    ["wrong check digit", INVALID_CHECK_DIGIT],
    ["single serial digit change", "8501150023"],
    ["adjacent transposition", "5806150016"],
    ["31 April with valid check", "8504310012"],
    ["30 February with valid check", "8502300015"],
    ["29 February in 1900 with valid check", "0002290017"],
    ["29 February in 1800 with valid check", "0022290011"],
    ["month 00 with valid check", "8500010017"],
    ["day 00 with valid month and check", "8501000013"],
    ["day 32 with valid check", "8500320012"],
    ["month 13 with valid check", "8500130012"],
    ["month 13 on day 01 with valid check", "8513010018"],
    ["month 20 with valid check", "8520000013"],
    ["month 33 with valid check", "8533010012"],
    ["month 40 with valid check", "8540000018"],
    ["month 53 with valid check", "8553010017"],
    ["nine digits", "000101001"],
    ["eleven digits", "00010100190"],
    ["letter in the value", "00010100A9"],
    ["space separator", "000 101 0019"],
    ["hyphen separator", "000-101-0019"],
    ["dot separator", "000.101.0019"],
    ["line break inside digits", "000101\n0019"],
    ["Unicode line separator inside digits", "000101\u20280019"],
    ["Unicode paragraph separator inside digits", "000101\u20290019"],
    ["empty value", ""],
  ])("rejects %s", (_reason, value) => {
    expect(validateBulgarianEGN(value)).toBe(false);
  });
});

describe("BULGARIAN_PERSONAL_NUMBER detection", () => {
  describe("valid examples and contexts", () => {
    it.each([
      ["EGN label", `EGN: ${VALID.serialOdd}`, VALID.serialOdd],
      ["Cyrillic егн label", `егн: ${VALID.serialOdd}`, VALID.serialOdd],
      [
        "Bulgarian EGN context",
        `Bulgarian EGN ${VALID.another}`,
        VALID.another,
      ],
      ["Bulgaria context", `Bulgaria ${VALID.first1900s}`, VALID.first1900s],
      ["България context", `България ${VALID.first2000s}`, VALID.first2000s],
      [
        "full registry name context",
        `Единен граждански номер ${VALID.leapDay2004}`,
        VALID.leapDay2004,
      ],
      ["ГРАО context", `ГРАО ${VALID.remainderTen}`, VALID.remainderTen],
      [
        "Bulgarian personal number context",
        `Bulgarian personal number ${VALID.another2000s}`,
        VALID.another2000s,
      ],
      ["lowercase egn label", `egn: ${VALID.last1900s}`, VALID.last1900s],
    ])("detects a synthetic EGN in %s", async (_label, text, expected) => {
      expect(await detect(text)).toEqual([expected]);
    });

    it("detects multiple EGN values in one text", async () => {
      const text = `EGN: ${VALID.serialOdd}; егн: ${VALID.another}`;
      expect(await detect(text)).toEqual([VALID.serialOdd, VALID.another]);
    });

    it("detects an EGN followed by punctuation and digits", async () => {
      expect(await detect(`EGN: ${VALID.serialOdd}, issued 2026`)).toEqual([
        VALID.serialOdd,
      ]);
    });

    it("detects EGN values across line breaks", async () => {
      const text = `EGN: ${VALID.serialOdd}\nBulgaria: ${VALID.another}\nегн: ${VALID.first2000s}`;
      expect(await detect(text)).toEqual([
        VALID.serialOdd,
        VALID.another,
        VALID.first2000s,
      ]);
    });

    it("redacts the detected value", async () => {
      const result = await shield.detect(`EGN: ${VALID.serialOdd}`);
      expect(result.redacted).not.toContain(VALID.serialOdd);
    });

    it("is available in the government category", async () => {
      const government = new OpenRedaction({ categories: ["government"] });
      const result = await government.detect(`EGN: ${VALID.serialOdd}`);
      expect(
        result.detections.some(
          (d) =>
            d.type === "BULGARIAN_PERSONAL_NUMBER" &&
            d.value === VALID.serialOdd,
        ),
      ).toBe(true);
    });
  });

  describe("invalid examples and false positives", () => {
    it.each([
      ["no context", `Reference ${VALID.serialOdd}`],
      [
        "generic personal number context",
        `Employee personal number: ${VALID.serialOdd}`,
      ],
      ["EGN substring inside a word", `pregnancy ${VALID.serialOdd}`],
      ["wrong check digit", `EGN: ${INVALID_CHECK_DIGIT}`],
      ["31 April with valid check", "EGN: 8504310012"],
      ["30 February with valid check", "EGN: 8502300015"],
      ["29 February in 1900 with valid check", "EGN: 0002290017"],
      ["month 13 with valid check", "EGN: 8513010018"],
      ["month 33 with valid check", "EGN: 8533010012"],
      ["nine digits", "EGN: 000101001"],
      ["eleven digits", "EGN: 00010100190"],
      ["letter in the value", "EGN: 00010100A9"],
      ["space separator", "EGN: 000 101 0019"],
      ["hyphen separator", "EGN: 000-101-0019"],
      ["dot separator", "EGN: 000.101.0019"],
      ["line break inside the value", "EGN: 000101\n0019"],
      ["Unicode line separator inside the value", "EGN: 000101\u20280019"],
      ["Unicode paragraph separator inside the value", "EGN: 000101\u20290019"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detect(text)).toEqual([]);
    });
  });

  describe("boundaries", () => {
    it.each([
      ["prefix digit", `EGN: 9${VALID.serialOdd}`],
      ["suffix digit", `EGN: ${VALID.serialOdd}9`],
      ["prefix letter", `EGN: A${VALID.serialOdd}`],
      ["suffix letter", `EGN: ${VALID.serialOdd}A`],
      ["prefix underscore", `EGN: _${VALID.serialOdd}`],
      ["suffix underscore", `EGN: ${VALID.serialOdd}_1`],
      ["leading extra grouped digit", `EGN: 9 ${VALID.serialOdd}`],
      ["trailing extra grouped digits", `EGN: ${VALID.serialOdd} 123`],
      ["hyphen and digit continuation", `EGN: ${VALID.serialOdd}-9`],
      ["space and digit continuation", `EGN: ${VALID.serialOdd} 9`],
    ])("does not match with %s", async (_label, text) => {
      expect(await detect(text)).toEqual([]);
    });
  });

  describe("resources", () => {
    it("scales roughly linearly on many near-matching EGN candidates", async () => {
      // Each block matches the regex and validator then fails the check digit.
      // Verified with a bounded test command (256 MiB heap via NODE_OPTIONS,
      // 30 s timeout); this test reports relative scaling only.
      const build = (count: number) =>
        `EGN: ${INVALID_CHECK_DIGIT} `.repeat(count);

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
