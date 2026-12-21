import { describe, expect, it } from "vitest";
import { allPatterns, OpenRedaction } from "../src";
import { applyRedactions } from "../src/detector/RedactionUtils";

// Synthetic, adversarial inputs only. Budgets are far above the fixed timings
// (single-digit ms to a few hundred ms) and far below the quadratic ones
// (seconds), so they catch a regression without being flaky on slow CI.

const time = async (run: () => unknown): Promise<number> => {
  const started = performance.now();
  await run();

  return performance.now() - started;
};

const ADVERSARIAL_INPUTS: Record<string, (n: number) => string> = {
  spaces: (n) => `Ab${" ".repeat(n)}cd`,
  spacesBetweenNames: (n) => `Ab${" ".repeat(n)}Cd`,
  tabs: (n) => `a${"\t".repeat(n)}`,
  hyphens: (n) => "Ab-".repeat(n / 3),
  dots: (n) => "a.".repeat(n / 2),
  newlines: (n) => "A\n".repeat(n / 2),
  digits: (n) => "1 ".repeat(n / 2),
};

describe("Detection patterns scan in linear time", () => {
  for (const [shape, build] of Object.entries(ADVERSARIAL_INPUTS)) {
    it(`no pattern is super-linear on ${shape}`, () => {
      const text = build(40_000);
      const slow: string[] = [];

      for (const pattern of allPatterns) {
        const regex = new RegExp(pattern.regex.source, pattern.regex.flags);
        const ms = Date.now();
        text.match(regex);
        const elapsed = Date.now() - ms;

        if (elapsed > 150) {
          slow.push(`${pattern.type}: ${elapsed}ms`);
        }
      }

      expect(slow).toEqual([]);
    });
  }
});

describe("detect() stays fast and does not throw on adversarial text", () => {
  const detector = new OpenRedaction();

  it("handles a 60k whitespace gap between capitalised words", async () => {
    const text = `Ab${" ".repeat(60_000)}Cd`;
    let result: Awaited<ReturnType<typeof detector.detect>> | undefined;

    const elapsed = await time(async () => {
      result = await detector.detect(text);
    });

    expect(elapsed).toBeLessThan(1500);
    expect(result?.redacted).toBe(text);
  });

  it("handles thousands of detections in unpunctuated text", async () => {
    const elapsed = await time(() => detector.detect("Ab-".repeat(40_000)));

    expect(elapsed).toBeLessThan(3000);
  });

  it("scales roughly linearly with input size", async () => {
    const build = ADVERSARIAL_INPUTS.hyphens;
    await detector.detect(build(3_000)); // warm up

    const small = await time(() => detector.detect(build(30_000)));
    const large = await time(() => detector.detect(build(120_000)));

    // 4x the input: linear is ~4x, quadratic ~16x.
    expect(large / Math.max(small, 1)).toBeLessThan(10);
  });

  it("works with the gdpr preset", async () => {
    const gdpr = new OpenRedaction({ preset: "gdpr" });
    const elapsed = await time(() =>
      gdpr.detect(`Ab${" ".repeat(60_000)}Cd ${"Ab-".repeat(10_000)}`),
    );

    expect(elapsed).toBeLessThan(3000);
  });
});

describe("Detection boundaries", () => {
  const detector = new OpenRedaction();

  const names = async (text: string) =>
    (await detector.detect(text)).detections
      .filter((d) => d.type === "NAME")
      .map((d) => d.value);

  it("does not join name tokens across a long gap", async () => {
    expect(await names(`Ab${" ".repeat(20)}Cd`)).toEqual([]);
  });

  it("still joins tokens across a few spaces", async () => {
    expect(await names("Signed by John  Smith today")).toContain("John  Smith");
  });

  it("keeps particle names", async () => {
    expect(await names("Contact Jan van der Berg for access")).toContain(
      "Jan van der Berg",
    );
  });

  it("detects an email with a 64-character local part", async () => {
    const email = `${"a".repeat(64)}@business.co.uk`;
    const { detections } = await detector.detect(`Email: ${email}`);

    expect(
      detections.some((d) => d.type === "EMAIL" && d.value === email),
    ).toBe(true);
  });

  const regexFor = (type: string) => {
    const pattern = allPatterns.find((p) => p.type === type);

    return new RegExp(pattern?.regex.source ?? "$^", pattern?.regex.flags);
  };

  it("keeps UK driving licence labels and separators", () => {
    const regex = regexFor("DRIVING_LICENSE_UK");

    expect("DL: MORGA753116SM9IJ".match(regex)?.[0]).toBe(
      "DL: MORGA753116SM9IJ",
    );
    expect("Licence No. MORGA 75 31 16 SM 9 IJ".match(regex)).not.toBeNull();
  });
});

describe("applyRedactions reliability", () => {
  it("never rewrites the inside of a placeholder", () => {
    const redacted = applyRedactions("NORD-1 and ID", [
      { value: "NORD-1", placeholder: "[NORD_ID_1]", position: [0, 6] },
      { value: "ID", placeholder: "[X_2]", position: [11, 13] },
    ]);

    expect(redacted).toBe("[NORD_ID_1] and [X_2]");
  });

  it("still redacts standalone repeats, case-insensitively", () => {
    const redacted = applyRedactions(
      "Ana Lima. Later ana lima, then Ana Limao.",
      [{ value: "Ana Lima", placeholder: "[NAME_1]", position: [0, 8] }],
    );

    expect(redacted).toBe("[NAME_1]. Later [NAME_1], then Ana Limao.");
  });

  it("does not throw on a very long value", () => {
    const value = `Ab${" ".repeat(200_000)}Cd`;
    const text = `${value} and again ${value}`;

    expect(() =>
      applyRedactions(text, [
        { value, placeholder: "[NAME_1]", position: [0, value.length] },
      ]),
    ).not.toThrow();
    expect(
      applyRedactions(text, [
        { value, placeholder: "[NAME_1]", position: [0, value.length] },
      ]),
    ).toBe("[NAME_1] and again [NAME_1]");
  });

  it("treats astral letters as part of a word", () => {
    const redacted = applyRedactions("X1 𝐀X1 X1", [
      { value: "X1", placeholder: "[ID_1]", position: [0, 2] },
    ]);

    expect(redacted).toBe("[ID_1] 𝐀X1 [ID_1]");
  });

  it("is linear in the number of distinct values", async () => {
    const values = Array.from(
      { length: 20_000 },
      (_, i) => `v${i.toString(36)}x`,
    );
    const text = values.join(" ");
    let offset = 0;
    const detections = values.map((value, i) => {
      const position: [number, number] = [offset, offset + value.length];
      offset += value.length + 1;

      return { value, placeholder: `[ID_${i}]`, position };
    });

    const elapsed = await time(() =>
      applyRedactions(`${text} ${text}`, detections),
    );

    expect(elapsed).toBeLessThan(2000);
  });
});
