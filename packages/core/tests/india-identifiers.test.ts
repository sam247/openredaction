/**
 * Tests for Indian identifier validators and detection patterns not covered by
 * the Aadhaar and PAN test files: EPIC (voter ID), driving licence, passport,
 * ABHA and UAN.
 * All values are synthetic strings constructed for these tests. They are not
 * real identifiers and do not prove that any authority issued them.
 */

import { describe, expect, it } from "vitest";
import { OpenRedaction } from "../src/detector";
import {
  validateIndianABHA,
  validateIndianDrivingLicense,
  validateIndianEPIC,
  validateIndianPassport,
  validateIndianUAN,
} from "../src/validators";

const epicShield = new OpenRedaction({ patterns: ["INDIAN_EPIC"] });
const dlShield = new OpenRedaction({
  patterns: ["INDIAN_DRIVING_LICENSE"],
});
const passportShield = new OpenRedaction({ patterns: ["INDIAN_PASSPORT"] });
const abhaShield = new OpenRedaction({ patterns: ["INDIAN_ABHA"] });
const uanShield = new OpenRedaction({ patterns: ["INDIAN_UAN"] });

async function detect(
  shield: OpenRedaction,
  type: string,
  text: string,
): Promise<string[]> {
  const result = await shield.detect(text);
  return result.detections.filter((d) => d.type === type).map((d) => d.value);
}

describe("Indian EPIC (voter ID)", () => {
  describe("validateIndianEPIC", () => {
    it.each(["SYN1234567", "SYN0000001", "SYN7654321"])(
      "accepts synthetic EPIC %s",
      (value) => {
        expect(validateIndianEPIC(value)).toBe(true);
      },
    );

    it("accepts a lowercase spelling", () => {
      expect(validateIndianEPIC("syn1234567")).toBe(true);
    });

    it.each([
      ["six-digit serial", "SYN123456"],
      ["eight-digit serial", "SYN12345678"],
      ["two letters", "SY1234567"],
      ["four letters", "SYNT1234567"],
      ["letter in the serial", "SYN12345A7"],
      ["hyphenated value", "SYN-1234567"],
      ["spaced value", "SYN 1234567"],
      ["empty value", ""],
    ])("rejects %s", (_reason, value) => {
      expect(validateIndianEPIC(value)).toBe(false);
    });
  });

  describe("INDIAN_EPIC detection", () => {
    it.each([
      ["EPIC label", "EPIC: SYN1234567", "SYN1234567"],
      ["EPIC number label", "EPIC number SYN0000001", "SYN0000001"],
      ["lowercase label and value", "epic no. syn7654321", "syn7654321"],
      ["uppercase label, lowercase value", "EPIC: syn1234567", "syn1234567"],
      ["voter label", "Voter ID SYN0000001", "SYN0000001"],
      [
        "elector photo identity card",
        "Elector Photo Identity Card SYN7654321",
        "SYN7654321",
      ],
      [
        "election commission context",
        "Election Commission voter roll SYN1234567",
        "SYN1234567",
      ],
      ["Indian context", "Indian voter SYN0000001", "SYN0000001"],
      ["Hindi context", "मतदाता पहचान पत्र SYN1234567", "SYN1234567"],
      ["lowercase epic label with colon", "epic: SYN1234567", "SYN1234567"],
    ])("detects a synthetic EPIC in %s", async (_label, text, expected) => {
      expect(await detect(epicShield, "INDIAN_EPIC", text)).toEqual([expected]);
    });

    it("detects multiple EPIC values in one text", async () => {
      const text = "EPIC: SYN1234567 and Voter ID SYN0000001";
      expect(await detect(epicShield, "INDIAN_EPIC", text)).toEqual([
        "SYN1234567",
        "SYN0000001",
      ]);
    });

    it("detects an EPIC followed by punctuation and digits", async () => {
      const text = "EPIC: SYN1234567, roll 2026";
      expect(await detect(epicShield, "INDIAN_EPIC", text)).toEqual([
        "SYN1234567",
      ]);
    });

    it("detects EPIC values across line breaks", async () => {
      const text =
        "EPIC: SYN1234567\nVoter ID: SYN0000001\nElector: SYN7654321";
      expect(await detect(epicShield, "INDIAN_EPIC", text)).toEqual([
        "SYN1234567",
        "SYN0000001",
        "SYN7654321",
      ]);
    });

    it("redacts the detected value", async () => {
      const result = await epicShield.detect("EPIC: SYN1234567");
      expect(result.redacted).not.toContain("SYN1234567");
      expect(result.redacted).not.toContain("1234567");
    });

    it("is available in the government category", async () => {
      const government = new OpenRedaction({ categories: ["government"] });
      const result = await government.detect("EPIC: SYN1234567");
      expect(
        result.detections.some(
          (d) => d.type === "INDIAN_EPIC" && d.value === "SYN1234567",
        ),
      ).toBe(true);
    });

    it("requires EPIC, voter or India context", async () => {
      expect(
        await detect(epicShield, "INDIAN_EPIC", "Reference SYN1234567"),
      ).toEqual([]);
    });

    it.each([
      ["lowercase prose", "An epic movie SYN1234567"],
      ["uppercase prose", "EPIC movie SYN1234567"],
      ["unrelated acronym", "EPIC GAMES user SYN1234567"],
    ])(
      "does not treat unlabeled EPIC in %s as context",
      async (_label, text) => {
        expect(await detect(epicShield, "INDIAN_EPIC", text)).toEqual([]);
      },
    );

    it.each([
      ["six-digit serial", "EPIC: SYN123456"],
      ["eight-digit serial", "EPIC: SYN12345678"],
      ["two letters", "EPIC: SY1234567"],
      ["four letters", "EPIC: SYNT1234567"],
      ["letter in the serial", "EPIC: SYN12345A7"],
      ["hyphenated value", "EPIC: SYN-1234567"],
      ["spaced value", "EPIC: SYN 1234567"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detect(epicShield, "INDIAN_EPIC", text)).toEqual([]);
    });

    it.each([
      ["prefix letter", "EPIC: XSYN1234567"],
      ["suffix letter", "EPIC: SYN1234567X"],
      ["prefix digit", "EPIC: 1SYN1234567"],
      ["prefix underscore", "EPIC: _SYN1234567"],
      ["suffix underscore", "EPIC: SYN1234567_1"],
      ["hyphen and digit continuation", "EPIC: SYN1234567-8"],
    ])("does not match with %s", async (_label, text) => {
      expect(await detect(epicShield, "INDIAN_EPIC", text)).toEqual([]);
    });

    it("scales roughly linearly on many non-context EPIC candidates", async () => {
      // Each block matches the regex and validator, then fails the context
      // check. Verified with a bounded test command (256 MiB heap via
      // NODE_OPTIONS, 30 s timeout); this test reports relative scaling only.
      const build = (count: number) => "SYN1234567 ".repeat(count);

      const measure = async (count: number) => {
        const start = performance.now();
        const result = await epicShield.detect(build(count));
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

describe("Indian driving licence", () => {
  describe("validateIndianDrivingLicense", () => {
    it.each([
      ["legacy contiguous", "MH1420110000001"],
      ["legacy hyphen after state", "MH-1420110000001"],
      ["legacy space after RTO", "MH14 20110000001"],
      ["legacy non-breaking space", "MH14\u00A020110000001"],
      ["current contiguous", "MH12N20260000017"],
      ["current authority letters", "MHABN20261234567"],
      ["current R issue type", "MH12R20260000017"],
      ["current D issue type", "MH12D20260000017"],
      ["current VIZ layout", "MH12N-2026-0000017"],
      ["current VIZ layout with letters", "MHABN-2026-1234567"],
    ])("accepts %s", (_label, value) => {
      expect(validateIndianDrivingLicense(value)).toBe(true);
    });

    it("accepts lowercase forms", () => {
      expect(validateIndianDrivingLicense("mh1420110000001")).toBe(true);
      expect(validateIndianDrivingLicense("mh12n-2026-0000017")).toBe(true);
    });

    it.each([
      ["14-character legacy value", "MH142011000000"],
      ["16-digit legacy value", "MH14201100000019"],
      ["wrong issue type X", "MH12X20260000017"],
      ["missing check digit", "MH12N2026000001"],
      ["letter as check digit", "MH12N2026000001C"],
      ["two letters as check digit", "MH12N2026000001AB"],
      ["multiple hyphens", "MH-14-2011-0000001"],
      ["hyphen after RTO code", "MH14-20110000001"],
      ["space after state code", "MH 1420110000001"],
      ["letter in legacy serial", "MH142011000000A"],
      ["digits as state code", "121420110000001"],
      ["Unicode line separator in spaced form", "MH14\u202820110000001"],
      ["empty value", ""],
    ])("rejects %s", (_reason, value) => {
      expect(validateIndianDrivingLicense(value)).toBe(false);
    });
  });

  describe("INDIAN_DRIVING_LICENSE detection", () => {
    it.each([
      [
        "Driving Licence label, legacy contiguous",
        "Driving Licence: MH1420110000001",
        "MH1420110000001",
      ],
      [
        "Driving License No. label, legacy hyphen",
        "Driving License No. MH-1420110000001",
        "MH-1420110000001",
      ],
      [
        "lowercase label, legacy space",
        "driving licence number MH14 20110000001",
        "MH14 20110000001",
      ],
      [
        "legacy non-breaking space",
        "Driving Licence: MH14\u00A020110000001",
        "MH14\u00A020110000001",
      ],
      [
        "Driver's License label, current VIZ layout",
        "Driver's License: MH12N-2026-0000017",
        "MH12N-2026-0000017",
      ],
      [
        "DL No label, current contiguous",
        "DL No: MH12N20260000017",
        "MH12N20260000017",
      ],
      [
        "DL No. label, VIZ layout with letters",
        "DL No. MHABN-2026-1234567",
        "MHABN-2026-1234567",
      ],
      [
        "DL: label, current format with letters",
        "DL: MHABN20261234567",
        "MHABN20261234567",
      ],
      [
        "Indian driving licence context",
        "Indian driving licence MH12R20260000017",
        "MH12R20260000017",
      ],
      [
        "Parivahan context",
        "Parivahan portal shows MH1420110000001",
        "MH1420110000001",
      ],
      [
        "Sarathi context",
        "Sarathi application MH-1420110000001",
        "MH-1420110000001",
      ],
      ["RTO context", "RTO record MH14 20110000001", "MH14 20110000001"],
      [
        "motor driving context",
        "motor driving licence MH12D20260000017",
        "MH12D20260000017",
      ],
      ["lowercase value", "DL number: mh1420110000001", "mh1420110000001"],
    ])("detects a synthetic DL in %s", async (_label, text, expected) => {
      expect(await detect(dlShield, "INDIAN_DRIVING_LICENSE", text)).toEqual([
        expected,
      ]);
    });

    it("detects a DL value after a state-code-prefixed label", async () => {
      const text = "DL-1420110012345, Driving Licence record";
      expect(await detect(dlShield, "INDIAN_DRIVING_LICENSE", text)).toEqual([
        "DL-1420110012345",
      ]);
    });

    it("detects multiple DL values in one text", async () => {
      const text = "Driving Licence: MH1420110000001; RTO MH12N-2026-0000017";
      expect(await detect(dlShield, "INDIAN_DRIVING_LICENSE", text)).toEqual([
        "MH1420110000001",
        "MH12N-2026-0000017",
      ]);
    });

    it("detects a DL followed by punctuation and digits", async () => {
      const text = "Driving Licence: MH1420110000001, valid until 2036";
      expect(await detect(dlShield, "INDIAN_DRIVING_LICENSE", text)).toEqual([
        "MH1420110000001",
      ]);
    });

    it("detects DL values across line breaks", async () => {
      const text =
        "Driving Licence: MH1420110000001\nRTO: MH-1420110000001\nDL No: MH12N20260000017";
      expect(await detect(dlShield, "INDIAN_DRIVING_LICENSE", text)).toEqual([
        "MH1420110000001",
        "MH-1420110000001",
        "MH12N20260000017",
      ]);
    });

    it("redacts the detected value", async () => {
      const result = await dlShield.detect("Driving Licence: MH1420110000001");
      expect(result.redacted).not.toContain("MH1420110000001");
      expect(result.redacted).not.toContain("0000001");
    });

    it("is available in the government category", async () => {
      const government = new OpenRedaction({ categories: ["government"] });
      const result = await government.detect(
        "Driving Licence: MH1420110000001",
      );
      expect(
        result.detections.some(
          (d) =>
            d.type === "INDIAN_DRIVING_LICENSE" &&
            d.value === "MH1420110000001",
        ),
      ).toBe(true);
    });

    it("requires driving-licence or India context", async () => {
      expect(
        await detect(
          dlShield,
          "INDIAN_DRIVING_LICENSE",
          "Reference MH1420110000001",
        ),
      ).toEqual([]);
    });

    it("does not unlock from a DL- prefixed value alone", async () => {
      expect(
        await detect(dlShield, "INDIAN_DRIVING_LICENSE", "DL-1420110012345"),
      ).toEqual([]);
    });

    it.each([
      ["wrong issue type X", "Driving Licence: MH12X20260000017"],
      ["letter as check digit", "Driving Licence: MH12N2026000001C"],
      ["missing check digit", "Driving Licence: MH12N2026000001"],
      ["14-character legacy value", "Driving Licence: MH142011000000"],
      ["multiple hyphens", "Driving Licence: MH-14-2011-0000001"],
      ["hyphen after RTO code", "Driving Licence: MH14-20110000001"],
      ["space after state code", "Driving Licence: MH 1420110000001"],
      ["letter in the serial", "Driving Licence: MH142011000000A"],
      [
        "Unicode line separator in spaced form",
        "Driving Licence: MH14\u202820110000001",
      ],
      [
        "Unicode paragraph separator in spaced form",
        "Driving Licence: MH14\u202920110000001",
      ],
    ])("rejects %s", async (_reason, text) => {
      expect(await detect(dlShield, "INDIAN_DRIVING_LICENSE", text)).toEqual(
        [],
      );
    });

    it.each([
      ["prefix letter", "Driving Licence: XMH1420110000001"],
      ["suffix letter", "Driving Licence: MH1420110000001X"],
      ["prefix digit", "Driving Licence: 1MH1420110000001"],
      ["suffix digit", "Driving Licence: MH14201100000019"],
      ["prefix underscore", "Driving Licence: _MH1420110000001"],
      ["suffix underscore", "Driving Licence: MH1420110000001_X"],
      ["trailing digit in spaced form", "Driving Licence: MH14 201100000019"],
      ["trailing digit in VIZ form", "Driving Licence: MH12N-2026-00000179"],
      ["hyphen and digit continuation", "Driving Licence: MH1420110000001-2"],
      [
        "VIZ hyphen and digit continuation",
        "Driving Licence: MH12N-2026-0000017-2",
      ],
    ])("does not match with %s", async (_label, text) => {
      expect(await detect(dlShield, "INDIAN_DRIVING_LICENSE", text)).toEqual(
        [],
      );
    });

    it("scales roughly linearly on many non-context DL candidates", async () => {
      // Each block matches the regex and validator, then fails the context
      // check. Verified with a bounded test command (256 MiB heap via
      // NODE_OPTIONS, 30 s timeout); this test reports relative scaling only.
      const build = (count: number) => "MH1420110000001 ".repeat(count);

      const measure = async (count: number) => {
        const start = performance.now();
        const result = await dlShield.detect(build(count));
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

describe("Indian passport", () => {
  describe("validateIndianPassport", () => {
    it.each(["S1234567", "M7654321", "P0000001", "K9876543"])(
      "accepts synthetic passport %s",
      (value) => {
        expect(validateIndianPassport(value)).toBe(true);
      },
    );

    it("accepts a lowercase spelling", () => {
      expect(validateIndianPassport("s1234567")).toBe(true);
    });

    it.each([
      ["reported e-passport two-letter format", "AB123456"],
      ["one letter and six digits", "S123456"],
      ["one letter and eight digits", "S12345678"],
      ["digits only", "1234567"],
      ["two letters and seven digits", "AB1234567"],
      ["letter in the digits", "S123456A"],
      ["hyphenated value", "S-1234567"],
      ["empty value", ""],
    ])("rejects %s", (_reason, value) => {
      expect(validateIndianPassport(value)).toBe(false);
    });
  });

  describe("INDIAN_PASSPORT detection", () => {
    it.each([
      ["Passport label", "Passport: S1234567", "S1234567"],
      ["Passport No. label", "Passport No. M7654321", "M7654321"],
      ["Indian passport context", "Indian passport P0000001", "P0000001"],
      ["Passport Seva context", "Passport Seva K9876543", "K9876543"],
      ["travel document context", "travel document S1234567", "S1234567"],
      ["Hindi context", "पासपोर्ट S1234567", "S1234567"],
      ["lowercase label and value", "passport: s1234567", "s1234567"],
    ])("detects a synthetic passport in %s", async (_label, text, expected) => {
      expect(await detect(passportShield, "INDIAN_PASSPORT", text)).toEqual([
        expected,
      ]);
    });

    it("detects multiple passport values in one text", async () => {
      const text = "Passport: S1234567; travel document M7654321";
      expect(await detect(passportShield, "INDIAN_PASSPORT", text)).toEqual([
        "S1234567",
        "M7654321",
      ]);
    });

    it("detects a passport followed by punctuation and digits", async () => {
      const text = "Passport: S1234567, issued 2026";
      expect(await detect(passportShield, "INDIAN_PASSPORT", text)).toEqual([
        "S1234567",
      ]);
    });

    it("detects passport values across line breaks", async () => {
      const text = "Passport: S1234567\nPassport No.: M7654321";
      expect(await detect(passportShield, "INDIAN_PASSPORT", text)).toEqual([
        "S1234567",
        "M7654321",
      ]);
    });

    it("redacts the detected value", async () => {
      const result = await passportShield.detect("Passport: S1234567");
      expect(result.redacted).not.toContain("S1234567");
      expect(result.redacted).not.toContain("1234567");
    });

    it("is available in the government category", async () => {
      const government = new OpenRedaction({ categories: ["government"] });
      const result = await government.detect("Passport: S1234567");
      expect(
        result.detections.some(
          (d) => d.type === "INDIAN_PASSPORT" && d.value === "S1234567",
        ),
      ).toBe(true);
    });

    it("requires passport context", async () => {
      expect(
        await detect(passportShield, "INDIAN_PASSPORT", "Reference S1234567"),
      ).toEqual([]);
    });

    it("does not treat India alone as passport context", async () => {
      expect(
        await detect(
          passportShield,
          "INDIAN_PASSPORT",
          "Indian reference S1234567",
        ),
      ).toEqual([]);
    });

    it("does not match the reported two-letter e-passport format", async () => {
      expect(
        await detect(passportShield, "INDIAN_PASSPORT", "Passport: AB123456"),
      ).toEqual([]);
    });

    it.each([
      ["six digits", "Passport: S123456"],
      ["eight digits", "Passport: S12345678"],
      ["letter in the digits", "Passport: S123456A"],
      ["two letters and seven digits", "Passport: AB1234567"],
      ["three letters and seven digits", "Passport: ABC1234567"],
      ["hyphenated value", "Passport: S-1234567"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detect(passportShield, "INDIAN_PASSPORT", text)).toEqual([]);
    });

    it.each([
      ["prefix letter", "Passport: XS1234567"],
      ["suffix letter", "Passport: S1234567X"],
      ["prefix digit", "Passport: 1S1234567"],
      ["prefix underscore", "Passport: _S1234567"],
      ["suffix underscore", "Passport: S1234567_1"],
      ["hyphen and digit continuation", "Passport: S1234567-8"],
    ])("does not match with %s", async (_label, text) => {
      expect(await detect(passportShield, "INDIAN_PASSPORT", text)).toEqual([]);
    });

    it("scales roughly linearly on many non-context passport candidates", async () => {
      // Each block matches the regex and validator, then fails the context
      // check. Verified with a bounded test command (256 MiB heap via
      // NODE_OPTIONS, 30 s timeout); this test reports relative scaling only.
      const build = (count: number) => "S1234567 ".repeat(count);

      const measure = async (count: number) => {
        const start = performance.now();
        const result = await passportShield.detect(build(count));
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

describe("Indian ABHA number", () => {
  describe("validateIndianABHA", () => {
    it.each(["91234567890123", "12345678901234", "98765432109876"])(
      "accepts synthetic 14-digit ABHA %s",
      (value) => {
        expect(validateIndianABHA(value)).toBe(true);
      },
    );

    it("accepts the official grouped forms", () => {
      expect(validateIndianABHA("91-2345-6789-0123")).toBe(true);
      expect(validateIndianABHA("91 2345 6789 0123")).toBe(true);
      expect(validateIndianABHA("1234-5678-9012-34")).toBe(true);
      expect(validateIndianABHA("1234 5678 9012 34")).toBe(true);
      expect(validateIndianABHA("91\u00A02345\u00A06789\u00A00123")).toBe(true);
    });

    it.each([
      ["13 digits", "9123456789012"],
      ["15 digits", "912345678901234"],
      ["12 digits", "912345678901"],
      ["16 digits", "9123456789012345"],
      ["letter in the value", "9123456789012A"],
      ["letters before the digits", "AB123456789012"],
      ["dot separators", "91.2345.6789.0123"],
      ["spaces around hyphens", "91 - 1601 - 4548 - 1234"],
      ["double hyphens", "91--1601-4548-1234"],
      ["double spaces between groups", "91  1601 4548 0123"],
      ["Unicode line separator", "91-2345\u20286789-0123"],
      ["empty value", ""],
      ["spaces only", "   "],
    ])("rejects %s", (_reason, value) => {
      expect(validateIndianABHA(value)).toBe(false);
    });
  });

  describe("INDIAN_ABHA detection", () => {
    it.each([
      ["ABHA label, contiguous", "ABHA: 91234567890123", "91234567890123"],
      [
        "2-4-4-4 layout with hyphens",
        "ABHA number: 91-2345-6789-0123",
        "91-2345-6789-0123",
      ],
      [
        "2-4-4-4 layout with spaces",
        "ABHA number 91 2345 6789 0123",
        "91 2345 6789 0123",
      ],
      [
        "4-4-4-2 layout with hyphens",
        "ABHA number 1234-5678-9012-34",
        "1234-5678-9012-34",
      ],
      [
        "4-4-4-2 layout with spaces",
        "ABHA number 1234 5678 9012 34",
        "1234 5678 9012 34",
      ],
      [
        "non-breaking spaces",
        "ABHA number 91\u00A02345\u00A06789\u00A00123",
        "91\u00A02345\u00A06789\u00A00123",
      ],
      [
        "Ayushman Bharat context",
        "Ayushman Bharat health account 91234567890123",
        "91234567890123",
      ],
      ["ABDM context", "ABDM health ID: 91234567890123", "91234567890123"],
      ["NHA context", "NHA health account 91234567890123", "91234567890123"],
      [
        "digital health context",
        "digital health ID 91234567890123",
        "91234567890123",
      ],
      ["ABHA address", "ABHA address: 91234567890123@abdm", "91234567890123"],
      ["lowercase label", "abha: 91234567890123", "91234567890123"],
    ])("detects a synthetic ABHA in %s", async (_label, text, expected) => {
      expect(await detect(abhaShield, "INDIAN_ABHA", text)).toEqual([expected]);
    });

    it("detects multiple ABHA values in one text", async () => {
      const text = "ABHA: 91234567890123 and ABHA 1234-5678-9012-34";
      expect(await detect(abhaShield, "INDIAN_ABHA", text)).toEqual([
        "91234567890123",
        "1234-5678-9012-34",
      ]);
    });

    it("detects an ABHA followed by punctuation and digits", async () => {
      const text = "ABHA: 91234567890123, linked 2026";
      expect(await detect(abhaShield, "INDIAN_ABHA", text)).toEqual([
        "91234567890123",
      ]);
    });

    it("detects ABHA values across line breaks", async () => {
      const text =
        "ABHA: 91234567890123\nABDM: 91-2345-6789-0123\nNHA: 1234-5678-9012-34";
      expect(await detect(abhaShield, "INDIAN_ABHA", text)).toEqual([
        "91234567890123",
        "91-2345-6789-0123",
        "1234-5678-9012-34",
      ]);
    });

    it("redacts the detected value", async () => {
      const result = await abhaShield.detect("ABHA: 91-2345-6789-0123");
      expect(result.redacted).not.toContain("91-2345-6789-0123");
      expect(result.redacted).not.toContain("2345");
    });

    it("is available in the government category", async () => {
      const government = new OpenRedaction({ categories: ["government"] });
      const result = await government.detect("ABHA: 91234567890123");
      expect(
        result.detections.some(
          (d) => d.type === "INDIAN_ABHA" && d.value === "91234567890123",
        ),
      ).toBe(true);
    });

    it("requires ABHA, ABDM, NHA or health context", async () => {
      expect(
        await detect(abhaShield, "INDIAN_ABHA", "Reference 91234567890123"),
      ).toEqual([]);
    });

    it("does not treat a word ending in abha as context", async () => {
      expect(
        await detect(abhaShield, "INDIAN_ABHA", "sabha 91234567890123"),
      ).toEqual([]);
    });

    it.each([
      ["13 digits", "ABHA: 9123456789012"],
      ["15 digits", "ABHA: 912345678901234"],
      ["3-4-4-3 grouping", "ABHA: 912-3456-7890-123"],
      ["dot separators", "ABHA: 91.2345.6789.0123"],
      ["trailing extra grouped digit", "ABHA: 91-2345-6789-0123-4"],
      ["leading extra grouped digit", "ABHA: 9 91-2345-6789-0123"],
      ["line break inside the grouped value", "ABHA: 91-2345\n6789-0123"],
      [
        "Unicode line separator inside the grouped value",
        "ABHA: 91-2345\u20286789-0123",
      ],
      ["spaces around hyphens", "ABHA: 91 - 2345 - 6789 - 0123"],
      ["double hyphens", "ABHA: 91--2345-6789-0123"],
      ["letter in the value", "ABHA: 9123456789012A"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detect(abhaShield, "INDIAN_ABHA", text)).toEqual([]);
    });

    it.each([
      ["prefix letter", "ABHA: A91234567890123"],
      ["suffix letter", "ABHA: 91234567890123A"],
      ["prefix digit", "ABHA: 191234567890123"],
      ["prefix underscore", "ABHA: _91234567890123"],
      ["suffix underscore", "ABHA: 91234567890123_X"],
      ["trailing hyphen and digit", "ABHA: 91234567890123-4"],
    ])("does not match with %s", async (_label, text) => {
      expect(await detect(abhaShield, "INDIAN_ABHA", text)).toEqual([]);
    });

    it("scales roughly linearly on many non-context ABHA candidates", async () => {
      // Each block matches the regex and validator, then fails the context
      // check. Verified with a bounded test command (256 MiB heap via
      // NODE_OPTIONS, 30 s timeout); this test reports relative scaling only.
      const build = (count: number) => "91234567890123 ".repeat(count);

      const measure = async (count: number) => {
        const start = performance.now();
        const result = await abhaShield.detect(build(count));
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

describe("Indian UAN (EPFO)", () => {
  describe("validateIndianUAN", () => {
    it.each(["123456789012", "900000000001", "100000000001"])(
      "accepts synthetic 12-digit UAN %s",
      (value) => {
        expect(validateIndianUAN(value)).toBe(true);
      },
    );

    it.each([
      ["11 digits", "12345678901"],
      ["13 digits", "1234567890123"],
      ["10 digits", "1234567890"],
      ["14 digits", "12345678901234"],
      ["letter at the end", "12345678901A"],
      ["letter at the start", "A123456789012"],
      ["spaced digits", "1234 5678 9012"],
      ["hyphenated digits", "1234-5678-9012"],
      ["dotted digits", "12.3456.7890.12"],
      ["empty value", ""],
    ])("rejects %s", (_reason, value) => {
      expect(validateIndianUAN(value)).toBe(false);
    });
  });

  describe("INDIAN_UAN detection", () => {
    it.each([
      ["UAN label", "UAN: 123456789012", "123456789012"],
      [
        "Universal Account Number label",
        "Universal Account Number 900000000001",
        "900000000001",
      ],
      ["EPFO UAN label", "EPFO UAN 100000000001", "100000000001"],
      ["EPFO member context", "EPFO member 123456789012", "123456789012"],
      ["EPF member context", "EPF member ID 900000000001", "900000000001"],
      [
        "Provident Fund context",
        "Provident Fund account 100000000001",
        "100000000001",
      ],
      ["PF account context", "PF account no. 123456789012", "123456789012"],
      ["lowercase label", "uan: 123456789012", "123456789012"],
    ])("detects a synthetic UAN in %s", async (_label, text, expected) => {
      expect(await detect(uanShield, "INDIAN_UAN", text)).toEqual([expected]);
    });

    it("detects multiple UAN values in one text", async () => {
      const text = "UAN: 123456789012; EPFO UAN: 900000000001";
      expect(await detect(uanShield, "INDIAN_UAN", text)).toEqual([
        "123456789012",
        "900000000001",
      ]);
    });

    it("detects a UAN followed by punctuation and digits", async () => {
      const text = "UAN: 123456789012, updated 2026";
      expect(await detect(uanShield, "INDIAN_UAN", text)).toEqual([
        "123456789012",
      ]);
    });

    it("detects UAN values across line breaks", async () => {
      const text = "UAN: 123456789012\nEPFO: 900000000001\nPF: 100000000001";
      expect(await detect(uanShield, "INDIAN_UAN", text)).toEqual([
        "123456789012",
        "900000000001",
        "100000000001",
      ]);
    });

    it("redacts the detected value", async () => {
      const result = await uanShield.detect("UAN: 123456789012");
      expect(result.redacted).not.toContain("123456789012");
      expect(result.redacted).not.toContain("789012");
    });

    it("is available in the government category", async () => {
      const government = new OpenRedaction({ categories: ["government"] });
      const result = await government.detect("EPFO UAN: 123456789012");
      expect(
        result.detections.some(
          (d) => d.type === "INDIAN_UAN" && d.value === "123456789012",
        ),
      ).toBe(true);
    });

    it("requires UAN, EPFO, EPF or provident fund context", async () => {
      expect(
        await detect(uanShield, "INDIAN_UAN", "Reference 123456789012"),
      ).toEqual([]);
    });

    it("does not treat a word ending in uan as context", async () => {
      expect(
        await detect(uanShield, "INDIAN_UAN", "guan 123456789012"),
      ).toEqual([]);
    });

    it.each([
      ["11 digits", "UAN: 12345678901"],
      ["13 digits", "UAN: 1234567890123"],
      ["spaced digits", "UAN: 1234 5678 9012"],
      ["hyphenated digits", "UAN: 1234-5678-9012"],
      ["dotted digits", "UAN: 12.3456.7890.12"],
      ["letter in the value", "UAN: 12345678901A"],
    ])("rejects %s", async (_reason, text) => {
      expect(await detect(uanShield, "INDIAN_UAN", text)).toEqual([]);
    });

    it.each([
      ["prefix letter", "UAN: A123456789012"],
      ["suffix letter", "UAN: 123456789012A"],
      ["prefix digit", "UAN: 9123456789012"],
      ["prefix underscore", "UAN: _123456789012"],
      ["suffix underscore", "UAN: 123456789012_X"],
      ["hyphen and digit continuation", "UAN: 123456789012-3"],
    ])("does not match with %s", async (_label, text) => {
      expect(await detect(uanShield, "INDIAN_UAN", text)).toEqual([]);
    });

    it("scales roughly linearly on many non-context UAN candidates", async () => {
      // Each block matches the regex and validator, then fails the context
      // check. Verified with a bounded test command (256 MiB heap via
      // NODE_OPTIONS, 30 s timeout); this test reports relative scaling only.
      const build = (count: number) => "123456789012 ".repeat(count);

      const measure = async (count: number) => {
        const start = performance.now();
        const result = await uanShield.detect(build(count));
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
