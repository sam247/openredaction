/**
 * Tests for financial patterns
 */

import { describe, expect, it } from "vitest";
import { OpenRedaction } from "../src/detector";
import { LiteOpenRedaction } from "../src/lite";

describe("Financial Pattern Detection", () => {
  describe("IBAN", () => {
    const ibanShield = new OpenRedaction({ patterns: ["IBAN"] });

    const detectIbans = async (text: string) => {
      const result = await ibanShield.detect(text);

      return result.detections
        .filter((d) => d.type === "IBAN")
        .map((d) => d.value);
    };

    it.each([
      ["Send to DE89370400440532013000 by Friday", "DE89370400440532013000"],
      [
        "IBAN: GB82 WEST 1234 5698 7654 32 and thanks",
        "GB82 WEST 1234 5698 7654 32",
      ],
      ["IBAN DE89-3704-0044-0532-0130-00 ok", "DE89-3704-0044-0532-0130-00"],
      ["Konto BE68 5390 0754 7034 SEPA", "BE68 5390 0754 7034"],
      ["IBAN DE89.3704.0044.0532.0130.00 ok", "DE89.3704.0044.0532.0130.00"],
      [
        "IBAN GB82\u00A0WEST\u00A01234\u00A05698\u00A07654\u00A032 ok",
        "GB82\u00A0WEST\u00A01234\u00A05698\u00A07654\u00A032",
      ],
      ["Pay de89 3704 0044 0532 0130 00 now", "de89 3704 0044 0532 0130 00"],
    ])("should detect IBAN followed by text: %s", async (text, expected) => {
      expect(await detectIbans(text)).toEqual([expected]);
    });

    // Shortest (NO, 15) and longest (RU, 33) registered lengths
    it.each([
      ["NO9386011117947", "NO93 8601 1117 947"],
      [
        "RU0304452522540817810538091310419",
        "RU03 0445 2522 5408 1781 0538 0913 1041 9",
      ],
    ])("should detect %s compact and grouped", async (compact, grouped) => {
      expect(
        await detectIbans(`Pay ${compact} today and ${grouped} tomorrow`),
      ).toEqual([compact, grouped]);
    });

    it("should detect IBAN regardless of test/example wording nearby", async () => {
      expect(
        await detectIbans(
          "Not a test iban. Real customer IBAN: DE89370400440532013000",
        ),
      ).toEqual(["DE89370400440532013000"]);
    });

    it("should not detect IBAN with invalid checksum", async () => {
      expect(await detectIbans("IBAN DE00370400440532013000")).toEqual([]);
    });

    it("should not detect IBAN embedded in a longer token", async () => {
      expect(await detectIbans("ref DE8937040044053201300099")).toEqual([]);
    });
  });

  describe("Credit card next to a decimal point or inside an IBAN", () => {
    const lite = new LiteOpenRedaction();

    const detect = async (text: string) => {
      const result = await lite.detect(text);

      return result.detections.map((detection) => [
        detection.type,
        detection.value,
      ]);
    };

    it.each([
      ['{"v": 4111111111111111.5}'],
      ["price 4111111111111111.5"],
      ["ratio 0.4111111111111111"],
    ])("should not detect a card in a decimal: %s", async (text) => {
      expect(await detect(text)).toEqual([]);
    });

    it.each([
      ["IBAN AT61 1904 3002 3457 3201", "AT61 1904 3002 3457 3201"],
      ["AT61 1904 3002 3457 3201 please", "AT61 1904 3002 3457 3201"],
      ["AT611904300234573201", "AT611904300234573201"],
    ])("should detect the IBAN, not a card: %s", async (text, iban) => {
      expect(await detect(text)).toEqual([["IBAN", iban]]);
    });

    it.each([
      ["card 4111111111111111.", "4111111111111111"],
      ["card 4111 1111 1111 1111, thanks", "4111 1111 1111 1111"],
      ["cards 4111111111111111,4012888888881881", "4111111111111111"],
      ["no.4111111111111111", "4111111111111111"],
      ["AT61 card 4111 1111 1111 1111", "4111 1111 1111 1111"],
    ])("should still detect the card: %s", async (text, card) => {
      expect(await detect(text)).toContainEqual(["CREDIT_CARD", card]);
    });
  });

  describe("Nano (XNO) address", () => {
    const address =
      "nano_3t6k35gi95xu6tergt6p69ck76ogmitsa8mnijtpxm9fkcm736xtoncuohr3";

    const nanoShield = new OpenRedaction({ patterns: ["NANO_ADDRESS"] });

    const detectNano = async (text: string) => {
      const result = await nanoShield.detect(text);

      return result.detections.map((d) => d.value);
    };

    it("should redact a nano_ address with the default patterns", async () => {
      const result = await new OpenRedaction().detect(
        `Please refund to ${address} today`,
      );
      const found = result.detections.map((d) => [d.type, d.value]);

      expect(found).toContainEqual(["NANO_ADDRESS", address]);
      expect(result.redacted).not.toContain(address);
    });

    it.each([
      [`Pay ${address}`, address],
      [
        "legacy xrb_1natrium1o3z5519ifou7xii8crpxpk8y65qmkih8e8bpsjri651oza8imdd ok",
        "xrb_1natrium1o3z5519ifou7xii8crpxpk8y65qmkih8e8bpsjri651oza8imdd",
      ],
    ])("should detect %s", async (text, value) => {
      expect(await detectNano(text)).toEqual([value]);
    });

    it.each([
      // first character after the prefix must be 1 or 3
      ["nano_2t6k35gi95xu6tergt6p69ck76ogmitsa8mnijtpxm9fkcm736xtoncuohr3"],
      // one character short
      ["nano_3t6k35gi95xu6tergt6p69ck76ogmitsa8mnijtpxm9fkcm736xtoncuohr"],
      // 0, 2, l and v are not in the Nano alphabet
      ["nano_3t6k35gi95xu6tergt6p69ck76ogmitsa8mnijtpxm9fkcm736xtoncuoh02"],
      ["nano_3t6k35gi95xu6tergt6p69ck76ogmitsa8mnijtpxm9fkcm736xtoncuohlv"],
      // other prefixes are not Nano
      ["ban_3t6k35gi95xu6tergt6p69ck76ogmitsa8mnijtpxm9fkcm736xtoncuohr3"],
    ])("should not detect %s", async (value) => {
      expect(await detectNano(`wallet ${value}`)).toEqual([]);
    });
  });
});
