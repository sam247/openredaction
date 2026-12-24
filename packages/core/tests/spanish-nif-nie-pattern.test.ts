/**
 * Tests for Spanish DNI/NIE (personal NIF) detection and validation.
 * All values are synthetic numbers constructed for these tests. They do not
 * belong to real people and do not copy official documentation examples.
 */

import { describe, expect, it } from "vitest";
import { OpenRedaction } from "../src/detector";
import { validateSpanishDNI } from "../src/validators";

// Synthetic DNI and NIE values with the correct mod-23 control letter.
const VALID = {
  dni: "48271639K",
  dniLeadingZero: "00482716S",
  nieX: "X4827163S",
  nieY: "Y4827163Y",
  nieZ: "Z4827163C",
  nieLeadingZero: "X0048271V",
  otherDni: "31415926L",
};

const shield = new OpenRedaction({ patterns: ["SPANISH_DNI"] });

async function detect(text: string) {
  const result = await shield.detect(text);
  return result.detections
    .filter((d) => d.type === "SPANISH_DNI")
    .map((d) => d.value);
}

describe("validateSpanishDNI", () => {
  it.each(Object.values(VALID))(
    "accepts synthetic DNI/NIE %s with the correct control letter",
    (value) => {
      expect(validateSpanishDNI(value)).toBe(true);
    },
  );

  it("accepts lowercase spellings", () => {
    expect(validateSpanishDNI("48271639k")).toBe(true);
    expect(validateSpanishDNI("x4827163s")).toBe(true);
    expect(validateSpanishDNI("y4827163y")).toBe(true);
    expect(validateSpanishDNI("z4827163c")).toBe(true);
  });

  it("accepts a DNI with leading zeros", () => {
    expect(validateSpanishDNI("00482716S")).toBe(true);
    expect(validateSpanishDNI("00000482E")).toBe(true);
  });

  it.each([
    ["wrong DNI control letter", "48271639A"],
    ["wrong NIE control letter", "X4827163A"],
    ["control letter not in the table", "48271639I"],
    ["seven digits without a prefix", "4827163K"],
    ["nine digits plus a letter", "482716391K"],
    ["eight digits without a letter", "48271639"],
    ["legacy ten-character NIE", "X04827163S"],
    ["legacy ten-character NIE with a wrong letter", "X04827163A"],
    ["too many NIE digits", "X48271631S"],
    ["two-letter prefix", "XY482716S"],
    ["lowercase prefix with digits only", "x48271639"],
    ["hyphen after DNI digits", "48271639-K"],
    ["space after DNI digits", "48271639 K"],
    ["hyphen in NIE", "X-4827163-S"],
    ["space in NIE", "X 4827163 S"],
    ["dot separators", "482.716.39.K"],
    ["K NIF special format", "K4827163S"],
    ["L NIF special format", "L4827163S"],
    ["M NIF special format", "M4827163S"],
    ["empty value", ""],
  ])("rejects %s", (_reason, value) => {
    expect(validateSpanishDNI(value)).toBe(false);
  });
});

describe("SPANISH_DNI detection", () => {
  describe("valid examples and contexts", () => {
    it.each([
      ["DNI label", `DNI: ${VALID.dni}`, VALID.dni],
      ["NIE label", `NIE: ${VALID.nieX}`, VALID.nieX],
      ["NIF label", `NIF: ${VALID.dniLeadingZero}`, VALID.dniLeadingZero],
      ["NIE Y value", `NIE: ${VALID.nieY}`, VALID.nieY],
      ["NIE Z value", `NIE: ${VALID.nieZ}`, VALID.nieZ],
      [
        "NIE leading zero",
        `NIE: ${VALID.nieLeadingZero}`,
        VALID.nieLeadingZero,
      ],
      [
        "Documento Nacional de Identidad",
        `Documento Nacional de Identidad ${VALID.dni}`,
        VALID.dni,
      ],
      [
        "Número de Identidad de Extranjero",
        `Número de Identidad de Extranjero ${VALID.nieX}`,
        VALID.nieX,
      ],
      [
        "identificación fiscal",
        `identificación fiscal ${VALID.otherDni}`,
        VALID.otherDni,
      ],
      [
        "Spanish context",
        `Spanish NIF: ${VALID.dniLeadingZero}`,
        VALID.dniLeadingZero,
      ],
      [
        "Spain context",
        `Spain NIE ${VALID.nieLeadingZero}`,
        VALID.nieLeadingZero,
      ],
      [
        "Ministerio del Interior context",
        `Ministerio del Interior ${VALID.dni}`,
        VALID.dni,
      ],
      [
        "Agencia Tributaria context",
        `Agencia Tributaria ${VALID.otherDni}`,
        VALID.otherDni,
      ],
      ["lowercase label and value", "dni: 48271639k", "48271639k"],
      ["lowercase NIE value", "nie: x4827163s", "x4827163s"],
    ])("detects a synthetic DNI/NIE in %s", async (_label, text, expected) => {
      expect(await detect(text)).toEqual([expected]);
    });

    it("detects multiple DNI/NIE values in one text", async () => {
      const text = `DNI: ${VALID.dni}; NIE: ${VALID.nieX}`;
      expect(await detect(text)).toEqual([VALID.dni, VALID.nieX]);
    });

    it("detects a DNI/NIE followed by punctuation and digits", async () => {
      expect(await detect(`DNI: ${VALID.dni}, issued 2026`)).toEqual([
        VALID.dni,
      ]);
    });

    it("detects DNI/NIE values across line breaks", async () => {
      const text = `DNI: ${VALID.dni}\nNIE: ${VALID.nieX}\nNIF: ${VALID.otherDni}`;
      expect(await detect(text)).toEqual([
        VALID.dni,
        VALID.nieX,
        VALID.otherDni,
      ]);
    });

    it("redacts the detected value", async () => {
      const result = await shield.detect(`DNI: ${VALID.dni}`);
      expect(result.redacted).not.toContain(VALID.dni);
      expect(result.redacted).not.toContain("48271639K");
    });

    it("is available in the government category", async () => {
      const government = new OpenRedaction({ categories: ["government"] });
      const result = await government.detect(`DNI: ${VALID.dni}`);
      expect(
        result.detections.some(
          (d) => d.type === "SPANISH_DNI" && d.value === VALID.dni,
        ),
      ).toBe(true);
    });
  });

  describe("invalid examples and false positives", () => {
    it("requires DNI, NIE, NIF or Spanish/tax context", async () => {
      expect(await detect(`Reference ${VALID.dni}`)).toEqual([]);
    });

    it("does not let an unrelated word starting with nif unlock the pattern", async () => {
      expect(await detect(`NIFTY ${VALID.dni}`)).toEqual([]);
    });

    it.each([
      ["wrong DNI control letter", `DNI: 48271639A`],
      ["wrong NIE control letter", `NIE: X4827163A`],
      ["control letter not in the table", `DNI: 48271639I`],
      ["seven digits without prefix", `DNI: 4827163K`],
      ["ten-character legacy NIE", `NIE: X04827163S`],
      ["ten-character legacy NIE with wrong letter", `NIE: X04827163A`],
      ["eight digits without a letter", `DNI: 48271639`],
      ["nine digits plus a letter", `DNI: 482716391K`],
      ["two-letter NIE prefix", `NIE: XY482716S`],
      ["hyphenated DNI", `DNI: 48271639-K`],
      ["spaced DNI", `DNI: 48271639 K`],
      ["hyphenated NIE", `NIE: X-4827163-S`],
      ["spaced NIE", `NIE: X 4827163 S`],
      ["dotted DNI", `DNI: 482.716.39.K`],
      ["K NIF special format", `NIF: K4827163S`],
      ["L NIF special format", `NIF: L4827163S`],
      ["M NIF special format", `NIF: M4827163S`],
      ["letter in the DNI number", `DNI: 4827A639K`],
      ["line break inside the value", `DNI: 4827\n1639K`],
    ])("rejects %s", async (_reason, text) => {
      expect(await detect(text)).toEqual([]);
    });
  });

  describe("boundaries", () => {
    it.each([
      ["prefix digit", `DNI: 9${VALID.dni}`],
      ["suffix digit", `DNI: ${VALID.dni}9`],
      ["prefix letter", `DNI: A${VALID.dni}`],
      ["suffix letter", `DNI: ${VALID.dni}A`],
      ["prefix underscore", `DNI: _${VALID.dni}`],
      ["suffix underscore", `DNI: ${VALID.dni}_1`],
      ["leading extra grouped digit", `DNI: 9 ${VALID.dni}`],
      ["trailing extra grouped digits", `DNI: ${VALID.dni} 123`],
      ["hyphen and digit continuation", `DNI: ${VALID.dni}-9`],
      ["space and digit continuation", `DNI: ${VALID.dni} 9`],
      ["prefix digit on NIE", `NIE: 9${VALID.nieX}`],
      ["suffix digit on NIE", `NIE: ${VALID.nieX}9`],
      ["suffix letter on NIE", `NIE: ${VALID.nieX}A`],
    ])("does not match with %s", async (_label, text) => {
      expect(await detect(text)).toEqual([]);
    });
  });

  describe("resources", () => {
    it("scales roughly linearly on many near-matching DNI candidates", async () => {
      // Each block matches the regex and validator then fails the control
      // letter. Verified with a bounded test command (256 MiB heap via
      // NODE_OPTIONS, 30 s timeout); relative scaling only.
      const build = (count: number) => "DNI: 48271639A ".repeat(count);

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
