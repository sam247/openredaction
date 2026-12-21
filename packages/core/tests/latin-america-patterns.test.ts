/**
 * Regression tests for Latin American identifiers.
 *
 * Every value is synthetic. Check digits follow the national rules described
 * in docs/RESEARCH_REGISTER.md (session 1).
 */

import { describe, expect, it } from "vitest";
import { OpenRedaction } from "../src/detector";

type Found = [string, string];

async function detectAll(
  detector: OpenRedaction,
  text: string,
): Promise<Found[]> {
  const result = await detector.detect(text);
  return result.detections.map((d) => [d.type, d.value]);
}

async function detectTypes(
  detector: OpenRedaction,
  text: string,
): Promise<string[]> {
  return (await detectAll(detector, text)).map(([type]) => type);
}

describe("Latin American ID detection", () => {
  describe("Argentina CUIT/CUIL", () => {
    const detector = new OpenRedaction({ patterns: ["ARGENTINA_CUIT"] });
    const dni = new OpenRedaction({ patterns: ["ARGENTINA_DNI"] });

    it.each([
      ["CUIT 20-12345678-6", "20-12345678-6"],
      ["CUIT 20-12345698-0", "20-12345698-0"],
      ["CUIT 30-12345678-1", "30-12345678-1"],
      ["CUIL 27-30123456-8", "27-30123456-8"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([
        ["ARGENTINA_CUIT", value],
      ]);
    });

    it.each([
      ["wrong check digit", "CUIT 20-12345678-7"],
      ["check digit 10 is never issued", "CUIT 30-69345023-9"],
      ["unknown prefix", "CUIT 99-12345678-6"],
      ["missing context", "20-12345678-6"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detectTypes(detector, text)).not.toContain("ARGENTINA_CUIT");
    });

    it("classifies a labelled CUIT as CUIT, not as a DNI inside it", async () => {
      const government = new OpenRedaction({ categories: ["government"] });
      const text = "Argentina CUIT 30-12345678-1";
      expect(await detectAll(government, text)).toContainEqual([
        "ARGENTINA_CUIT",
        "30-12345678-1",
      ]);
      expect(await detectTypes(government, text)).not.toContain(
        "ARGENTINA_DNI",
      );
    });

    it("does not treat the body of an invalid CUIT as a DNI", async () => {
      const government = new OpenRedaction({ categories: ["government"] });
      const types = await detectTypes(
        government,
        "Argentina CUIT 30-69345023-9",
      );
      expect(types).not.toContain("ARGENTINA_CUIT");
      expect(types).not.toContain("ARGENTINA_DNI");
    });

    it.each([
      ["Argentina DNI 30123456", "30123456"],
      ["DNI: 30123456", "30123456"],
      ["DNI-30123456", "30123456"],
    ])("detects a standalone DNI: %s", async (text, value) => {
      expect(await detectAll(dni, text)).toEqual([["ARGENTINA_DNI", value]]);
    });

    it("does not extract a DNI from inside an alphanumeric code", async () => {
      expect(
        await detectTypes(dni, "Argentina order ABC12345678XYZ"),
      ).not.toContain("ARGENTINA_DNI");
    });

    it("does not extract a DNI from a hyphenated number", async () => {
      expect(
        await detectTypes(dni, "Argentina CUIT 30-69345023-9"),
      ).not.toContain("ARGENTINA_DNI");
    });
  });

  describe("Colombia NIT", () => {
    const detector = new OpenRedaction({ patterns: ["COLOMBIA_NIT"] });

    it.each([
      ["NIT 900123456-8", "900123456-8"],
      ["NIT 900373115-3", "900373115-3"],
      ["NIT 800123456-5", "800123456-5"],
      ["NIT 213123432-1", "213123432-1"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([
        ["COLOMBIA_NIT", value],
      ]);
    });

    it.each(["NIT 900123456-1", "NIT 900373115-4", "NIT 213123432-0"])(
      "rejects invalid verification digit in %s",
      async (text) => {
        expect(await detectTypes(detector, text)).not.toContain("COLOMBIA_NIT");
      },
    );
  });

  describe("Colombia Cédula", () => {
    const detector = new OpenRedaction({ patterns: ["COLOMBIA_CEDULA"] });

    it.each([
      ["Cédula de ciudadanía 1020304050", "1020304050"],
      ["Cédula de ciudadanía: 1020304050", "1020304050"],
      ["CC 1020304050", "1020304050"],
      ["Colombia cédula 1020304050", "1020304050"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([
        ["COLOMBIA_CEDULA", value],
      ]);
    });

    it.each([
      "Ecuador cédula: 1712345675",
      "Peru cédula: 1712345675",
      "Cédula 1712345675",
    ])("does not label %s as Colombian", async (text) => {
      expect(await detectTypes(detector, text)).not.toContain(
        "COLOMBIA_CEDULA",
      );
    });

    it("classifies a labelled Ecuadorian cédula as ECUADOR_CEDULA", async () => {
      const government = new OpenRedaction({ categories: ["government"] });
      const found = await detectAll(government, "Ecuador cédula: 1712345675");
      expect(found).toContainEqual(["ECUADOR_CEDULA", "1712345675"]);
      expect(found.map(([type]) => type)).not.toContain("COLOMBIA_CEDULA");
    });
  });

  describe("Peru RUC", () => {
    const detector = new OpenRedaction({ patterns: ["PERU_RUC"] });

    it.each([
      ["RUC 20601234565", "20601234565"],
      ["RUC 10123456781", "10123456781"],
      ["RUC 15123456782", "15123456782"],
      ["RUC 17123456785", "17123456785"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([["PERU_RUC", value]]);
    });

    it.each([
      ["invalid check digit", "RUC 20601234566"],
      ["unknown prefix", "RUC 30601234565"],
      ["too short", "RUC 2060123456"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detectTypes(detector, text)).not.toContain("PERU_RUC");
    });
  });

  describe("Ecuador cédula", () => {
    const detector = new OpenRedaction({ patterns: ["ECUADOR_CEDULA"] });

    it.each([
      ["Ecuador cédula: 1712345675", "1712345675"],
      ["Ecuador cédula: 1714307103", "1714307103"],
      ["Ecuador cédula: 3012345678", "3012345678"],
      ["Ecuador cédula: 0912345675", "0912345675"],
      ["Ecuador cédula: 5012345673", "5012345673"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([
        ["ECUADOR_CEDULA", value],
      ]);
    });

    it.each([
      ["wrong check digit", "Ecuador cédula: 1712345670"],
      ["wrong check digit", "Ecuador cédula: 1714307104"],
      ["invalid province 25", "Ecuador cédula: 2512345675"],
      ["third digit 9", "Ecuador cédula: 1792345678"],
      ["missing context", "1712345675"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detectTypes(detector, text)).not.toContain("ECUADOR_CEDULA");
    });
  });

  describe("Uruguay cédula", () => {
    const detector = new OpenRedaction({ patterns: ["URUGUAY_CEDULA"] });

    it.each([
      ["Uruguay cédula: 1.234.567-2", "1.234.567-2"],
      ["Uruguay cédula: 1.430.710-3", "1.430.710-3"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([
        ["URUGUAY_CEDULA", value],
      ]);
    });

    it.each([
      ["wrong check digit", "Uruguay cédula: 1.234.567-8"],
      ["missing context", "1.234.567-2"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detectTypes(detector, text)).not.toContain("URUGUAY_CEDULA");
    });
  });

  describe("Venezuela RIF and cédula", () => {
    const government = new OpenRedaction({ categories: ["government"] });

    it.each([
      ["Venezuela RIF: J-12345678-4", "VENEZUELA_RIF", "J-12345678-4"],
      ["Venezuela RIF: V-12345678-1", "VENEZUELA_RIF", "V-12345678-1"],
      ["Venezuela cédula: V-12345678", "VENEZUELA_CEDULA", "V-12345678"],
      ["Venezuela cédula: E-12345678", "VENEZUELA_CEDULA", "E-12345678"],
    ])("classifies %s as %s", async (text, type, value) => {
      const found = await detectAll(government, text);
      expect(found).toContainEqual([type, value]);
      expect(found.filter(([foundType]) => foundType === type)).toHaveLength(1);
    });

    it("rejects a RIF with nine body digits", async () => {
      const rif = new OpenRedaction({ patterns: ["VENEZUELA_RIF"] });
      expect(
        await detectTypes(rif, "Venezuela RIF: J-123456789-0"),
      ).not.toContain("VENEZUELA_RIF");
    });

    it("does not report a RIF prefix as a cédula", async () => {
      const cedula = new OpenRedaction({ patterns: ["VENEZUELA_CEDULA"] });
      expect(
        await detectTypes(cedula, "Venezuela RIF: V-12345678-1"),
      ).not.toContain("VENEZUELA_CEDULA");
    });
  });

  describe("Existing check digits stay enforced", () => {
    describe("Brazil CPF", () => {
      const detector = new OpenRedaction({ patterns: ["BRAZILIAN_CPF"] });

      it.each([
        ["CPF 123.456.789-09", "123.456.789-09"],
        ["CPF 246.813.579-28", "246.813.579-28"],
      ])("detects valid %s", async (text, value) => {
        expect(await detectAll(detector, text)).toEqual([
          ["BRAZILIAN_CPF", value],
        ]);
      });

      it.each(["CPF 123.456.789-00", "CPF 111.111.111-11"])(
        "rejects invalid %s",
        async (text) => {
          expect(await detectTypes(detector, text)).not.toContain(
            "BRAZILIAN_CPF",
          );
        },
      );
    });

    describe("Brazil CNPJ", () => {
      const detector = new OpenRedaction({ patterns: ["BRAZILIAN_CNPJ"] });

      it.each([
        ["CNPJ 11.222.333/0001-81", "11.222.333/0001-81"],
        ["CNPJ 24.681.357/0001-40", "24.681.357/0001-40"],
      ])("detects valid %s", async (text, value) => {
        expect(await detectAll(detector, text)).toEqual([
          ["BRAZILIAN_CNPJ", value],
        ]);
      });

      it.each(["CNPJ 11.222.333/0001-82", "CNPJ 00.000.000/0000-00"])(
        "rejects invalid %s",
        async (text) => {
          expect(await detectTypes(detector, text)).not.toContain(
            "BRAZILIAN_CNPJ",
          );
        },
      );
    });

    describe("Chile RUT", () => {
      const detector = new OpenRedaction({ patterns: ["CHILE_RUT"] });

      it.each([
        ["Chile RUT 12.345.678-5", "12.345.678-5"],
        ["Chile RUT 1.000.005-K", "1.000.005-K"],
      ])("detects valid %s", async (text, value) => {
        expect(await detectAll(detector, text)).toEqual([["CHILE_RUT", value]]);
      });

      it.each(["Chile RUT 12.345.678-9", "Chile RUT 1.000.005-0"])(
        "rejects invalid %s",
        async (text) => {
          expect(await detectTypes(detector, text)).not.toContain("CHILE_RUT");
        },
      );
    });
  });
});
