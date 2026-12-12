/**
 * Regression fixtures for false positives on everyday messages in nine languages. See
 * tests/fixtures/everyday-messages.ts. None of the messages holds personal data, so every
 * detection is a false positive.
 *
 * Two patterns flag a large share of the set today, so they are counted instead of listed, and
 * left out of the per-message checks:
 * - NAME flags capitalised words at the start of a sentence ("Can you help me").
 * - INSTAGRAM_USERNAME accepts any word when the text nearby holds one of its context words. The
 *   check also matches "ig" inside words like "big" and "light", and everyday verbs like
 *   "handle" and "follow".
 * When a change moves one of those counts, update it here: lower is a fix, higher is a new false
 * positive.
 *
 * Messages flagged by any other pattern today are listed below and run with `it.fails`, so the
 * suite stays green. When a pattern change fixes one, its test fails with "Expect test to fail":
 * take that message off the list.
 */

import { describe, expect, it } from "vitest";
import { OpenRedaction } from "../src/detector";
import {
  type EverydayLanguage,
  everydayMessages,
} from "./fixtures/everyday-messages";

// How many messages each of these patterns flags today.
const broadFalsePositives: Record<string, number> = {
  // Sentence-start capitals still match NAME. Lower is a fix.
  NAME: 335,
  INSTAGRAM_USERNAME: 0,
};

const knownFalsePositives = new Set([
  "en-113", // ZIP_CODE_US example values
  "en-318", // DATE
  "en-512", // DATE
  "es-227", // DATE
  "es-229", // DATE
  "es-234", // DATE
  "es-244", // DATE
  "de-001", // DATE
  "de-003", // DATE
  "de-004", // DATE
  "de-007", // DATE
  "de-009", // DATE
  "de-010", // DATE
  "de-023", // DATE
  "de-029", // DATE
  "de-035", // DATE
  "fr-003", // DATE
  "fr-006", // DATE
  "fr-010", // DATE
  "fr-012", // DATE
  "fr-016", // DATE
  "fr-032", // DATE
  "pt-001", // DATE
  "pt-003", // DATE
  "pt-007", // DATE
  "pt-010", // DATE
  "pt-020", // DATE
  "pt-034", // DATE
  "ar-001", // DATE
  "ar-003", // DATE
  "ar-012", // DATE
  "ar-017", // DATE
  "hi-001", // DATE
  "hi-013", // DATE
  "hi-019", // DATE
]);

const shield = new OpenRedaction();
const detected = new Map<string, Promise<string[]>>();

// Every detection in a message, as "TYPE: value". Each message is scanned once.
function detections(text: string) {
  let found = detected.get(text);
  if (!found) {
    found = shield
      .detect(text)
      .then((result) => result.detections.map((d) => `${d.type}: ${d.value}`));
    detected.set(text, found);
  }
  return found;
}

const isBroad = (detection: string) =>
  Object.keys(broadFalsePositives).some((type) =>
    detection.startsWith(`${type}: `),
  );

describe("Everyday messages are not PII", () => {
  const languages = [
    ...new Set(everydayMessages.map((m) => m.lang)),
  ] as EverydayLanguage[];

  for (const lang of languages) {
    describe(lang, () => {
      const rows = everydayMessages.filter((m) => m.lang === lang);

      it.each(rows.filter((m) => !knownFalsePositives.has(m.id)))(
        "$id",
        async (message) => {
          const found = await detections(message.text);
          expect(found.filter((d) => !isBroad(d))).toEqual([]);
        },
      );

      const known = rows.filter((m) => knownFalsePositives.has(m.id));
      if (known.length > 0) {
        it.fails.each(known)("known false positive, $id", async (message) => {
          const found = await detections(message.text);
          expect(found.filter((d) => !isBroad(d))).toEqual([]);
        });
      }
    });
  }

  it.each(Object.entries(broadFalsePositives))(
    "%s flags %i messages today",
    async (type, count) => {
      let flagged = 0;
      for (const message of everydayMessages) {
        const found = await detections(message.text);
        if (found.some((d) => d.startsWith(`${type}: `))) flagged++;
      }
      expect(flagged).toBe(count);
    },
  );

  it("has unique ids and lists only messages that exist", () => {
    const ids = everydayMessages.map((m) => m.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect([...knownFalsePositives].filter((id) => !ids.includes(id))).toEqual(
      [],
    );
  });
});
