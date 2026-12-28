/**
 * Regression tests for Central Asian identifiers.
 *
 * Every value is synthetic. The Kazakhstan IIN check digit follows Ministry of
 * Internal Affairs Order No. 521 of 29 June 2023 (No. 32942), paragraph 2, and
 * the first-cycle weights and both-cycles-10 rule printed in Government Decree
 * No. 565 of 11 June 2003, section 5, as amended by Government Decree No. 352
 * of 30 April 2007; see docs/RESEARCH_REGISTER.md (Session 7).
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

describe("Kazakhstan IIN detection", () => {
  const detector = new OpenRedaction({ patterns: ["KAZAKHSTAN_IIN"] });

  it.each([
    // Synthetic value with a month 00 prefix: no birth-date structure exists.
    ["IIN: 000000123452", "000000123452"],
    // Synthetic value with a month 13 prefix; check digit 4.
    ["IIN No. 991301000014", "991301000014"],
    ["IIN#991332000013", "991332000013"],
    ["IIN NO.: 010101123453", "010101123453"],
    // First cycle gives 10; second cycle weights give check digit 5.
    ["IIN: 100000000205", "100000000205"],
    // Official Russian and Kazakh abbreviations.
    ["ИИН: 000000123452", "000000123452"],
    ["иин № 991301000014", "991301000014"],
    ["ЖСН: 991332000013", "991332000013"],
  ])("detects valid %s", async (text, value) => {
    expect(await detectAll(detector, text)).toEqual([
      ["KAZAKHSTAN_IIN", value],
    ]);
  });

  it.each([
    ["wrong check digit", "IIN: 000000123453"],
    ["wrong second-cycle check digit", "IIN: 100000000206"],
    ["10 in both cycles (value not used)", "IIN: 100000000280"],
    ["old date-style check with an invalid month 13", "IIN: 991301000018"],
    ["11 digits", "IIN: 00000012345"],
    ["13 digits", "IIN: 0000001234521"],
    ["hyphen-extended number", "IIN: 000000123452-1"],
    ["space-extended number", "IIN: 000000123452 1"],
    ["label and value split across lines", "IIN:\n000000123452"],
    ["label inside a Latin word", "XIIN: 000000123452"],
    ["label inside a Cyrillic word", "ПИИН: 000000123452"],
    ["no label", "Kazakhstan: 000000123452"],
    ["unrelated label", "Number: 000000123452"],
  ])("rejects %s", async (_reason, text) => {
    expect(await detectTypes(detector, text)).not.toContain("KAZAKHSTAN_IIN");
  });

  it("redacts the detected value", async () => {
    const result = await detector.detect("IIN: 000000123452");
    expect(result.redacted).not.toContain("000000123452");
  });

  it("is part of the government category", async () => {
    const government = new OpenRedaction({ categories: ["government"] });
    expect(
      await detectAll(government, `IIN: 000000123452\n${"=".repeat(80)}\n`),
    ).toContainEqual(["KAZAKHSTAN_IIN", "000000123452"]);
  });
});
