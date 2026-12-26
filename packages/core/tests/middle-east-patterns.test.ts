/**
 * Regression tests for Middle East identifiers.
 *
 * Every value is synthetic or an official documentation example. Check digits,
 * shapes and contexts follow the rules recorded in docs/RESEARCH_REGISTER.md
 * (Session 3).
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

describe("Middle East ID detection", () => {
  describe("UAE Emirates ID", () => {
    const detector = new OpenRedaction({ patterns: ["UAE_EMIRATES_ID"] });

    it.each([
      ["Emirates ID: 784-1990-1234567-6", "784-1990-1234567-6"],
      ["UAE ID 784199012345676", "784199012345676"],
      // DoH Abu Dhabi Standard 1 documentation example.
      ["Emirates ID: 784-1980-1234567-8", "784-1980-1234567-8"],
      // SAP SuccessFactors documentation example.
      ["UAE Emirates ID: 784196773868136", "784196773868136"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([
        ["UAE_EMIRATES_ID", value],
      ]);
    });

    it.each([
      ["old fixture with wrong check digit", "Emirates ID: 784-1990-1234567-1"],
      ["compact wrong check digit", "Emirates ID: 784199012345670"],
      ["design guide placeholder", "UAE ID: 784-1945-1234567-0"],
      ["wrong prefix", "Emirates ID: 785-1990-1234567-6"],
      ["14 digits", "Emirates ID: 78419901234567"],
      ["16 digits", "Emirates ID: 7841990123456760"],
      ["missing context", "784199012345676"],
      ["unrelated context", "Phone: 784199012345676"],
      ["generic national ID label", "National ID: 784-1990-1234567-6"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detectTypes(detector, text)).not.toContain(
        "UAE_EMIRATES_ID",
      );
    });

    it("does not match inside a longer number", async () => {
      expect(
        await detectTypes(detector, "Emirates ID: 1784199012345676"),
      ).not.toContain("UAE_EMIRATES_ID");
    });

    it("redacts the detected value", async () => {
      const result = await detector.detect("Emirates ID: 784-1990-1234567-6");
      expect(result.redacted).not.toContain("784-1990-1234567-6");
    });
  });

  describe("UAE VAT Tax Registration Number (TRN)", () => {
    const detector = new OpenRedaction({ patterns: ["UAE_VAT_NUMBER"] });

    it.each([
      ["UAE VAT number: 100000000000003", "100000000000003"],
      ["UAE TRN: 123456789012303", "123456789012303"],
      ["Dubai tax registration number: 100000000000003", "100000000000003"],
      ["FTA VAT number: 123456789012303", "123456789012303"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([
        ["UAE_VAT_NUMBER", value],
      ]);
    });

    it.each([
      ["missing UAE context", "VAT number: 100000000000003"],
      ["another country's VAT label", "Saudi VAT number: 100000000000003"],
      ["missing tax label", "UAE Emirates ID: 100000000000003"],
      ["starts with 2", "UAE VAT number: 200000000000003"],
      ["ends with 04", "UAE VAT number: 100000000000004"],
      ["ends with 13", "UAE VAT number: 100000000000013"],
      ["14 digits", "UAE VAT number: 10000000000003"],
      ["16 digits", "UAE VAT number: 1000000000000003"],
      ["the number alone", "100000000000003"],
      ["inside a longer number", "UAE VAT number: 2100000000000003"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detectTypes(detector, text)).not.toContain("UAE_VAT_NUMBER");
    });

    it("redacts the detected value", async () => {
      const result = await detector.detect("UAE VAT number: 100000000000003");
      expect(result.redacted).not.toContain("100000000000003");
    });
  });

  describe("Saudi Arabia National ID and Iqama", () => {
    const detector = new OpenRedaction({ patterns: ["SAUDI_NATIONAL_ID"] });

    it.each([
      ["Saudi ID: 1234567897", "1234567897"],
      ["Saudi Arabia national ID: 1012345672", "1012345672"],
      ["Iqama number: 2123456788", "2123456788"],
      ["Saudi Iqama: 2000000006", "2000000006"],
      ["KSA ID: 2234567895", "2234567895"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([
        ["SAUDI_NATIONAL_ID", value],
      ]);
    });

    it.each([
      [
        "old national ID fixture with wrong check digit",
        "Saudi ID: 1234567890",
      ],
      ["old Iqama fixture with wrong check digit", "Iqama number: 2123456789"],
      ["wrong check digit", "Saudi ID: 1234567896"],
      ["leading digit 3", "Saudi ID: 3234567897"],
      ["9 digits", "Saudi ID: 123456789"],
      ["11 digits", "Saudi ID: 12345678970"],
      ["missing context", "1234567897"],
      ["unrelated context", "Phone: 1234567897"],
      ["generic national ID label", "National ID: 1234567897"],
      [
        "United Kingdom context matching 'kingdom'",
        "United Kingdom national ID: 1234567897",
      ],
    ])("rejects %s", async (_reason, text) => {
      expect(await detectTypes(detector, text)).not.toContain(
        "SAUDI_NATIONAL_ID",
      );
    });

    it("does not match inside a longer number", async () => {
      expect(
        await detectTypes(detector, "Saudi ID: 11234567897"),
      ).not.toContain("SAUDI_NATIONAL_ID");
    });

    it("redacts the detected value", async () => {
      const result = await detector.detect("Saudi ID: 1234567897");
      expect(result.redacted).not.toContain("1234567897");
    });
  });

  describe("Saudi Arabia VAT number", () => {
    const detector = new OpenRedaction({ patterns: ["SAUDI_VAT_NUMBER"] });

    it.each([
      ["Saudi VAT number: 300000000000003", "300000000000003"],
      [
        "Saudi Arabia VAT registration number: 312345678901233",
        "312345678901233",
      ],
      ["ZATCA tax number: 300000000000003", "300000000000003"],
      ["KSA VAT: 312345678901233", "312345678901233"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([
        ["SAUDI_VAT_NUMBER", value],
      ]);
    });

    it.each([
      ["missing Saudi context", "VAT number: 300000000000003"],
      ["another country's VAT label", "UAE VAT number: 300000000000003"],
      ["missing tax label", "Saudi national ID: 300000000000003"],
      ["starts with 4", "Saudi VAT number: 400000000000003"],
      ["ends with 4", "Saudi VAT number: 300000000000004"],
      ["starts with 2", "Saudi VAT number: 200000000000003"],
      ["14 digits", "Saudi VAT number: 30000000000003"],
      ["16 digits", "Saudi VAT number: 3000000000000003"],
      ["the number alone", "300000000000003"],
      ["inside a longer number", "Saudi VAT number: 1300000000000003"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detectTypes(detector, text)).not.toContain(
        "SAUDI_VAT_NUMBER",
      );
    });

    it("redacts the detected value", async () => {
      const result = await detector.detect("Saudi VAT number: 300000000000003");
      expect(result.redacted).not.toContain("300000000000003");
    });
  });

  describe("Israel Teudat Zehut", () => {
    const detector = new OpenRedaction({ patterns: ["ISRAEL_ID"] });

    it.each([
      ["Israeli Teudat Zehut: 123456782", "123456782"],
      ["Israel ID: 999999998", "999999998"],
      ["Teudat Zehut 123456782", "123456782"],
      ["Israeli national ID: 999999998", "999999998"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([["ISRAEL_ID", value]]);
    });

    it.each([
      ["old fixture with wrong check digit", "Israeli Teudat Zehut: 123456780"],
      ["wrong check digit", "Israel ID: 123456781"],
      ["all zeros", "Israeli ID: 000000000"],
      ["8 digits", "Israeli ID: 12345678"],
      ["10 digits", "Israeli ID: 1234567820"],
      ["missing context", "123456782"],
      ["unrelated context", "Phone: 123456782"],
      ["generic national ID label", "National ID: 123456782"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detectTypes(detector, text)).not.toContain("ISRAEL_ID");
    });

    it("does not match inside a longer number", async () => {
      expect(
        await detectTypes(detector, "Israeli ID: 1123456782"),
      ).not.toContain("ISRAEL_ID");
    });

    it("redacts the detected value", async () => {
      const result = await detector.detect("Israeli Teudat Zehut: 123456782");
      expect(result.redacted).not.toContain("123456782");
    });
  });

  describe("Turkey TC Kimlik No", () => {
    const detector = new OpenRedaction({ patterns: ["TURKEY_ID"] });

    it.each([
      ["TC Kimlik No: 12345678950", "12345678950"],
      ["T.C. Kimlik No: 21234567886", "21234567886"],
      ["T.C. identity number: 21234567886", "21234567886"],
      ["Turkish ID: 99999999990", "99999999990"],
      ["Kimlik number: 12345678028", "12345678028"],
      ["Turkish Republic identity number: 12345678950", "12345678950"],
      ["TR Identity Number: 12345678950", "12345678950"],
      ["Türkiye national ID: 12345678950", "12345678950"],
      ["Republic of Türkiye identity number: 12345678950", "12345678950"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([["TURKEY_ID", value]]);
    });

    it.each([
      ["old fixture with wrong check digits", "TC Kimlik No: 12345678901"],
      ["wrong eleventh digit", "Turkish ID: 12345678951"],
      ["wrong tenth and eleventh digits", "TC Kimlik No: 12345678900"],
      ["starts with 0", "Turkish ID: 02345678901"],
      ["10 digits", "TC Kimlik No: 1234567895"],
      ["12 digits", "TC Kimlik No: 123456789500"],
      ["missing context", "Number: 12345678950"],
      ["generic national ID label", "National ID: 12345678950"],
      ["'tc' inside 'Match'", "Match score: 12345678950"],
      ["'tc' inside 'Watch'", "Watch list: 12345678950"],
      ["'tr' inside 'Transaction'", "Transaction: 12345678950"],
      ["domain t.com", "Visit t.com reference 12345678950"],
      ["domain t.cx", "Visit t.cx reference 12345678950"],
      ["domain t.co.uk", "Mail t.co.uk reference 12345678950"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detectTypes(detector, text)).not.toContain("TURKEY_ID");
    });

    it("does not match inside a longer number", async () => {
      expect(
        await detectTypes(detector, "TC Kimlik No: 112345678950"),
      ).not.toContain("TURKEY_ID");
    });

    it("redacts the detected value", async () => {
      const result = await detector.detect("TC Kimlik No: 12345678950");
      expect(result.redacted).not.toContain("12345678950");
    });
  });

  describe("Qatar ID (QID)", () => {
    const detector = new OpenRedaction({ patterns: ["QATAR_ID"] });

    it.each([
      ["QID: 12345678901", "12345678901"],
      ["Qatar ID: 12345678901", "12345678901"],
      ["Qatari national ID: 12345678901", "12345678901"],
      ["Qatar resident permit: 12345678901", "12345678901"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([["QATAR_ID", value]]);
    });

    it.each([
      ["10 digits", "QID: 1234567890"],
      ["12 digits", "QID: 123456789012"],
      ["missing context", "12345678901"],
      ["unrelated context", "Random: 12345678901"],
      ["generic national ID label", "National ID: 12345678901"],
      ["generic resident permit label", "Resident permit: 12345678901"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detectTypes(detector, text)).not.toContain("QATAR_ID");
    });
  });

  describe("Kuwait Civil ID", () => {
    const detector = new OpenRedaction({ patterns: ["KUWAIT_CIVIL_ID"] });

    it.each([
      ["Kuwait Civil ID: 290101112345", "290101112345"],
      ["Kuwait national ID: 290101112345", "290101112345"],
      ["Civil ID: 290101112345", "290101112345"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([
        ["KUWAIT_CIVIL_ID", value],
      ]);
    });

    it.each([
      ["11 digits", "Kuwait ID: 29010111234"],
      ["month 13", "Kuwait Civil ID: 291301112345"],
      ["day 00", "Kuwait Civil ID: 290100112345"],
      ["day 32", "Kuwait Civil ID: 290132112345"],
      ["missing context", "290101112345"],
      ["unrelated context", "Number: 290101112345"],
      ["generic national ID label", "National ID: 290101112345"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detectTypes(detector, text)).not.toContain(
        "KUWAIT_CIVIL_ID",
      );
    });
  });

  describe("Bahrain CPR", () => {
    const detector = new OpenRedaction({ patterns: ["BAHRAIN_CPR"] });

    it.each([
      ["Bahrain CPR: 850101123", "850101123"],
      ["CPR: 850101123", "850101123"],
      ["Central Population Register: 850101123", "850101123"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([["BAHRAIN_CPR", value]]);
    });

    it.each([
      ["8 digits", "Bahrain CPR: 85010112"],
      ["month 13", "Bahrain CPR: 851301123"],
      ["day 00", "Bahrain CPR: 850100123"],
      ["day 32", "Bahrain CPR: 850132123"],
      ["missing context", "850101123"],
      ["unrelated context", "Random: 850101123"],
      ["generic national ID label", "National ID: 850101123"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detectTypes(detector, text)).not.toContain("BAHRAIN_CPR");
    });
  });

  describe("Oman Civil ID", () => {
    const detector = new OpenRedaction({ patterns: ["OMAN_CIVIL_ID"] });

    it.each([
      ["Oman Civil ID: 12345678", "12345678"],
      ["Muscat ID: 12345678", "12345678"],
      ["Omani national ID: 12345678", "12345678"],
      ["Omani ID: 12345678", "12345678"],
      ["Civil status card number: 12345678", "12345678"],
      ["Civil number: 12345678", "12345678"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([
        ["OMAN_CIVIL_ID", value],
      ]);
    });

    it.each([
      ["7 digits", "Oman Civil ID: 1234567"],
      ["9 digits", "Oman Civil ID: 123456789"],
      ["missing context", "12345678"],
      ["unrelated context", "Random: 12345678"],
      ["generic national ID label", "National ID: 12345678"],
      ["Thai national ID label", "Thai national ID: 12345678"],
      ["generic Civil ID label", "Civil ID: 12345678"],
      ["Romanian substring", "Romanian ID: 12345678"],
      ["woman substring", "Woman ID: 12345678"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detectTypes(detector, text)).not.toContain("OMAN_CIVIL_ID");
    });
  });

  describe("Jordan National ID", () => {
    const detector = new OpenRedaction({ patterns: ["JORDAN_NATIONAL_ID"] });

    it.each([
      ["Jordan national ID: 1234567890", "1234567890"],
      ["Jordanian ID: 1234567890", "1234567890"],
      ["Amman ID: 1234567890", "1234567890"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([
        ["JORDAN_NATIONAL_ID", value],
      ]);
    });

    it.each([
      ["9 digits", "Jordan national ID: 123456789"],
      ["11 digits", "Jordan national ID: 12345678901"],
      ["missing context", "1234567890"],
      ["unrelated context", "Random: 1234567890"],
      ["generic national ID label", "National ID: 1234567890"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detectTypes(detector, text)).not.toContain(
        "JORDAN_NATIONAL_ID",
      );
    });
  });

  describe("Lebanon National ID", () => {
    const detector = new OpenRedaction({ patterns: ["LEBANON_NATIONAL_ID"] });

    it.each([
      ["Lebanon national ID: 1234567", "1234567"],
      ["Lebanese ID: 12345678", "12345678"],
      ["Beirut ID: 1234567", "1234567"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([
        ["LEBANON_NATIONAL_ID", value],
      ]);
    });

    it.each([
      ["6 digits", "Lebanon national ID: 123456"],
      ["9 digits", "Lebanon national ID: 123456789"],
      ["missing context", "1234567"],
      ["unrelated context", "Random: 1234567"],
      ["generic national ID label", "National ID: 1234567"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detectTypes(detector, text)).not.toContain(
        "LEBANON_NATIONAL_ID",
      );
    });
  });

  describe("Classification and integration", () => {
    it("classifies each labelled Middle East identifier with the right type", async () => {
      const government = new OpenRedaction({ categories: ["government"] });
      // Separate records by more than the 50-character context window so an
      // adjacent label cannot unlock a different country's pattern.
      const separator = `\n${"=".repeat(80)}\n`;
      const text = [
        "UAE Emirates ID: 784-1990-1234567-6",
        "UAE VAT number: 100000000000003",
        "Saudi Arabia national ID: 1234567897",
        "Saudi VAT number: 300000000000003",
        "Israel Teudat Zehut: 123456782",
        "Turkey TC Kimlik No: 12345678950",
        "QID: 12345678901",
        "Kuwait Civil ID: 290101112345",
        "Bahrain CPR: 850101123",
        "Oman Civil ID: 12345678",
        "Jordan national ID: 1234567890",
        "Lebanon national ID: 1234567",
      ].join(separator);

      const found = await detectAll(government, text);

      expect(found).toContainEqual(["UAE_EMIRATES_ID", "784-1990-1234567-6"]);
      expect(found).toContainEqual(["UAE_VAT_NUMBER", "100000000000003"]);
      expect(found).toContainEqual(["SAUDI_NATIONAL_ID", "1234567897"]);
      expect(found).toContainEqual(["SAUDI_VAT_NUMBER", "300000000000003"]);
      expect(found).toContainEqual(["ISRAEL_ID", "123456782"]);
      expect(found).toContainEqual(["TURKEY_ID", "12345678950"]);
      expect(found).toContainEqual(["QATAR_ID", "12345678901"]);
      expect(found).toContainEqual(["KUWAIT_CIVIL_ID", "290101112345"]);
      expect(found).toContainEqual(["BAHRAIN_CPR", "850101123"]);
      expect(found).toContainEqual(["OMAN_CIVIL_ID", "12345678"]);
      expect(found).toContainEqual(["JORDAN_NATIONAL_ID", "1234567890"]);
      expect(found).toContainEqual(["LEBANON_NATIONAL_ID", "1234567"]);
    });

    it("does not let Saudi, Israel or Turkey labels claim other values", async () => {
      const government = new OpenRedaction({ categories: ["government"] });

      expect(
        await detectAll(government, "Saudi Arabia national ID: 1234567897"),
      ).toContainEqual(["SAUDI_NATIONAL_ID", "1234567897"]);
      expect(
        await detectTypes(government, "Saudi Arabia national ID: 1234567897"),
      ).not.toContain("JORDAN_NATIONAL_ID");

      expect(
        await detectTypes(government, "Israel Teudat Zehut: 123456782"),
      ).toEqual(["ISRAEL_ID"]);
      expect(
        await detectTypes(government, "Turkey TC Kimlik No: 12345678950"),
      ).toEqual(["TURKEY_ID"]);
    });

    it("does not let generic national ID labels claim checksum-valid values across countries", async () => {
      const government = new OpenRedaction({ categories: ["government"] });
      expect(
        await detectTypes(government, "Qatar national ID: 12345678950"),
      ).not.toContain("TURKEY_ID");
      expect(
        await detectTypes(government, "Jordan national ID: 1234567897"),
      ).not.toContain("SAUDI_NATIONAL_ID");
      expect(
        await detectTypes(government, "Thai national ID: 12345678"),
      ).not.toContain("OMAN_CIVIL_ID");
    });

    // Session 5 baseline regression: the generic "national ID" label used to
    // unlock OMAN_CIVIL_ID for an adjacent 8-digit IRD near-miss.
    it("does not let a generic national ID label unlock Oman for an unrelated 8-digit number", async () => {
      const government = new OpenRedaction({ categories: ["government"] });
      const text = "IRD number: 49091851\nThai national ID: 3-1006-02602-43-7";
      expect(await detectTypes(government, text)).not.toContain(
        "OMAN_CIVIL_ID",
      );
    });
  });

  describe("resources", () => {
    it("rejects many near-matching identifiers quickly", async () => {
      const detector = new OpenRedaction({
        patterns: [
          "UAE_EMIRATES_ID",
          "UAE_VAT_NUMBER",
          "SAUDI_NATIONAL_ID",
          "SAUDI_VAT_NUMBER",
          "ISRAEL_ID",
          "TURKEY_ID",
        ],
      });
      const nearMisses =
        "Emirates ID: 784-1990-1234567-1\n".repeat(200) +
        "UAE VAT number: 100000000000004\n".repeat(200) +
        "Saudi ID: 1234567890\n".repeat(200) +
        "Saudi VAT number: 300000000000004\n".repeat(200) +
        "Israeli ID: 123456780\n".repeat(200) +
        "TC Kimlik No: 12345678901\n".repeat(200);
      const start = performance.now();
      const result = await detector.detect(nearMisses);
      const elapsed = performance.now() - start;

      expect(result.detections).toEqual([]);
      expect(elapsed).toBeLessThan(1000);
    });
  });
});
