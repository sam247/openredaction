/**
 * Regression tests for African identifiers.
 *
 * Every value is synthetic. Check digits, dates and governorate codes follow
 * the rules recorded in docs/RESEARCH_REGISTER.md (Session 2).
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

describe("African ID detection", () => {
  describe("South Africa ID", () => {
    const detector = new OpenRedaction({ patterns: ["SOUTH_AFRICA_ID"] });

    it.each([
      ["South Africa ID: 8001015009087", "8001015009087"],
      ["South African ID number: 9001015000085", "9001015000085"],
      ["RSA identity number: 0402295000085", "0402295000085"],
      ["ZA ID: 9001015000184", "9001015000184"],
      ["South Africa ID: 9001015000283", "9001015000283"],
      ["South Africa ID: 0002295000083", "0002295000083"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([
        ["SOUTH_AFRICA_ID", value],
      ]);
    });

    it.each([
      ["wrong check digit 0 (expected 5)", "South Africa ID: 9001015000080"],
      ["wrong check digit 6 (expected 7)", "South Africa ID: 8001015009086"],
      ["29 February in a non-leap year", "South Africa ID: 0502295000082"],
      ["31 April", "South Africa ID: 9004315000086"],
      ["month 13", "South Africa ID: 9013015000080"],
      ["day 00", "South Africa ID: 9001005000087"],
      ["day 32", "South Africa ID: 9001325000080"],
      ["citizenship digit 3", "South Africa ID: 9001015000382"],
      ["missing context", "8001015009087"],
      ["'za' inside a word", "Organization: 8001015009087"],
      ["'za' inside a country name", "Kazakhstan: 8001015009087"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detectTypes(detector, text)).not.toContain(
        "SOUTH_AFRICA_ID",
      );
    });

    it("does not match inside a longer number", async () => {
      expect(
        await detectTypes(detector, "South Africa ID: 80010150090870"),
      ).not.toContain("SOUTH_AFRICA_ID");
      expect(
        await detectTypes(detector, "South Africa ID: 18001015009087"),
      ).not.toContain("SOUTH_AFRICA_ID");
    });

    it("redacts the detected value", async () => {
      const result = await detector.detect("South Africa ID: 8001015009087");
      expect(result.redacted).not.toContain("8001015009087");
    });
  });

  describe("Egypt National ID", () => {
    const detector = new OpenRedaction({ patterns: ["EGYPT_NATIONAL_ID"] });

    it.each([
      ["Egypt national ID: 29903150100135", "29903150100135"],
      ["Egyptian national ID: 30002291200468", "30002291200468"],
      ["Egypt national ID: 29903058800135", "29903058800135"],
      ["Egypt national ID: 29903052900135", "29903052900135"],
      ["Egypt national ID: 30101011234567", "30101011234567"],
      ["Egypt national number: 29903150100139", "29903150100139"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([
        ["EGYPT_NATIONAL_ID", value],
      ]);
    });

    it.each([
      ["century 1 (old regex)", "Egypt national ID: 19903050500135"],
      ["century 4", "Egypt national ID: 49903050500135"],
      [
        "month 13 at the documented offset",
        "Egypt national ID: 29913010100135",
      ],
      ["day 32", "Egypt national ID: 29901320100135"],
      ["30 February", "Egypt national ID: 29902300100135"],
      ["29 February 1999", "Egypt national ID: 29902290100135"],
      ["governorate 05", "Egypt national ID: 29903050500135"],
      ["governorate 20", "Egypt national ID: 29903052000135"],
      ["governorate 30", "Egypt national ID: 29903053000135"],
      ["governorate 00", "Egypt national ID: 29903050000135"],
      ["governorate 99", "Egypt national ID: 29903059900135"],
      ["missing context", "29903150100135"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detectTypes(detector, text)).not.toContain(
        "EGYPT_NATIONAL_ID",
      );
    });

    it("accepts different final digits because the check digit is unpublished", async () => {
      expect(
        await detectTypes(detector, "Egypt national ID: 29903150100130"),
      ).toContain("EGYPT_NATIONAL_ID");
      expect(
        await detectTypes(detector, "Egypt national ID: 29903150100139"),
      ).toContain("EGYPT_NATIONAL_ID");
    });

    it("does not match inside a longer number", async () => {
      expect(
        await detectTypes(detector, "Egypt national ID: 299031501001350"),
      ).not.toContain("EGYPT_NATIONAL_ID");
      expect(
        await detectTypes(detector, "Egypt national ID: 2990315010013"),
      ).not.toContain("EGYPT_NATIONAL_ID");
    });

    it("redacts the detected value", async () => {
      const result = await detector.detect("Egypt national ID: 29903150100135");
      expect(result.redacted).not.toContain("29903150100135");
    });
  });

  describe("Nigeria BVN and NIN", () => {
    const bvn = new OpenRedaction({ patterns: ["NIGERIA_BVN"] });
    const nin = new OpenRedaction({ patterns: ["NIGERIA_NIN"] });

    it.each([
      ["BVN: 12345678901", "12345678901"],
      ["Nigeria BVN 12345678901", "12345678901"],
    ])("detects BVN in %s", async (text, value) => {
      expect(await detectAll(bvn, text)).toEqual([["NIGERIA_BVN", value]]);
    });

    it.each(["BVN: 1234567890", "BVN: 123456789012", "Account: 12345678901"])(
      "rejects invalid BVN %s",
      async (text) => {
        expect(await detectTypes(bvn, text)).not.toContain("NIGERIA_BVN");
      },
    );

    it.each([
      ["Nigeria NIN: 12345678901", "12345678901"],
      ["NIN 12345678901", "12345678901"],
      ["Nigerian identity number: 12345678901", "12345678901"],
    ])("detects NIN in %s", async (text, value) => {
      expect(await detectAll(nin, text)).toEqual([["NIGERIA_NIN", value]]);
    });

    it.each([
      "Nigeria NIN: 1234567890",
      "Nigeria NIN: 123456789012",
      "Reference 12345678901",
      "beginning 12345678901",
      "National ID: 12345678901",
    ])("rejects invalid or false-context NIN %s", async (text) => {
      expect(await detectTypes(nin, text)).not.toContain("NIGERIA_NIN");
    });

    it("classifies a labelled BVN as BVN, not NIN", async () => {
      const both = new OpenRedaction({
        patterns: ["NIGERIA_NIN", "NIGERIA_BVN"],
      });
      expect(await detectAll(both, "Nigeria BVN: 12345678901")).toEqual([
        ["NIGERIA_BVN", "12345678901"],
      ]);

      const government = new OpenRedaction({ categories: ["government"] });
      const found = await detectAll(government, "Nigeria BVN: 12345678901");
      expect(found).toContainEqual(["NIGERIA_BVN", "12345678901"]);
      expect(found.map(([type]) => type)).not.toContain("NIGERIA_NIN");
    });
  });

  describe("Kenya National ID", () => {
    const detector = new OpenRedaction({ patterns: ["KENYA_NATIONAL_ID"] });

    it.each([
      ["Kenya national ID: 12345678", "12345678"],
      ["Kenyan national ID 87654321", "87654321"],
      ["Kenya ID: 1234567", "1234567"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([
        ["KENYA_NATIONAL_ID", value],
      ]);
    });

    it.each([
      ["too short", "Kenya national ID: 123456"],
      ["too long", "Kenya national ID: 123456789"],
      ["missing Kenyan context", "12345678"],
      ["another country's national ID", "Argentina national ID 12345678"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detectTypes(detector, text)).not.toContain(
        "KENYA_NATIONAL_ID",
      );
    });

    it("classifies Kenya and Argentina national IDs without overlap", async () => {
      const government = new OpenRedaction({ categories: ["government"] });

      const kenya = await detectAll(government, "Kenya national ID: 12345678");
      expect(kenya).toContainEqual(["KENYA_NATIONAL_ID", "12345678"]);
      expect(kenya.map(([type]) => type)).not.toContain("ARGENTINA_DNI");

      const argentina = await detectAll(
        government,
        "Argentina national ID 12345678",
      );
      expect(argentina).toContainEqual(["ARGENTINA_DNI", "12345678"]);
      expect(argentina.map(([type]) => type)).not.toContain(
        "KENYA_NATIONAL_ID",
      );
      expect(argentina.map(([type]) => type)).not.toContain(
        "MOROCCO_NATIONAL_ID",
      );
    });
  });

  describe("Kenya KRA PIN", () => {
    const detector = new OpenRedaction({ patterns: ["KENYA_KRA_PIN"] });

    it.each([
      ["KRA PIN: A123456789Z", "A123456789Z"],
      ["Kenya tax PIN A000000000A", "A000000000A"],
      ["Taxpayer PIN: A987654321B", "A987654321B"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([
        ["KENYA_KRA_PIN", value],
      ]);
    });

    it.each(["KRA PIN: A12345678Z", "KRA PIN: 12345678901", "A123456789Z"])(
      "rejects invalid or unlabelled KRA PIN %s",
      async (text) => {
        expect(await detectTypes(detector, text)).not.toContain(
          "KENYA_KRA_PIN",
        );
      },
    );
  });

  describe("Ghana Card", () => {
    const detector = new OpenRedaction({ patterns: ["GHANA_CARD"] });

    it.each([
      ["Ghana Card: GHA-123456789-0", "GHA-123456789-0"],
      ["Ghana national ID GHA-000000000-1", "GHA-000000000-1"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([["GHANA_CARD", value]]);
    });

    it.each([
      "Ghana Card: GHA-12345678-0",
      "Ghana Card: GHA-123456789-00",
      "GHA-123456789-0",
    ])("rejects invalid or unlabelled Ghana Card %s", async (text) => {
      expect(await detectTypes(detector, text)).not.toContain("GHANA_CARD");
    });
  });

  describe("Morocco CNIE", () => {
    const detector = new OpenRedaction({
      patterns: ["MOROCCO_NATIONAL_ID"],
    });

    it.each([
      ["Morocco CNIE: AB123456", "AB123456"],
      ["Moroccan national ID: 12345678", "12345678"],
      ["Morocco ID: AB12345678", "AB12345678"],
      ["CNIE: 12345678", "12345678"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([
        ["MOROCCO_NATIONAL_ID", value],
      ]);
    });

    it.each([
      ["generic ID label", "ID: AB123456"],
      ["Kenyan national ID", "Kenya national ID: 12345678"],
      ["too few digits", "Morocco CNIE: AB12345"],
      ["too many digits", "Morocco CNIE: AB123456789"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detectTypes(detector, text)).not.toContain(
        "MOROCCO_NATIONAL_ID",
      );
    });
  });

  describe("Integration: African IDs in one document", () => {
    it("detects each labelled African ID with the right type", async () => {
      const government = new OpenRedaction({ categories: ["government"] });
      // Separate records by more than the 50-character context window so an
      // adjacent record's label cannot unlock a different country's pattern.
      const separator = `\n${"=".repeat(80)}\n`;
      const text = [
        "South Africa ID: 8001015009087",
        "Egypt national ID: 29903150100135",
        "Nigeria NIN: 12345678901",
        "Nigeria BVN: 12345678901",
        "Kenya national ID: 12345678",
        "Kenya KRA PIN: A123456789Z",
        "Ghana Card: GHA-123456789-0",
        "Morocco CNIE: AB123456",
      ].join(separator);

      const found = await detectAll(government, text);

      expect(found).toContainEqual(["SOUTH_AFRICA_ID", "8001015009087"]);
      expect(found).toContainEqual(["EGYPT_NATIONAL_ID", "29903150100135"]);
      expect(found).toContainEqual(["NIGERIA_NIN", "12345678901"]);
      expect(found).toContainEqual(["NIGERIA_BVN", "12345678901"]);
      expect(found).toContainEqual(["KENYA_NATIONAL_ID", "12345678"]);
      expect(found).toContainEqual(["KENYA_KRA_PIN", "A123456789Z"]);
      expect(found).toContainEqual(["GHANA_CARD", "GHA-123456789-0"]);
      expect(found).toContainEqual(["MOROCCO_NATIONAL_ID", "AB123456"]);
      expect(found.filter(([type]) => type === "NIGERIA_NIN")).toHaveLength(1);
      expect(found.filter(([type]) => type === "NIGERIA_BVN")).toHaveLength(1);
    });
  });

  describe("resources", () => {
    it("rejects many near-matching identifiers quickly", async () => {
      const detector = new OpenRedaction({
        patterns: ["SOUTH_AFRICA_ID", "EGYPT_NATIONAL_ID"],
      });
      const nearMisses =
        "South Africa ID: 9001015000080\n".repeat(500) +
        "Egypt national ID: 29903050500135\n".repeat(500);
      const start = performance.now();
      const result = await detector.detect(nearMisses);
      const elapsed = performance.now() - start;

      expect(result.detections).toEqual([]);
      expect(elapsed).toBeLessThan(1000);
    });
  });
});
