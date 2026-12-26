# Testing and Research Register

Persistent log for the Testing and Research Agent working on openredaction.
It records inspected architecture, assignments, reproducible findings, tests,
proposed fixes, and next priorities. Update it at the end of each session.

- **Last updated:** 2026-12-26 (Session 6; base main `85445e5`,
  `@openredaction/core` 2.0.10)
- **Agent:** OpenRedaction Testing and Research Agent (Freebuff; daily,
  10:00 UK time).
- **Working branch:** `freebuff/574e07ce6dcae9ff480512fc`
- **Handover record:**
  [docs/agent-handover/openredaction-testing-research.md](agent-handover/openredaction-testing-research.md)
- **Base commit inspected:** `85445e5` (main, `@openredaction/core` 2.0.10;
  branch synced by merge `0e5b960`; main unchanged in Sessions 4, 5 and 6;
  pattern agent branch inspected at `6db0ef1` in Session 6)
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
- **Patterns:** 583 entries / 579 unique types in `allPatterns` on this branch
  (main `85445e5`: 580 / 576). The default detector loads 111. International
  patterns total 79 on this branch. International ID and industry patterns are
  opt-in via `categories` or `patterns`; `categories: ["government"]` loads 99
  patterns on this branch (main: 96; UK/US government + international).
- **Detection safety controls:** `safeExec` timeout (default 100 ms), pattern
  match cap (10,000 per pattern), `maxInputSize` (10 MiB), custom-pattern regex
  validation, false-positive filter, confidence threshold 0.5, whitelist.
- **Test suites:** 40 core Vitest files after Session 6 (2,772 passed, 35
  expected fail when the wall-clock timing checks pass; 45 tests added since
  Session 5 and the one Middle East expected-fail guard became a passing test;
  `redaction-resource-limits.test.ts` timing checks can fail on a loaded VM —
  see known issue). False-positive baselines:
  `technical-false-positives.test.ts` has 0 known lines;
  `everyday-messages-false-positives.test.ts` has 35 `it.fails` rows
  (34 DATE rows and 1 ZIP example, `en-113`) and counts NAME at 21 messages
  (main PR #210 lowered it from 46). Adapter integration tests exist for
  express, hono, elysia, react, server.
- **International test coverage:** before Session 1, only
  `middle-east-patterns.test.ts` exercised 7 of the 10 Middle East patterns
  (Oman, Jordan and Lebanon had no cases), leaving 69 of the 76
  `internationalPatterns` without dedicated cases. After Session 1 (12 Latin
  American patterns), Session 2 (8 African patterns), Session 3 (all 12 Middle
  East patterns, including 2 new VAT/TRN patterns), Aadhaar (merged PR #208),
  Session 4 (3 existing Asia-Pacific patterns — `JAPANESE_MY_NUMBER`,
  `NEW_ZEALAND_IRD`, `INDONESIA_NIK` — plus the new `JAPANESE_CORPORATE_NUMBER`)
  Session 5 (Thailand national ID, Malaysia MyKad and South Korea RRN, in
  `asia-pacific-patterns.test.ts`) and Session 6 (Australian Medicare card
  number), 38 of the 79 still have no dedicated cases.

## Open issues and pull requests (at session start)

- **Open issues:** #75 (help wanted: improve/expand PII patterns; maintainer
  notes DATE and sentence-opening NAME false positives remain), #140
  (benchmark invitation; maintainer deferred).
- **Open PRs:** at the start of Session 6 (2026-12-26), #206 (Dependabot
  CodeQL action bump) is the only open PR; 0 agent-generated PRs are open;
  limit is 3. PR #210 and release PR #212 merged in Session 3 (see below). The
  weekly allocation was used by merged PR #207, so no routine PR before
  2026-12-28.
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

## Merge and release status (2026-12-26)

- PR #207 was merged by the maintainer on 2026-12-21 at 14:15:49 UTC; merge
  commit `61f8f59`, head `0f675aa`. PR #208 (pattern agent) was merged on
  2026-12-21 at 13:52:54 UTC (merge commit `370bb8a`). PR #211 merged at
  `2ab2333`. Releases `openredaction@2.0.8` and `openredaction@2.0.9` were
  published.
- Main advanced during Session 3: PR #210 (community name false-positive fixes)
  merged at `c8d15e7`, then release PR #212 merged at `85445e5`. The release
  commit `31a2550` published `openredaction@2.0.10` (eight packages);
  `@openredaction/core` is 2.0.10. The session brief listed 2.0.9 as the
  latest release; the remote tags and package version observed are 2.0.10.
- The working branch was synced to `origin/main` (`85445e5`) by merge commit
  `0e5b960` before Session 3 edits, keeping the Session 2 commits. Latin
  American validators, patterns and tests from PR #207 (including the
  maintainer DNI boundary commit `22b5b27`), PR #208, PR #210 and release
  2.0.10 are present.
- The pattern agent's branch `origin/freebuff/f90b48172fe920147d697392` is at
  `a567404` (merged main at `ad01c47`): new Europe and India validators and
  tests (`validateGermanTaxId`, `validateFrenchSocialSecurity`,
  `validatePAN`, India EPIC/driving licence/passport/ABHA/UAN), research docs
  and audit fixes; unmerged, no open PR. Pattern agent owns India and Europe;
  this agent owns the Asia-Pacific batch, with the Africa and Middle East
  batches retained.
- **Session 4 (2026-12-24):** main unchanged at `85445e5` (`@openredaction/core`
  2.0.10). The branch keeps Session 2 and Session 3 commits and adds the
  Session 4 Asia-Pacific batch (initial commit `514ce5a`; audit-fix follow-up
  on the branch) with a patch changeset.
- **Session 5 (2026-12-25):** main unchanged at `85445e5` (`@openredaction/core`
  2.0.10); `git merge-tree --write-tree HEAD origin/main` is clean (exit 0).
  The branch keeps Sessions 2-4 and adds the Session 5 Asia-Pacific remainder
  (initial commit `6b8e144` plus audit-fix follow-up: Thailand, Malaysia MyKad
  and South Korea RRN, tests, baseline, register and handover) with the
  existing patch changeset. The pattern agent branch at
  `a567404` still has no PR; `validators/index.ts` and the pattern list
  auto-merge, while content conflicts remain only in
  `packages/core/src/index.ts` (export list) and
  `packages/core/src/patterns/international.ts` (import block).
- **Session 6 (2026-12-26):** main unchanged at `85445e5` (`@openredaction/core`
  2.0.10). Pattern agent branch advanced from `a567404` to `6db0ef1` (Europe
  batches for Dutch/Polish/Spanish and Italian/Bulgarian identifiers plus
  India, and audit fixes; unmerged, no PR). Integration check on a scratch
  copy merged the Session 6 tree with `origin/main` (already up to date) and
  `6db0ef1`; keep-both resolution applied in `packages/core/src/index.ts`
  (validator export list) and `packages/core/src/patterns/international.ts`
  (validator imports and India/Australian Medicare insertion point). Before
  the audit-fix follow-up, merge `737618a` passed core lint, typecheck, build
  and the full core suite on retry (49 files, 3,712 passed, 35 expected fail).
  After the audit-fix follow-up, scratch merge `3473a18` passes lint (166
  files), typecheck and build; all non-timing core tests pass (49 files, 3,718
  passed, 35 expected fail on retry, with the 3 failures confined to the known
  timing file; the timing file passed 31/31 in isolation). No merged tree
  pushed; no PR opened.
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
| Session 2 Africa batch | Committed on branch 2026-12-22 (`696c4d0` plus audit-fix follow-up `f45a579`); no PR before 28 Dec | South Africa/Egypt validation, African test suite, baseline script, register and handover |
| Session 3 Middle East batch | Committed on branch 2026-12-23 (`f3cf3e2` plus audit-fix follow-up); no PR before 28 Dec | Saudi/UAE/Israel/Turkey checksums, Saudi VAT and UAE TRN patterns, 144-test Middle East suite, baseline extension, register and handover |
| Session 4 Asia-Pacific batch | Committed on branch 2026-12-24 (initial commit `514ce5a` plus audit-fix follow-up); no PR before 28 Dec | Japan My Number official check digit, new Japan Corporate Number (13 digits), NZ IRD modulus-11 with 2026 range and leading zero, Indonesia NIK province/date/offset validation, 100-test Asia-Pacific suite, 12 validator tests, boundary hardening, baseline extension, register and handover |
| Session 5 Asia-Pacific remainder | Committed on branch 2026-12-25 (initial commit `6b8e144` plus audit-fix follow-up); no PR before 28 Dec | Thailand MOD 11 validation and grouping, Malaysia MyKad date and official JPN place-of-birth validation (no published check digit), South Korea RRN date/sex-century validation with the retired check digit removed, 206-test Asia-Pacific suite, 7 validator tests, baseline extension, register and handover |
| Handover record | Updated in Session 2, Session 3, Session 4 and Session 5 batch commits (2026-12-22/23/24/25) | `docs/agent-handover/openredaction-testing-research.md` |
| New routine pull request this week | On hold | Weekly allocation used by merged PR #207; one consolidated PR (Africa + Middle East + Asia-Pacific) ready for week of 2026-12-28 |
| Resource consumption and complexity baseline | Completed Sessions 2, 3, 4 and 5 | `scripts/resource-baseline.mjs`; Session 5 adds three Asia-Pacific detectors (27 regional detectors total); `all` 1 MiB timeout and default/government exponents over the 1.30 budget remain (see Session 5 baseline table for the final run) |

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

## Session 3 — Middle East identifiers and test suite (2026-12-23)

### Assignment

Middle East identifiers, the region owned after Africa: Saudi Arabia National ID
and Iqama (10 digits, check digit) and VAT shape if evidence is solid; UAE
Emirates ID (15 digits, Luhn) and separately trade licence or VAT number;
Israel Teudat Zehut (9 digits, Luhn variant); Turkey TURKEY_ID ``national ID``
context decision against the official T.C. Kimlik No rule; synthetic regression
tests and a Middle East suite; bounded resource baseline rerun; no PR before
2026-12-28; no Europe work and no overlap with the pattern agent.

### Patterns investigated (12)

`UAE_EMIRATES_ID`, `UAE_VAT_NUMBER` (new), `SAUDI_NATIONAL_ID`,
`SAUDI_VAT_NUMBER` (new), `ISRAEL_ID`, `TURKEY_ID`, plus the existing
`QATAR_ID`, `KUWAIT_CIVIL_ID`, `BAHRAIN_CPR`, `OMAN_CIVIL_ID`,
`JORDAN_NATIONAL_ID` and `LEBANON_NATIONAL_ID`. All 12 now have dedicated cases
in the rewritten Middle East suite.

### Sources used

- **Saudi Arabia National ID / Iqama:** NPHIES patient profile, rules BV-00797
  and BV-00798 (10 digits; leading 1 for a national, 2 for Iqama)—
  https://portal.nphies.sa/ig/StructureDefinition-patient.html. SAP
  SuccessFactors validation rules for Saudi Arabia document the Luhn (mod 10)
  check digit over all 10 digits with example values—
  https://help.sap.com/docs/successfactors-employee-central/countryregion-specifics/validation-rules-saudi-arabia.
  Saudi DGA open-source "Saudi ID Validator" (product 763, May 2025) also
  implements a check-digit validation—
  https://oss.dga.gov.sa/en/products/2efb54db4afb400e8d663688954baa31. No
  Ministry-published algorithm text was found; Luhn is enforced per the
  assignment and the limitation is recorded.
- **Saudi Arabia VAT:** ZATCA E-Invoice XML Implementation Standard v1.2, rules
  BR-KSA-40 (seller) and BR-KSA-44 (buyer): 15 digits, numeric, first and last
  digit 3—
  https://zatca.gov.sa/ar/E-Invoicing/SystemsDevelopers/Documents/20230519_ZATCA_Electronic_Invoice_XML_Implementation_Standard_%20vF.pdf.
  No check-digit algorithm is published; shape and country/tax context only.
- **UAE Emirates ID:** u.ae and ICP (15 digits)—
  https://u.ae/en/information-and-services/visa-and-emirates-id/emirates-id and
  https://icp.gov.ae/en/id-card-benefits/id-card-features/. DoH Abu Dhabi
  Standard 1 requires the continuous 15-digit form and gives example
  `784198012345678`—
  https://doh.gov.ae/-/media/Feature/Resources/Health-Information-Exchange-standards/Standard-1---Patient-Identifier---Emirates-ID-and-Passport.ashx.
  UAE Design System documents the display `784-1945-1234567-0`—
  https://designsystem.gov.ae/docs/patterns/emirates-id-input. SAP
  SuccessFactors documents a Luhn check digit (ISO/IEC 7812-1) with example
  `784-1967-73868136`—
  https://help.sap.com/docs/successfactors-employee-central/countryregion-specifics/validation-rules-united-arab-emirates.
  ICP does not publish a check-digit formula; Luhn is enforced per the
  assignment. The DoH and SAP examples pass Luhn; the Design System display
  example fails and is used as an invalid fixture.
- **UAE VAT / TRN:** PINT AE rule IBR-132-AE requires a VAT identifier of 15
  digits starting with 1 and ending with 03—
  https://docs.peppol.eu/poac/ae/pint-ae/trn-invoice/rule/ibr-132-ae. FTA
  explains that the TIN is the first 10 digits of the 15-digit TRN—
  https://www.tax.gov.ae/en/taxes/Vat/uae.einvoicing.aspx; MoF E-Invoicing
  Guidelines—
  https://mof.gov.ae/wp-content/uploads/2026/10/UAE-Electronic-Invoicing-Guidelines_En.pdf.
  No check-digit algorithm is published; shape and country/tax context only.
  UAE trade licences have no national format: each emirate or free zone
  issues its own numbers under the federal licensing framework (Federal
  Decree-Law No. 37 of 2021; u.ae/MoET), so no trade licence pattern was
  added.
- **Israel:** OECD TIN guide for Israel: nine numeric characters (identity
  card)—
  https://www.oecd.org/content/dam/oecd/en/topics/policy-issue-focus/aeoi/israel-tin.pdf.
  The Luhn variant (weights 1,2 from the left; digit sum divisible by 10) is
  documented by public validators (Aiterra, TNAADO; `python-stdnum`
  `il/idnr.py`) and official forms ask for the ID including the check digit.
  The Population and Immigration Authority does not publish the formula; it is
  enforced per the assignment, does not prove issuance, and `000000000` is
  rejected even though it passes the checksum.
- **Turkey:** Civil Registration Services Law No. 5490 English translation
  (articles 46-47, "Turkish Republic identity number")—
  https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/ingilizce/CIVIL_REGISTRATION_SERVICES_LAW_5490.pdf;
  NVİ T.C. Kimlik No service—
  https://tckimlik.nvi.gov.tr/Modul/TcKimlikNoDogrula; Health Ministry TDMS
  data dictionary (11 digits)—
  https://tdmsvs.saglik.gov.tr/TR,51198/tc-kimlik-numarasi.html; UNESCAP
  presentation ("TR Identity Number", 11 digits)—
  http://crvs.unescap.org/system/files/sites/default/files/Day2_Apr%2016_DG-Civilregistry_ENG.pdf;
  OECD Türkiye TIN guide ("National Identity Number", 11 digits)—
  https://www.oecd.org/content/dam/oecd/en/topics/policy-issue-focus/aeoi/turkiye-tin.pdf.
  The two-check-digit formula (d10 from odd/even sums, d11 from first ten
  digits) is widely documented and was verified on synthetic values; NVİ's
  page does not print the formula.

### Confirmed defects before the fix

1. `UAE_EMIRATES_ID` enforced only length (15), 784 prefix and context; it did
   not run Luhn. The old fixture `784-1990-1234567-1` is checksum-invalid.
2. `SAUDI_NATIONAL_ID` enforced only 10 digits starting 1/2 and context; no
   Luhn. `1234567890` and `2123456789` were accepted.
3. `ISRAEL_ID` description claimed a checksum, but the validator checked only
   length and context; `123456780` was accepted and `000000000` was not
   rejected.
4. `TURKEY_ID` description claimed a checksum, but only length and leading
   digit were checked; `12345678901` was accepted. The Session 2 note that
   `12345678901` "should end in 55" was wrong: the valid synthetic check digits
   are 5 and 0, giving `12345678950`. Context `tc` matched inside ordinary
   words such as "match" and "watch".
5. No patterns existed for Saudi VAT numbers or UAE VAT TRNs.
6. `middle-east-patterns.test.ts` had 24 tests for 7 of 10 patterns, with
   checksum-invalid fixtures; Oman, Jordan and Lebanon had no cases.
7. Turkey's generic "national ID" context and 50-character window allowed
   cross-country claims. The checksum removes most such matches; the context
   decision was reviewed against official naming and kept (see below).

### Changes delivered

- `packages/core/src/validators/index.ts`: added `validateSaudiNationalID`
  (Luhn), `validateSaudiVATNumber` (shape), `validateEmiratesID` (784 prefix,
  15 digits, Luhn), `validateUAETRN` (shape), `validateIsraelID` (Luhn variant,
  rejects all zeros), `validateTurkeyID` (two check digits, non-zero first
  digit); re-exported all six from `packages/core/src/index.ts`.
- `packages/core/src/patterns/international/middle-east.ts`: enforce the new
  validators; add `UAE_VAT_NUMBER` (`[AE_VAT_{n}]`, priority 90, medium) and
  `SAUDI_VAT_NUMBER` (`[SA_VAT_{n}]`, priority 90, medium) with country and
  tax-label context; keep existing patterns and priorities; fix `TURKEY_ID`
  context to
  `/turkey|turkish|\btc\b|\bt\.c\.(?![\w.])|kimlik|national[- ]?id/i`
  (audit follow-up: negative lookahead rejects domain prefixes such as
  `t.com`); update descriptions/comments and use radix 10 in Kuwait/Bahrain
  date parsing.
- `packages/core/tests/middle-east-patterns.test.ts`: rewritten as the
  comprehensive Middle East suite (144 tests, including 1 expected-fail
  residual-context guard) covering all 12 patterns with valid/invalid
  synthetic fixtures, published documentation examples, domain/context
  rejection, boundary/redaction checks, classification checks, a separated
  integration document and 1,200 near-miss lines under 1,000 ms.
- `packages/core/tests/validators.test.ts`: added 12 validator tests for the
  six functions (65 -> 77 tests in the file).
- `.changeset/harden-middle-east-id-validation.md`: patch changeset for
  `@openredaction/core`.
- `scripts/resource-baseline.mjs`: added all 12 Middle East detectors to the
  per-detector isolated sweep and a 1,250-repeat Middle East near-miss
  adversarial case; `RECORD` is unchanged so scaling results stay comparable.
- `docs/RESEARCH_REGISTER.md` and
  `docs/agent-handover/openredaction-testing-research.md`: this Session 3
  record in the same commit.

### Turkey TURKEY_ID context decision and recommendation

- **Decision:** keep generic "national ID" in the `TURKEY_ID` context for this
  batch; fix the `tc` substring bug and add token-safe `T.C.` matching
  (domain prefixes such as `t.com` are rejected after the audit fix).
- **Why:** the official Turkish sources define the 11-digit number and its
  check digits, not an English context label. English names differ: Law 5490
  says "Turkish Republic identity number"; UNESCAP says "TR Identity Number";
  the OECD Türkiye TIN guide says "National Identity Number". That is mixed
  evidence, so the instruction says to leave the context and record why. The
  checksum now rejects most cross-claimed values (two check digits match about
  1 in 100 random 11-digit numbers).
- **Recommendation for the maintainer:** keep generic "national ID" for now.
  If strict single-country attribution is wanted, remove it from `TURKEY_ID`
  in a separate context-hardening change and add tests; review generic
  "national ID" in the Saudi, UAE and Israel contexts at the same time.

### Test results

- Initial Session 3 batch: targeted 217 passed; core 39 files, 2,498 passed,
  35 expected fail; `tsc --noEmit`, Biome, core build and attw passed; root
  lint/build/typecheck/test 8/8 each.
- Audit follow-up (2026-12-23): tightened `T.C.` context so domain prefixes
  (`t.com`, `t.cx`, `t.co.uk`) do not match; added 3 rejection tests and 1
  expected-fail residual-context guard. Targeted: `middle-east-patterns.test.ts`
  (144 tests: 143 passed + 1 expected fail) and `validators.test.ts` (77) —
  220 passed + 1 expected fail (221). Core: 39 files, 2,501 passed, 36 expected
  fail (2,537 total; +203 passed vs Session 2: 72 from main PR #210 name suite,
  119 net from the expanded Middle East suite, 12 validator tests). Biome,
  `tsc --noEmit` and `git diff --check` pass.
- Synthetic data only; DoH and SAP examples are published documentation
  examples, not real people's data.

### Resource consumption and complexity baseline

Run 2026-12-23: Node v24.22.1, `--max-old-space-size=256`, 30,000 ms timeout
per isolated case, true median of 2-3 runs. Reproduction:
`(cd packages/core && bun run build) && node scripts/resource-baseline.mjs`.
The script now reports 20 regional detectors (8 African + 12 Middle East) and
four adversarial cases.

| Preset | Bytes | Median ms | ms/MiB | Detections | Peak RSS MiB |
| --- | ---: | ---: | ---: | ---: | ---: |
| default | 16,384 | 43.14 | 2,761.01 | 315 | 79.9 |
| default | 65,536 | 287.85 | 4,605.53 | 1,257 | 85.8 |
| default | 262,144 | 2,135.38 | 8,541.50 | 5,027 | 111.7 |
| default | 1,048,576 | 12,947.62 | 12,947.62 | 19,250 | 271.7 |
| government | 16,384 | 20.83 | 1,332.83 | 364 | 74.3 |
| government | 65,536 | 96.39 | 1,542.24 | 1,463 | 84.9 |
| government | 262,144 | 905.71 | 3,622.82 | 5,860 | 120.6 |
| government | 1,048,576 | 11,465.27 | 11,465.27 | 23,450 | 215.7 |
| all | 16,384 | 54.07 | 3,460.65 | 627 | 80.9 |
| all | 65,536 | 340.43 | 5,446.88 | 2,511 | 93.0 |
| all | 262,144 | 6,180.19 | 24,720.77 | 10,049 | 125.3 |
| all | 1,048,576 | >30,000 timeout | n/a | n/a | n/a |

- Relative scaling (budget <= 1.30): default 4x steps gave 6.67x, 7.42x and
  6.06x time; exponent 1.37 (Session 2: 1.42). Government gave 4.63x, 9.40x
  and 12.66x; exponent 1.52 (Session 2: 1.55). `all` is incomplete (3/4; 1 MiB
  timed out). Both exponents still exceed the budget.
- **Change vs Session 2:** absolute timings are higher in this run across all
  presets and African detectors (default 16 KiB 28.90 -> 43.14 ms, 1 MiB
  10,663.47 -> 12,947.62 ms; government 16 KiB 13.15 -> 20.83 ms, 1 MiB
  8,384.83 -> 11,465.27 ms; African detectors 9.27-13.70 -> 14.33-19.22 ms),
  so run-level environment variance or main changes also contribute. Default
  does not load the new Middle East patterns. Peak RSS at 1 MiB was 271.7 MiB
  default and 215.7 MiB government (Session 2: 189.9 / 265.8). Exponents are
  slightly lower but the same structural findings remain; no speedup is
  claimed and the indexed overlap-lookup remediation is not implemented.
- **Middle East detectors (500 labelled candidates each):** all 12 returned
  500 detections; median 14.79-27.65 ms (29.57-55.29 ms/1k); peak RSS
  72.2-74.1 MiB. Per detector (median ms / ms per 1k): `UAE_EMIRATES_ID`
  27.65 / 55.29; `UAE_VAT_NUMBER` 20.68 / 41.36; `SAUDI_NATIONAL_ID`
  14.79 / 29.57; `SAUDI_VAT_NUMBER` 20.19 / 40.38; `ISRAEL_ID` 15.47 / 30.95;
  `TURKEY_ID` 18.18 / 36.37; `QATAR_ID` 15.82 / 31.63; `KUWAIT_CIVIL_ID`
  18.67 / 37.33; `BAHRAIN_CPR` 15.86 / 31.72; `OMAN_CIVIL_ID` 17.83 / 35.66;
  `JORDAN_NATIONAL_ID` 17.84 / 35.67; `LEBANON_NATIONAL_ID` 18.22 / 36.43.
- **African detectors:** all 8 returned 500 detections; median 14.33-19.22 ms
  (28.67-38.43 ms/1k); peak RSS 71.9-73.5 MiB.
- **Adversarial (government):** 1 MiB digit run 106.96 ms, 0 detections;
  2,500 near-miss ID pairs (162,500 bytes) 56.16 ms, 0 detections; 1 MiB letter
  run 56.99 ms, 0 detections; 1,250 Middle East near-miss blocks (220,000
  bytes) 78.59 ms, 0 detections; peak RSS 59.4-73.3 MiB.
- **Failure behaviour:** oversized input blocked; error sanitized; redaction
  removed the synthetic email. All true.
- **Harness exit status 1:** `all` 1 MiB timeout plus default (1.37) and
  government (1.52) exponent budget failures; same three open findings.

### Pull request and contribution status

- Main: `85445e5` after release PR #212; release 2.0.10 published. Working
  branch synced by merge `0e5b960`; Session 2 batch remains; Session 3 work is
  in initial commit `f3cf3e2` plus the audit-fix follow-up on the branch with
  a patch changeset.
- No PR opened; weekly allocation was used by merged PR #207. Keep Africa and
  Middle East batches ready for one consolidated PR in the week of 2026-12-28.
- Open agent-generated PRs: 0.

### Coordination with the 11:00 pattern agent

- At the end of Session 3, the pattern agent branch
  `origin/freebuff/f90b48172fe920147d697392` was at `9b65150` (unmerged, no
  PR): `d1e39fc` India PAN (`INDIAN_PAN`, `validatePAN`,
  `pan-pattern.test.ts`, changeset, generator rule), `ff6ff06` PAN research,
  Europe `validator-designs.md` and coverage docs, `9b65150` audit doc fixes.
  The pattern agent owns India and Europe; the Session 3 batch covered Middle
  East (Session 4 later covered Asia-Pacific).
- No overlap: this batch does not edit `docs/pattern-research/*`,
  `docs/agent-handover/openredaction-pattern-coverage.md`,
  `scripts/build-pattern-coverage-register.ts` or
  `packages/core/src/patterns/international.ts`. Shared additive files are
  `packages/core/src/validators/index.ts` and `packages/core/src/index.ts`;
  edits are in separate locations from the pattern agent's `validatePAN`.
- The pattern agent's generated coverage register will not show the two new
  Middle East patterns (it is not regenerated here to avoid conflicts); our
  Session 3 register recorded 582 entries / 578 unique on this branch
  (Session 4 now records 583 entries / 579 unique).
- Do not start Europe work.

### Compatibility and limitations

- Middle East patterns remain opt-in via `categories: ["government"]` or
  explicit `patterns`; default preset behavior is unchanged.
- Saudi National ID/Iqama, UAE Emirates ID and Israel Teudat Zehut checksums
  use Luhn as requested. The Saudi Ministry, UAE ICP and Israel Population
  Authority do not publish check-digit formulas found in official sources;
  validation checks shape and checksum only and does not prove issuance.
- Saudi VAT and UAE TRN enforce shape, country signal and tax label only; no
  check-digit algorithm is published. UAE TRN requires a UAE signal plus
  TRN/VAT/tax/TIN label, so a bare `TRN` label is rejected.
- UAE trade licence was not added: no national format exists to validate.
- Turkey keeps generic "national ID" per the recommendation above; residual
  misclassification needs a checksum-valid value and is small but possible.
  `T.C.` and `TC` are matched as tokens; `Match`/`Watch` and domain prefixes
  such as `t.com` are not.
- Generic "national ID" also remains in the Saudi, UAE and Israel contexts;
  a checksum-valid value next to another country's "national ID" label can
  still be claimed by the higher-priority pattern. No context change was made
  there in this batch; recorded for maintainer decision.
- Kuwait, Bahrain, Qatar, Oman, Jordan and Lebanon remain shape/date/context
  only (no checksum research this session; Kuwait's comment mentions a check
  digit that is not enforced).

## Session 4 — Asia-Pacific checksums and identifier validation (2026-12-24)

### Assignment

Asia-Pacific checksums, the next region in the register priorities: Japan My
Number (12-digit individual number and the corporate form, official check
digit rule and shape differences); New Zealand IRD number (8 or 9 digits, check
digit and leading-zero rules); add one more Asia-Pacific identifier from the
register if evidence allows and state why; cite official sources; enforce only
published rules and say when no check digit is official; add synthetic
regression tests and an Asia-Pacific suite; keep bounded resource rules and
rerun `scripts/resource-baseline.mjs`; no PR before 2026-12-28; do not start
Europe or India work, do not edit pattern-agent files, and do not touch
African or Middle East validators beyond existing tests.

### Patterns investigated (4)

`JAPANESE_MY_NUMBER` (fixed checksum and boundaries),
`JAPANESE_CORPORATE_NUMBER` (new, 13 digits), `NEW_ZEALAND_IRD` (checksum,
range, leading-zero form and grouped display), and `INDONESIA_NIK` (third
identifier, chosen from the coverage queue).

### Why Indonesia NIK was chosen as the third identifier

- It is the next queued Asia-Pacific entry in the pattern-research coverage
  queue (`docs/pattern-research/missing-identifiers.md`: `INDONESIA_NIK`,
  Medium, queued: "no province, birth-date or female day-offset validation"),
  and Session 3 noted that 45 of 78 international patterns had no dedicated
  cases. It is a high-volume national identifier, so the gap matters.
- The rules are official and specific enough to enforce without a check digit:
  Government Regulation No. 40 of 2019 (PP 40/2019), Articles 31-32, define
  the 16-digit shape, the 6-digit region code, the DDMMYY birth date with +40
  for women, the 4-digit serial, and the NIT form for citizens abroad
  (99 + 3-digit country code + 1-digit representative code). No check-digit
  algorithm is published, so shape, province/NIT prefix, calendar date, female
  day offset and context are enforced and the limitation is recorded.
- It had no tests, and the old validator accepted any 16 digits in Indonesian
  or generic "national ID" context.

### Sources used

- **Japan My Number (individual number):** Cabinet Order No. 155 of 2014
  (行政手続における特定の個人を識別するための番号の利用等に関する法律施行令),
  Article 6: an 11-digit number followed by a one-digit check digit —
  https://laws.e-gov.go.jp/law/426CO0000000155. Ministry of Internal Affairs
  and Communications Ordinance No. 85 of 2014 (平成26年総務省令第85号), Article 5,
  check-digit formula: number the 11 body digits from the right as P1..P11,
  weight with Qn = n + 1 for 1 <= n <= 6 and Qn = n - 5 for 7 <= n <= 11
  (left to right 6, 5, 4, 3, 2, 7, 6, 5, 4, 3, 2), sum Pn * Qn, take the
  remainder mod 11; use 0 when the remainder is 0 or 1, otherwise 11 -
  remainder — https://laws.e-gov.go.jp/law/426M60000008085. Official worked
  example `123456789018` (11-digit 12345678901 gives check digit 8); Digital
  Agency law index — https://www.digital.go.jp/laws. `python-stdnum`
  `jp/in_.py` example `621498320257` was used as a cross-check.
- **Japan Corporate Number (法人番号):** National Tax Agency Corporate Number
  Publication Site FAQ and PDFs: 13 digits = one-digit check digit followed
  by a 12-digit base number; check digit = 9 - (Σ Pn * Qn mod 9), where Pn is
  the n-th digit of the base from the right and Qn is 1 for odd n and 2 for
  even n; the check digit is always 1 to 9 and is the first digit —
  https://www.houjin-bangou.nta.go.jp/shitsumon/shosai.html?selQaId=00007,
  https://www.houjin-bangou.nta.go.jp/documents/houjinbangounokousei.pdf,
  https://www.houjin-bangou.nta.go.jp/documents/checkdigit.pdf. Legal basis:
  Cabinet Order No. 155 of 2014, Article 35 and Ministry of Finance Ordinance
  No. 70 of 2014, Article 2. NTA worked example: base `700110005901` gives
  `8700110005901`; NTA's own Corporate Number is `7000012050002`. NTA states
  the number can be used freely (public identifier, not personal data). The
  notification slip groups digits 1-4-4-4, while the legal number has no
  hyphens (FAQ 00022). Corporate numbers are therefore matched only with an
  explicit label.
- **New Zealand IRD number:** Inland Revenue "Payroll calculations and business
  rules specification" (2026-2027), IRD number validation, and "Payday Filing
  File Upload Specification 2026-2027", section 5.8: 8 or 9 digits (7- or
  8-digit base plus trailing check digit); valid range 10,000,000 to
  200,000,000; drop the check digit and left-pad a 7-digit base to 8 digits;
  primary weights 3, 2, 7, 6, 5, 4, 3, 2; remainder 0 gives 0, otherwise
  11 - remainder; if 10, recalculate with secondary weights 7, 4, 3, 2, 5, 2,
  7, 6; a second 10 makes the number invalid —
  https://www.ird.govt.nz/-/media/project/ir/home/documents/digital-service-providers/software-providers/payroll-calculations-business-rules-specifications/payroll-calculations-and-business-rules-specification.pdf
  and
  https://www.ird.govt.nz/-/media/project/ir/home/documents/digital-service-providers/iir-file-upload-specification/payday-filing-file-upload-specification-2026-2027.pdf.
  Specification examples: `49091850` (remainder 0), `35901981` (11 - 10),
  `49098576` (secondary weights), `136410132` (9-digit secondary); invalid
  examples `136410133` and `9125568`. IRD news (10 February 2026) raises the
  upper limit from 150,000,000 to 200,000,000 and keeps 9-digit length —
  https://www.ird.govt.nz/updates/news-folder/2026/increase-to-ird-number-validation-upper-limit;
  the older 2025 specification and third-party guides use 150,000,000. IRD
  help says an 8-digit IRD number is entered with a leading 0 in 9-digit
  fields — http://www.ird.govt.nz/myir-help/logging-in/ird-numbers. No date
  or region data is published; validation is range, checksum and context.
- **Indonesia NIK:** Government Regulation No. 40 of 2019 (PP 40/2019),
  Article 31: 16 digits = 6-digit region code (province, regency/city,
  district) + 6-digit birth date DDMMYY with 40 added to the day for women +
  4-digit serial from SIAK; Article 32(2)-(3): the NIT for citizens abroad is
  equated with NIK and uses 99 + 3-digit country code + 1-digit
  representative code for the first six digits —
  https://peraturan.go.id/files/pp40-2019bt.pdf and
  https://peraturan.go.id/id/pp-no-40-tahun-2019. Dukcapil explains the DDMMYY
  layout, the +40 rule and the NIT 99 prefix —
  https://dukcapil.kemendagri.go.id/ikdnasional/read/yuk-simak-ini-perbedaan-nik-dan-nit
  and
  https://dukcapil.kemendagri.go.id/blog/read/nit-jadi-identitas-wni-dukcapil-pastikan-hak-wni-di-luar-negeri-terlindungi.
  Province codes 11-96 cover the current 38 provinces (including 91-96 in
  Papua) per Kepmendagri No. 300.2.2-2138 of 25 April 2025 —
  https://peraturan.bpk.go.id/Details/322942/ and
  https://api-pelita.kemendagri.go.id/uploads/foto/1784946104482.pdf. No
  check-digit algorithm is published; shape, province/NIT prefix, calendar
  date, female day offset and context only.

### Confirmed defects before the fix

1. `JAPANESE_MY_NUMBER` used a Luhn-like alternating 1,2 weight with digit-sum
   folding and mod 10 instead of the Ordinance No. 85 mod-11 formula. It
   rejected the official example `123456789018` (old code computed check digit
   2) and accepted `123456789012`, which fails the official check digit.
2. `JAPANESE_MY_NUMBER` context `my.number` treated the dot as a wildcard, so
   `MyXnumber` unlocked the pattern; the 12-digit regex could also match 12
   digits inside a longer spaced 4-4-4-4 group.
3. No pattern existed for the 13-digit Corporate Number (check digit first,
   public identifier) and the shape difference from the 12-digit individual
   number (check digit last) was undocumented in code.
4. `NEW_ZEALAND_IRD` comment and description claimed a check digit, but the
   validator checked only length 8/9 and context. It accepted wrong check
   digits (`49091851`, `136410133`) and out-of-range 8/9-digit values such as
   `200000005`; it did not accept grouped display forms (`49-091-850`,
   `136-410-132`), used the 150,000,000-era range, had an unanchored `nz`
   context token and no tests.
5. `INDONESIA_NIK` accepted any 16 digits with Indonesian or generic "national
   ID" context; it did not check province codes, calendar dates or the female
   +40 day offset, and `nik` had no word boundary (so `Nikon` matched). It
   accepted invalid values such as `4101011505980001` (unknown province) and
   `3101011513980001` (month 13), had no NIT handling and no tests.

### Changes delivered

- `packages/core/src/validators/index.ts`: added `validateJapaneseMyNumber`
  (12 digits, official weights and remainder-0/1 rule),
  `validateJapaneseCorporateNumber` (13 digits, base from the right with
  alternating 1,2 weights, 9 - mod 9, first digit),
  `validateNewZealandIRD` (8/9 digits, 2026 range 10,000,000-200,000,000,
  left-pad base to 8 digits, primary and secondary mod-11 weights) and
  `validateIndonesiaNIK` (16 digits, 38 province codes or NIT 99 prefix,
  DDMMYY calendar date, female +40 day offset; no check digit). Re-exported
  all four from `packages/core/src/index.ts`.
- `packages/core/src/patterns/international.ts`: `JAPANESE_MY_NUMBER` enforces
  the validator, uses context `my[\s.-]?number|japan(?:ese)?|マイナンバー|個人番号`
  and boundary guards: single horizontal-space 4-4-4 grouping only, with a
  leading digit lookahead that keeps whitespace scans linear; rejects attached
  letter/digit/hyphen runs, spaced or hyphenated trailing digits and newline
  grouping. Added `JAPANESE_CORPORATE_NUMBER` (`[JP_CORPORATE_NUMBER_{n}]`,
  priority 85, medium, explicit label required: Corporate Number / Houjin
  Bangou / 法人番号 with ASCII or full-width colon, optional 1-4-4-4 grouping);
  label and value separators stay on one line and trailing attached/spaced
  digits are rejected; added it to `internationalPatterns` after
  `JAPANESE_MY_NUMBER`. It stays beside `JAPANESE_MY_NUMBER` in
  `international.ts` to match the existing Japan block and limit merge-conflict
  surface with the pattern agent; a dedicated regional module can be reviewed
  later.
- `packages/core/src/patterns/international/oceania.ts`: `NEW_ZEALAND_IRD`
  enforces the validator; the regex accepts compact or grouped 8/9-digit
  values after an IRD label (including `IRD No.` and `IRD No.:`), restricts
  labels and grouping to one line, rejects attached or spaced trailing digits
  and keeps context `\bnz\b`; comment/description updated.
- `packages/core/src/patterns/international/southeast-asia.ts`: `INDONESIA_NIK`
  enforces the validator; context requires Indonesia/Indonesian, `\bnik\b`,
  `\bnit\b`, Nomor Induk or `\bktp\b` and no longer accepts generic "national
  ID"; value boundaries reject attached longer digit runs; comment updated.
- `packages/core/tests/asia-pacific-patterns.test.ts`: new 100-test suite for
  the four patterns (official and synthetic valid/invalid fixtures, check
  digit 0 cases, leading-zero IRD forms, 2026 upper range, NIT, dates and
  female offset, full-width colon, `IRD No.` labels, attached/spaced/newline
  boundary rejections, context/redaction checks, classification and separated
  integration document, 600 near-miss lines under 1,000 ms).
- `packages/core/tests/validators.test.ts`: added 12 tests for the four
  validators (77 -> 89 tests in the file).
- `.changeset/harden-asia-pacific-id-validation.md`: patch changeset for
  `@openredaction/core`.
- `scripts/resource-baseline.mjs`: added four Asia-Pacific detectors, fixture
  entries, a 1,000-repeat Asia-Pacific near-miss adversarial case (109,000
  bytes) and an Asia-Pacific detector table; `RECORD` unchanged for
  comparability; now 24 regional detectors and five adversarial cases; table
  column widths grow with the longest detector or case name.
- `docs/RESEARCH_REGISTER.md` and
  `docs/agent-handover/openredaction-testing-research.md`: this Session 4
  record in the same commit.

### Audit follow-up (2026-12-24)

Independent audit of initial commit `514ce5a` found correct checksum logic and
no blocking defect. It cross-checked 5,000 randomised valid/invalid values per
validator against separate check-digit implementations (0 mismatches). Fixes
in the audit-fix follow-up commit on this branch (the follow-up hash is not
self-referential; find it with `git log --oneline -2`, parent `514ce5a`):

- accept the full-width colon `：` in the Corporate Number label and add a
  regression test (`法人番号：8700110005901`);
- tighten value boundaries on all four patterns so attached hyphen/space/digit
  runs and newline-split labels or grouping are rejected; keep grouping
  separators horizontal; add a leading digit lookahead so the variable-width
  lookbehind cannot cause slow whitespace scans (checked with 0.5-1 MiB
  whitespace inputs under 500 ms, plus 20 new suite cases);
- accept `IRD No.` and `IRD No.:` labels;
- fix baseline table column widths;
- update stale register status text, test counts, baseline numbers and
  handover fields.

Deferred audit suggestions (no change now): regional-module refactor for the
Corporate Number and validator file split; rationale for the Corporate Number
placement is recorded above.

### Test results

- Targeted: `tests/asia-pacific-patterns.test.ts` (100 tests) and
  `tests/validators.test.ts` (89 tests) — 189 passed.
- Core: 40 files, 2,613 passed, 36 expected fail (2,649 total; +112 passed vs
  Session 3, from 100 suite tests and 12 validator tests). `tsc --noEmit`,
  Biome lint, core build and attw passed. Root checks with
  `TURBO_CACHE_DIR=/tmp/turbo-cache` rerun after the audit fixes: lint 8/8,
  build 8/8, typecheck 8/8, test 8/8 (build before typecheck).
- Synthetic data only; official Japanese, New Zealand and Indonesian
  documentation examples are used as fixtures where stated.

### Resource consumption and complexity baseline

Final audit-fix run on 2026-12-24: Node v24.22.1,
`--max-old-space-size=256`, 30,000 ms timeout per isolated case, true median of
2-3 runs. Reproduction:
`(cd packages/core && bun run build) && node scripts/resource-baseline.mjs`.
The script reports 24 regional detectors (8 African + 12 Middle East + 4
Asia-Pacific) and five adversarial cases. `RECORD` is unchanged. This run
replaces the initial-commit run (initial exponents: 1.43 default and 1.53
government); the difference is run-level variance plus the follow-up
boundary guards, and no speedup is claimed.

| Preset | Bytes | Median ms | ms/MiB | Detections | Peak RSS MiB |
| --- | ---: | ---: | ---: | ---: | ---: |
| default | 16,384 | 29.83 | 1,909.04 | 315 | 80.0 |
| default | 65,536 | 230.15 | 3,682.39 | 1,257 | 85.1 |
| default | 262,144 | 1,405.75 | 5,623.00 | 5,027 | 119.1 |
| default | 1,048,576 | 12,034.43 | 12,034.43 | 19,250 | 186.5 |
| government | 16,384 | 22.90 | 1,465.46 | 364 | 76.7 |
| government | 65,536 | 83.60 | 1,337.67 | 1,463 | 84.7 |
| government | 262,144 | 903.83 | 3,615.33 | 5,860 | 112.0 |
| government | 1,048,576 | 11,366.54 | 11,366.54 | 23,450 | 213.9 |
| all | 16,384 | 56.11 | 3,590.84 | 627 | 80.7 |
| all | 65,536 | 230.72 | 3,691.57 | 2,511 | 92.9 |
| all | 262,144 | 4,263.14 | 17,052.57 | 10,049 | 124.9 |
| all | 1,048,576 | >30,000 timeout | n/a | n/a | n/a |

- Relative scaling (budget <= 1.30): default 4x steps gave 7.72x, 6.11x and
  8.56x time; exponent 1.44 (Session 3: 1.37). Government gave 3.65x, 10.81x
  and 12.58x; exponent 1.49 (Session 3: 1.52). `all` is incomplete (3/4; 1 MiB
  timed out). Both exponents still exceed the budget.
- **Change vs Session 3:** absolute timings are mixed (default 16 KiB 43.14 ->
  29.83 ms, 1 MiB 12,947.62 -> 12,034.43 ms; government 16 KiB 20.83 -> 22.90
  ms, 1 MiB 11,465.27 -> 11,366.54 ms; `all` 256 KiB 6,180.19 -> 4,263.14 ms),
  so run-level environment variance or main changes also contribute. The
  government preset now loads 99 patterns (was 98) because
  `JAPANESE_CORPORATE_NUMBER` is in the opt-in international group; `RECORD`
  contains no Corporate Number, so detection counts are unchanged. Peak RSS at
  1 MiB: 186.5 MiB default, 213.9 MiB government (Session 3: 271.7 / 215.7).
  No speedup is claimed and the indexed overlap-lookup remediation is not
  implemented.
- **Asia-Pacific detectors (500 labelled candidates each):** all 4 returned
  500 detections; median 14.50-22.47 ms (29.01-44.95 ms/1k); peak RSS
  72.4-74.3 MiB. Per detector (median ms / ms per 1k): `JAPANESE_MY_NUMBER`
  17.14 / 34.28; `JAPANESE_CORPORATE_NUMBER` 16.30 / 32.59; `NEW_ZEALAND_IRD`
  22.47 / 44.95; `INDONESIA_NIK` 14.50 / 29.01.
- **Middle East detectors:** all 12 returned 500 detections; median
  13.52-23.23 ms (27.04-46.47 ms/1k); peak RSS 72.1-75.1 MiB.
- **African detectors:** all 8 returned 500 detections; median 12.59-22.82 ms
  (25.19-45.65 ms/1k); peak RSS 72.3-72.8 MiB.
- **Adversarial (government):** 1 MiB digit run 96.66 ms, 0 detections;
  2,500 near-miss ID pairs (162,500 bytes) 43.54 ms, 0 detections; 1 MiB letter
  run 42.68 ms, 0 detections; 1,250 Middle East near-miss blocks (220,000
  bytes) 68.59 ms, 0 detections; 1,000 Asia-Pacific near-miss blocks
  (109,000 bytes) 32.15 ms, 0 detections; peak RSS 59.4-73.6 MiB.
- **Failure behaviour:** oversized input blocked; error sanitized; redaction
  removed the synthetic email. All true.
- **Harness exit status 1:** `all` 1 MiB timeout plus default (1.44) and
  government (1.49) exponent budget failures; same three open findings. The
  remediation awaits maintainer decision 5 and is not implemented.

### Pull request and contribution status

- Main: `85445e5` after release PR #212; release 2.0.10 published. Working
  branch contains Session 2 and Session 3 batches and now the Session 4 batch
  (initial commit plus audit-fix follow-up) with a patch changeset.
- No PR opened; weekly allocation used by merged PR #207. Open agent-generated
  PRs: 0. Keep Africa, Middle East and Asia-Pacific batches ready for one
  consolidated PR in the week of 2026-12-28.

### Coordination with the 11:00 pattern agent

- Pattern agent branch `origin/freebuff/f90b48172fe920147d697392` is at
  `a567404` (unmerged, no PR): `ad01c47` merges main (`85445e5`), `2cbf423`
  adds Europe and India validators (`validateGermanTaxId`,
  `validateFrenchSocialSecurity`, `validatePAN` plus India EPIC, driving
  licence, passport, ABHA and UAN), `279c969` records the research,
  `a567404` applies audit fixes. Their tests are
  `german-tax-id-pattern.test.ts`, `french-social-security-pattern.test.ts`,
  `india-identifiers.test.ts` and `pan-pattern.test.ts`.
- No India or Europe work and no edits to `docs/pattern-research/*`,
  `docs/agent-handover/openredaction-pattern-coverage.md`, their tests or
  `scripts/build-pattern-coverage-register.ts` were made in Session 4.
  Shared files `packages/core/src/patterns/international.ts`,
  `packages/core/src/validators/index.ts` and `packages/core/src/index.ts`
  are also edited on their branch at different locations (imports, Germany/
  France/India blocks, Asia-Pacific export list); our import and export-list
  lines adjoin their hunks, so resolve the small merge conflict when the
  consolidated PR is prepared after 2026-12-28. Their generated coverage
  register will not list `JAPANESE_CORPORATE_NUMBER`; do not regenerate it in
  this batch.

### Compatibility and limitations

- Asia-Pacific patterns remain opt-in via `categories: ["government"]` or
  explicit `patterns`; default preset behavior is unchanged (111 patterns).
- Japan individual My Number: 12 digits, shape and official check digit only;
  it does not prove issuance. Leading zeros and all-zero values are accepted
  when the formula matches because no published rule rejects them; the check
  digit can be 0 (remainders 0 and 1). The pattern accepts plain or single
  horizontal-space 4-4-4 display; it rejects hyphenated forms, newline grouping
  and longer attached or spaced digit runs.
- Japan Corporate Number: 13 digits with the check digit first (opposite to
  the 12-digit My Number, which has the check digit last). It is a public
  business identifier, not personal data; it is in the opt-in international
  group (government category), severity medium, and requires an explicit
  Corporate Number / Houjin Bangou / 法人番号 label (ASCII or full-width colon).
  Label and grouping separators stay on one line; trailing attached or spaced
  digits are rejected. No registration check is possible offline. Placement of
  a public identifier in PII detection is raised as maintainer decision 6. It
  remains beside `JAPANESE_MY_NUMBER` in `international.ts` to keep the Japan
  block together and limit merge-conflict surface with the pattern agent; a
  dedicated regional module is deferred for review.
- New Zealand IRD: 8 or 9 digits, range 10,000,000-200,000,000 including the
  2026 upper limit; a leading zero is accepted for the 9-digit field form of
  an 8-digit IRD; primary and secondary mod-11 weights are applied; grouped
  values are accepted only in 2-3-3 or 3-3-3 forms after an IRD label
  (`IRD No.` and `IRD No.:` are accepted). Labels and grouping must stay on one
  line and attached or spaced trailing digits are rejected. The regex still
  requires the literal IRD label, so a New Zealand tax number without that
  label is not detected; no date or region data exists.
- Indonesia NIK: 16 digits, province codes 11-96 (38 provinces) or NIT 99
  prefix, DDMMYY calendar date with day 41-71 for women (day + 40), context
  requires Indonesia/Indonesian/NIK/NIT/Nomor Induk/KTP. No check digit is
  published, so shape, date and context only are enforced. Regency/district
  codes, NIT country and representative codes, and the 4-digit serial are not
  validated; attached longer digit runs are rejected by value boundaries; a
  valid shape does not prove issuance.
- No African or Middle East validator or pattern was changed in Session 4;
  their existing suites remain unchanged and pass.

## Session 5 — Asia-Pacific remainder and PR readiness (2026-12-25)

### Assignment

Finish the Asia-Pacific remainder and make the branch ready for the
consolidated PR on 2026-12-28: Thailand national ID modulus-11 check digit with
official sources; Malaysia MyKad date, state and place-of-birth rules (no check
digit unless officially published); one more queued Asia-Pacific identifier if
evidence allows; sync/check conflicts with main and the pattern agent branch;
cite official sources; add synthetic regression tests and extend the
Asia-Pacific suite; keep resource limits and rerun the bounded baseline; record
any changes and open decisions; do not open a PR before 2026-12-28 or edit
pattern-agent files.

### Identifiers completed (3)

`THAILAND_NATIONAL_ID` (validator, grouping and context hardened),
`MALAYSIA_MYKAD` (date, place-of-birth code and context validation; no check
digit) and `SOUTH_KOREAN_RRN` (third queued identifier; retired check digit
removed, date and sex/century digits validated).

### Why South Korean RRN was chosen as the third identifier

- It is a queued Asia-Pacific entry in the register priorities and had no
  dedicated tests. Its old validator enforced the pre-2020 mod-11 check digit
  and its regex accepted only sex digits 1-4; the official change on 5 October
  2020 made the six digits after the sex digit random, so the checksum rejects
  valid new numbers. Fixing a validator that rejects valid official numbers is
  higher value than adding another shape-only pattern.
- Official rules are specific enough to enforce without a check digit:
  Enforcement Rule Article 2 (13 digits showing birth date, sex and other
  data), MOIS/korea.kr change notices (random six digits after the sex digit
  since October 2020) and the sex/century digit mapping (1/2 1900s, 3/4
  2000s). The pattern checks shape, calendar date, sex/century digit and
  context; it does not enforce a check digit and does not match 5-8
  (foreigner or overseas-resident numbers), recorded as an open question.

### Sources used

- **Thailand national ID:** DOPA/Ministry of Social Development and Human
  Security data standard: 13 digits; digit 1 person category, digits 2-5
  registration office, digits 6-12 sequence, digit 13 check digit —
  https://datastandard.m-society.go.th/datatable/index/1; DOPA page
  https://multi.dopa.go.th/secofdopa/news/cate10/view207; DOPA STAT-BORA
  https://stat.bora.dopa.go.th/fop/pid13.htm. OECD TIN guide for Thailand:
  digit 13 is the check digit calculated with the same method as DOPA
  13-digit numbers —
  https://www.oecd.org/content/dam/oecd/en/topics/policy-issue-focus/aeoi/thailand-tin.pdf.
  Revenue Department notice on 13-digit TIN — https://www.rd.go.th/46203.html.
  The MOD 11 formula weights the first 12 digits 13..2 and uses
  `(11 - (sum mod 11)) mod 10` (check digit 1 when the remainder is 0, 0 when
  the remainder is 1). DOPA data standard example `3-1006-02602-43-6`;
  worked example `1-2345-67890-12-1` (Thai university course PDF
  https://nawin.ece.engr.tu.ac.th/cn102/problem/a12/thai_id.pdf; Thai
  Wikipedia). BORA regulation for registered foreign workers assigns
  00-prefixed 13-digit numbers with a final check digit —
  https://bora.dopa.go.th/wp-content/uploads/2022/01/rules61.pdf; the first
  digit is therefore not restricted. Limitation: the official DOPA pages
  located state that digit 13 is a check digit but do not print the weights;
  the formula is the published method and is enforced per the assignment.
- **Malaysia MyKad:** National Registration Act 1959 and National Registration
  Regulations 1990 define the 12-digit number (JPN presentation at UNESCAP,
  9 September 2025: YYMMDD birth date, two-digit birth state/country code,
  four-digit system-generated identifier) —
  https://www.unescap.org/sites/default/d8files/event-documents/StatsCafe_UI_in_Civil_Registration_9Sep2025.pdf.
  JPN state code table (01-16, 21-59, 82 state unknown) —
  https://www.jpn.gov.my/en/information-2/state-code; JPN country code table
  (60-68, 71, 72, 74-79, 83-93, 98, 99) —
  https://www.jpn.gov.my/en/information/country-code. Inland Revenue Board of
  Malaysia TIN note (YYMMDD-PB-###G, examples `770625-01-5324` and
  `830913-13-5679`, final digit odd/even gender) —
  https://phl.hasil.gov.my/pdf/pdfam/MALAYSIA_TIN_NUMBER_AND_TIN_REGISTRATION_02122020.pdf.
  JPN publishes no check digit; validation covers shape, calendar date,
  place-of-birth code and Malaysian context only. The serial and final digit
  are not checked. Codes absent from the JPN tables (00, 17-20, 69, 70, 73,
  80, 81, 94-97) are rejected.
- **South Korea RRN:** Resident Registration Act Enforcement Rule Article 2
  (13 digits showing birth date, sex, etc.; amended 2020-10-05 removed
  region) —
  https://www.law.go.kr/LSW/lsInfoR.do?chrClsCd=010202&efYd=20261029&lsiSeq=285757
  and revision page
  https://www.law.go.kr/LSW/lsRvsDocInfoR.do?chrClsCd=010202&lsiSeq=222265;
  MOIS press release 2019-12-17 —
  https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=74731;
  Government policy briefing 2020-05-25 —
  https://www.korea.kr/briefing/policyBriefingView.do?newsId=148872723;
  Resident Registration Number Change Committee —
  https://www.rrncc.go.kr/frt/biz/contents/0000000104/getContents.do.
  Sex/century digit mapping (1/2 1900s, 3/4 2000s; foreigners 5-8):
  https://m.korea.kr/news/policyNewsView.do?newsId=148818721 and OECD TIN
  guide Korea
  https://www.oecd.org/content/dam/oecd/en/topics/policy-issue-focus/aeoi/korea-tin.pdf.
  No check digit is enforced because the last six digits are random since
  October 2020; pre-2020 checksum-valid values still pass the shape/date rule.

### Confirmed defects before the fix

1. `THAILAND_NATIONAL_ID` had the mod-11 formula inline but no tests, accepted
   generic "national ID" and broad Thai words (`บัตร`, `ประชาชน`), only matched
   13 compact digits (not the official 1-4-5-2-1 display), and its regex could
   match digits inside longer attached or spaced runs.
2. `MALAYSIA_MYKAD` checked only month 1-12 and day 1-31 (accepting 31 April
   and 29 February in non-leap years), ignored the place-of-birth state/country
   codes, used generic `ic number` context, allowed spaces/newlines as
   separators, and had no tests.
3. `SOUTH_KOREAN_RRN` enforced the retired pre-2020 mod-11 check digit, so it
   rejected valid post-October-2020 numbers with random last six digits; its
   regex accepted only sex digits 1-4, allowed any whitespace separator and
   `rrn` substring context, and had no tests.

### Changes delivered

- `packages/core/src/validators/index.ts`: added `validateThailandNationalID`
  (13 digits, weights 13..2, `(11 - sum mod 11) mod 10`, first digit
  unrestricted because 00-prefixed foreign-worker numbers exist),
  `validateMalaysiaMyKad` (12 digits, calendar date, JPN place-of-birth code
  ranges, no check digit) and `validateSouthKoreanRRN` (13 digits, sex/century
  1-4, calendar date with 1900s/2000s century, no check digit); re-exported
  all three from `packages/core/src/index.ts`.
- `packages/core/src/patterns/international/southeast-asia.ts`:
  `THAILAND_NATIONAL_ID` enforces the validator, accepts compact, 1-4-5-2-1
  hyphen and single ASCII-space grouping, rejects attached/spaced/newline/tab/
  non-breaking-space runs and requires Thai/ID context; `MALAYSIA_MYKAD`
  enforces the validator,
  accepts compact or 6-2-4 hyphenated values, requires
  Malaysia/MyKad/Kad Pengenalan context, and rejects generic IC/national ID and
  Singapore NRIC context.
- `packages/core/src/patterns/international.ts`: `SOUTH_KOREAN_RRN` enforces
  the validator; context
  `korea|korean|주민등록번호|\brrn\b|resident registration number`; accepts
  compact or 6-7 hyphenated values; boundary guards reject attached/spaced
  digits and newline grouping.
- `packages/core/tests/asia-pacific-patterns.test.ts`: extended from 100 to
  206 tests (192 initial + 14 audit-fix cases) with Thailand, Malaysia and
  South Korea blocks (official examples, 00-prefixed Thai foreign-worker
  number, place-code range boundaries, leap-day dates, retired checksum, sex
  digit 2, tab/non-breaking-space grouping rejection, value boundaries, context,
  redaction, classification and resources; near-miss test now 7 patterns).
- `packages/core/tests/validators.test.ts`: added 7 tests for the three
  validators (89 -> 96).
- `.changeset/harden-asia-pacific-id-validation.md`: updated patch changeset.
- `scripts/resource-baseline.mjs`: added three Asia-Pacific detectors (27
  regional detectors total), fixture entries and three near-miss lines to the
  Asia-Pacific adversarial block (194,000 bytes); Thai near-miss label is
  "Thai ID" so the generic "national ID" text cannot unlock the existing Oman
  pattern in the government preset.
- `docs/RESEARCH_REGISTER.md`,
  `docs/agent-handover/openredaction-testing-research.md`: Session 5 records,
  branch readiness and baseline in the same commit.

### Test results

- Targeted after audit fixes: `cd packages/core && bunx vitest run
  tests/asia-pacific-patterns.test.ts tests/validators.test.ts` -> 302 passed
  (206 + 96; initial run 288 passed).
- Full core suite after audit fixes: 40 files, 2,726 passed, 36 expected fail
  (2,762 total; +113 passed vs Session 4; initial full run 2,712 passed).
  Timing-sensitive checks in `tests/redaction-resource-limits.test.ts` failed
  intermittently under shared-VM load: an earlier ratio 10.21 vs threshold
  < 10, and after the audit fixes an EMAIL dot-scan 170 ms and ratio 10.82 vs
  < 10; the file passed 31/31 on isolated reruns and the full core run and
  root test retry passed.
- Core `tsc --noEmit` and Biome lint passed (Biome auto-formatted two changed
  files first); `cd packages/core && bun run build` and attw passed (both
  checks OK) after the audit fixes.
- Root checks with `TURBO_CACHE_DIR=/tmp/turbo-cache`: lint 8/8, build 8/8,
  typecheck 8/8 after the audit fixes; root test 8/8 on retry after the
  timing-sensitive `redaction-resource-limits.test.ts` flake noted above.
- No African or Middle East tests changed; their existing suites remain
  unchanged and pass in the full runs.

### Audit follow-up

Independent audit of initial commit `6b8e144` completed on 2026-12-25: no
blocking defect; targeted suites, full core suite, extra probes (Thai official
and 00-prefixed numbers, both Malaysian final-digit parities, rejected place
codes, Korean sex digit 2 and both retired-checksum outcomes), merge-tree
claims and baseline fixture/byte values verified. Findings fixed in the
follow-up commit: corrected the contribution-table baseline status (Run 2
default 1.44; Run 3 default 1 MiB timeout and government 1.46; government
1.52 in Run 2; all above the 1.30 budget where measured, not 1.24 passing),
added the
missing "and" in the coverage paragraph, tightened Thai space grouping to
single ASCII spaces with tab/non-breaking-space rejection tests, added the
Thai 00-prefixed foreign-worker valid cases, Korean sex digit 2 valid case and
nine Malaysian place-code boundary valid cases, updated counts and re-ran
the bounded baseline. Deferred design suggestions: explicit Malaysia
place-of-birth code table/set instead of numeric ranges, shared boundary-guard
helper, and validator/pattern file split.

### Branch readiness for the consolidated PR (week of 2026-12-28)

- **Main:** `origin/main` is unchanged at `85445e5` (`@openredaction/core`
  2.0.10); no sync merge is needed. `git merge-tree --write-tree HEAD origin/main`
  exits 0 (clean merge). The branch holds Sessions 2, 3, 4 and 5 commits and
  three patch changesets (Africa, Middle East, Asia-Pacific).
- **Pattern agent branch:** `origin/freebuff/f90b48172fe920147d697392` is at
  `a567404` (unmerged, no PR) and owns Europe and India. A trial merge of the
  Session 5 working tree (written to a temporary commit/tree, no branch or
  pattern-agent file edited) reports content conflicts in exactly two files:
  1. `packages/core/src/index.ts` — validator export list: keep both sides
     (HEAD `validateEmiratesID`..`validateJapaneseMyNumber` and their
     `validateFrenchSocialSecurity`, `validateGermanTaxId`, `validateIndian*`,
     `validatePAN`), sorted together.
  2. `packages/core/src/patterns/international.ts` — validator import block:
     keep our `validateJapaneseCorporateNumber`, `validateJapaneseMyNumber`,
     `validateSouthKoreanRRN` and their Europe/India imports.
  `packages/core/src/validators/index.ts` auto-merges cleanly (their hunk
  after `validateAadhaar`; our Asia-Pacific validators at the end), and the
  `internationalPatterns` list auto-merges cleanly. Resolution is mechanical;
  rerun lint, typecheck, core tests and the baseline after the merge. No
  Europe/India file or pattern-agent doc was edited.
- **Ready for the consolidated PR:** Sessions 2-5 code, tests, changesets,
  register and handover; one PR for Africa, Middle East and Asia-Pacific.
- **Waits on maintainer decisions:** PR date (not before 2026-12-28); resource
  remediation decision 5; Japanese Corporate Number placement decision 6;
  generic "national ID" context decision 2/3; Venezuelan RIF decision 1;
  README/docs opt-in decision 4. Europe and India work waits on the pattern
  agent's own branch and PR.

### Compatibility and limitations (Session 5)

- Thailand: 13 digits; checksum enforced; accepts compact and 1-4-5-2-1
  hyphen or single-space grouping; context requires Thai/ID wording; no
  first-digit restriction (00-prefixed foreign-worker numbers exist); no
  region or sequence validation; does not prove issuance.
- Malaysia: 12 digits; shape, calendar date, JPN place-of-birth codes and
  context only; JPN publishes no check digit; serial and final digit are not
  validated; `YY` uses 2000+YY for the leap-year check (29 Feb 2000 accepted;
  a 29 Feb 1900 equivalent is also accepted, documented limitation); future
  birth dates are not checked; does not prove issuance.
- South Korea: 13 digits; shape, calendar date, sex/century digit 1-4 and
  context only; the retired mod-11 check digit is not enforced because the
  last six digits are random since October 2020; digits 5-8 (foreigner or
  overseas-resident numbers) are not matched; future birth dates are not
  checked; does not prove issuance.
- Asia-Pacific patterns remain opt-in via categories `["government"]` or
  explicit patterns; default preset unchanged (111 patterns). No African or
  Middle East validator or pattern was changed in Session 5.

### Bounded baseline (scripts/resource-baseline.mjs)

Runs after the Session 5 build and three-detector fixture update; medians of
2-3 isolated processes (Node v24.22.1, heap 256 MiB, timeout 30 s per case).
The shared VM showed large run-to-run variance: Run 1 (initial, before the
near-miss label change below) reported default exponent 1.24 from an outlying
16 KiB median of 82.58 ms and 1,000 `OMAN_CIVIL_ID` detections in the
Asia-Pacific near-miss case; after changing the label, Run 2 (initial commit
`6b8e144`) and Run 3 (after the audit-fix regex change) gave 0 detections and
the numbers below. Run 3 was slower at every size and timed out on default
1 MiB; no speedup is claimed.

| preset / run | 16 KiB | 64 KiB | 256 KiB | 1 MiB | exponent |
| --- | ---: | ---: | ---: | ---: | ---: |
| default, Run 2 | 35.41 ms | 247.87 ms | 2,115.44 ms | 13,872.19 ms | 1.44 |
| default, Run 3 | 66.48 ms | 359.36 ms | 1,999.07 ms | timeout at 30 s | incomplete (3/4) |
| government, Run 2 | 20.00 ms | 57.60 ms | 846.96 ms | 11,314.19 ms | 1.52 |
| government, Run 3 | 32.23 ms | 62.35 ms | 1,186.53 ms | 13,805.44 ms | 1.46 |
| all, Run 2 | 39.99 ms | 261.44 ms | 4,944.46 ms | timeout at 30 s | incomplete (3/4) |
| all, Run 3 | 74.68 ms | 260.29 ms | 6,180.26 ms | timeout at 30 s | incomplete (3/4) |

Peak RSS Run 3: default 80.1 -> 111.4 MiB at 256 KiB; government 78.0 -> 265.5
MiB at 1 MiB; all 80.7 -> 125.9 MiB at 256 KiB (Run 2: 76.9 -> 187.8 default
at 1 MiB, 78.6 -> 215.8 government at 1 MiB, 82.5 -> 125.0 all at 256 KiB).
Detection counts unchanged (315/1,257/5,027/19,250 default;
364/1,463/5,860/23,450 government; 627/2,511/10,049 all). Failures Run 3:
default and all 1 MiB ETIMEDOUT; government exponent 1.46 exceeds the 1.30
near-linear budget. Run 2 failed on all 1 MiB and default 1.44 / government
1.52 exponents. No scaling change or remediation was implemented (decision 5).

Asia-Pacific detectors (Run 3, 500 labelled candidates each, isolated process;
all 500 detected): `JAPANESE_MY_NUMBER` 17.43 ms (34.86 ms/1k, 72.2 MiB RSS),
`JAPANESE_CORPORATE_NUMBER` 15.33 ms (30.66, 72.6), `NEW_ZEALAND_IRD` 13.81 ms
(27.62, 73.0), `INDONESIA_NIK` 12.99 ms (25.97, 72.2),
`THAILAND_NATIONAL_ID` 19.75 ms (39.50, 72.9), `MALAYSIA_MYKAD` 13.65 ms
(27.29, 72.4), `SOUTH_KOREAN_RRN` 13.23 ms (26.47, 72.2); Run 2 range
12.15-23.96 ms (24.30-47.92 ms/1k). This brings the fixture set to 27 regional
detectors (8 African, 12 Middle East, 7 Asia-Pacific).

Adversarial cases (Run 3, government preset, isolated process):
long-digit-run-1MiB 135.41 ms, 0 detections; near-miss-ids-2500 39.72 ms, 0;
long-letter-run-1MiB 50.39 ms, 0; middle-east-near-miss-ids-1250 57.21 ms, 0;
asia-pacific-near-miss-ids-1000 (194,000 bytes, 7 near-miss lines x 1,000)
61.68 ms, 0 detections, 73.1 MiB (Run 2: 106.99, 35.78, 44.58, 58.91,
63.60 ms, all 0 detections). Failure behaviour unchanged: oversized input
blocked, error sanitized, redaction removes email.

Near-miss context finding: the first run of the added Asia-Pacific near-miss
block produced 1,000 detections, all `OMAN_CIVIL_ID`, because the label "Thai
national ID" placed the words "national ID" within the 50-character context
window of the 8-digit IRD number line (`IRD number: 49091851`) in the same
block; the existing Oman pattern accepts generic "national ID" context. The
baseline fixture label was changed to "Thai ID" (still valid Thai context for
the near-miss wrong check digit) and the repeated run gave 0 detections. This
is a pre-existing generic-context weakness in `OMAN_CIVIL_ID` (and other
remaining Gulf patterns), not changed in Session 5 because Middle East
validators are outside the assignment; recorded under Confirmed issues.

## Session 6 — Middle East context pass, Australian Medicare and PR integration check (2026-12-26)

### Assignment

Middle East context pass: fix the `OMAN_CIVIL_ID` generic-context false positive
found by the Session 5 baseline; check the other Middle East validators for the
same class of over-matching (a generic phrase such as "national ID" matching an
unrelated record). Add one more queued identifier only if the evidence is
solid. Integration check for the consolidated PR in a scratch copy: merge the
branch with `origin/main` and the pattern agent branch, apply the mechanical
keep-both resolution in `packages/core/src/index.ts` and
`packages/core/src/patterns/international.ts`, and run the core suite,
typecheck, lint and build on the combined tree. Rerun
`scripts/resource-baseline.mjs`. Record the flaky timing tests in
`tests/redaction-resource-limits.test.ts` as a known issue with the evidence.
No PR before 2026-12-28; no pattern-agent file edits.

### Patterns investigated (11)

The ten non-VAT Middle East identifier contexts: `UAE_EMIRATES_ID`,
`SAUDI_NATIONAL_ID`, `ISRAEL_ID`, `TURKEY_ID`, `QATAR_ID`, `KUWAIT_CIVIL_ID`,
`BAHRAIN_CPR`, `OMAN_CIVIL_ID`, `JORDAN_NATIONAL_ID`, `LEBANON_NATIONAL_ID`;
plus `AUSTRALIAN_MEDICARE` as the one queued improvement. `UAE_VAT_NUMBER` and
`SAUDI_VAT_NUMBER` already required a country signal and tax label and were
not changed.

### Sources used (Session 6)

- **Oman:** Royal Oman Police "Issuing Civil Status Card Service" (civil status
  card; civil number) — https://www.rop.gov.om/english/e_id.aspx; Gov.om
  "Update Civil Status Data" — https://gov.om/en/w/update-civil-status-data;
  THEQA digital identity guide (digital civil ID) —
  http://mtcit.gov.om/web/content/mtcit.content/1259/attachment?download=True.
- **Qatar:** Hukoomi / Ministry of Interior "Qatari Documents Service for
  Citizens (Passport – QID Card)" (Qatari ID; QID card) —
  https://hukoomi.gov.qa/en/services/qatari-documents-service-for-citizens-passport-qid-card.
- **Kuwait:** OECD "Information on Tax Identification Numbers — Kuwait"
  (12-digit Civil ID issued by PACI) —
  https://www.oecd.org/content/dam/oecd/en/topics/policy-issue-focus/aeoi/kuwait-tin.pdf;
  Kuwait Government Online PACI Civil ID services —
  https://e.gov.kw/sites/kgoenglish/Pages/eServices/PACI/CivilIDValidity.aspx
  and
  https://e.gov.kw/sites/kgoenglish/Pages/eServices/PACI/MOIUnifidNumberToCivilIDConversion.aspx.
- **Bahrain:** Bahrain.bh "ID Card" (9-digit personal number; iGA) —
  https://www.bahrain.bh/new/en/identity-idcard_en.html; iGA ID Card & Civil
  Record Services (Central Population Register laws) —
  https://iga.gov.bh/en/category/id-card-and-civil-record-services.
- **Jordan:** Civil Status and Passports Department "Create National Number" —
  https://www.cspd.gov.jo/EN/ListDetails/Services__Guide/45/16; CSPD FAQ
  ("ID No." field on the smart ID card) —
  https://www.cspd.gov.jo/EN/Modules/FAQ.
- **Lebanon:** OMSAR "Unified National Number Project" (Law 241/2012 standard
  identification number) —
  https://omsar.gov.lb/projects/unified-national-number-project; World Bank
  "Lebanon ID Diagnostic" (May 2024; NID card UIN, Decree 168/2017) —
  https://documents1.worldbank.org/curated/en/099041124084029152/pdf/P180980-185775b1-ea26-4988-9979-2b163afb83a8.pdf.
- **Saudi Arabia, UAE, Israel, Turkey:** official sources from Session 3
  (NPHIES BV-00797/BV-00798; u.ae/ICP/DoH; OECD Israel TIN; Law 5490/NVİ/OECD
  Türkiye TIN), as recorded above.
- **Australia Medicare:** Australian Digital Health Agency, Healthcare
  Identifiers Service Conformance Profile v5.1 (4 June 2026), DH-4289:2026,
  Appendix E (format: eight digits, check digit, one-digit issue number; first
  digit 2-6; weights 1,3,7,9,1,3,7,9 modulo 10; worked example `2123 45670 1`) —
  https://implementer.digitalhealth.gov.au/resources/download/component/10738/136f9a95-4c24-4340-aab3-47a02efc81ba;
  ADHA Medicare number namespace (10 or 11 characters: 8 digits, checksum,
  issue number, optional IRN) —
  https://implementer.digitalhealth.gov.au/namespaces/id/medicare-number/index.html;
  Services Australia "Medicare cards" (issue number goes sequentially to 9 then
  reverts to 1) —
  http://operational.servicesaustralia.gov.au/public/Pages/your-health/011-44150000-01.html.

### Why Australian Medicare was the one queued identifier

- The register's remaining list names Australia Medicare/TFN and Singapore
  NRIC checksum rules for an official-source check. Australian Medicare is a
  high-volume health identifier and the existing validator ignored context
  completely: any 10-digit number starting 2-6 with a matching check digit
  matched anywhere in the government preset, with no label, and issue number 0
  was accepted.
- The evidence is solid: ADHA publishes the exact format, first-digit range and
  check-digit algorithm (Appendix E v5.1, DH-4289:2026) and the namespace
  definition; Services Australia publishes the issue-number 1-9 rule. The
  existing checksum was already the ADHA rule, so the session added context
  gating, issue-number validation, a shared validator and tests.
- Alternatives rejected for insufficient current official rules: Vietnam CCCD
  (Decree 137/2015 and Circular 59/2021 expired 1 July 2024; Law on
  Identification 2023 Article 12 sets only a 12-digit number with no internal
  layout, and the old province code table is not in the current decree);
  Singapore NRIC (ICA does not publish the checksum formula; only the
  letter-plus-seven-digits-plus-check-letter format/prefix is official, and the
  existing checksum is community-derived); Philippines PhilSys PSN (12 random
  digits, no published structure or checksum; UMID CRN has no published
  checksum); Indonesia NPWP (resident individuals now use NIK, already covered
  by `INDONESIA_NIK`; the 16-digit format for others is NIK or `0` plus the
  old 15-digit number); Australia TFN (public ATO specification confirms 8/9
  digits and an algorithm available on request but does not publish the
  weights); Myanmar NRC (no accessible official code table found); Kazakhstan
  IIN (current rules keep the official check digit but explicitly removed the
  birth-date/sex linkage in 2013, so its date check is a separate defect
  recorded below, not a new identifier to add).

### Confirmed defects before the fix

1. `OMAN_CIVIL_ID` accepted generic `national[- ]?id` and `civil[- ]?id`; the
   Session 5 baseline showed `IRD number: 49091851` next to a "Thai national
   ID" label was detected as `OMAN_CIVIL_ID` (1,000 detections). The `oman`
   token also matched substrings such as "Roman", "Romanian" and "woman".
2. Generic "national ID" also unlocked `UAE_EMIRATES_ID`, `SAUDI_NATIONAL_ID`,
   `ISRAEL_ID`, `TURKEY_ID`, `QATAR_ID`, `KUWAIT_CIVIL_ID`, `BAHRAIN_CPR`,
   `JORDAN_NATIONAL_ID` and `LEBANON_NATIONAL_ID`; `kingdom` unlocked Saudi
   for "United Kingdom"; Qatar accepted generic "resident permit"; Oman
   accepted generic "Civil ID".
3. `KUWAIT_CIVIL_ID` keeps "Civil ID" because it is the published PACI/OECD
   name; `cpr`, `qid` and other tokens were unbounded and could match inside
   words.
4. `AUSTRALIAN_MEDICARE` ignored context entirely, accepted issue number 0,
   had an imprecise comment ("9 digits + 1 check digit") and had no tests.
5. `tests/redaction-resource-limits.test.ts` timing assertions fail
   intermittently under shared-VM load (evidence below).
6. (Recorded, not fixed) `KAZAKHSTAN_IIN` still requires a birth-date-shaped
   first six digits even though the current official rules (Ministry of
   Internal Affairs Order No. 521 of 29 June 2023; Government Decree No. 853
   of 2013) removed the link to personal data and state that a date mismatch
   is not an error.

### Changes delivered

- `packages/core/src/patterns/international/middle-east.ts`: context hardening
  for the ten non-VAT Middle East identifiers. Removed generic "national ID"
  from all ten; removed "kingdom" (Saudi), "resident permit" (Qatar), "civil
  ID" (Oman) and national-ID tokens. New contexts:
  `UAE_EMIRATES_ID` `\buae\b|emirates|dubai|abu[- ]?dhabi`;
  `SAUDI_NATIONAL_ID` `\bsaudi\b|\bksa\b|iqama|muqeem`;
  `ISRAEL_ID` `\bisrael(?:i)?\b|teudat|zehut`;
  `TURKEY_ID` `turkey|turkish|\btc\b|\bt\.c\.(?![\w.])|kimlik`;
  `QATAR_ID` `\bqatar(?:i)?\b|\bqid\b|doha`;
  `KUWAIT_CIVIL_ID` `\bkuwait(?:i)?\b|\bpaci\b|\bcivil[- ]?id\b` (published
  name retained); `BAHRAIN_CPR`
  `\bbahrain(?:i)?\b|\bcpr\b|central[- ]?population`;
  `OMAN_CIVIL_ID`
  `\boman(?:i)?\b|\bmuscat\b|civil[- ]?status|civil[- ]?number`;
  `JORDAN_NATIONAL_ID` `\bjordan(?:ian)?\b|\bamman\b`;
  `LEBANON_NATIONAL_ID` `\blebanon\b|\blebanese\b|\bbeirut\b`. Audit fix:
  `TURKEY_ID` also accepts `t[uü]rkiye` and the word-bounded `tr` country code
  (UNESCAP "TR Identity Number"). Comments updated with the official identifier
  names; VAT patterns unchanged.
- `packages/core/src/validators/index.ts`: added
  `validateAustralianMedicare` (10 digits, first digit 2-6, ADHA checksum
  weights 1,3,7,9,1,3,7,9 modulo 10, issue number 1-9). Audit fix: accepts only
  compact 10 digits or the printed 4-5-1 single ASCII-space grouping, strips
  only spaces and rejects tabs, newlines, double spaces and partial grouping.
- `packages/core/src/patterns/international.ts`: `AUSTRALIAN_MEDICARE` now uses
  the validator and requires an Australia/AU or Medicare context; regex
  `\b([2-6]\d{9}|[2-6]\d{3} \d{5} \d)\b` (audit fix: single ASCII-space or
  compact grouping only); description and comment corrected; import updated.
  (Conflict site with the pattern agent; here only the import line and Medicare
  block changed.)
- `packages/core/src/index.ts`: re-exported `validateAustralianMedicare`
  (conflict site).
- `packages/core/tests/middle-east-patterns.test.ts`: 144 -> 167 tests.
  Generic-context rejection cases for all ten patterns, Oman substring cases
  ("Romanian", "woman"), generic "Civil ID" rejection for Oman, Omani/Civil
  Status/Civil number valid cases, the cross-country generic-label test
  converted from `it.fails` to a passing test, and the Session 5 baseline
  regression (IRD near-miss beside "Thai national ID" must not yield
  `OMAN_CIVIL_ID`). Audit fixes add `TR Identity Number`, `Türkiye national
  ID`, `Republic of Türkiye identity number` positives and a `Transaction`
  word-boundary rejection.
- `packages/core/tests/asia-pacific-patterns.test.ts`: 206 -> 226 tests.
  Australian Medicare block (ADHA worked example, synthetic value, wrong check
  digit, wrong first digit, issue number 0, shape and context rejections,
  longer-number guard, redaction, classification and resource near-miss).
  Audit fixes add issue number 9, newline, tab, double-space and partial
  grouping rows.
- `packages/core/tests/validators.test.ts`: 96 -> 98 tests;
  `validateAustralianMedicare` valid and invalid cases (audit fix adds issue 9
  and newline/tab/double-space/partial-grouping assertions).
- `packages/core/tests/redaction-resource-limits.test.ts`: known-issue comment
  only; thresholds and assertions unchanged.
- `.changeset/harden-middle-east-context-and-australian-medicare.md`: patch
  changeset for `@openredaction/core`.
- `scripts/resource-baseline.mjs`: added `AUSTRALIAN_MEDICARE` fixture and
  detector (27 -> 28 regional detectors); restored the Asia-Pacific near-miss
  label "Thai national ID" and added a Medicare near-miss line (233,000 bytes);
  added generic "National ID: 12345678" and "Civil ID: 12345678" lines to the
  Middle East near-miss block (271,250 bytes).
- `docs/RESEARCH_REGISTER.md`,
  `docs/agent-handover/openredaction-testing-research.md`: this Session 6
  record.

### Test results

- Initial commit `b0f8311`: targeted `cd packages/core && bunx vitest run
  tests/middle-east-patterns.test.ts tests/asia-pacific-patterns.test.ts
  tests/validators.test.ts` -> 3 files, 482 passed (163 + 221 + 98); full core
  suite 40 files, 2,763 passed, 35 expected fail (2,798 total); core lint
  (157 files), typecheck, build and both attw checks passed; isolated
  `redaction-resource-limits` passed 31/31 (2.64 s).
- Audit-fix follow-up: targeted 491 passed (167 + 226 + 98); core lint (157
  files), typecheck, build and both attw checks passed. Full core suite after
  the fixes (40 files, 2,807 total tests) had all 39 other files pass; the only
  failures were in `redaction-resource-limits.test.ts` under shared-VM load
  (run 1: 2 failed, 2,770 passed, 35 expected fail; run 2: 3 failed, 2,769
  passed: EMAIL dot scan 268 ms vs 150 ms, 6,016 ms vs 3,000 ms, and the
  linear-scaling test timed out at 5,000 ms; isolated timing file failed one
  ratio check at 11.71 vs < 10 while load average was about 2.64). Thresholds
  and assertions were not changed; see Known flaky timing tests.
- Synthetic and published documentation examples only; no real personal data.

### Audit follow-up (2026-12-26)

- Independent audit of initial commit `b0f8311` found no blocking functional,
  security or merge issue and verified the 482 targeted tests, full core
  counts, lint/typecheck/build/attw, baseline logs and merge-tree claims.
- Fixed from the audit:
  1. `AUSTRALIAN_MEDICARE` accepted newlines, tabs, double spaces and partial
     grouping through `\s?` and whitespace stripping. The regex and validator
     now accept only compact 10 digits or the printed 4-5-1 single ASCII-space
     grouping; regression rows added in both test files.
  2. Official Turkish labels `TR Identity Number`, `Türkiye national ID` and
     `Republic of Türkiye identity number` were missed after the context
     hardening. `TURKEY_ID` now accepts `t[uü]rkiye` and the word-bounded `tr`
     country code, with positives and a `Transaction` boundary rejection.
  3. The scratch worktree was still present although the records said it was
     removed; it was removed after the post-audit integration rerun.
  4. The handover referred to an audit record before it existed; this section
     records it.
  5. The Middle East baseline near-miss line `Civil ID: 12345678` is 8 digits
     and does not exercise the 12-digit Kuwait path. This is documented as an
     intentional trade-off: a generic 12-digit `Civil ID: 290101112345` is
     detected as `KUWAIT_CIVIL_ID` (published PACI/OECD name) and is already
     covered by a passing unit test.
- Deferred suggestions (not changed): official-label-only context gaps for
  Bahrain "Personal Number", Jordan "National No." and Lebanon "National
  Number" (all still require a country/city token and are recorded as
  limitations); a shared Medicare format helper; Middle East context helper;
  consolidating the Medicare test matrix. All changes remain bounded and no
  pattern-agent file was touched.

### Integration check for the consolidated PR (scratch copy)

- Steps (initial check on commit `b0f8311`):
  1. `git worktree add --detach /tmp/or-integration-s6 HEAD` (HEAD `248e89a`
     before the Session 6 commit); copied the Session 6 working-tree changes
     into the scratch worktree and committed them there as snapshot `d86d22f`
     on a detached HEAD. The real working branch was not changed by this step.
  2. `git merge --no-edit origin/main` -> "Already up to date." (`origin/main`
     `85445e5` is an ancestor of the branch; main has not changed since Session
     3).
  3. `git merge --no-edit 6db0ef1` (pattern agent branch
     `origin/freebuff/f90b48172fe920147d697392` fetched at `6db0ef1`, advanced
     from `a567404` by the Dutch/Polish/Spanish, Italian/Bulgarian and India
     batches plus audit fixes). Content conflicts occurred in:
     `packages/core/src/index.ts` (validator export list, between
     `validateEmiratesID` and `validateSouthAfricanID`: insertions for their
     Dutch/French/German, Indian/Italian and Spanish/Polish exports) and
     `packages/core/src/patterns/international.ts` (validator import block and
     the insertion point where the Indian pattern block meets the updated
     Australian Medicare comment). The keep-both resolution applied: sorted
     union of both export lists, sorted union of both import lists, and the
     Indian patterns retained above the updated Australian Medicare block.
     `packages/core/src/validators/index.ts` and the `internationalPatterns`
     list auto-merged. Merge commit in scratch: `737618a`.
  4. `bun install --frozen-lockfile` in the scratch copy (832 packages).
  5. `cd packages/core && bun run lint` -> 166 files checked, no fixes, exit 0.
  6. `bun run typecheck` -> exit 0.
  7. `bun run build` -> build complete, both attw checks "No problems found",
     exit 0.
  8. `bunx vitest run` -> first run 49 files: 48 passed, 1 failed
     (`tests/redaction-resource-limits.test.ts > Detection patterns scan in
     linear time > no pattern is super-linear on dots`: "EMAIL: 264ms" against
     the 150 ms per-pattern limit), 3,711 passed, 35 expected fail (3,747
     total). This is the known timing flake.
  9. `bunx vitest run tests/redaction-resource-limits.test.ts` -> 31/31 passed.
     Full suite retry -> 49 files passed, 3,712 passed, 35 expected fail
     (3,747 total).
- Steps (post-audit check, after the audit-fix changes):
  1. Removed the old scratch worktree, then created a fresh detached worktree
     at `b0f8311` and copied the audit-fix working-tree changes into it as
     snapshot `dbab51e`.
  2. `git merge --no-edit origin/main` -> "Already up to date."
  3. `git merge --no-edit 6db0ef1` -> conflicts in the same two files. Keep-both
     resolution: sorted union of both sides in the `index.ts` export blocks
     and the `international.ts` validator import block; the pattern agent's
     Indian block kept with its duplicate old Australian Medicare comment
     dropped, followed by our updated Australian Medicare comment. Validators
     file and pattern list auto-merged. Merge commit in scratch: `3473a18`.
  4. `bun install --frozen-lockfile` (832 packages); `bun run lint` -> 166
     files, exit 0; `bun run typecheck` -> exit 0; `bun run build` -> build
     complete, both attw checks "No problems found", exit 0.
  5. `bunx vitest run` -> first run 49 files: 48 passed, 1 failed, 3,717 passed,
     4 failed (all in `redaction-resource-limits.test.ts`: EMAIL 195 ms on
     dots; 5,180 ms vs 3,000 ms in `handles thousands of detections`; ratio
     18.68 vs < 10; 2,232 ms vs 2,000 ms in `is linear in the number of
     distinct values`), 35 expected fail (3,756 total). Retry -> 48 passed,
     1 failed, 3,718 passed, 3 failed (EMAIL 160 ms on hyphens; EMAIL 235 ms on
     dots; ratio 10.90 vs < 10), 35 expected fail (3,756 total). Isolated
     `bunx vitest run tests/redaction-resource-limits.test.ts` -> 31/31 passed
     (9.32 s).
- Result: the combined tree (Sessions 2-6 plus pattern-agent Europe/India)
  passes core lint, typecheck, build and every non-timing core test. The only
  failures are the documented wall-clock timing checks under shared-VM load
  (load average about 2.64); the timing file passed 31/31 in isolation after
  the post-audit integration run. Earlier merge `737618a` passed the full
  suite on retry. No merged tree was pushed; no PR was opened. The scratch
  worktree was removed after the post-audit check.

### Known flaky timing tests (tests/redaction-resource-limits.test.ts)

- Evidence:
  - Session 5 (2026-12-25): `no pattern is super-linear on dots` recorded an
    EMAIL dot scan of 170 ms against the 150 ms per-pattern limit; `scales
    roughly linearly with input size` recorded ratios 10.21 and 10.82 against
    the < 10 limit. The file passed 31/31 on isolated reruns; full core and the
    root test passed on retry.
  - Session 6 initial commit (2026-12-26): the combined-tree first full run
    failed `no pattern is super-linear on dots` with "EMAIL: 264ms" (150 ms
    limit); the same scratch file passed 31/31 isolated immediately after and
    in the full-suite retry (49 files, 3,712 passed). On the branch the full
    core suite passed (2,763 passed, 35 expected fail) and the file passed
    31/31 (2.64 s).
  - Session 6 audit-fix period (2026-12-26, shared-VM load average about 2.64):
    branch full core suite after audit fixes had run 1 with 2 failures in the
    timing file (2,770 passed, 35 expected fail) and run 2 with 3 failures
    (EMAIL dot scan 268 ms vs 150 ms; 6,016 ms vs 3,000 ms; linear-scaling
    test timed out at 5,000 ms), 2,769 passed; the isolated branch timing file
    failed one ratio check (11.71 vs < 10). Combined-tree post-audit first run:
    4 failures in the timing file (EMAIL dots 195 ms; 5,180 ms vs 3,000 ms;
    ratio 18.68 vs < 10; 2,232 ms vs 2,000 ms), 3,717 passed; retry: 3 failures
    (EMAIL hyphens 160 ms; EMAIL dots 235 ms; ratio 10.90 vs < 10), 3,718
    passed; isolated combined timing file passed 31/31 (9.32 s). All 48 other
    core test files passed in every run; no EMAIL or redaction code changed.
  - The tests use wall-clock limits (>150 ms per pattern on 40,000 dots or
    hyphens, 3,000 ms for thousands of detections, 2,000 ms for distinct
    values and time ratios < 10) on a shared VM; no EMAIL or redaction code
    changed in Sessions 5-6.
- Recording: a known-issue comment was added at the top of the test file;
  thresholds and assertions are unchanged so coverage is not weakened. The
  maintainer can judge whether to raise the per-pattern budget, measure process
  CPU time or a control baseline, or keep retries. Recorded as maintainer
  decision 7 (recommendation: keep coverage, consider CPU-time or
  relative-to-control measurement in a follow-up; do not weaken tests).

### Bounded baseline (scripts/resource-baseline.mjs)

Three runs on the Session 6 branch build, 2026-12-26 (Node v24.22.1, heap 256
MiB, 30,000 ms timeout per isolated case, true median of 2-3 runs); Run 1 and
Run 2 were on commit `b0f8311`, Run 3 after the audit-fix follow-up.
Reproduction: `(cd packages/core && bun run build) && node
scripts/resource-baseline.mjs`. The script reports 28 regional detectors (8
African, 12 Middle East, 8 Asia-Pacific) and five adversarial cases; `RECORD`
is unchanged.

| preset / run | 16 KiB | 64 KiB | 256 KiB | 1 MiB | exponent |
| --- | ---: | ---: | ---: | ---: | ---: |
| default, Run 1 | 135.06 ms | 413.57 ms | 2,275.25 ms | timeout at 30 s | incomplete (3/4) |
| default, Run 2 | 134.91 ms | 684.25 ms | 3,029.00 ms | timeout at 30 s | incomplete (3/4) |
| government, Run 1 | 27.06 ms | 105.39 ms | 2,828.55 ms | timeout at 30 s | incomplete (3/4) |
| government, Run 2 | 40.20 ms | 358.88 ms | 1,903.22 ms | timeout at 30 s | incomplete (3/4) |
| all, Run 1 | 88.16 ms | 495.58 ms | 9,372.18 ms | timeout at 30 s | incomplete (3/4) |
| all, Run 2 | 130.61 ms | 535.41 ms | timeout at 30 s | timeout at 30 s | incomplete (2/4) |
| default, Run 3 | 137.37 ms | 767.18 ms | 2,825.61 ms | timeout at 30 s | incomplete (3/4) |
| government, Run 3 | 62.72 ms | 151.20 ms | 2,692.49 ms | timeout at 30 s | incomplete (3/4) |
| all, Run 3 | 95.09 ms | 400.19 ms | timeout at 30 s | timeout at 30 s | incomplete (2/4) |

- All three runs were much slower than Session 5 Run 2 (default 35.41 -> 13,872.19
  ms, government 20.00 -> 11,314.19 ms) and every preset was incomplete, so no
  exponent was computed; Run 2 and Run 3 timed out at `all` 256 KiB as well.
  The default 16 KiB median was 135-137 ms in all three runs (Session 5:
  35-66 ms), indicating large shared-VM load variance. No speedup is claimed
  and no scaling remediation was implemented (decision 5).
- Peak RSS: Run 1 default 79.8 -> 115.3 MiB at 256 KiB, government 74.9 ->
  109.4 MiB at 256 KiB, all 81.1 -> 125.3 MiB at 256 KiB; Run 2 default 83.3 ->
  113.2 MiB at 256 KiB, government 75.0 -> 110.8 MiB at 256 KiB, all 82.0 ->
  92.6 MiB at 64 KiB; Run 3 default 79.2 -> 112.2 MiB, government 75.2 ->
  113.0 MiB, all 80.3 -> 92.0 MiB at 64 KiB. Detection counts unchanged from
  Session 5.
- **Detectors (500 labelled candidates each):** all 28 returned 500/500 in both
  runs. Run 1 medians: African 22.30-75.77 ms, Middle East 19.63-75.82 ms,
  Asia-Pacific 21.90-47.90 ms (`AUSTRALIAN_MEDICARE` 47.90 ms, 95.80 ms/1k,
  72.8 MiB). Run 2 medians: African 21.04-139.81 ms (Kenya outlier), Middle
  East 19.61-34.60 ms, Asia-Pacific 24.88-41.43 ms (`AUSTRALIAN_MEDICARE`
  32.49 ms, 64.98 ms/1k, 72.1 MiB). Peak RSS 72.1-75.9 MiB.
- **Adversarial (government, isolated):** Run 1: 1 MiB digit run 117.69 ms, 0;
  2,500 near-miss pairs 116.78 ms, 0; 1 MiB letter run 75.45 ms, 0; Middle East
  near-miss 1,250 repeats (271,250 bytes) 228.66 ms, 0; Asia-Pacific near-miss
  1,000 repeats (233,000 bytes) 196.97 ms, 0; peak RSS 59.6-73.7 MiB. Run 2:
  129.07, 63.75, 67.06, 176.92 and 86.70 ms respectively, all 0 detections;
  peak RSS 59.5-73.6 MiB. The Asia-Pacific block now includes the restored
  "Thai national ID" near-miss label and a Medicare near-miss line; the Middle
  East block adds generic "National ID" and "Civil ID" 8-digit lines. Zero
  detections confirms the generic-context fix.
- **Run 3 (after audit fixes):** all 28 detectors returned 500/500. Medians:
  African 44.31-86.76 ms, Middle East 18.05-327.70 ms (Kuwait outlier),
  Asia-Pacific 18.47-303.95 ms; `AUSTRALIAN_MEDICARE` 65.62 ms (131.23 ms/1k,
  74.4 MiB). Adversarial all 0 detections: 345.22, 107.20, 74.21, 131.86 and
  86.19 ms; peak RSS 59.6-75.7 MiB. Failure behaviour all true.
- **Failure behaviour:** oversized input blocked; error sanitized; redaction
  removed the synthetic email. All true in all three runs.
- **Harness exit status 1:** Run 1 failed on default, government and all 1 MiB
  ETIMEDOUT; Run 2 and Run 3 failed on default, government and all 1 MiB plus
  all 256 KiB ETIMEDOUT. No exponent budget failures could be computed because
  the presets were incomplete.

### Pull request and coordination status

- Main unchanged at `85445e5`; branch holds Sessions 2-6 on top of main and
  four patch changesets (Africa, Middle East, Asia-Pacific, Session 6). No PR
  opened; allocation used by merged #207; wait for 2026-12-28.
- Pattern agent branch `origin/freebuff/f90b48172fe920147d697392` at `6db0ef1`
  (unmerged, no PR) owns Europe and India; no pattern-agent file was edited in
  Session 6. Integration check resolved the conflicts in the two shared files
  (validator export list; validator imports and the India/Australian Medicare
  insertion point) by keeping both sides. The generated pattern coverage register
  does not list Session 3/5/6 patterns or Session 6 changes; do not edit it in
  this batch.
- Open agent-generated PRs: 0. #206 is the only open PR.

### Compatibility and limitations (Session 6)

- Middle East contexts now require a country-specific or published identifier
  signal. "Kuwait Civil ID" keeps "Civil ID" because it is the published PACI
  and OECD Kuwait TIN name; Oman requires Oman/Omani/Muscat or "Civil
  Status"/"Civil number" wording. Records that label a Middle East ID only as
  "national ID" (or Qatar "resident permit", Oman "Civil ID", Saudi "kingdom")
  are no longer detected; this is the intended context-hardening trade-off.
  Generic "national ID" remains in some non-Middle-East patterns (South
  Africa, Egypt, Ghana, Philippines, Vietnam) and is out of this session's
  scope; decision 3 still covers bare Cédula/DNI.
- `TURKEY_ID` generic "national ID" was removed in Session 6; decision 2 is
  recorded as implemented. Official English naming is still mixed (Law 5490
  "Turkish Republic identity number", UNESCAP "TR Identity Number", OECD
  "National Identity Number"); `Türkiye`/`Turkiye` and the word-bounded `TR`
  country code are supported (audit fix), but a record using only "National
  Identity Number" without Turkey/Turkish/Türkiye/TR/T.C./Kimlik is no longer
  detected.
- Australian Medicare: enforces the ADHA format (first digit 2-6, checksum,
  issue 1-9) and requires Australia/AU/Medicare context; it accepts compact
  10 digits or the printed 4-5-1 single ASCII-space grouping and rejects tabs,
  newlines, double spaces and partial grouping (audit fix). The optional 11th
  IRN is not captured and a number alone or under an unrelated label is not
  detected. The check digit is an ADHA data-entry check, not proof of
  issuance; "Medicare" is also a US programme name, though US Medicare cards
  use alphanumeric MBIs rather than this 10-digit shape.
- Kuwait trade-off: the Middle East baseline near-miss line `Civil ID:
  12345678` is 8 digits and does not exercise the 12-digit Kuwait pattern; a
  generic 12-digit `Civil ID: 290101112345` is intentionally detected as
  `KUWAIT_CIVIL_ID` because "Civil ID" is the published PACI/OECD name, and
  this is covered by a passing unit test in `middle-east-patterns.test.ts`.
- Deferred official-label gaps: Bahrain "Personal Number", Jordan "National
  No." and Lebanon "National Number" still require a country or city token
  (generic labels remain rejected); recorded for a future pass.
- Middle East patterns remain opt-in via `categories: ["government"]` or
  explicit `patterns`; default preset unchanged (111 patterns; Medicare also
  remains opt-in). No new patterns added; counts unchanged (583 entries / 579
  unique).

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
- **Middle East (fixed on Session 3 branch, pending weekly PR):** Saudi
  National ID/Iqama, UAE Emirates ID, Israel Teudat Zehut and Turkey T.C.
  Kimlik No checksums are enforced; Saudi VAT and UAE VAT TRN patterns are
  added; the `TURKEY_ID` `tc` substring bug is fixed. The Session 2 note that
  `12345678901` should end in `55` was wrong; the valid synthetic value is
  `12345678950`.
- **Asia-Pacific (fixed on Session 4 branch, pending weekly PR):**
  `JAPANESE_MY_NUMBER` enforces the official Ordinance No. 85 mod-11 check
  digit and boundary guards; `JAPANESE_CORPORATE_NUMBER` (new, 13 digits) uses
  the official NTA check digit and requires a label (ASCII or full-width colon,
  optional 1-4-4-4 grouping); `NEW_ZEALAND_IRD` enforces the Inland Revenue
  modulus-11 rule, the 10,000,000-200,000,000 range, the leading-zero form and
  `IRD No.` labels; `INDONESIA_NIK` validates the province or NIT prefix,
  calendar date and female day offset (no published check digit) and requires
  an Indonesia/NIK/NIT/KTP signal. All four reject attached longer digit runs
  and newline-split labels or grouping.
- **Asia-Pacific (fixed on Session 5 branch, pending weekly PR):**
  `THAILAND_NATIONAL_ID` enforces the MOD 11 check digit, accepts official
  hyphen/space 1-4-5-2-1 grouping and requires Thai context;
  `MALAYSIA_MYKAD` validates calendar dates and the official JPN state/country
  place-of-birth codes with Malaysia/MyKad context (JPN publishes no check
  digit; serial and final digit are not checked); `SOUTH_KOREAN_RRN` validates
  dates and sex/century digits 1-4 without the retired pre-2020 check digit
  because the last six digits are random since October 2020.
- **Asia-Pacific remaining:** Australia TFN, Singapore, the Philippines,
  Vietnam, Myanmar and the Pacific/Central Asian patterns still need official
  checksum verification or dedicated tests. Session 6 fixed Australia Medicare
  (ADHA format, issue number 1-9, context; see Session 6). Still open:
  Australia TFN weights are not in the public ATO specification; Singapore
  NRIC checksum is not published by ICA; Philippines UMID and PhilSys have no
  published check digit/structure; Vietnam CCCD's current law (Law on
  Identification 2023 Article 12) sets only 12 digits, and Decree 137/2015 /
  Circular 59/2021 expired 1 July 2024; Indonesia NPWP for resident individuals
  is NIK (already covered by `INDONESIA_NIK`), with `0` + old 15 digits for
  others; Myanmar NRC code tables are not in an accessible official source;
  Kazakhstan IIN's date check is obsolete (see below). South Korea RRN
  foreigner and overseas sex digits 5-8, Thailand's first-digit categories and
  Malaysia's serial/gender digit are documented open questions. India Aadhaar
  is covered; India PAN and other India patterns belong to the pattern agent
  branch.
- **Resource scaling:** multi-pattern detection still scales superlinearly
  (Session 5 exponents 1.44 default and 1.52 government over 16 KiB to 1 MiB,
  above the 1.30 harness budget; `all` 1 MiB timed out at 30 s; Session 4 gave
  1.44 / 1.49). All three Session 6 runs timed out at 1 MiB for all presets
  (Runs 2 and 3 also at `all` 256 KiB), so no exponent could be computed;
  timings were higher than Session 5 (default 16 KiB 135-137 ms in all three
  runs vs 35-66 ms), consistent with shared-VM load variance. The hotspot and
  indexed-lookup remediation proposal are in the Session 2 baseline section;
  not implemented (decision 5).
- **Known flaky timing tests (`tests/redaction-resource-limits.test.ts`):**
  Session 5 saw `no pattern is super-linear on dots` ("EMAIL: 170ms" vs
  150 ms) and ratio 10.21 / 10.82 vs < 10; the combined-tree Session 6
  integration first run saw "EMAIL: 264ms" vs 150 ms and passed isolated and
  on retry. In the Session 6 audit-fix period under shared-VM load (load
  average about 2.64) the timing checks failed repeatedly on the branch and
  combined tree (EMAIL dot/hyphen scans 160-268 ms; 5,180-6,016 ms vs 3,000 ms;
  ratios 10.90-18.68 vs < 10; 2,232 ms vs 2,000 ms; one 5,000 ms timeout),
  while all other core tests passed and the combined timing file still passed
  31/31 in isolation. Thresholds and assertions are unchanged; a known-issue
  comment records the evidence. Maintainer decision 7 asks how to make the
  timing checks stable without weakening coverage.
- **Generic labels:** `"Peru DNI: 12345678"` is classified as `ARGENTINA_DNI`
  because both validators accept generic "DNI" context and Argentina runs
  first. Need country signals or precedence rules. Middle East generic
  "national ID" was removed from all ten Middle East identifiers in Session 6;
  non-Middle-East patterns (South Africa, Egypt, Ghana, Philippines, Vietnam)
  still accept generic "national ID" and remain out of Session 6 scope.
- **Middle East context residual (fixed in Session 6, pending PR):** generic
  "national ID" was removed from all ten Middle East identifier contexts (UAE,
  Saudi, Israel, Turkey, Qatar, Kuwait, Bahrain, Oman, Jordan, Lebanon);
  "kingdom" (Saudi), "resident permit" (Qatar) and "civil ID" (Oman) were
  removed; `oman`/`qatar`/`cpr`/`qid` and other tokens are bounded; Oman
  requires Oman/Omani/Muscat or "Civil Status"/"Civil number"; Kuwait keeps
  "Civil ID" as the published PACI/OECD name. The Session 5 regression (IRD
  number next to "Thai national ID" yielding `OMAN_CIVIL_ID`) is now a passing
  regression test. See Session 6 above.
- **Kuwait Civil ID:** the comment describes a check digit (C), but no
  official algorithm was researched or enforced; the pattern remains
  shape/date/context only (Session 6 retained "Civil ID" context because it is
  the published name; generic 12-digit `Civil ID: 290101112345` is covered by a
  positive unit test, while the baseline near-miss line is 8 digits).
- **UAE trade licence:** no national format exists; no pattern was added.
- **Other Gulf patterns:** Qatar, Bahrain, Oman, Jordan and Lebanon remain
  shape/date/context only; Session 6 hardened their context tokens. Official
  checksum research for these identifiers remains open.
- **Kazakhstan IIN:** current official rules (Ministry of Internal Affairs
  Order No. 521 of 29 June 2023; Government Decree No. 853 of 2013) keep the
  12-digit format and check digit but explicitly removed the birth-date and
  sex linkage; a date mismatch is not an error. `KAZAKHSTAN_IIN` still requires
  a birth-date-shaped first six digits and has no tests; fix and tests need a
  separate batch.

## Documentation discrepancies

- README says "570+ curated regex patterns" and "570+ PII patterns"; actual
  `allPatterns` is 583 entries / 579 unique types on this branch (main
  `85445e5`: 580 / 576), international patterns total 79, the default config
  loads 111 and the government category loads 99. The opt-in status of
  international and industry patterns is not explained in README or docs/site
  getting-started.
- `docs/site` says "500+ tested regex patterns"; consider aligning counts and
  explaining `categories` / `patterns` options.
- Pattern comments/descriptions contradicted implementation for South Africa,
  Israel, Turkey, India (Aadhaar), New Zealand IRD and Japan My Number; South
  Africa (Session 2), Aadhaar (merged PR #208), Israel/Turkey/Saudi Arabia
  (Session 3),   New Zealand IRD / Japan My Number (Session 4), Thailand / Malaysia /
  South Korea RRN (Session 5) and Australian Medicare (Session 6) are
  corrected. Remaining: Kuwait's comment still mentions a check digit that is
  not enforced. No README or site docs edits were made in Sessions 2-6.

## Outstanding maintainer decisions

1. Enforce the unofficial Venezuelan RIF mod-11 check digit, or keep format
   validation only? (Risk: rejecting exceptional issued RIFs.)
2. `TURKEY_ID` context: **implemented in Session 6** — the Session 6
   assignment authorised a Middle East context pass, so generic "national ID"
   was removed from `TURKEY_ID` and the other nine Middle East identifier
   contexts, and the expected-fail guard became a passing test. Confirm or ask
   to revert. (The Session 3 assignment already authorized replacing the old
   Middle East fixtures and enforcing checksums.)
3. Should ambiguous bare labels (Cédula, DNI) require a country name, or stay
   order-dependent?
4. Should README/docs explain that international patterns are opt-in and list
   validated identifier families?
5. Approve the indexed overlap-lookup remediation for the resource-scaling
   defect, and confirm whether it belongs in the consolidated PR for the week
   of 2026-12-28 or a later batch. Session 6 baseline runs remain incomplete
   (timeouts at 1 MiB; Run 2 also at `all` 256 KiB); no remediation implemented.
6. Keep `JAPANESE_CORPORATE_NUMBER` (a public business identifier published
   freely by the National Tax Agency) in the opt-in international/government
   patterns, or exclude public business identifiers from PII detection?
7. Timing tests in `tests/redaction-resource-limits.test.ts` fail intermittently
   on the shared VM (Session 5: EMAIL dot scan 170 ms vs 150 ms, ratios 10.21 /
   10.82 vs < 10; Session 6: EMAIL scans 160-268 ms, 5,180-6,016 ms vs 3,000 ms,
   ratios 10.90-18.68 vs < 10, 2,232 ms vs 2,000 ms, one 5,000 ms timeout; the
   combined timing file still passed 31/31 isolated after the post-audit run).
   Should the maintainer keep the current wall-clock thresholds, raise the
   per-pattern budget, or switch to process CPU time / a control baseline?
   Thresholds and coverage were not changed in Session 6.

## Security findings

- No confirmed exploitable vulnerability in Sessions 2-6. No public GitHub
  security advisories were found in the Session 1 check. Session 3, Session 4,
  Session 5 and Session 6 regexes are bounded literal/digit patterns (with
  fixed or short lookarounds for number boundaries) and the new validators are
  linear; no catastrophic backtracking or unbounded allocation was found in
  review or in the bounded baseline. The Session 5 adversarial block exposed a
  pre-existing generic-context false positive in `OMAN_CIVIL_ID` (not a security
  issue; fixed in Session 6, and the near-miss blocks now return 0 detections).
  The Session 6 timing failures are a test-environment flake, not a security
  finding.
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

1. Weekly contribution: keep the Session 2 Africa, Session 3 Middle East,
   Session 4 Asia-Pacific, Session 5 Asia-Pacific remainder and Session 6
   Middle East context/Australian Medicare batches ready for one consolidated
   PR in the week of `2026-12-28` (no PR before then). The Session 6 scratch
   integration check passed all required checks with the pattern agent branch
   at `6db0ef1`; recheck the branch head and rerun the integration check before
   opening the PR if either branch moves.
2. Resource-scaling remediation: approve and implement the indexed overlap
   lookup, add regression coverage, and rerun the bounded baseline; target
   near-linear scaling and the `all` 1 MiB case under 30 seconds (Session 5
   exponents 1.44 / 1.52; Session 6 runs both incomplete with 1 MiB timeouts).
3. Middle East follow-up: Kuwait Civil ID check-digit research; recheck whether
   official Saudi/UAE/Israel check-digit texts are published; official
   checksum research for Qatar, Bahrain, Oman, Jordan and Lebanon; any official
   UAE trade licence format. Generic "national ID" context hardening is done
   (Session 6).
4. Asia-Pacific remaining: verify/complete checksums, dates and context for the
   other regional patterns (Australia TFN, Singapore NRIC, Philippines UMID,
   Vietnam CCCD, Myanmar NRC, Pacific/Central Asia) and fix `KAZAKHSTAN_IIN`'s
   obsolete date requirement in a separate batch. Open questions from Session
   5: South Korea RRN foreigner/overseas sex digits 5-8, Thailand first-digit
   categories, Malaysia serial/gender digit. India Aadhaar is complete in
   merged PR #208; India PAN and other India patterns belong to the pattern
   agent's unmerged branch.
5. Cross-country generic context: "Peru DNI" vs "Argentina DNI", generic
   "Cédula", and generic "national ID" in non-Middle-East patterns; decide
   disambiguation approach.
6. Adversarial testing: Unicode normalization, fullwidth digits, zero-width
   characters, unusual whitespace, nested/overlapping entities, large inputs.
7. Flaky timing tests: maintainer decision 7 on wall-clock thresholds in
   `tests/redaction-resource-limits.test.ts`.
8. Docs accuracy: pattern counts, opt-in categories, validation limitations.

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
- Middle East identifier research and validation (Saudi ID/Iqama and VAT, UAE
  Emirates ID and VAT TRN, Israel Teudat Zehut, Turkey T.C. Kimlik No and
  context recommendation), all 12 Middle East patterns covered by a 144-test
  suite (1 expected-fail residual guard), and extended bounded baseline
  completed on branch (Session 3, 2026-12-23).
- Independent audit of Session 3 completed; `T.C.` domain-prefix false context
  fixed with a negative lookahead, 3 rejection tests and a residual guard
  added, counts/records and handover hash updated (2026-12-23).
- Coordination check with the pattern agent branch recorded: India PAN and
  Europe design commits unmerged, no PR, no file overlap; Middle East work did
  not touch their files (2026-12-23).
- Asia-Pacific identifier research and validation (Japan My Number official
  check digit, new Japan Corporate Number with check digit first, New Zealand
  IRD modulus-11 with 2026 range and leading zero, Indonesia NIK province/
  date/female-offset validation with no published check digit), a 100-test
  Asia-Pacific suite, 12 validator tests and an extended bounded baseline
  (24 regional detectors, five adversarial cases) completed on branch
  (Session 4, 2026-12-24).
- Independent audit of Session 4 initial commit `514ce5a` completed
  (2026-12-24): checksum logic correct with no blocking defect; audit-fix
  follow-up adds full-width colon support, boundary hardening, `IRD No.`
  labels, 20 regression cases, baseline column alignment and updated records.
- Coordination check with the pattern agent branch at `a567404` recorded:
  Europe and India validators unmerged, no PR; shared `international.ts`,
  `validators/index.ts` and `index.ts` hunks need small conflict resolution
  when preparing the consolidated PR (2026-12-24).
- Branch synced to main `85445e5` and release 2.0.10 verified on remote during
  Session 3; this register and the handover updated in the Session 3 commit
  (2026-12-23).
- Asia-Pacific remainder completed on branch (Session 5, 2026-12-25):
  `THAILAND_NATIONAL_ID` MOD 11 check digit, official 1-4-5-2-1 hyphen/space
  grouping and Thai context; `MALAYSIA_MYKAD` calendar date and official JPN
  state/country place-of-birth code validation with no check digit (JPN
  publishes none); `SOUTH_KOREAN_RRN` date and sex/century digit validation
  with the retired pre-2020 check digit removed; 206-test Asia-Pacific suite,
  7 validator tests, extended bounded baseline (27 regional detectors, five
  adversarial cases) and branch-readiness record; audit of initial commit
  `6b8e144` found no blocking defect and the follow-up fixed the baseline
  status row, coverage grammar, Thai ASCII-space grouping and added
  official-edge regression tests (2026-12-25).
- Branch readiness check for 2026-12-28: `origin/main` unchanged at `85445e5`
  and `git merge-tree --write-tree HEAD origin/main` exit 0; pattern agent
  branch at `a567404` conflicts limited to `packages/core/src/index.ts` export
  list and `packages/core/src/patterns/international.ts` import block;
  `validators/index.ts` and pattern list auto-merge (2026-12-25).
- Middle East context pass and Australian Medicare hardening completed on
  branch (Session 6, 2026-12-26): all ten non-VAT Middle East identifier
  contexts hardened (generic "national ID" removed; Oman, Qatar, Saudi
  over-broad tokens removed; word-boundary tokens added), `OMAN_CIVIL_ID`
  baseline false positive converted to a passing regression test,
  `AUSTRALIAN_MEDICARE` given ADHA v5.1 format/issue-number validation and
  context gating with 20 new Asia-Pacific tests (initial 15 + audit 5), 2 new
  validator tests (plus audit assertions) and extended baseline fixtures (28
  regional detectors, five adversarial cases); 40 core files, 2,772 passed /
  35 expected fail nominal (45 tests added and 1 expected-fail guard
  converted); lint, typecheck and build passed. Audit follow-up fixed Medicare
  newline/tab/partial-grouping matches and added official Turkish labels
  (`Türkiye`, `TR Identity Number`); targeted 491 passed.
- Flaky timing tests in `tests/redaction-resource-limits.test.ts` recorded as a
  known issue with Session 5 and Session 6 evidence (EMAIL dot scan 170 ms /
  264 ms vs 150 ms; ratio 10.21 / 10.82 vs < 10; passed isolated and on retry);
  thresholds unchanged, maintainer decision 7 added (2026-12-26).
- Integration check for the consolidated PR completed in a scratch worktree:
  merged Session 6 snapshot `d86d22f` with `origin/main` (already up to date)
  and pattern agent branch `6db0ef1`; keep-both resolution in
  `packages/core/src/index.ts` (validator export list) and
  `packages/core/src/patterns/international.ts` (validator imports; Indian
  block beside the updated Australian Medicare comment); combined tree merged
  as `737618a`; core lint (166 files), typecheck, build (attw OK) passed; core
  suite 49 files, first run 3,711 passed + 1 timing flake, isolated rerun 31/31,
  full retry 3,712 passed and 35 expected fail (3,747 total). After the
  audit-fix pass, a fresh scratch merge `3473a18` (snapshot `dbab51e` + main +
  `6db0ef1`) passed lint (166 files), typecheck and build; all non-timing tests
  passed (3,718 passed, 35 expected fail on retry; 3 timing failures) and the
  isolated timing file passed 31/31; no merged tree pushed and no PR opened;
  scratch worktree removed (2026-12-26).
- Bounded baseline rerun three times (Session 6, 2026-12-26): Runs 1-2 on commit
  `b0f8311` and Run 3 after the audit fixes; all three exit 1 with 1 MiB
  timeouts for all presets (Runs 2 and 3 also `all` 256 KiB), no exponents
  computed, all 28 regional detectors 500/500 and all five adversarial cases 0
  detections; slower than Session 5 under shared-VM load; no remediation
  implemented (decision 5).
