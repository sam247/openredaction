# Testing and Research Register

Persistent log for the Testing and Research Agent working on openredaction.
It records inspected architecture, assignments, reproducible findings, tests,
proposed fixes, and next priorities. Update it at the end of each session.

- **Last updated:** 2026-12-22 (Session 2; PR #207 merged and released)
- **Agent:** OpenRedaction Testing and Research Agent (Freebuff; daily,
  10:00 UK time).
- **Working branch:** `freebuff/574e07ce6dcae9ff480512fc`
- **Handover record:**
  [docs/agent-handover/openredaction-testing-research.md](agent-handover/openredaction-testing-research.md)
- **Base commit inspected:** `5ae9241` (main, `@openredaction/core` 2.0.9)
- **Rules:** synthetic data only; no real personal data; security issues go
  through [SECURITY.md](../SECURITY.md), not public issues or PRs. Do not
  store private information, credentials, or unpublished security details
  here.

## Repository snapshot

- **Monorepo:** Bun 1.3.14 + Turbo. Packages: `core`, `cli`, `react`, `server`,
  `express`, `hono`, `elysia`, `compat` (the `openredaction` umbrella).
- **Tooling:** TypeScript, Vitest, Biome, tsdown, Changesets. Node engine
  `>=20`; CI tests Node 20, 22, 24, 26.
- **Core architecture:** `OpenRedaction` facade → `createDetectionCore` →
  `PatternManager` (category/preset filters, compiled regex cache) and
  `DetectionEngine` (regex loop → validators → false-positive filter → context
  analysis → proximity/domain rules → optional multi-pass/NER; redaction by
  position). Optional subsystems (audit, metrics, RBAC, learning, batch,
  streaming, documents, workers, webhooks, tenancy) live on subpath exports.
- **Patterns:** 580 entries / 576 unique types in `allPatterns`. The default
  detector loads 111. International ID and industry patterns are opt-in via
  `categories` or `patterns`; `categories: ["government"]` loads 96 patterns
  (UK/US government + international).
- **Detection safety controls:** `safeExec` timeout (default 100 ms), pattern
  match cap (10,000 per pattern), `maxInputSize` (10 MiB), custom-pattern regex
  validation, false-positive filter, confidence threshold 0.5, whitelist.
- **Test suites:** 38 core Vitest files after Session 2 (2,298 passed, 35
  expected fail). False-positive baselines:
  `technical-false-positives.test.ts` has 0 known lines;
  `everyday-messages-false-positives.test.ts` has 35 `it.fails` rows
  (34 DATE rows and 1 ZIP example, `en-113`) and counts NAME at 46 messages.
  Adapter integration tests exist for express, hono, elysia, react, server.
- **International test coverage:** before Session 1, only
  `middle-east-patterns.test.ts` exercised 7 of the 10 Middle East patterns
  (Oman, Jordan and Lebanon had no cases), leaving 69 of the 76
  `internationalPatterns` without dedicated cases. After Session 1 (12 Latin
  American patterns), Session 2 (8 African patterns), 7 Middle East patterns
  and Aadhaar (merged PR #208), 48 of the 76 still have no dedicated cases.

## Open issues and pull requests (at session start)

- **Open issues:** #75 (help wanted: improve/expand PII patterns; maintainer
  notes DATE and sentence-opening NAME false positives remain), #140
  (benchmark invitation; maintainer deferred).
- **Open PRs:** #206 (Dependabot CodeQL action bump). 0 agent-generated PRs
  open; limit is 3.
- **Historical fixes reviewed:** #168/#167 (email/IBAN false positives), #177
  → #184 (credit card decimals/IBAN overlap), #188 (technical strings baseline
  87 → 0), #190/#198 (everyday messages, sentence context), #29 (NAME `#`
  context filter), #26 (example-context penalty scoped to EMAIL). Regression
  tests exist in `detector.test.ts`, `financial-patterns.test.ts`,
  `context-analysis.test.ts`, `false-positive-filter.test.ts`,
  `technical-false-positive-guards.test.ts`, `sentence-context-detection.test.ts`.
- **Security history:** public GitHub advisories API returned no advisories.
  `SECURITY.md` (commit `c2ee70c`) adds private vulnerability reporting; issue
  #155 asked where to report. No public CVE was found.

## Merge and release status (2026-12-22)

- PR #207 was merged by the maintainer on 2026-12-21 at 14:15:49 UTC; merge
  commit `61f8f59`, head `0f675aa`. PR #208 (pattern agent) was merged on
  2026-12-21 at 13:52:54 UTC (merge commit `370bb8a`). PR #211 merged at
  `2ab2333`; main is `5ae9241`.
- Releases `openredaction@2.0.8` and `openredaction@2.0.9` were published;
  `@openredaction/core` is 2.0.9. The 2.0.9 tags for all eight packages point
  to `5ae9241`.
- The working branch was reset to `origin/main` at `5ae9241` before Session 2
  edits. Latin American validators, patterns and tests from PR #207, including
  the maintainer DNI boundary commit `22b5b27`, are present in main.
- Open agent-generated PRs: 0. The weekly PR allocation was used by merged PR
  #207; no new routine PR before 2026-12-28.

## Release workflow safety check (before first PR)

- `ci.yml` runs on `pull_request` and `push` to `main`: lint, test matrix,
  build + entrypoint assertion, consumer smoke.
- `codeql.yml` runs on PR, `main` push, and weekly schedule.
- `release.yml` and `publish.yml` trigger on `push` to `main` (and manual
  `workflow_dispatch`). `publish.yml` runs only when `packages/*/package.json`
  versions change on `main`, requires the `npm-publish` environment approval,
  and uses OIDC trusted publishing. Opening or updating a PR cannot publish a
  package or create a release. No workflow changes were made.

## Standing operating instructions

Updated 2026-12-21 by maintainer instruction. These apply from this update
onward.

### Weekly handover and contribution management

- Maintain the dedicated working branch
  `freebuff/574e07ce6dcae9ff480512fc`, this register, and the GitHub handover
  record at
  [docs/agent-handover/openredaction-testing-research.md](agent-handover/openredaction-testing-research.md).
- Keep records of completed and pending contributions, test results and
  supporting evidence, and outstanding maintainer decisions.
- Accumulate related research and implementation changes through the week.
  Submit at most one consolidated pull request per agent per week. Do not
  open another routine pull request while an agent-generated pull request is
  under review.
- PR #207 was merged on 2026-12-21 and releases 2.0.8/2.0.9 were published.
  That used the weekly PR allocation. Do not open another routine pull request
  before 2026-12-28. Build the next consolidated contribution on the working
  branch and keep it ready for the week starting 2026-12-28 unless the
  maintainer asks for a specific task.
- Coordinate with the 11:00 Pattern Research & Coverage Manager to prevent
  duplicated or conflicting implementation changes. Check for overlapping
  work before the next implementation batch.
- Keep unrelated or unvalidated changes out of the weekly contribution.
  Routine contributions may be consolidated into a single release candidate
  where appropriate; an npm release is not mandatory every week.
- Confirmed security vulnerabilities must use the private reporting process
  in [SECURITY.md](../SECURITY.md) and must not wait for the weekly cycle.
- External community pull requests are unaffected by this process.
- Release restrictions are unchanged: never push to main, merge pull
  requests, publish npm packages, bump versions, create tags or releases,
  trigger publishing, or modify release automation. Claude remains the
  maintainer and release owner.
- Avoid unnecessary commits and CI runs. Update this register and the handover
  record as part of normal work.

### Resource consumption and algorithmic complexity testing

Predictable resource use is a core library quality and security requirement.
Regular assessments must cover:

- algorithmic complexity as input size increases;
- regular expression execution performance;
- excessive memory allocation;
- unbounded detection spans;
- unexpected exceptions during redaction;
- performance consistency across supported presets;
- behaviour on large synthetic documents;
- resource consumption of individual detectors;
- error handling and privacy-preserving failure behaviour.

Use bounded, isolated test processes with strict execution timeouts and memory
limits. Keep reproducible performance baselines. Measure relative performance
scaling, not only absolute timings. For a confirmed defect, add regression
coverage and a focused remediation proposal. Treat potentially exploitable
findings as private security reports until the maintainer approves disclosure;
never publish unpatched vulnerability details in public pull requests, issues,
or this register. Do not weaken detection accuracy or privacy protections to
improve performance.

## Contribution record

| Contribution | Status | Notes |
| --- | --- | --- |
| PR #207 (Session 1) | Merged 2026-12-21 | Latin American validation and tests; merge `61f8f59`; released in `@openredaction/core` 2.0.8/2.0.9 |
| PR #208 (pattern agent) | Merged 2026-12-21 | Aadhaar Verhoeff and coverage registers; merge `370bb8a`; no Africa overlap |
| Session 2 Africa batch | Committed on branch 2026-12-22 (`696c4d0` plus audit-fix follow-up); no PR before 28 Dec | South Africa/Egypt validation, African test suite, baseline script, register and handover |
| Handover record | Updated in Session 2 batch commits (2026-12-22) | `docs/agent-handover/openredaction-testing-research.md` |
| New routine pull request this week | On hold | Weekly allocation used by merged PR #207; one consolidated PR ready for week of 2026-12-28 |
| Resource consumption and complexity baseline | Completed Session 2 | `scripts/resource-baseline.mjs`; results below; `all` 1 MiB timeout and default/government exponent over the 1.30 budget |

## Session 1 — Latin American check digits and classification (2026-12-21)

### Assignment

Harden Latin American identity and tax identifiers (issue #75 track 1): verify
their check-digit rules against public specifications, add valid/invalid
synthetic fixtures, enforce missing rules, and fix observed classification
overlaps.

### Patterns investigated (13)

`ARGENTINA_CUIT`, `ARGENTINA_DNI`, `CHILE_RUT`, `COLOMBIA_CEDULA`,
`COLOMBIA_NIT`, `PERU_DNI`, `PERU_RUC`, `VENEZUELA_CEDULA`, `VENEZUELA_RIF`,
`ECUADOR_CEDULA`, `URUGUAY_CEDULA`, `BRAZILIAN_CPF`, `BRAZILIAN_CNPJ`.

### Sources used

- Argentina CUIT/CUIL: ARCA `ValidaCuit.js` and LookupTax guide — prefixes
  20/23/24/27/30/33/34, weights 5,4,3,2,7,6,5,4,3,2, check 10 is never issued.
- Colombia NIT: DIAN Orden Administrativa 4 de 1989 — right-to-left weights
  3,7,13,17,19,23,29,37,41; remainder 0/1 maps directly, otherwise 11 − rem.
- Peru RUC: SUNAT / `python-stdnum` `pe/ruc.py` — prefixes 10/15/17/20,
  weights 5,4,3,2,7,6,5,4,3,2, check = `(11 − sum % 11) % 10`.
- Ecuador cédula: `python-stdnum` `ec/ci.py` — provinces 01–24 plus 30/50,
  third digit ≤ 6, weights 2,1,2,1,2,1,2,1,2 with digit-sum for products > 9.
- Uruguay cédula: DNIC mod-10 rule — weights 2,9,8,7,6,3,4 over seven digits,
  check = `(10 − sum % 10) % 10`.
- Venezuela RIF: Wikipedia / `python-stdnum` `ve/rif.py` — letter values
  V=4, E=8, J=12, P=16, G=20, C=12; weights 3,2,7,6,5,4,3,2. The rule is not
  officially published; see maintainer decisions.
- Brazil CPF/CNPJ and Chile RUT rules were already implemented; regression
  tests were added.

### Confirmed defects before the fix

1. `ARGENTINA_CUIT` did not validate the check digit; wrong digits and the
   unissued check-digit-10 case were detected.
2. `COLOMBIA_NIT` did not validate the verification digit.
3. `PERU_RUC` did not validate the check digit.
4. `ECUADOR_CEDULA` did not validate the mod-10 check digit; provinces 30/50
   were rejected and third digit 9 was accepted.
5. `URUGUAY_CEDULA` did not validate the check digit.
6. `BRAZILIAN_CNPJ` accepted all-same-digit values (e.g. `00.000.000/0000-00`).
7. `"Argentina CUIT 30-12345678-1"` was classified as `ARGENTINA_DNI`
   `12345678`: the 8-digit DNI pattern ran first and matched inside the
   hyphenated CUIT. An invalid CUIT could also leak its 8-digit body as a DNI.
8. `"Ecuador cédula: 1712345675"` was classified as `COLOMBIA_CEDULA`;
   `COLOMBIA_CEDULA` accepted any Spanish "cédula" as Colombian.
9. `"Venezuela RIF: V-12345678-1"` was classified as `VENEZUELA_CEDULA`
   `V-12345678`; `VENEZUELA_RIF` also accepted 9 body digits.
10. `COLOMBIA_CEDULA` did not match the common label
    "Cédula de ciudadanía 1020304050" (only "Cédula <digits>").

### Changes delivered

- New exported validators in `packages/core/src/validators/index.ts`:
  `validateArgentinaCUIT`, `validateColombiaNIT`, `validatePeruRUC`,
  `validateEcuadorCedula`, `validateUruguayCedula`; re-exported from
  `packages/core/src/index.ts`.
- `packages/core/src/patterns/international/latin-america.ts`: enforce the new
  validators, require a Colombian signal for `COLOMBIA_CEDULA` (Colombia /
  ciudadanía / `CC`), accept "Cédula de ciudadanía" label, require 8 RIF body
  digits, prevent `V-/E-` RIF values from matching as cédulas, bound
  `ARGENTINA_DNI` against hyphens, and order specific patterns before shorter
  plain-digit patterns.
- `packages/core/src/patterns/international.ts`: length + all-same-digit guard
  for CNPJ; length guard for CPF.
- Tests: new `packages/core/tests/latin-america-patterns.test.ts` (valid,
  invalid, context, precedence, existing CPF/CNPJ/RUT regressions) and new
  validator unit tests in `packages/core/tests/validators.test.ts`.
- Changeset: `.changeset/harden-latam-id-check-digits.md` (patch for
  `@openredaction/core`).

### Test results

- Before: 34 files, 2,050 passed, 35 expected fail.
- After: 35 files, 2,127 passed (+77), 35 expected fail;
  `tsc --noEmit`, Biome, targeted tests pass.
- Root checks pass with `TURBO_CACHE_DIR=/tmp/turbo-cache`: `bun run lint`
  (8/8), `bun run build` (8/8, attw clean), `bun run typecheck` (8/8),
  `bun run test` (8/8). The override is needed only because the sandbox
  cannot write `/workspace/.turbo/cache`; CI uses the default cache path.

### Pull request

- PR #207: https://github.com/sam247/openredaction/pull/207 — merged by the
  maintainer on 2026-12-21 at 14:15:49 UTC (merge commit `61f8f59`; head
  `0f675aa`); released in `@openredaction/core` 2.0.8/2.0.9. AI-assisted
  contribution; patch changeset included.

### Compatibility and limitations

- International patterns are opt-in, so default detection behavior is
  unchanged. For users of `categories: ["government"]` or explicit patterns,
  invalid check digits and misclassified values are no longer returned.
- Venezuelan RIF check digit is intentionally not enforced because SENIAT has
  not published the algorithm and some issued RIFs are reported not to match
  the common mod-11 method. RIF prefixes P and C are not recognized yet.
- Bare "Cédula <10 digits>" remains ambiguous; after the fix it resolves to
  `ECUADOR_CEDULA` when it passes the Ecuador rules (previously it resolved to
  `COLOMBIA_CEDULA`). Explicit country labels classify correctly.
- `ARGENTINA_DNI` without a country name still accepts "DNI" as context; see
  next priorities for cross-country generic-label handling.

## Session 2 — African identifier validation and first African test suite (2026-12-22)

### Assignment

Africa identifiers: enforce South Africa ID check digit and calendar date
validation; fix Egypt ID century, date offsets and governorate handling; add
the first test suite for African patterns; research official sources; apply
bounded, isolated resource tests with strict limits and relative scaling;
review overlap with the 11:00 pattern agent; no routine PR before 2026-12-28.

### Patterns investigated (8)

`SOUTH_AFRICA_ID`, `EGYPT_NATIONAL_ID`, `NIGERIA_BVN`, `NIGERIA_NIN`,
`KENYA_NATIONAL_ID`, `KENYA_KRA_PIN`, `GHANA_CARD`, `MOROCCO_NATIONAL_ID`.

### Sources used

- South Africa ID number: Identification Act 68 of 1997 and Identification
  Regulations, 1998, regulation 3 (acts.co.za); Western Cape Government,
  "Decoding your South African ID number"; SARS External Business Requirements
  Specification MSC v1.09-2, Appendix L (p. 149) for the Luhn/modulus 10
  control-digit formula; OECD TIN guide for South Africa (citizenship code 2
  means refugee); `python-stdnum` `za/idnr.py` for the date and Luhn layout.
- Egypt national ID: Executive Regulations of Civil Status Law 143/1994,
  article 3 (English translation at lawyeregypt.net) for the 14-digit layout,
  century digit, six-digit date, two-digit governorate and optional
  verification digit; Wikipedia "Egyptian National Identity Card" and public
  verification guides for century codes 2/3 and governorate code ranges. No
  official check-digit algorithm was published.
- Synthetic fixtures were verified with an independent Luhn calculation
  (`python-stdnum` layout). The Western Cape page example `9202204720082`
  fails Luhn (the computed control digit is 3); the SARS example
  `8001015009087` passes. This conflict is recorded under unresolved questions.

### Confirmed defects before the fix

1. `SOUTH_AFRICA_ID` comment claimed a Luhn checksum, but the validator never ran
   Luhn; invalid `9001015000080` was detected. Date validation checked ranges
   only and accepted 29 February in non-leap years, 31 April, month 13 and day
   00 or 32.
2. South Africa context used `za`/`rsa` without word boundaries, so `za`
   matched inside words such as "Organization" and "Kazakhstan".
3. `EGYPT_NATIONAL_ID` regex allowed century `1` or `2` instead of documented
   `2`/`3`. The validator read month from the day field and day from the
   governorate field, so dates were checked against the wrong digits; the
   governorate code was not validated.
4. Egypt's check digit is optional in the executive regulation and no official
   algorithm is published, so it must not be enforced; validation covers
   format, calendar date and governorate only.
5. `"Nigeria BVN: 12345678901"` was classified as `NIGERIA_NIN`. Both patterns
   allow 11 digits and `NIGERIA_NIN` (priority 95) ran before `NIGERIA_BVN`
   (priority 90) because `DetectionEngine` sorts patterns by priority
   descending. Array order alone did not fix it; `NIGERIA_BVN` priority was
   raised to 96 (above NIN) and it remains before NIN in `africaPatterns`.
6. `NIGERIA_NIN` context matched `"beginning"` because `nin` had no word
   boundary. It also accepted generic "national ID"/"identity" labels, which
   are ambiguous across countries. Context now requires Nigeria/Nigerian or
   `\bnin\b`.
7. `KENYA_NATIONAL_ID` accepted `"Argentina national ID 12345678"` because it
   accepted generic "national ID". Context now requires Kenya/Kenyan.
8. `MOROCCO_NATIONAL_ID` accepted `"Kenya national ID: 12345678"` when only
   Morocco patterns were loaded because `ID`/`national ID` were generic.
   Context now requires Morocco/Moroccan/CNIE.
9. A related cross-pattern collision appeared in the integration test:
   `TURKEY_ID` accepts generic "national ID" context within its 50-character
   window, so an adjacent `Egypt national ID` label claimed 11-digit Nigerian
   NIN/BVN values as `TURKEY_ID`. The Turkish pattern was not changed in this
   Africa batch; the test separates records by more than the context window.
   The number is still redacted, but with the wrong placeholder. Recorded for
   the Middle East session.

### Changes delivered

- `packages/core/src/validators/index.ts`: added private
  `isValidCalendarDate`, exported `validateSouthAfricaID` (13 digits, 2000+YY
  calendar date, citizenship digit 0/1/2, Luhn across all 13 digits) and
  `validateEgyptNationalID` (14 digits, century 2/3, date offsets 1–2/3–4/5–6,
  governorate set 01–04/11–19/21–29/31–35/88, no check digit). Re-exported both
  from `packages/core/src/index.ts`.
- `packages/core/src/patterns/international/africa.ts`: enforce both
  validators; Egypt regex `[23]\d{13}`; word-boundary South Africa context;
  BVN before NIN with BVN priority 96; tightened NIN, Kenya and Morocco
  contexts; updated comments; index digit 12 intentionally not enforced.
- `packages/core/tests/validators.test.ts`: added 5 unit tests for both
  validators (2 South Africa, 3 Egypt; 60 before, 65 total in the file).
- `packages/core/tests/africa-patterns.test.ts`: new 83-test suite for all 8
  African patterns (valid/invalid fixtures, leap years, citizenship,
  governorates, context boundaries, BVN/NIN precedence, cross-country context
  rejection, redaction, integration document, 1,000 near-miss timing test under
  1,000 ms).
- `.changeset/harden-africa-id-validation.md`: patch changeset for
  `@openredaction/core`.
- `scripts/resource-baseline.mjs`: bounded Node ESM baseline harness with
  isolated processes, 256 MiB heap, 30 s timeout per case, true median of
  2-3 runs, near-linear exponent budget 1.30, eight African detectors, three
  adversarial cases and failure behaviour.
- `docs/RESEARCH_REGISTER.md` and
  `docs/agent-handover/openredaction-testing-research.md`: this Session 2 record
  in the same commit.

### Test results

- Targeted: `tests/africa-patterns.test.ts` (83) and `tests/validators.test.ts`
  (65) — 148 passed.
- Core: 38 files, 2,298 passed, 35 expected fail; `tsc --noEmit`, Biome lint and
  build passed.
- Root with `TURBO_CACHE_DIR=/tmp/turbo-cache`: lint 8/8, build 8/8, test 8/8;
  typecheck 8/8 after build (the first run failed in `openredaction` because
  workspace dependency builds were missing; the rerun passed).
- Baseline script completed every case except `all` 1 MiB (30 s timeout); it
  also flags default and government exponents over the 1.30 budget and exits
  non-zero while those findings are open. Results below.
- Synthetic data only; no real personal data used.

### Resource consumption and complexity baseline

Run 2026-12-22: Node v24.22.1, `--max-old-space-size=256`, 30,000 ms timeout
per isolated case, true median of 2-3 runs (even counts averaged). Full
reproduction:
`(cd packages/core && bun run build) && node scripts/resource-baseline.mjs`.

| Preset | Bytes | Median ms | ms/MiB | Detections | Peak RSS MiB |
| --- | ---: | ---: | ---: | ---: | ---: |
| default | 16,384 | 28.90 | 1,849.74 | 315 | 79.4 |
| default | 65,536 | 206.79 | 3,308.62 | 1,257 | 84.5 |
| default | 262,144 | 1,274.87 | 5,099.47 | 5,027 | 114.7 |
| default | 1,048,576 | 10,663.47 | 10,663.47 | 19,250 | 189.9 |
| government | 16,384 | 13.15 | 841.46 | 364 | 74.0 |
| government | 65,536 | 65.76 | 1,052.16 | 1,463 | 84.7 |
| government | 262,144 | 709.59 | 2,838.36 | 5,860 | 122.5 |
| government | 1,048,576 | 8,384.83 | 8,384.83 | 23,450 | 265.8 |
| all | 16,384 | 34.34 | 2,197.85 | 627 | 80.1 |
| all | 65,536 | 194.74 | 3,115.86 | 2,511 | 92.0 |
| all | 262,144 | 3,583.76 | 14,335.06 | 10,049 | 124.4 |
| all | 1,048,576 | >30,000 timeout | n/a | n/a | n/a |

- Relative scaling (1 = linear; configured budget exponent <= 1.30): default
  4x size steps gave 7.15x, 6.17x and 8.36x time; exponent 1.42. Government
  gave 5.00x, 10.79x and 11.82x time; exponent 1.55. `all` was incomplete
  (3/4; 1 MiB timed out). The harness records near-linear budget failures for
  default and government.
- African detectors (500 labelled candidates each): all returned 500
  detections; median 9.27–13.70 ms, 18.55–27.39 ms/1k, peak RSS 72.1–73.4 MiB.
  Per detector (median ms / ms per 1k): `SOUTH_AFRICA_ID` 13.70 / 27.39;
  `NIGERIA_BVN` 11.46 / 22.92; `NIGERIA_NIN` 9.41 / 18.82;
  `KENYA_NATIONAL_ID` 9.27 / 18.55; `KENYA_KRA_PIN` 13.54 / 27.08;
  `EGYPT_NATIONAL_ID` 12.70 / 25.41; `GHANA_CARD` 12.04 / 24.08;
  `MOROCCO_NATIONAL_ID` 11.41 / 22.82.
- Adversarial (government preset): 1 MiB digit run 64.88 ms, 0 detections;
  2,500 near-miss ID pairs (162,500 bytes) 28.77 ms, 0 detections; 1 MiB letter
  run 34.68 ms, 0 detections; peak RSS 59.3–73.2 MiB.
- Failure behaviour: oversized input blocked; error message did not echo
  content; redaction removed the synthetic email address. All true.
- Harness exit status 1: `all` 1 MiB timeout plus near-linear budget failures
  (default exponent 1.42, government exponent 1.55, both above 1.30).

**Confirmed resource defect and remediation proposal:** multi-pattern cost
scales superlinearly (exponents 1.42 and 1.55; `all` 1 MiB exceeded the 30 s
bound; peak RSS at 1 MiB was 189.9 MiB default and 265.8 MiB government under
the 256 MiB old-space limit). A CPU profile of the default 256 KiB case
attributed about 39% of samples to `PatternManager.overlapsWithExisting`,
which scans every accepted range for each candidate match; an exploratory
single-pattern `CREDIT_CARD` check scaled about linearly from 1,000 to 4,000
candidates. Proposed remediation: replace the linear range scan with an
indexed overlap lookup (sorted disjoint intervals with binary search or an
input-bounded occupancy index), preserving pattern priority, match order and
first-match semantics; keep the harness's 1.30 exponent budget and 30 s
`all` 1 MiB timeout as regression coverage, then rerun. This changes no
detection accuracy or privacy behaviour. It is not implemented in the Africa
batch; approval is needed.

### Pull request and contribution status

- PR #207 merged on 2026-12-21 at 14:15:49 UTC (`61f8f59`); PR #208 merged
  13:52:54 UTC (`370bb8a`); releases 2.0.8 and 2.0.9 published.
- Session 2 changes are committed on the working branch (initial commit
  `696c4d0`, audit fixes in a follow-up commit) with a patch changeset. No
  routine PR is open; the weekly allocation was used by merged PR #207. Keep
  this batch ready for one consolidated PR in the week of 2026-12-28.
- Open agent-generated PRs: 0.

### Coordination with the 11:00 pattern agent

- Reviewed `docs/agent-handover/openredaction-pattern-coverage.md` and
  `docs/pattern-research/missing-identifiers.md` in main after the PR #208
  merge.
- Pattern agent next candidate: India PAN (research only; no implementation
  yet). Europe (`GERMAN_TAX_ID`, `FRENCH_SOCIAL_SECURITY`) is on hold until the
  region split is confirmed with the Testing and Research Agent. Africa is
  assigned to the Testing and Research Agent (Latin America, then Africa).
- No file overlap: PR #208 (Aadhaar, validators, coverage registers) is merged;
  Session 2 edits are African patterns/validators, tests, baseline script and
  our register/handover. Shared additive files `validators/index.ts` and
  `index.ts` were synced from main first. Do not start India PAN or Europe work.

### Compatibility and limitations

- African patterns remain opt-in via `categories: ["government"]` or explicit
  `patterns`; default preset behavior is unchanged.
- South Africa index digit 12 is not enforced (SARS notes other values can
  occur); citizenship 0/1/2 is allowed; year 2000+YY gives the same month
  lengths as 1900+YY except 29 February 1900, so `000229` is accepted as
  2000-02-29.
- Egypt check digit is not enforced (optional/unpublished); governorate codes
  use the secondary code set; Egyptian context still accepts generic
  "national ID"/"identity".
- NIN requires Nigeria/Nigerian/NIN; Kenya requires Kenya/Kenyan; Morocco
  requires Morocco/Moroccan/CNIE. `TURKEY_ID` generic context collision is
  recorded for the Middle East session.
- The resource-scaling defect and remediation are on hold pending maintainer
  approval; the baseline script exits non-zero because the `all` 1 MiB case
  timed out and default/government exponents exceed the 1.30 near-linear
  budget.

## Confirmed issues for future sessions

- **South Africa (fixed on Session 2 branch, pending weekly PR):** Luhn check
  digit and calendar date validation are enforced; `za`/`rsa` context uses
  word boundaries.
- **Egypt (fixed on Session 2 branch, pending weekly PR):** century 2/3, date
  offsets and governorate handling are corrected; regex accepts `[23]`.
- **Nigeria, Kenya, Morocco (fixed on Session 2 branch, pending weekly PR):**
  BVN is classified before NIN (BVN priority 96, above NIN 95, and BVN first
  in `africaPatterns`); NIN, Kenya and Morocco contexts require a
  country-specific signal; `nin` boundary fixed.
- **Turkey:** description claims checksum; validator only checks length and
  leading digit (`12345678901` is accepted although its TC Kimlik check digits
  should be `55` for `1234567890`). Its context also accepts generic "national
  ID" within the 50-character window, so an adjacent `Egypt national ID`
  label claimed 11-digit Nigerian NIN/BVN values as `TURKEY_ID`. Tighten the
  context and enforce the checksum in the Middle East session.
- **Israel:** description claims checksum; validator only checks context.
  `123456780` is detected although the Luhn-style valid check digit is `2`.
- **Saudi Arabia:** description says 10-digit ID; validator lacks the Luhn
  check digit (e.g. `1234567890` is accepted).
- **New Zealand:** `NEW_ZEALAND_IRD` description says "with check digit"; no
  checksum check and no tests.
- **Japan:** `JAPANESE_MY_NUMBER` checksum implementation needs verification
  against the official formula; no tests.
- **Resource scaling:** multi-pattern detection scales superlinearly
  (exponents 1.42 default and 1.55 government over 16 KiB to 1 MiB, above the
  1.30 harness budget; `all` 1 MiB exceeded 30 s). The hotspot and
  indexed-lookup remediation proposal are in the Session 2 baseline section;
  not implemented.
- **Generic labels:** `"Peru DNI: 12345678"` is classified as `ARGENTINA_DNI`
  because both validators accept generic "DNI" context and Argentina runs
  first. Need country signals or precedence rules.
- **Middle East tests:** `middle-east-patterns.test.ts` fixtures such as
  `1234567890` (Saudi), `123456780` (Israel), `12345678901` (Turkey) do not
  satisfy their documented checksums; update fixtures if checksums are
  enforced.

## Documentation discrepancies

- README says "570+ curated regex patterns" and "570+ PII patterns"; actual
  `allPatterns` is 580 entries / 576 unique types, while the default config
  loads 111. The opt-in status of international and industry patterns is not
  explained in README or docs/site getting-started.
- `docs/site` says "500+ tested regex patterns"; consider aligning counts and
  explaining `categories` / `patterns` options.
- Pattern comments/descriptions contradicted implementation for South Africa,
  Israel, Turkey, India (Aadhaar) and New Zealand IRD; South Africa (Session 2)
  and Aadhaar (merged PR #208) are corrected. Remaining: Israel, Turkey, New
  Zealand IRD. Saudi Arabia is a missing-validation gap rather than a
  contradicted description. No README or site docs edits were made in Session
  2.

## Outstanding maintainer decisions

1. Enforce the unofficial Venezuelan RIF mod-11 check digit, or keep format
   validation only? (Risk: rejecting exceptional issued RIFs.)
2. When enforcing Turkey/Israel/Saudi checksums, may the existing
   middle-east-patterns test fixtures be replaced with checksum-valid synthetic
   values? Should `TURKEY_ID` also drop the generic "national ID" context?
3. Should ambiguous bare labels (Cédula, DNI) require a country name, or stay
   order-dependent?
4. Should README/docs explain that international patterns are opt-in and list
   validated identifier families?
5. Approve the indexed overlap-lookup remediation for the resource-scaling
   defect, and confirm whether it belongs in the consolidated PR for the week
   of 2026-12-28 or a later batch.

## Security findings

- No confirmed exploitable vulnerability in Session 2. No public GitHub
  security advisories were found in the Session 1 check.
- Security triage of the resource-scaling finding: classified as a
  performance/resource defect, not a vulnerability. Input size is bounded by
  `maxInputSize` (10 MiB default), per-execution regex timeouts and per-pattern
  match caps remain active, and no confidentiality or integrity bypass was
  found. The finding is flagged to the maintainer in the daily session report
  for a decision on whether untrusted large-input exposure should be handled as
  a security report.
- Report any future potentially exploitable finding privately per
  [SECURITY.md](../SECURITY.md); do not store exploit details here.

## Next research priorities

1. Weekly contribution: keep the Session 2 Africa batch ready for the week of
   `2026-12-28` and open one consolidated PR then (unless the maintainer asks
   for a specific task sooner).
2. Resource-scaling remediation: approve and implement the indexed overlap
   lookup, add regression coverage, and rerun the bounded baseline; target
   near-linear scaling and the `all` 1 MiB case under 30 seconds.
3. Middle East checksums: Turkey TC Kimlik, Israel Luhn, Saudi Luhn; tighten
   `TURKEY_ID` generic context; update fixtures; add
   Qatar/Kuwait/Bahrain/Oman/Jordan/Lebanon tests.
4. Asia-Pacific remaining checksums: Japan My Number formula, New Zealand IRD
   mod-11; add tests. India Aadhaar is complete in merged PR #208.
5. Cross-country generic context: "Peru DNI" vs "Argentina DNI", generic
   "Cédula" and generic "national ID"; decide disambiguation approach.
6. Adversarial testing: Unicode normalization, fullwidth digits, zero-width
   characters, unusual whitespace, nested/overlapping entities, large inputs.
7. Docs accuracy: pattern counts, opt-in categories, validation limitations.

## Completed research areas

- Initial architecture, tests, workflow safety, open issues/PRs, security
  history, and release process inspected (Session 1).
- Latin American check-digit enforcement and classification regression coverage
  (Session 1).
- Standing operating instructions recorded: weekly handover and contribution
  management; resource consumption and algorithmic complexity testing
  (2026-12-21).
- Session 1 handover record created at
  `docs/agent-handover/openredaction-testing-research.md` (2026-12-21).
- PR #207 and PR #208 merged and releases 2.0.8/2.0.9 verified; working branch
  synced to main `5ae9241` and Latin American fixes confirmed present
  (2026-12-22).
- African identifier validation (South Africa, Egypt), Nigeria/Kenya/Morocco
  context fixes, 83-test African pattern suite and bounded resource baseline
  completed on branch (Session 2, 2026-12-22).
- Coordination check with the 11:00 pattern agent recorded: India PAN research
  next, Europe on hold, no Africa file overlap (2026-12-22).
- Independent audit of Session 2 completed; record counts, BVN priority,
  baseline median/budget coverage and security triage corrected on the branch
  (2026-12-22).
