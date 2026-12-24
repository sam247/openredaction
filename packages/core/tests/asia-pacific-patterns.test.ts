/**
 * Regression tests for Asia-Pacific identifiers.
 *
 * Every value is synthetic or an official documentation example. Check digits,
 * shapes, dates and contexts follow the rules recorded in
 * docs/RESEARCH_REGISTER.md (Session 4).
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

describe("Asia-Pacific ID detection", () => {
  describe("Japan My Number (individual number)", () => {
    const detector = new OpenRedaction({ patterns: ["JAPANESE_MY_NUMBER"] });

    it.each([
      // Ordinance No. 85 of 2014 worked example (11-digit 12345678901).
      ["My Number: 123456789018", "123456789018"],
      ["Japanese My Number: 123456789018", "123456789018"],
      // python-stdnum documentation example.
      ["My Number: 621498320257", "621498320257"],
      ["My Number: 6214 9832 0257", "6214 9832 0257"],
      ["マイナンバー: 123456789018", "123456789018"],
      ["個人番号: 123456789018", "123456789018"],
      // Remainder 0 gives check digit 0 (11000000000 * weights mod 11 = 0).
      ["My Number: 110000000000", "110000000000"],
      // Remainder 1 also gives check digit 0 (10000010000 mod 11 = 1).
      ["My Number: 100000100000", "100000100000"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([
        ["JAPANESE_MY_NUMBER", value],
      ]);
    });

    it.each([
      [
        "old Luhn-like fixture with wrong check digit",
        "My Number: 123456789010",
      ],
      ["wrong check digit 9 (expected 8)", "My Number: 123456789019"],
      ["wrong check digit 1 for remainder 0", "My Number: 110000000001"],
      ["11 digits", "My Number: 12345678901"],
      ["13 digits", "My Number: 1234567890180"],
      ["missing context", "123456789018"],
      ["unrelated context", "Phone: 123456789018"],
      ["'my' + arbitrary character + 'number'", "MyXnumber: 123456789018"],
      ["16-digit grouped card number", "My Number: 1234 5678 9018 7654"],
      [
        "double-spaced longer sequence after value",
        "My Number: 1234 5678 9018  7654",
      ],
      [
        "double-spaced longer sequence before value",
        "My Number: 7654  1234 5678 9018",
      ],
      ["hyphen and digits after value", "My Number: 123456789018-7654"],
      ["space and digits after value", "My Number: 123456789018 7654"],
      ["newline grouping", "My Number: 1234\n5678\n9018"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detectTypes(detector, text)).not.toContain(
        "JAPANESE_MY_NUMBER",
      );
    });

    it("does not match inside a longer number", async () => {
      expect(
        await detectTypes(detector, "My Number: 1123456789018"),
      ).not.toContain("JAPANESE_MY_NUMBER");
      expect(
        await detectTypes(detector, "My Number: 1234567890181"),
      ).not.toContain("JAPANESE_MY_NUMBER");
    });

    it("redacts the detected value", async () => {
      const result = await detector.detect("My Number: 123456789018");
      expect(result.redacted).not.toContain("123456789018");
    });
  });

  describe("Japan Corporate Number", () => {
    const detector = new OpenRedaction({
      patterns: ["JAPANESE_CORPORATE_NUMBER"],
    });

    it.each([
      // National Tax Agency check-digit example (base 700110005901).
      ["Corporate Number: 8700110005901", "8700110005901"],
      // National Tax Agency's own published Corporate Number.
      ["Corporate Number: 7000012050002", "7000012050002"],
      ["法人番号: 8700110005901", "8700110005901"],
      ["法人番号 7000012050002", "7000012050002"],
      ["法人番号：8700110005901", "8700110005901"],
      ["Houjin Bangou: 8700110005901", "8700110005901"],
      // Notification-slip display grouping: 1-4-4-4.
      ["Corporate Number: 8-7001-1000-5901", "8-7001-1000-5901"],
      // Synthetic base 123456789012 has check digit 7.
      ["Corporate Number: 7123456789012", "7123456789012"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([
        ["JAPANESE_CORPORATE_NUMBER", value],
      ]);
    });

    it.each([
      ["wrong check digit 2", "Corporate Number: 8700110005902"],
      [
        "check digit 0 (computed digits are always 1-9)",
        "Corporate Number: 0700110005901",
      ],
      ["wrong synthetic check digit", "Corporate Number: 7123456789013"],
      ["12 digits", "Corporate Number: 700110005901"],
      ["14 digits", "Corporate Number: 87001100059010"],
      ["missing label", "8700110005901"],
      ["unrelated label", "Number: 8700110005901"],
      ["space and digit after value", "Corporate Number: 8700110005901 7"],
      ["hyphen and digit after value", "Corporate Number: 8700110005901-7"],
      ["newline inside label", "Corporate\nNumber: 8700110005901"],
      ["newline after Japanese label", "法人番号\n8700110005901"],
      ["newline inside grouped value", "Corporate Number: 8-7001-\n1000-5901"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detectTypes(detector, text)).not.toContain(
        "JAPANESE_CORPORATE_NUMBER",
      );
    });

    it("does not match inside a longer number", async () => {
      expect(
        await detectTypes(detector, "Corporate Number: 18700110005901"),
      ).not.toContain("JAPANESE_CORPORATE_NUMBER");
    });

    it("redacts the detected value", async () => {
      const result = await detector.detect("Corporate Number: 8700110005901");
      expect(result.redacted).not.toContain("8700110005901");
    });
  });

  describe("New Zealand IRD number", () => {
    const detector = new OpenRedaction({ patterns: ["NEW_ZEALAND_IRD"] });

    it.each([
      // Inland Revenue specification examples 1-4.
      ["IRD number: 49091850", "49091850"],
      ["IRD number: 35901981", "35901981"],
      ["IRD number: 49098576", "49098576"],
      ["IRD number: 136410132", "136410132"],
      ["IRD No. 49091850", "49091850"],
      ["IRD No.: 136-410-132", "136-410-132"],
      // Grouped display forms: 2-3-3 for eight digits, 3-3-3 for nine.
      ["IRD number: 49-091-850", "49-091-850"],
      ["IRD number: 136-410-132", "136-410-132"],
      // Leading zero accepted for the nine-digit field form.
      ["IRD number: 049091850", "049091850"],
      ["IRD number: 049-091-850", "049-091-850"],
      // New 2026 upper limit (above the old 150,000,000 limit).
      ["IRD number: 150000009", "150000009"],
      ["Inland Revenue IRD number: 199999990", "199999990"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([
        ["NEW_ZEALAND_IRD", value],
      ]);
    });

    it.each([
      ["wrong check digit", "IRD number: 49091851"],
      ["specification invalid example 5", "IRD number: 136410133"],
      ["7 digits (specification example 6)", "IRD number: 9125568"],
      ["10 digits", "IRD number: 490918500"],
      ["valid checksum below the 10,000,000 range", "IRD number: 09999996"],
      ["valid checksum above the 200,000,000 range", "IRD number: 200000005"],
      ["missing IRD label", "New Zealand tax number: 49091850"],
      ["the number alone", "49091850"],
      ["hyphen and digit after grouped value", "IRD number: 136-410-132-9"],
      ["hyphen and digit after compact value", "IRD number: 49091850-1"],
      ["space and digit after value", "IRD number: 49091850 1"],
      ["newline inside label", "IRD\nnumber: 49091850"],
      ["newline inside grouped value", "IRD number: 136-410-\n132"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detectTypes(detector, text)).not.toContain(
        "NEW_ZEALAND_IRD",
      );
    });

    it("does not match inside a longer number", async () => {
      expect(
        await detectTypes(detector, "IRD number: 1490918500"),
      ).not.toContain("NEW_ZEALAND_IRD");
    });

    it("redacts the detected value", async () => {
      const result = await detector.detect("IRD number: 49091850");
      expect(result.redacted).not.toContain("49091850");
    });
  });

  describe("Indonesia NIK", () => {
    const detector = new OpenRedaction({ patterns: ["INDONESIA_NIK"] });

    it.each([
      ["Indonesia NIK: 3101011505980001", "3101011505980001"],
      // Female birth date: 15 + 40 = 55.
      ["NIK: 3101015505980001", "3101015505980001"],
      // 29 February 1996.
      ["KTP: 3101012902960001", "3101012902960001"],
      // Province 96 (Papua Barat Daya), 31 August 2023.
      ["Nomor Induk Kependudukan: 9601013108230001", "9601013108230001"],
      // NIT for a citizen abroad: 99 + country 123 + representative 4.
      ["NIT: 9912341505980001", "9912341505980001"],
      ["Indonesian national ID: 3101011505980001", "3101011505980001"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([
        ["INDONESIA_NIK", value],
      ]);
    });

    it.each([
      ["15 digits", "Indonesia NIK: 310101150598000"],
      ["17 digits", "Indonesia NIK: 31010115059800010"],
      ["unknown province 41", "Indonesia NIK: 4101011505980001"],
      ["unknown province 97", "Indonesia NIK: 9701011505980001"],
      ["unknown NIT prefix 98", "Indonesia NIK: 9812341505980001"],
      ["month 13", "Indonesia NIK: 3101011513980001"],
      ["day 32", "Indonesia NIK: 3101013205980001"],
      ["day part 40", "Indonesia NIK: 3101014005980001"],
      ["female day part 72 (day 32 + 40)", "Indonesia NIK: 3101017205980001"],
      ["31 April", "Indonesia NIK: 3101013104980001"],
      ["29 February 2099", "Indonesia NIK: 3101012902990001"],
      ["missing context", "3101011505980001"],
      ["generic national ID label", "National ID: 3101011505980001"],
      ["'nik' inside a word", "Nikon: 3101011505980001"],
      ["hyphen and digit after value", "Indonesia NIK: 3101011505980001-1"],
      [
        "longer spaced sequence before value",
        "Indonesia NIK: 1234 3101011505980001",
      ],
    ])("rejects %s", async (_reason, text) => {
      expect(await detectTypes(detector, text)).not.toContain("INDONESIA_NIK");
    });

    it("does not match inside a longer number", async () => {
      expect(
        await detectTypes(detector, "Indonesia NIK: 13101011505980001"),
      ).not.toContain("INDONESIA_NIK");
    });

    it("redacts the detected value", async () => {
      const result = await detector.detect("Indonesia NIK: 3101011505980001");
      expect(result.redacted).not.toContain("3101011505980001");
    });
  });

  describe("Classification and integration", () => {
    it("classifies each labelled Asia-Pacific identifier with the right type", async () => {
      const government = new OpenRedaction({ categories: ["government"] });
      // Separate records by more than the 50-character context window so an
      // adjacent label cannot unlock a different country's pattern.
      const separator = `\n${"=".repeat(80)}\n`;
      const text = [
        "My Number: 123456789018",
        "Corporate Number: 8700110005901",
        "IRD number: 49091850",
        "Indonesia NIK: 3101011505980001",
      ].join(separator);

      const found = await detectAll(government, text);

      expect(found).toContainEqual(["JAPANESE_MY_NUMBER", "123456789018"]);
      expect(found).toContainEqual([
        "JAPANESE_CORPORATE_NUMBER",
        "8700110005901",
      ]);
      expect(found).toContainEqual(["NEW_ZEALAND_IRD", "49091850"]);
      expect(found).toContainEqual(["INDONESIA_NIK", "3101011505980001"]);
      expect(
        found.filter(([type]) => type === "JAPANESE_MY_NUMBER"),
      ).toHaveLength(1);
      expect(
        found.filter(([type]) => type === "JAPANESE_CORPORATE_NUMBER"),
      ).toHaveLength(1);
    });

    it("keeps the 12-digit and 13-digit Japan shapes separate", async () => {
      const government = new OpenRedaction({ categories: ["government"] });

      expect(
        await detectTypes(government, "Corporate Number: 8700110005901"),
      ).toEqual(["JAPANESE_CORPORATE_NUMBER"]);
      expect(await detectTypes(government, "My Number: 123456789018")).toEqual([
        "JAPANESE_MY_NUMBER",
      ]);
      expect(
        await detectTypes(government, "Indonesia NIK: 3101011505980001"),
      ).not.toContain("JAPANESE_MY_NUMBER");
    });
  });

  describe("resources", () => {
    it("rejects many near-matching identifiers quickly", async () => {
      const detector = new OpenRedaction({
        patterns: [
          "JAPANESE_MY_NUMBER",
          "JAPANESE_CORPORATE_NUMBER",
          "NEW_ZEALAND_IRD",
          "INDONESIA_NIK",
        ],
      });
      const nearMisses =
        "My Number: 123456789010\n".repeat(150) +
        "Corporate Number: 8700110005902\n".repeat(150) +
        "IRD number: 49091851\n".repeat(150) +
        "Indonesia NIK: 4101011505980001\n".repeat(150);
      const start = performance.now();
      const result = await detector.detect(nearMisses);
      const elapsed = performance.now() - start;

      expect(result.detections).toEqual([]);
      expect(elapsed).toBeLessThan(1000);
    });
  });
});
