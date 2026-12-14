import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import pkg from "../package.json";

const NODE_IMPORT =
  /(?:from|import\()\s*["']((?:node:)?(?:fs|fs\/promises|path|crypto|os|url|stream|worker_threads))["']/g;

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? sourceFiles(full) : [full];
  });
}

describe("browser field", () => {
  // Browser bundlers (webpack, Vite, esbuild) swap these for empty modules so
  // @openredaction/react can bundle core. Every Node built-in core imports
  // must be listed, or a browser build fails to resolve it.
  it("stubs every Node built-in imported from src", () => {
    const browser = (pkg as { browser: Record<string, false> }).browser;
    const imported = new Set<string>();

    for (const file of sourceFiles(join(__dirname, "../src"))) {
      for (const match of readFileSync(file, "utf8").matchAll(NODE_IMPORT)) {
        imported.add(match[1]);
      }
    }

    const missing = [...imported].filter((name) => browser[name] !== false);
    expect(missing).toEqual([]);
  });

  // Rollup (Vite) fails on `import { x } from "crypto"` when "crypto" is an
  // empty stub; esbuild tolerates it. Namespace imports work in both.
  it("uses no named value imports from Node built-ins", () => {
    const named =
      /^import \{[^}]*\} from ["'](?:node:)?(?:fs|fs\/promises|path|crypto|os|url|stream|worker_threads)["']/m;
    const offenders = sourceFiles(join(__dirname, "../src")).filter((file) =>
      named.test(readFileSync(file, "utf8")),
    );

    expect(offenders).toEqual([]);
  });
});
