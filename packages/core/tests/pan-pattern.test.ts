/**
 * Tests for Indian Permanent Account Number (PAN) detection.
 * All values are synthetic strings constructed for these tests. They are not
 * real PANs and do not prove that the Income Tax Department issued them.
 */

import { describe, expect, it } from "vitest";
import { OpenRedaction } from "../src/detector";
import { validatePAN } from "../src/validators";

// Synthetic values with each official fourth-character holder status.
const VALID = {
  individual: "SYNPZ0001A", // P - individual
  company: "SYNCA0002B", // C - company
  huf: "SYNHA0003C", // H - Hindu Undivided Family
  firm: "SYNFA0004D", // F - firm / LLP
  aop: "SYNAA0005E", // A - association of persons
  trust: "SYNTA0006F", // T - trust
  boi: "SYNBA0007G", // B - body of individuals
  localAuthority: "SYNLA0008H", // L - local authority
  artificialPerson: "SYNJA0009I", // J - artificial juridical person
  government: "SYNGA0010J", // G - government agency
};

const shield = new OpenRedaction({ patterns: ["INDIAN_PAN"] });

async function detect(text: string) {
  const result = await shield.detect(text);
  return result.detections
    .filter((d) => d.type === "INDIAN_PAN")
    .map((d) => d.value);
}

describe("validatePAN", () => {
  it.each(Object.values(VALID))(
    "accepts synthetic PAN with valid structure %s",
    (value) => {
      expect(validatePAN(value)).toBe(true);
    },
  );

  it("accepts a lowercase spelling", () => {
    expect(validatePAN("synpz0001a")).toBe(true);
  });

  it("accepts the boundary serial numbers 0001 and 9999", () => {
    expect(validatePAN("SYNPA0001A")).toBe(true);
    expect(validatePAN("SYNPA9999A")).toBe(true);
  });

  it("rejects every status letter not in the official list", () => {
    const validStatuses = new Set("ABCFGHJLPT");

    for (const letter of "ABCDEFGHIJKLMNOPQRSTUVWXYZ") {
      const value = `SYN${letter}A0001A`;
      expect(validatePAN(value), `status ${letter}`).toBe(
        validStatuses.has(letter),
      );
    }
  });

  it.each([
    ["serial 0000", "SYNPA0000A"],
    ["9 characters", "SYNPA0001"],
    ["11 characters", "SYNPA00001A"],
    ["digit in the letter series", "SY1PA0001A"],
    ["digit in the name initial", "SYNP10001A"],
    ["letter in the serial", "SYNPA00A1A"],
    ["digit as the check character", "SYNPA00011"],
    ["hyphen separator", "SYNPA-001A"],
    ["space separator", "SYNPA 0001A"],
    ["empty value", ""],
  ])("rejects %s", (_reason, value) => {
    expect(validatePAN(value)).toBe(false);
  });
});

describe("INDIAN_PAN detection", () => {
  describe("valid examples and contexts", () => {
    it.each([
      ["PAN label", `PAN: ${VALID.individual}`, VALID.individual],
      [
        "Permanent Account Number label",
        `Permanent Account Number ${VALID.company}`,
        VALID.company,
      ],
      ["Income Tax label", `Income Tax PAN is ${VALID.huf}`, VALID.huf],
      ["Indian PAN label", `Indian PAN ${VALID.firm}`, VALID.firm],
      ["Tax ID label", `Tax ID: ${VALID.aop}`, VALID.aop],
      ["taxpayer label", `taxpayer ${VALID.trust}`, VALID.trust],
      ["Assessee label", `Assessee: ${VALID.boi}`, VALID.boi],
      [
        "hyphen before value",
        `PAN-${VALID.localAuthority}`,
        VALID.localAuthority,
      ],
      [
        "parentheses",
        `PAN (${VALID.artificialPerson})`,
        VALID.artificialPerson,
      ],
      ["lowercase text", "pan: synpz0001a", "synpz0001a"],
    ])("detects a synthetic PAN in %s", async (_label, text, expected) => {
      expect(await detect(text)).toEqual([expected]);
    });

    it("detects multiple PANs in one text", async () => {
      const text = `PAN: ${VALID.individual}; Income Tax PAN: ${VALID.company}`;
      expect(await detect(text)).toEqual([VALID.individual, VALID.company]);
    });

    it("detects a PAN followed by punctuation and digits", async () => {
      expect(await detect(`PAN: ${VALID.individual}, issued 2026`)).toEqual([
        VALID.individual,
      ]);
    });

    it("detects PANs across line breaks", async () => {
      const text = `PAN: ${VALID.individual}\nIncome Tax: ${VALID.company}\nIndian PAN ${VALID.huf}`;
      expect(await detect(text)).toEqual([
        VALID.individual,
        VALID.company,
        VALID.huf,
      ]);
    });

    it("redacts the detected value", async () => {
      const result = await shield.detect(`PAN: ${VALID.individual}`);
      expect(result.redacted).not.toContain(VALID.individual);
      expect(result.redacted).not.toContain("0001");
    });

    it("is available in the government category", async () => {
      const government = new OpenRedaction({ categories: ["government"] });
      const result = await government.detect(`Indian PAN: ${VALID.individual}`);
      expect(
        result.detections.some(
          (d) => d.type === "INDIAN_PAN" && d.value === VALID.individual,
        ),
      ).toBe(true);
    });
  });

  describe("invalid examples and false positives", () => {
    it("requires PAN, tax or India context", async () => {
      expect(await detect(`Reference ${VALID.individual}`)).toEqual([]);
    });

    it.each([
      ["panel", `The panel reviewed ${VALID.individual}`],
      ["pandemic", `Pandemic report ${VALID.individual}`],
      ["guidance", `Guidance for code ${VALID.individual}`],
    ])("does not let %s unlock the pattern", async (_label, text) => {
      expect(await detect(text)).toEqual([]);
    });

    it.each([
      ["invalid status D", `PAN: SYNDA0001A`],
      ["invalid status X", `PAN: SYNXA0001A`],
      ["serial 0000", `PAN: SYNPA0000A`],
      ["10-digit value with digit check", `PAN: SYNPA00011`],
      ["letter in the serial", `PAN: SYNPA00A1A`],
      ["short value", `PAN: SYNPA0001`],
      ["long value", `PAN: SYNPA00001A`],
      ["reversed layout", `PAN: 1234SYNPA0`],
      ["hyphenated value", `PAN: SYNP-0001A`],
      ["spaced value", `PAN: SYNP 0001A`],
    ])("rejects %s", async (_reason, text) => {
      expect(await detect(text)).toEqual([]);
    });
  });

  describe("boundaries", () => {
    it.each([
      ["prefix letter", `PAN: X${VALID.individual}`],
      ["suffix letter", `PAN: ${VALID.individual}Y`],
      ["prefix digit", `PAN: 9${VALID.individual}`],
      ["suffix digit", `PAN: ${VALID.individual}9`],
      ["prefix underscore", `PAN: _${VALID.individual}`],
      ["suffix underscore", `PAN: ${VALID.individual}_X`],
      ["prefix letters", `PAN: ABC${VALID.individual}`],
      ["inside a GSTIN-like value", `PAN details: 27${VALID.individual}1Z5`],
    ])("does not match with %s", async (_label, text) => {
      expect(await detect(text)).toEqual([]);
    });
  });

  describe("resources", () => {
    it("scales roughly linearly on many near-matching PAN candidates", async () => {
      // Every candidate matches the regex shape and passes validatePAN. Only
      // the first few are near the "PAN" context, so later candidates exercise
      // the regex, the validator and the context check without creating a
      // large detection list. Verified with a bounded test command
      // (256 MiB heap via NODE_OPTIONS, 30 s timeout); this test reports
      // relative scaling only.
      const build = (count: number) =>
        `PAN records. ${`${VALID.individual} `.repeat(count)}`;

      const measure = async (count: number) => {
        const start = performance.now();
        const result = await shield.detect(build(count));
        const elapsed = performance.now() - start;

        expect(result.detections.length).toBeLessThan(20);
        return elapsed;
      };

      await measure(100);
      const small = await measure(4_000);
      const large = await measure(16_000);

      // Four times the input: linear is about 4x, quadratic about 16x.
      expect(large / Math.max(small, 0.5)).toBeLessThan(10);
    });
  });
});
