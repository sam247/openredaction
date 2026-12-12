import { describe, expect, it } from "vitest";
import { OpenRedaction } from "../src/detector";

describe("Technical false-positive guards", () => {
  const shield = new OpenRedaction();

  it("still detects ordinary contact and financial values", async () => {
    const samples: Array<[string, string]> = [
      ["Call 020 7946 0958 tomorrow", "PHONE_UK"],
      ["Meeting on 02 Jul 2026", "DATE"],
      ["ZIP 12345", "ZIP_CODE_US"],
      ["Card 4532015112830366", "CREDIT_CARD"],
      ["Connected to 8.8.8.8 after version check", "IPV4"],
    ];

    for (const [text, type] of samples) {
      const result = await shield.detect(text);
      expect(result.detections.map((d) => d.type)).toContain(type);
    }
  });

  it("still detects an Xbox gamertag when Xbox context is present", async () => {
    const result = await shield.detect("Xbox gamertag: GamerName123");
    expect(result.detections.some((d) => d.type === "XBOX_GAMERTAG")).toBe(
      true,
    );
  });

  it("does not treat JWT expiry seconds as a phone number", async () => {
    const result = await shield.detect('"exp": 1783010812, "iat": 1783007212');
    expect(
      result.detections.filter(
        (d) => d.type === "PHONE_UK" || d.type === "PHONE_US",
      ),
    ).toEqual([]);
  });

  it("still detects ordinary identifiers used in everyday text", async () => {
    const samples: Array<[string, string]> = [
      ["Ship to 123 Main Street", "ADDRESS_STREET"],
      ["username: alice_01", "USERNAME"],
      ["password=correcthorsebattery", "GENERIC_SECRET"],
      ["CVV: 123", "CVV"],
      ["passport P12345678", "PASSPORT_US"],
      ["VISA 12345678", "VISA_NUMBER"],
      ["SEDOL B0YBKJ7", "SEDOL"],
      ["PlayStation PSN: PSN_User123", "PSN_ID"],
      ["IG: user.name_123", "INSTAGRAM_USERNAME"],
    ];

    for (const [text, type] of samples) {
      const result = await shield.detect(text);
      expect(result.detections.map((d) => d.type)).toContain(type);
    }
  });
});
