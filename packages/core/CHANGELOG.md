# @openredaction/core

## 2.0.10

### Patch Changes

- [#210](https://github.com/sam247/openredaction/pull/210) [`2479601`](https://github.com/sam247/openredaction/commit/2479601bfe5aa21bddb93972da0dbb4d1fc2e7ad) Thanks [@BilliamBaSH](https://github.com/BilliamBaSH)! - Reduce NAME false positives on everyday text: a match no longer runs across a sentence end ("Bitwarden. What"), starts at an opening word such as "In", "Im" or "Meine", or is made only of SQL keywords ("ORDER BY"), initials ("U.S. E.U.") or a number label ("Bestellung Nr."). Names with initials or abbreviated titles ("J. Smith", "Mx. Kim", "Lt. Gen. Smith") still match, and "J.K. Rowling" is now redacted in full. A name before a number label ("Maria Lopez No. 123"), a saint surname ("Robert St. John"), a hyphenated Korean name starting with "Im" or "In" ("Im Yoon-ah") and an old abbreviation ("Wm. Shakespeare") are still redacted. Dropped on purpose: unhyphenated Korean names starting with "Im" or "In" ("Im Yoona"), which look the same as German "Im Jahr", and a lone first name before a period ("Thanks, Maria. What").

## 2.0.9

### Patch Changes

- [#207](https://github.com/sam247/openredaction/pull/207) [`265a7b0`](https://github.com/sam247/openredaction/commit/265a7b0e537dbbfbc91180a7558acd080c41329d) Thanks [@sam247](https://github.com/sam247)! - Harden Latin American ID detection: enforce check digits for Argentina CUIT/CUIL, Colombia NIT, Peru RUC, Ecuador cédula and Uruguay cédula, reject all-same-digit CNPJs, and stop CUIT/RIF values from being classified as DNI/cédula.

- [#208](https://github.com/sam247/openredaction/pull/208) [`7d177ee`](https://github.com/sam247/openredaction/commit/7d177ee9ed4fa05b2c7f00f95f40f9399ab008f3) Thanks [@sam247](https://github.com/sam247)! - Harden Indian AADHAAR detection: require a leading digit from 2 to 9, validate the Verhoeff check digit, support hyphen and non-breaking-space separators, reject partial matches inside longer numbers, and narrow context matching so words such as "guidance" do not unlock the pattern.

- [#211](https://github.com/sam247/openredaction/pull/211) [`960c04c`](https://github.com/sam247/openredaction/commit/960c04c6755c8c29617d5b8d5fad3884e987fcdb) Thanks [@sam247](https://github.com/sam247)! - Redact email addresses whose local part is longer than 64 characters. They were matched but then rejected by the RFC 5321 length check, so they stayed in the output. `validateEmail` still enforces the RFC limits.

## 2.0.8

### Patch Changes

- a0e6ee1: Security: fix denial of service in `detect()` on crafted input (GHSA-8wc7-mqpm-4xjq).

  - `detect()` now runs in linear time on long runs of whitespace, hyphens or dots, and on text with many detections and no punctuation.
  - Redaction no longer throws `Regular expression too large` on very long detected values. Repeated copies of a value are found in one linear scan instead of a RegExp per value, and never inside a placeholder that was already inserted.
  - NAME no longer joins words across more than three whitespace characters.

  Thanks to @ElfoLiNk for the report.

## 2.0.7

### Patch Changes

- [#203](https://github.com/sam247/openredaction/pull/203) [`8bccd33`](https://github.com/sam247/openredaction/commit/8bccd337c5d5b87d35b661e1aad341d60ffda16b) Thanks [@sam247](https://github.com/sam247)! - Fix browser builds with Vite. 2.0.6 stubbed Node built-ins for browsers, which esbuild accepts, but Rollup (used by Vite) rejected `import { createHash } from "crypto"` against the empty stub. Core now uses namespace imports for Node built-ins, and a test enforces it. Verified with a Vite production build running `detect()` in Chromium.

## 2.0.6

### Patch Changes

- [#201](https://github.com/sam247/openredaction/pull/201) [`e013168`](https://github.com/sam247/openredaction/commit/e013168f1f88f8c8943a16a6ac4302801d52d1c1) Thanks [@sam247](https://github.com/sam247)! - - Redaction now replaces each detection at its own position. Other copies of a detected value are still redacted, but only where they stand alone, so `NORD-12345678` no longer rewrites part of `NORD-123456789`. Applies to `detect()` and the streaming detector.
  - Core now bundles for the browser: a `browser` field stubs the Node built-ins (`fs`, `path`, `crypto` and others) that only config files, the learning store and audit logging use. This makes `@openredaction/react` usable in webpack, Vite and esbuild browser builds.

## 2.0.5

### Patch Changes

- [#194](https://github.com/sam247/openredaction/pull/194) [`68a0530`](https://github.com/sam247/openredaction/commit/68a0530e73f38fe08e1b5b18ffa135fea2f703af) Thanks [@dhyabi2](https://github.com/dhyabi2)! - Detect Nano (XNO) wallet addresses (`nano_` and legacy `xrb_`) as `NANO_ADDRESS`.

- [#198](https://github.com/sam247/openredaction/pull/198) [`dee3ac6`](https://github.com/sam247/openredaction/commit/dee3ac632792c4853203d094e124b458959b0dec) Thanks [@sam247](https://github.com/sam247)! - Fix detection gaps in everyday sentences:
  - SSNs written after "is", "was" or "number" are now detected.
  - Phone numbers are no longer dropped when the sentence contains words like "on" or "after".
  - US numbers are labelled PHONE_US, not PHONE_UK.
  - An opening "(" is now kept inside the matched phone number.
  - `includeNames: false` and the other `include*` switches now apply when a preset is set.
  - NAME no longer matches lowercase phrases such as "Refund request", or text like "Patient SSN" and "Baker Street". About 86% fewer name false positives across the everyday-messages corpus.

## 2.0.4

### Patch Changes

- [#190](https://github.com/sam247/openredaction/pull/190) [`664b795`](https://github.com/sam247/openredaction/commit/664b795da69b24bdebf00dbfe3eded379673c8ae) Thanks [@sam247](https://github.com/sam247)! - Stop treating order numbers, street words, and ordinary prose as personal data.

- [#188](https://github.com/sam247/openredaction/pull/188) [`f00b061`](https://github.com/sam247/openredaction/commit/f00b061f2f7749ac80364631b033af664c434238) Thanks [@sam247](https://github.com/sam247)! - Stop treating timestamps, version strings, hashes, and UUIDs as personal data.

## 2.0.3

### Patch Changes

- [#184](https://github.com/sam247/openredaction/pull/184) [`7eadb3a`](https://github.com/sam247/openredaction/commit/7eadb3a629ab11bfd600090f82cc1406b7c00810) Thanks [@BilliamBaSH](https://github.com/BilliamBaSH)! - Credit card pattern no longer matches a decimal number (`4111111111111111.5`, `0.4111111111111111`) or the last 16 digits of a valid IBAN. `AT61 1904 3002 3457 3201` is now found as an IBAN instead of a card.

- [#179](https://github.com/sam247/openredaction/pull/179) [`f0aa82a`](https://github.com/sam247/openredaction/commit/f0aa82ac22733c5fd8231812ed54a001d82627ab) Thanks [@chenyangsu](https://github.com/chenyangsu)! - NPI detection now applies the CMS check digit (Luhn with the `80840` prefix), so valid NPIs such as the CMS example `1234567893` are detected and redacted.

## 2.0.2

### Patch Changes

- [#172](https://github.com/sam247/openredaction/pull/172) [`12a57e8`](https://github.com/sam247/openredaction/commit/12a57e8570250ce7539a84f7167d28651d224c02) Thanks [@BilliamBaSH](https://github.com/BilliamBaSH)! - Employee ID pattern no longer matches the rest of a word that starts with "emp" (`employer`, `employees`, `empiezo`), and now finds the ID in `Employee ID: AB1234` and `Employee12345` instead of `loyee` and `loyee12345`.

- [#172](https://github.com/sam247/openredaction/pull/172) [`12a57e8`](https://github.com/sam247/openredaction/commit/12a57e8570250ce7539a84f7167d28651d224c02) Thanks [@BilliamBaSH](https://github.com/BilliamBaSH)! - Instagram, Facebook, TikTok, YouTube and Telegram patterns no longer treat the letters inside longer words (`big`, `offboarding`, `settings`, `analytics`, `mortgage`) as their `ig`, `fb`, `tt`, `yt` or `tg` context word.

## 2.0.1

### Patch Changes

- [#168](https://github.com/sam247/openredaction/pull/168) [`6b98c19`](https://github.com/sam247/openredaction/commit/6b98c191d8ceda0030cf71ab798e78dd2f522693) Thanks [@BilliamBaSH](https://github.com/BilliamBaSH)! - Email pattern no longer matches package versions (`lodash@4.17.21`), image file names (`icon@2x.png`), prices (`price=5@3.50`) or domains with a numeric TLD (`user@acme.123`).

- [#167](https://github.com/sam247/openredaction/pull/167) [`5ee9eee`](https://github.com/sam247/openredaction/commit/5ee9eeef85a17d619ee1bc887ac5130c09775c9a) Thanks [@undsoft](https://github.com/undsoft)! - Fix IBAN detection.
  - IBANs followed by other text (e.g. `DE89370400440532013000 by Friday`, `GB82 WEST 1234 5698 7654 32 and thanks`) were not detected: the regex greedily consumed following words and validation then rejected the whole match. The IBAN regex is now generated from per-country lengths, so each country matches exactly its registered length.
  - Valid IBANs are no longer suppressed when phrases like "test iban" or "example iban" appear nearby.
  - Added the missing IBAN registry countries (e.g. BY, EG, IQ, LC, LY, RU, SC, SV, YE and French overseas territories) and corrected the Costa Rica length (22).

## 2.0.0

### Major Changes

- [#112](https://github.com/sam247/openredaction/pull/112) [`2cee61b`](https://github.com/sam247/openredaction/commit/2cee61b9633ae3194cc7275b26015fb9d814cab9) Thanks [@atomicpages](https://github.com/atomicpages)! - Restructured package: subpath exports, profiles, and a leaner default detection set.

  **Subpath exports.** The root entry now contains the detection core only. Infrastructure subsystems moved to dedicated subpaths:

  | Moved symbols                                                                            | New import                      |
  | ---------------------------------------------------------------------------------------- | ------------------------------- |
  | `InMemoryAuditLogger`, `ConsoleAuditLogger`, `PersistentAuditLogger`, …                  | `@openredaction/core/audit`     |
  | `BatchProcessor`, `createBatchProcessor`                                                 | `@openredaction/core/batch`     |
  | `DocumentProcessor`, `CsvProcessor`, `JsonProcessor`, `XlsxProcessor`, `OCRProcessor`, … | `@openredaction/core/documents` |
  | `HealthChecker`, `createHealthChecker`, `healthCheckMiddleware`                          | `@openredaction/core/health`    |
  | `InMemoryMetricsCollector`                                                               | `@openredaction/core/metrics`   |
  | `RBACManager`, role constants, `createCustomRole`, …                                     | `@openredaction/core/rbac`      |
  | `ReportGenerator`, `createReportGenerator`                                               | `@openredaction/core/reports`   |
  | `StreamingDetector`, `createStreamingDetector`                                           | `@openredaction/core/streaming` |
  | `TenantManager`, tenant errors, `DEFAULT_TIER_QUOTAS`                                    | `@openredaction/core/tenancy`   |
  | `WebhookManager`, `verifyWebhookSignature`                                               | `@openredaction/core/webhooks`  |
  | `WorkerPool`, `createWorkerPool`                                                         | `@openredaction/core/workers`   |

  Interface types referenced by options (`IAuditLogger`, `IMetricsCollector`, `IRBACManager`, `Role`, `Permission`, …) and types returned by `OpenRedaction` methods stay on the root entry.

  **Profiles replace `enable*` subsystem flags.** `enableLearning`, `enablePriorityOptimization`, `enableNER`, `enableContextRules`, `enableAuditLog`, `enableMetrics`, and `enableRBAC` are gone:

  ```ts
  // before
  new OpenRedaction({ enableLearning: false, enableNER: true });
  // after
  new OpenRedaction({ profile: "minimal", features: { ner: true } });
  ```

  Providing a collaborator (`auditLogger`, `metricsCollector`, `rbacManager`, `role`) now enables its subsystem automatically. Detection-tuning flags (`enableCache`, `enableMultiPass`, `enableFalsePositiveFilter`, `enableContextAnalysis`) are unchanged.

  **Leaner default detection set.** The default pattern list now covers core PII categories (personal, financial, crypto, government, contact, network, digital identity) plus credentials (API keys/tokens) — 110 patterns instead of 579. Industry verticals and international ID patterns are opt-in:

  ```ts
  // before: maritime/gaming/emergency/… patterns ran on every detect()
  new OpenRedaction();
  // after: request the verticals you need
  new OpenRedaction({ categories: ["healthcare", "maritime"] });
  // or run everything, as before
  new OpenRedaction({ patterns: allPatterns.map((p) => p.type) });
  ```

  `allPatterns` still exports the complete set; `defaultPatterns` exports the new default.

  **Subsystem methods moved off `OpenRedaction`.** The facade no longer imports document/report/health/worker modules, so root-entry bundles now exclude them:

  ```ts
  // before                                    // after
  detector.detectDocument(buf, opts);          import { detectDocument } from "@openredaction/core/documents";
                                               detectDocument(detector, buf, opts);
  detector.detectDocumentFile(path);           detectDocumentFile(detector, path);
  detector.generateReport(result, opts);       import { createReportGenerator } from "@openredaction/core/reports";
                                               createReportGenerator().generate(result, opts);
  detector.healthCheck(opts);                  import { createHealthChecker } from "@openredaction/core/health";
  detector.quickHealthCheck();                 createHealthChecker(detector).check(opts) / .quickCheck();
  OpenRedaction.detectBatch(texts, opts);      import { detectBatch, detectDocumentsBatch } from "@openredaction/core/workers";
  OpenRedaction.detectDocumentsBatch(bufs);    detectBatch(texts, opts) / detectDocumentsBatch(bufs, opts);
  ```

  `explain()` and `exportConfig()` remain on the class.

  **Fixed:** `WorkerPool` resolved its worker script with `__dirname` (crashed in ESM) against a filename (`worker.js`) that the build never produced (`worker.cjs`) — worker pools now function from both ESM and CJS entries.

## 1.1.5

## 1.1.4

### Patch Changes

- [#104](https://github.com/sam247/openredaction/pull/104) [`4a0fdf4`](https://github.com/sam247/openredaction/commit/4a0fdf48f745e4150f8d91e460c61423f57fc810) Thanks [@sam247](https://github.com/sam247)! - Fix published package manifests: rewrite `workspace:*` dependencies to concrete semver ranges before npm publish so consumers can install with npm, pnpm, and yarn.

## 1.1.3

### Patch Changes

- OIDC trusted-publishing smoke validation (patch-only).
