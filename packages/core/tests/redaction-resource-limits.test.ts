import { describe, expect, it } from "vitest";
import { allPatterns, OpenRedaction } from "../src";
import {
  applyRedactions,
  restoreRedacted,
} from "../src/detector/RedactionUtils";

// Synthetic, adversarial inputs only. Budgets are far above the fixed timings
// (single-digit ms to a few hundred ms) and far below the quadratic ones
// (seconds), so they catch a regression without being flaky on slow CI.
//
// Known issue (docs/RESEARCH_REGISTER.md, Session 6, 2026-12-26): under
// shared-VM load two wall-clock checks failed intermittently without a code
// regression — "no pattern is super-linear on dots" (EMAIL dot scan 170 ms
// against the 150 ms per-pattern limit) and "scales roughly linearly with
// input size" (time ratio 10.21 and 10.82 against < 10). Isolated reruns
// passed. Session 7 (2026-12-27): passed in the branch full suite and in the
// combined-tree full retry; one isolated combined-tree run failed the input-size
// ratio at 11.59 against < 10, then passed 31/31 twice. Thresholds and
// coverage are unchanged so the maintainer can judge.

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

  it.each([65, 300])(
    "redacts an email with a %i-character local part, beyond RFC 5321",
    async (length) => {
      const email = `${"a".repeat(length)}@business.co.uk`;
      const { redacted } = await detector.detect(`Email: ${email} today`);

      expect(redacted).toMatch(/^Email: \[EMAIL_\d+\] today$/);
    },
  );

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

  it("matches an over-long local part whole, never a suffix of it", () => {
    const regex = regexFor("EMAIL");
    const plain = `${"a".repeat(300)}@business.co.uk`;
    const dotted = `${"first.".repeat(60)}last@business.co.uk`;

    expect(`x ${plain} y`.match(regex)).toEqual([plain]);
    expect(`x ${dotted} y`.match(regex)).toEqual([dotted]);
  });

  it("matches emails glued together with punctuation", () => {
    expect("a@b.com+c@d.com".match(regexFor("EMAIL"))).toEqual([
      "a@b.com",
      "+c@d.com",
    ]);
  });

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

  it("treats a replaced span as a boundary, like the placeholder it becomes", () => {
    const redacted = applyRedactions("a.A.A", [
      { value: ".A", placeholder: "[T_0]", position: [1, 3] },
    ]);

    expect(redacted).toBe("a[T_0][T_0]");
  });

  it("never matches half of a surrogate pair", () => {
    const redacted = applyRedactions("x😀 😀", [
      { value: "\ude00", placeholder: "[T_0]", position: [2, 3] },
    ]);

    expect(redacted).toBe("x\ud83d[T_0] 😀");
  });

  it("uses one placeholder for repeated identical values", () => {
    const redacted = applyRedactions("ID-77, ID-77 and ID-77", [
      { value: "ID-77", placeholder: "[ID_1]", position: [0, 5] },
      { value: "ID-77", placeholder: "[ID_1]", position: [7, 12] },
    ]);

    expect(redacted).toBe("[ID_1], [ID_1] and [ID_1]");
  });

  it("prefers the longest copy when values nest", () => {
    const redacted = applyRedactions("Ana Lima; Ana; Ana Lima", [
      { value: "Ana Lima", placeholder: "[NAME_1]", position: [0, 8] },
      { value: "Ana", placeholder: "[NAME_2]", position: [10, 13] },
    ]);

    expect(redacted).toBe("[NAME_1]; [NAME_2]; [NAME_1]");
  });

  it("restores the original text exactly", () => {
    const text = "Email ana@business.co.uk, again ana@business.co.uk; ref X1.";
    const map = { "[EMAIL_1]": "ana@business.co.uk", "[ID_2]": "X1" };
    const redacted = applyRedactions(text, [
      {
        value: "ana@business.co.uk",
        placeholder: "[EMAIL_1]",
        position: [6, 24],
      },
      { value: "X1", placeholder: "[ID_2]", position: [56, 58] },
    ]);

    expect(redacted).toBe("Email [EMAIL_1], again [EMAIL_1]; ref [ID_2].");
    expect(restoreRedacted(redacted, map)).toBe(text);
  });

  it("restores a different-case copy with the detected casing (as before)", () => {
    const redacted = applyRedactions("ana@business.co.uk ANA@business.co.uk", [
      {
        value: "ana@business.co.uk",
        placeholder: "[EMAIL_1]",
        position: [0, 18],
      },
    ]);

    expect(
      restoreRedacted(redacted, { "[EMAIL_1]": "ana@business.co.uk" }),
    ).toBe("ana@business.co.uk ana@business.co.uk");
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
