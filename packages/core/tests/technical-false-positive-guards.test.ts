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

  it.each([
    "Your order #11823 is confirmed.",
    "Your case number is 18822.",
    "Order number: 48213",
    "What does CPT code 99214 mean on a bill?",
  ])("does not read a labelled number as a ZIP code: %s", async (text) => {
    const result = await shield.detect(text);
    expect(result.detections.map((d) => d.type)).not.toContain("ZIP_CODE_US");
  });

  it.each([
    "My laptop has a 500 GB drive.",
    "At 6 we drive to the airport.",
    "My appointment is at 3 with Dr. Okafor.",
  ])("does not read ordinary words as a street: %s", async (text) => {
    const result = await shield.detect(text);
    expect(result.detections.map((d) => d.type)).not.toContain(
      "ADDRESS_STREET",
    );
  });

  it.each([
    ["In case 90210 is wrong, call me", "ZIP_CODE_US", "90210"],
    ["Order #11823 ships to Springfield, IL 62704", "ZIP_CODE_US", "62704"],
    ["ZIP code 30301", "ZIP_CODE_US", "30301"],
    ["Meet me at 500 Oak Drive", "ADDRESS_STREET", "500 Oak Drive"],
    ["12 Withers Court", "ADDRESS_STREET", "12 Withers Court"],
    ["8 Weston Drive", "ADDRESS_STREET", "8 Weston Drive"],
    ["22 We Care Lane Apt 4", "ADDRESS_STREET", "22 We Care Lane Apt 4"],
    ["22 GB Shaw Street Unit 9", "ADDRESS_STREET", "22 GB Shaw Street Unit 9"],
    ["22 North Supreme Court", "ADDRESS_STREET", "22 North Supreme Court"],
    [
      "Ship to 2021 Supreme Court, Apt 4, Springfield, IL 62704",
      "ADDRESS_STREET",
      "2021 Supreme Court",
    ],
    ["I live at 1999 Supreme Court", "ADDRESS_STREET", "1999 Supreme Court"],
    ["Order #12345, ZIP 12345", "ZIP_CODE_US", "12345"],
    ["Order #62704 ships to Springfield, IL 62704", "ZIP_CODE_US", "62704"],
    ["Invoice: 62704 Springfield", "ZIP_CODE_US", "62704"],
    ["Booking: 30301 Atlanta", "ZIP_CODE_US", "30301"],
    ["Delivery address for this order: 62704", "ZIP_CODE_US", "62704"],
    ["In that case: 62704", "ZIP_CODE_US", "62704"],
  ])("still finds the real one in: %s", async (text, type, value) => {
    const result = await shield.detect(text);
    expect(result.detections).toContainEqual(
      expect.objectContaining({ type, value }),
    );
  });

  it.each([
    ["At 6 we drive to 123 Main Street", "123 Main Street"],
    ["At 3 with John at 500 Oak Drive", "500 Oak Drive"],
    ["Send the 2 TB drive to 12 Oak Street", "12 Oak Street"],
    ["12 Main Street near Supreme Court", "12 Main Street"],
  ])("still covers the street in: %s", async (text, street) => {
    const result = await shield.detect(text);
    const found = result.detections.filter((d) => d.type === "ADDRESS_STREET");
    expect(found.map((d) => d.value).join()).toContain(street);
  });
});
