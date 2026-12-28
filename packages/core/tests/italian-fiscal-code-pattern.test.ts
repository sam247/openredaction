/**
 * Tests for Italian Fiscal Code (codice fiscale) detection and validation.
 * All values are synthetic codes constructed for these tests. They do not
 * belong to real people and do not copy official documentation examples.
 */

import { describe, expect, it } from "vitest";
import { OpenRedaction } from "../src/detector";
import { validateItalianFiscalCode } from "../src/validators";

// Synthetic values that satisfy the D.M. 23 December 1976 articles 2-7 rules.
// D.M. article 6 says substitutions start from the rightmost digit. Whether
// non-progressive subsets are invalid is recorded as an open question; the
// single-position omocodia fixtures below assert that any subset is currently
// accepted when the table letters, decoded date and check letter pass.
const VALID = {
  ordinaryMale: "QXZWVU85T10Q123N",
  femaleBoundary: "QXZWVU80A41Q123X",
  maleDayFirst: "QXZWVU80A01Q123T",
  maleDayLast: "QXZWVU80A31Q123W",
  femaleDayLast: "QXZWVU80A71Q123A",
  leapDay2000: "QXZWVU00B29Q123X",
  leapDay2004: "QXZWVU04B29Q123B",
  leapDay2024: "QXZWVU24B29Q123F",
  leapDay2024Female: "QXZWVU24B69Q123J",
  omocodiaAll: "QXZWVUURTMLQMNPJ",
  omocodiaYearTens: "QXZWVUU5T10Q123K",
  omocodiaYearUnits: "QXZWVU8RT10Q123Z",
  omocodiaDayTens: "QXZWVU85TM0Q123Y",
  omocodiaDayUnits: "QXZWVU85T1LQ123Q",
  omocodiaPlaceFirst: "QXZWVU85T10QM23F",
  omocodiaPlaceSecond: "QXZWVU85T10Q1N3Y",
  omocodiaPlaceThird: "QXZWVU85T10Q12PJ",
  omocodiaProgressiveLeapDay2024: "QXZWVUNQBNVQMNPF",
};

const ALL_MONTHS = [
  ["January", "QXZWVU85A15Q123M"],
  ["February", "QXZWVU85B15Q123L"],
  ["March", "QXZWVU85C15Q123Q"],
  ["April", "QXZWVU85D15Q123S"],
  ["May", "QXZWVU85E15Q123U"],
  ["June", "QXZWVU85H15Q123C"],
  ["July", "QXZWVU85L15Q123P"],
  ["August", "QXZWVU85M15Q123D"],
  ["September", "QXZWVU85P15Q123O"],
  ["October", "QXZWVU85R15Q123T"],
  ["November", "QXZWVU85S15Q123X"],
  ["December", "QXZWVU85T15Q123Z"],
] as const;

const OMOCODIA_DIGIT_MAP = [
  ["0 -> L", "QXZWVULLT10Q123E"],
  ["1 -> M", "QXZWVULMT10Q123F"],
  ["2 -> N", "QXZWVULNT10Q123G"],
  ["3 -> P", "QXZWVULPT10Q123I"],
  ["4 -> Q", "QXZWVULQT10Q123J"],
  ["5 -> R", "QXZWVULRT10Q123K"],
  ["6 -> S", "QXZWVULST10Q123L"],
  ["7 -> T", "QXZWVULTT10Q123M"],
  ["8 -> U", "QXZWVULUT10Q123N"],
  ["9 -> V", "QXZWVULVT10Q123O"],
] as const;

const INVALID_CHECK_LETTER = "QXZWVU85T10Q123A";

const shield = new OpenRedaction({ patterns: ["ITALIAN_FISCAL_CODE"] });

async function detect(text: string) {
  const result = await shield.detect(text);
  return result.detections
    .filter((d) => d.type === "ITALIAN_FISCAL_CODE")
    .map((d) => d.value);
}

describe("validateItalianFiscalCode", () => {
  it.each(Object.values(VALID))("accepts synthetic valid code %s", (value) => {
    expect(validateItalianFiscalCode(value)).toBe(true);
  });

  it.each(ALL_MONTHS)("accepts month letter for %s", (_month, value) => {
    expect(validateItalianFiscalCode(value)).toBe(true);
  });

  it.each(OMOCODIA_DIGIT_MAP)(
    "accepts omocodia mapping %s",
    (_mapping, value) => {
      expect(validateItalianFiscalCode(value)).toBe(true);
    },
  );

  it.each([
    ["level 1 (position 15)", "QXZWVU85T10Q12PJ"],
    ["level 2 (positions 15-14)", "QXZWVU85T10Q1NPU"],
    ["level 3 (positions 15-13)", "QXZWVU85T10QMNPM"],
    ["level 4 (positions 15-11)", "QXZWVU85T1LQMNPP"],
    ["level 5 (positions 15-10)", "QXZWVU85TMLQMNPA"],
    ["level 6 (positions 15-8)", "QXZWVU8RTMLQMNPM"],
    ["level 7 (all seven positions)", "QXZWVUURTMLQMNPJ"],
  ])("accepts progressive omocodia %s", (_label, value) => {
    expect(validateItalianFiscalCode(value)).toBe(true);
  });

  it("currently accepts non-progressive omocodia pending the recorded open question", () => {
    // Recorded as an open question on 2026-12-25: should combinations that do
    // not progress from the rightmost digit be rejected under D.M. article 6?
    expect(validateItalianFiscalCode(VALID.omocodiaYearTens)).toBe(true);
  });

  it("accepts lowercase valid input", () => {
    expect(validateItalianFiscalCode(VALID.ordinaryMale.toLowerCase())).toBe(
      true,
    );
    expect(validateItalianFiscalCode(VALID.omocodiaAll.toLowerCase())).toBe(
      true,
    );
  });

  it.each([
    ["wrong check letter", "QXZWVU85T10Q123A"],
    [
      "check letter computed over decoded digits instead of omocodia letters",
      "QXZWVUU5T10Q123N",
    ],
    [
      "full omocodia code with the base code check letter",
      "QXZWVUURTMLQMNP" + "N",
    ],
    ["invalid month letter I with valid check", "QXZWVU85IQ15Q123Y"],
    ["invalid month letter F with valid check", "QXZWVU85F15Q123Y"],
    ["invalid month letter N with valid check", "QXZWVU85N15Q123F"],
    ["invalid month letter O with valid check", "QXZWVU85O15Q123W"],
    ["invalid month letter Q with valid check", "QXZWVU85Q15Q123R"],
    ["invalid month letter U with valid check", "QXZWVU85U15Q123B"],
    ["invalid month letter Z with valid check", "QXZWVU85Z15Q123I"],
    ["31 April with valid check", "QXZWVU85D31Q123H"],
    ["30 February with valid check", "QXZWVU85B30Q123B"],
    ["29 February in 2023 with valid check", "QXZWVU23B29Q123E"],
    [
      "omocodia-encoded 31 April with valid check over omocodia letters",
      "QXZWVU85DPMQMNPK",
    ],
    [
      "omocodia-encoded 29 February in non-leap 2023 with valid check",
      "QXZWVU23BNVQMNPD",
    ],
    ["day 00 with valid check", "QXZWVU85T00Q123M"],
    ["day 32 with valid check", "QXZWVU85T32Q123T"],
    ["day 40 with valid check", "QXZWVU85T40Q123Q"],
    ["day 72 with valid check", "QXZWVU85T72Q123X"],
    ["day 99 with valid check", "QXZWVU85T99Q123P"],
    ["fifteen characters", VALID.ordinaryMale.slice(0, 15)],
    ["seventeen characters", `${VALID.ordinaryMale}A`],
    [
      "letter outside the omocodia table in a numeric position",
      "QXZWVU8XT10Q123N",
    ],
    ["digit in the place letter position", "QXZWVU85T101123N"],
    ["space separator", "QXZWVU85 T10Q123N"],
    ["hyphen separator", "QXZWVU85-T10Q123N"],
    ["dot separator", "QXZWVU85.T10Q123N"],
    ["line break inside the code", "QXZWVU85T10\nQ123N"],
    ["Unicode line separator inside the code", "QXZWVU85T10\u2028Q123N"],
    ["Unicode paragraph separator inside the code", "QXZWVU85T10\u2029Q123N"],
    ["leading space", ` ${VALID.ordinaryMale}`],
    ["trailing space", `${VALID.ordinaryMale} `],
    ["empty value", ""],
  ])("rejects %s", (_reason, value) => {
    expect(validateItalianFiscalCode(value)).toBe(false);
  });
});

describe("ITALIAN_FISCAL_CODE detection", () => {
  describe("valid examples and contexts", () => {
    it.each([
      [
        "codice fiscale label",
        `codice fiscale: ${VALID.ordinaryMale}`,
        VALID.ordinaryMale,
      ],
      [
        "uppercase Codice Fiscale label",
        `Codice Fiscale ${VALID.ordinaryMale}`,
        VALID.ordinaryMale,
      ],
      [
        "fiscal code label",
        `fiscal code: ${VALID.ordinaryMale}`,
        VALID.ordinaryMale,
      ],
      [
        "Agenzia delle Entrate context",
        `Agenzia delle Entrate ${VALID.ordinaryMale}`,
        VALID.ordinaryMale,
      ],
      [
        "Italian context",
        `Italian tax identifier ${VALID.ordinaryMale}`,
        VALID.ordinaryMale,
      ],
      ["Italy context", `Italy ${VALID.ordinaryMale}`, VALID.ordinaryMale],
      ["Italia context", `Italia ${VALID.ordinaryMale}`, VALID.ordinaryMale],
      ["uppercase CF label", `CF: ${VALID.ordinaryMale}`, VALID.ordinaryMale],
      [
        "omocodia code",
        `codice fiscale: ${VALID.omocodiaAll}`,
        VALID.omocodiaAll,
      ],
      [
        "female boundary code",
        `codice fiscale: ${VALID.femaleBoundary}`,
        VALID.femaleBoundary,
      ],
      [
        "lowercase code",
        `codice fiscale: ${VALID.ordinaryMale.toLowerCase()}`,
        VALID.ordinaryMale.toLowerCase(),
      ],
    ])("detects a synthetic code in %s", async (_label, text, expected) => {
      expect(await detect(text)).toEqual([expected]);
    });

    it("detects multiple codes in one text", async () => {
      const text = `codice fiscale: ${VALID.ordinaryMale}; codice fiscale: ${VALID.omocodiaAll}`;
      expect(await detect(text)).toEqual([
        VALID.ordinaryMale,
        VALID.omocodiaAll,
      ]);
    });

    it("detects a code followed by punctuation and digits", async () => {
      expect(
        await detect(`codice fiscale: ${VALID.ordinaryMale}, issued 2026`),
      ).toEqual([VALID.ordinaryMale]);
    });

    it("detects codes across line breaks", async () => {
      const text = `codice fiscale: ${VALID.ordinaryMale}\nCodice Fiscale: ${VALID.omocodiaAll}`;
      expect(await detect(text)).toEqual([
        VALID.ordinaryMale,
        VALID.omocodiaAll,
      ]);
    });

    it("redacts the detected value", async () => {
      const result = await shield.detect(
        `codice fiscale: ${VALID.ordinaryMale}`,
      );
      expect(result.redacted).not.toContain(VALID.ordinaryMale);
    });

    it("is available in the government category", async () => {
      const government = new OpenRedaction({ categories: ["government"] });
      const result = await government.detect(
        `codice fiscale: ${VALID.ordinaryMale}`,
      );
      expect(
        result.detections.some(
          (d) =>
            d.type === "ITALIAN_FISCAL_CODE" && d.value === VALID.ordinaryMale,
        ),
      ).toBe(true);
    });
  });

  describe("invalid examples and false positives", () => {
    it.each([
      ["no context", `Reference ${VALID.ordinaryMale}`],
      ["lowercase cf label", `cf: ${VALID.ordinaryMale}`],
      ["Italianize without word boundary", `Italianize ${VALID.ordinaryMale}`],
      ["fiscale alone", `fiscale ${VALID.ordinaryMale}`],
      ["wrong check letter", `codice fiscale: ${INVALID_CHECK_LETTER}`],
      [
        "impossible 31 April with valid check",
        "codice fiscale: QXZWVU85D31Q123H",
      ],
      [
        "impossible 30 February with valid check",
        "codice fiscale: QXZWVU85B30Q123B",
      ],
      [
        "29 February in non-leap year with valid check",
        "codice fiscale: QXZWVU23B29Q123E",
      ],
      [
        "invalid month letter with valid check",
        "codice fiscale: QXZWVU85IQ15Q123Y",
      ],
      [
        "base check letter on an omocodia code",
        `codice fiscale: ${VALID.omocodiaAll.slice(0, 15)}N`,
      ],
      [
        "fifteen characters",
        `codice fiscale: ${VALID.ordinaryMale.slice(0, 15)}`,
      ],
      ["seventeen characters", `codice fiscale: ${VALID.ordinaryMale}A`],
      ["space separator", "codice fiscale: QXZWVU85 T10Q123N"],
      ["hyphen separator", "codice fiscale: QXZWVU85-T10Q123N"],
      ["dot separator", "codice fiscale: QXZWVU85.T10Q123N"],
      ["line break inside the code", "codice fiscale: QXZWVU85T10\nQ123N"],
      [
        "Unicode line separator inside the code",
        "codice fiscale: QXZWVU85T10\u2028Q123N",
      ],
      [
        "Unicode paragraph separator inside the code",
        "codice fiscale: QXZWVU85T10\u2029Q123N",
      ],
    ])("rejects %s", async (_reason, text) => {
      expect(await detect(text)).toEqual([]);
    });
  });

  describe("boundaries", () => {
    it.each([
      ["prefix digit", `codice fiscale: 9${VALID.ordinaryMale}`],
      ["suffix digit", `codice fiscale: ${VALID.ordinaryMale}9`],
      ["prefix letter", `codice fiscale: A${VALID.ordinaryMale}`],
      ["suffix letter", `codice fiscale: ${VALID.ordinaryMale}A`],
      ["prefix underscore", `codice fiscale: _${VALID.ordinaryMale}`],
      ["suffix underscore", `codice fiscale: ${VALID.ordinaryMale}_1`],
      [
        "leading extra grouped digit",
        `codice fiscale: 9 ${VALID.ordinaryMale}`,
      ],
      [
        "trailing extra grouped digits",
        `codice fiscale: ${VALID.ordinaryMale} 123`,
      ],
      [
        "hyphen and digit continuation",
        `codice fiscale: ${VALID.ordinaryMale}-9`,
      ],
      [
        "space and digit continuation",
        `codice fiscale: ${VALID.ordinaryMale} 9`,
      ],
    ])("does not match with %s", async (_label, text) => {
      expect(await detect(text)).toEqual([]);
    });
  });

  describe("resources", () => {
    it("scales roughly linearly on many near-matching fiscal code candidates", async () => {
      // Each block matches the regex and validator then fails the check letter.
      // Verified with a bounded test command (256 MiB heap via NODE_OPTIONS,
      // 30 s timeout); this test reports relative scaling only.
      const build = (count: number) =>
        `codice fiscale: ${INVALID_CHECK_LETTER} `.repeat(count);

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
