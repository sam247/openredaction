/**
 * Regression tests for Asia-Pacific identifiers.
 *
 * Every value is synthetic or an official documentation example. Check digits,
 * shapes, dates and contexts follow the rules recorded in
 * docs/RESEARCH_REGISTER.md (Sessions 4, 5 and 6).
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

  describe("Thailand national ID", () => {
    const detector = new OpenRedaction({ patterns: ["THAILAND_NATIONAL_ID"] });

    it.each([
      // Department of Provincial Administration data standard example.
      ["Thai national ID: 3-1006-02602-43-6", "3-1006-02602-43-6"],
      ["Thailand national ID: 3100602602436", "3100602602436"],
      ["เลขประจำตัวประชาชน: 3-1006-02602-43-6", "3-1006-02602-43-6"],
      ["บัตรประชาชน: 3 1006 02602 43 6", "3 1006 02602 43 6"],
      // Published worked example 1-2345-67890-12-1.
      ["Thai ID: 1-2345-67890-12-1", "1-2345-67890-12-1"],
      ["Thai national ID: 1234567890121", "1234567890121"],
      // Remainder 1 gives check digit 0 (synthetic).
      ["Thai national ID: 1100000000130", "1100000000130"],
      // 00-prefixed number assigned to registered foreign workers (BORA 2018).
      ["Thai national ID: 0010060260246", "0010060260246"],
      ["Thai ID: 0 0100 60260 24 6", "0 0100 60260 24 6"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([
        ["THAILAND_NATIONAL_ID", value],
      ]);
    });

    it.each([
      ["wrong check digit", "Thai national ID: 3-1006-02602-43-7"],
      ["wrong compact check digit", "Thai national ID: 3100602602437"],
      ["12 digits", "Thai national ID: 310060260243"],
      ["14 digits", "Thai national ID: 31006026024360"],
      ["missing context", "3100602602436"],
      ["unrelated context", "Phone: 3100602602436"],
      ["generic national ID label", "National ID: 3100602602436"],
      ["'thai' inside a word", "Thaix national ID: 3100602602436"],
      ["attached letter after value", "Thai national ID: 3100602602436A"],
      [
        "hyphen and digit after grouped value",
        "Thai national ID: 3-1006-02602-43-6-1",
      ],
      [
        "space and digit after grouped value",
        "Thai national ID: 3-1006-02602-43-6 1",
      ],
      [
        "prefixed digit before grouped value",
        "Thai national ID: 93-1006-02602-43-6",
      ],
      ["newline inside space grouping", "Thai national ID: 3 1006 02602\n43 6"],
      ["tab inside space grouping", "Thai national ID: 3\t1006\t02602\t43\t6"],
      [
        "non-breaking space grouping",
        "Thai national ID: 3\u00a01006\u00a002602\u00a043\u00a06",
      ],
      [
        "newline inside hyphen grouping",
        "Thai national ID: 3-1006-\n02602-43-6",
      ],
      ["double-space grouping", "Thai national ID: 3  1006 02602 43 6"],
      ["mixed separators", "Thai national ID: 3-1006 02602-43-6"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detectTypes(detector, text)).not.toContain(
        "THAILAND_NATIONAL_ID",
      );
    });

    it("does not match inside a longer number", async () => {
      expect(
        await detectTypes(detector, "Thai national ID: 93100602602436"),
      ).not.toContain("THAILAND_NATIONAL_ID");
    });

    it("redacts the detected value", async () => {
      const result = await detector.detect(
        "Thai national ID: 3-1006-02602-43-6",
      );
      expect(result.redacted).not.toContain("3-1006-02602-43-6");
    });
  });

  describe("Malaysia MyKad", () => {
    const detector = new OpenRedaction({ patterns: ["MALAYSIA_MYKAD"] });

    it.each([
      // Inland Revenue Board TIN document examples.
      ["Malaysia MyKad: 770625-01-5324", "770625-01-5324"],
      ["MyKad: 830913-13-5679", "830913-13-5679"],
      ["Malaysian IC: 900101-14-5678", "900101-14-5678"],
      ["Kad Pengenalan: 900101145678", "900101145678"],
      // 29 February 2000.
      ["MyKad: 000229-14-1234", "000229-14-1234"],
      // Place-of-birth codes from the JPN state and country tables.
      ["MyKad: 880101-60-4321", "880101-60-4321"],
      ["MyKad: 950901-89-4321", "950901-89-4321"],
      ["MyKad: 710101-71-4321", "710101-71-4321"],
      ["MyKad: 900101-82-4321", "900101-82-4321"],
      ["MyKad: 900101-59-4321", "900101-59-4321"],
      ["MyKad: 900101-99-4321", "900101-99-4321"],
      // Boundary codes of each JPN state and country range.
      ["MyKad: 900101-01-4321", "900101-01-4321"],
      ["MyKad: 900101-16-4321", "900101-16-4321"],
      ["MyKad: 900101-21-4321", "900101-21-4321"],
      ["MyKad: 900101-68-4321", "900101-68-4321"],
      ["MyKad: 900101-74-4321", "900101-74-4321"],
      ["MyKad: 900101-79-4321", "900101-79-4321"],
      ["MyKad: 900101-83-4321", "900101-83-4321"],
      ["MyKad: 900101-93-4321", "900101-93-4321"],
      ["MyKad: 900101-98-4321", "900101-98-4321"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([
        ["MALAYSIA_MYKAD", value],
      ]);
    });

    it.each([
      ["unlisted place code 00", "MyKad: 900101-00-1234"],
      ["unlisted place code 17", "MyKad: 900101-17-1234"],
      ["unlisted place code 20", "MyKad: 900101-20-1234"],
      ["unlisted place code 69", "MyKad: 900101-69-1234"],
      ["unlisted place code 70", "MyKad: 900101-70-1234"],
      ["unlisted place code 73", "MyKad: 900101-73-1234"],
      ["unlisted place code 80", "MyKad: 900101-80-1234"],
      ["unlisted place code 81", "MyKad: 900101-81-1234"],
      ["unlisted place code 94", "MyKad: 900101-94-1234"],
      ["unlisted place code 97", "MyKad: 900101-97-1234"],
      ["month 13", "MyKad: 901301-14-5678"],
      ["month 00", "MyKad: 900001-14-5678"],
      ["day 00", "MyKad: 900100-14-5678"],
      ["31 April", "MyKad: 900431-14-5678"],
      ["29 February 1999", "MyKad: 990229-14-5678"],
      ["29 February 2001", "MyKad: 010229-14-5678"],
      ["11 digits", "MyKad: 900101-14-567"],
      ["13 digits", "MyKad: 900101-14-56789"],
      ["missing context", "900101-14-5678"],
      ["generic IC number label", "IC number: 900101-14-5678"],
      ["generic national ID label", "National ID: 900101-14-5678"],
      ["Singapore NRIC context", "Singapore NRIC: 900101-14-5678"],
      ["space grouping", "MyKad: 900101 14 5678"],
      ["newline grouping", "MyKad: 900101-14-\n5678"],
      ["attached letter after value", "MyKad: 900101-14-5678A"],
      ["hyphen and digit after value", "MyKad: 900101-14-5678-9"],
      ["space and digit after value", "MyKad: 900101-14-5678 9"],
      ["compact inside longer digits", "MyKad: 9001011456789"],
      ["prefixed digit before value", "MyKad: 9900101-14-5678"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detectTypes(detector, text)).not.toContain("MALAYSIA_MYKAD");
    });

    it("does not match inside a longer number", async () => {
      expect(await detectTypes(detector, "MyKad: 1900101145678")).not.toContain(
        "MALAYSIA_MYKAD",
      );
    });

    it("redacts the detected value", async () => {
      const result = await detector.detect("Malaysia MyKad: 900101-14-5678");
      expect(result.redacted).not.toContain("900101-14-5678");
    });
  });

  describe("South Korean RRN", () => {
    const detector = new OpenRedaction({ patterns: ["SOUTH_KOREAN_RRN"] });

    it.each([
      // Last digit 7 does not match the retired mod-11 check digit (8).
      ["Korean RRN: 900101-1234567", "900101-1234567"],
      // Pre-2020 form whose retired check digit is valid.
      ["RRN: 900101-1234568", "900101-1234568"],
      // 29 February 2000 with the 2000s sex/century digit.
      ["Korea resident registration number: 000229-3123456", "000229-3123456"],
      // 1900s female sex digit 2.
      ["Korean RRN: 850101-2123456", "850101-2123456"],
      ["주민등록번호: 050615-4123456", "050615-4123456"],
      ["Korean RRN: 9001011234567", "9001011234567"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([
        ["SOUTH_KOREAN_RRN", value],
      ]);
    });

    it.each([
      ["month 13", "Korean RRN: 901301-1234567"],
      ["day 00", "Korean RRN: 900100-1234567"],
      ["31 April", "Korean RRN: 900431-1234567"],
      ["29 February 1999", "Korean RRN: 990231-1234567"],
      ["29 February 1900 with 1900s sex digit", "Korean RRN: 000229-1234567"],
      ["sex digit 0", "Korean RRN: 900101-0234567"],
      ["sex digit 5", "Korean RRN: 900101-5234567"],
      ["sex digit 8", "Korean RRN: 900101-8234567"],
      ["12 digits", "Korean RRN: 900101-123456"],
      ["14 digits", "Korean RRN: 900101-12345678"],
      ["missing context", "900101-1234567"],
      ["generic national ID label", "National ID: 900101-1234567"],
      ["unrelated context", "Phone: 900101-1234567"],
      ["space separator", "Korean RRN: 900101 1234567"],
      ["newline grouping", "Korean RRN: 900101-\n1234567"],
      ["attached letter after value", "Korean RRN: 900101-1234567A"],
      ["hyphen and digit after value", "Korean RRN: 900101-1234567-8"],
      ["space and digit after value", "Korean RRN: 900101-1234567 8"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detectTypes(detector, text)).not.toContain(
        "SOUTH_KOREAN_RRN",
      );
    });

    it("does not match inside a longer number", async () => {
      expect(
        await detectTypes(detector, "Korean RRN: 19001011234567"),
      ).not.toContain("SOUTH_KOREAN_RRN");
    });

    it("redacts the detected value", async () => {
      const result = await detector.detect("Korean RRN: 900101-1234567");
      expect(result.redacted).not.toContain("900101-1234567");
    });
  });

  describe("Australian Medicare card number", () => {
    const detector = new OpenRedaction({ patterns: ["AUSTRALIAN_MEDICARE"] });

    it.each([
      // ADHA Appendix E worked example (check digit 0, issue number 1).
      ["Medicare number: 2123 45670 1", "2123 45670 1"],
      ["Australian Medicare card: 2123456701", "2123456701"],
      // Synthetic card 61234512 with check digit 4 and issue number 1.
      ["Medicare card number: 6123 45124 1", "6123 45124 1"],
      ["AU Medicare: 6123451241", "6123451241"],
      // Reissued card with the highest issue number.
      ["Medicare number: 2123 45670 9", "2123 45670 9"],
    ])("detects valid %s", async (text, value) => {
      expect(await detectAll(detector, text)).toEqual([
        ["AUSTRALIAN_MEDICARE", value],
      ]);
    });

    it.each([
      ["wrong check digit", "Medicare number: 2123 45671 1"],
      ["wrong check digit compact", "Medicare number: 2123456711"],
      ["first digit 1", "Medicare number: 1123 45670 1"],
      ["first digit 7", "Medicare number: 7123 45670 1"],
      ["issue number 0", "Medicare number: 2123 45670 0"],
      ["9 digits", "Medicare number: 2123 45670"],
      ["11 digits", "Medicare number: 21234567012"],
      ["newline grouping", "Medicare number: 2123\n45670 1"],
      ["tab grouping", "Medicare number: 2123\t45670 1"],
      ["double space grouping", "Medicare number: 2123  45670 1"],
      ["partial grouping", "Medicare number: 2123 456701"],
      ["missing context", "2123 45670 1"],
      ["unrelated context", "Phone: 2123 45670 1"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detectTypes(detector, text)).not.toContain(
        "AUSTRALIAN_MEDICARE",
      );
    });

    it("does not match inside a longer number", async () => {
      expect(
        await detectTypes(detector, "Medicare number: 212345670199"),
      ).not.toContain("AUSTRALIAN_MEDICARE");
    });

    it("redacts the detected value", async () => {
      const result = await detector.detect("Medicare number: 2123 45670 1");
      expect(result.redacted).not.toContain("2123 45670 1");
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
        "Medicare number: 2123 45670 1",
        "IRD number: 49091850",
        "Indonesia NIK: 3101011505980001",
        "Thai national ID: 3-1006-02602-43-6",
        "Malaysia MyKad: 900101-14-5678",
        "Korean RRN: 900101-1234567",
      ].join(separator);

      const found = await detectAll(government, text);

      expect(found).toContainEqual(["JAPANESE_MY_NUMBER", "123456789018"]);
      expect(found).toContainEqual([
        "JAPANESE_CORPORATE_NUMBER",
        "8700110005901",
      ]);
      expect(found).toContainEqual(["AUSTRALIAN_MEDICARE", "2123 45670 1"]);
      expect(found).toContainEqual(["NEW_ZEALAND_IRD", "49091850"]);
      expect(found).toContainEqual(["INDONESIA_NIK", "3101011505980001"]);
      expect(found).toContainEqual([
        "THAILAND_NATIONAL_ID",
        "3-1006-02602-43-6",
      ]);
      expect(found).toContainEqual(["MALAYSIA_MYKAD", "900101-14-5678"]);
      expect(found).toContainEqual(["SOUTH_KOREAN_RRN", "900101-1234567"]);
      expect(
        found.filter(([type]) => type === "JAPANESE_MY_NUMBER"),
      ).toHaveLength(1);
      expect(
        found.filter(([type]) => type === "JAPANESE_CORPORATE_NUMBER"),
      ).toHaveLength(1);
      expect(
        found.filter(([type]) => type === "THAILAND_NATIONAL_ID"),
      ).toHaveLength(1);
      expect(found.filter(([type]) => type === "MALAYSIA_MYKAD")).toHaveLength(
        1,
      );
      expect(
        found.filter(([type]) => type === "SOUTH_KOREAN_RRN"),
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
          "AUSTRALIAN_MEDICARE",
          "NEW_ZEALAND_IRD",
          "INDONESIA_NIK",
          "THAILAND_NATIONAL_ID",
          "MALAYSIA_MYKAD",
          "SOUTH_KOREAN_RRN",
        ],
      });
      const nearMisses =
        "My Number: 123456789010\n".repeat(150) +
        "Corporate Number: 8700110005902\n".repeat(150) +
        "Medicare number: 2123 45671 1\n".repeat(150) +
        "IRD number: 49091851\n".repeat(150) +
        "Indonesia NIK: 4101011505980001\n".repeat(150) +
        "Thai national ID: 3-1006-02602-43-7\n".repeat(150) +
        "Malaysia MyKad: 900101-17-5678\n".repeat(150) +
        "Korean RRN: 900101-5234567\n".repeat(150);
      const start = performance.now();
      const result = await detector.detect(nearMisses);
      const elapsed = performance.now() - start;

      expect(result.detections).toEqual([]);
      expect(elapsed).toBeLessThan(1000);
    });
  });
});
