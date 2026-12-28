# Testing and Research Register

Persistent log for the Testing and Research Agent working on openredaction.
It records inspected architecture, assignments, reproducible findings, tests,
proposed fixes, and next priorities. Update it at the end of each session.

- **Last updated:** 2026-12-28 (Session 8; base main `85445e5`,
  `@openredaction/core` 2.0.10)
- **Agent:** OpenRedaction Testing and Research Agent (Freebuff; daily,
  10:00 UK time).
- **Working branch:** `freebuff/574e07ce6dcae9ff480512fc`
- **Handover record:**
  [docs/agent-handover/openredaction-testing-research.md](agent-handover/openredaction-testing-research.md)
- **Base commit inspected:** `85445e5` (main, `@openredaction/core` 2.0.10;
  branch synced by merge `0e5b960`; main unchanged in Sessions 4-8;
  pattern agent branch inspected at `c5fecd0` in Session 8)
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
- **Test suites:** 41 core Vitest files after Session 7 (2,798 passed, 35
  expected fail when the wall-clock timing checks pass; 26 tests added since
  Session 6 — a 23-test Central Asia suite and 3 validator tests;
  `redaction-resource-limits.test.ts` timing checks can fail on a loaded VM —
  see known issue). Combined scratch tree with pattern agent `c5fecd0`
  (Session 8): 52 files, 3,922 passed, 35 expected fail (3,957 total).
  False-positive baselines:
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
  `asia-pacific-patterns.test.ts`), Session 6 (Australian Medicare card
  number) and Session 7 (Kazakhstan IIN, in `central-asia-patterns.test.ts`),
  37 of the 79 still have no dedicated cases.

## Open issues and pull requests (at session start)

- **Open issues:** #75 (help wanted: improve/expand PII patterns; maintainer
  notes DATE and sentence-opening NAME false positives remain), #140
  (benchmark invitation; maintainer deferred).
- **Open PRs:** at the start of Session 8 (2026-12-28), #206 (Dependabot
  CodeQL action bump) and #213 (Dependabot `compromise` bump in
  `packages/core`) are open; 0 agent-generated PRs are open; limit is 3.
  PR #210 and release PR #212 merged in Session 3 (see below). The weekly
  allocation was used by merged PR #207 (week of 2026-12-21). The Session 7
  consolidated PR was due 2026-12-28 and was not opened in Session 7; it was
  opened as PR #214 during Session 8 (see the Session 8 section). The pattern
  agent's consolidated PR was expected on 2026-12-28 from `c5fecd0`; it was
  not open at the Session 8 PR check (open PRs were #214, #213 and #206).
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

## Merge and release status (2026-12-28)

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
- **Session 7 (2026-12-27):** main unchanged at `85445e5` (`@openredaction/core`
  2.0.10); branch head before the Session 7 commit `2f4ff8a`. Pattern agent
  branch advanced from `6db0ef1` to `b368a3d` by a docs-only commit (Europe
  triage cleared; 7 documentation files; no code change); unmerged, no PR.
  Confirmed `git merge-tree --write-tree HEAD origin/main` exit 0 and that
  conflicts with `b368a3d` are still limited to
  `packages/core/src/index.ts` and
  `packages/core/src/patterns/international.ts` (`validators/index.ts` and the
  pattern list auto-merge). Session 7 adds Kazakhstan IIN validation, a
  23-test Central Asia suite, 3 validator tests, a fifth patch changeset and a
  baseline extension to 29 detectors. Scratch integration snapshot `6776a65`
  merged with `origin/main` (already up to date) and `b368a3d` as merge
  `726ad05`; keep-both resolution applied; core lint (167 files), typecheck and
  build (attw OK) passed; full suite first run 50 files with one failure in the
  pattern agent's `india-identifiers.test.ts` wall-clock ratio (3,746 passed,
  35 expected fail; 3,782 total), isolated India file 3/3 (248 tests), full
  retry 50 files passed (3,747 passed, 35 expected fail); combined isolated
  timing file failed one ratio on its first run and passed 31/31 on two
  reruns. No merged tree pushed; no PR opened; scratch worktree removed.
- **Session 8 (2026-12-28):** main unchanged at `85445e5` (`@openredaction/core`
  2.0.10); branch head before the Session 8 docs commit `4156083`. Pattern
  agent branch advanced from `b368a3d` to `c5fecd0` ("feat(core): validate
  Hungarian tax ID and Russian SNILS (Session 7)", 13 files); unmerged and no
  open PR at the Session 8 PR check. `git merge-tree --write-tree HEAD
  origin/main` exit 0; conflicts with `c5fecd0` remain only in
  `packages/core/src/index.ts` and `packages/core/src/patterns/international.ts`.
  Scratch integration merge `4d9b3ee` passed lint (169 files), typecheck,
  build (attw OK) and the full core suite twice (52 files, 3,922 passed, 35
  expected fail); isolated timing file 31/31 three times. Consolidated PR #214
  opened: https://github.com/sam247/openredaction/pull/214 (22 files, five
  patch changesets, AI-assisted section; details in the Session 8 section).
- Open agent-generated PRs: 1 (PR #214, this agent). The weekly PR allocation
  for the week of 2026-12-28 is used by PR #214.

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
| Session 6 Middle East context and Australian Medicare batch | Committed on branch 2026-12-26 (initial commit `b0f8311` plus audit-fix follow-up); no PR before 28 Dec | Middle East context hardening (generic "national ID" removed; Oman/Qatar/Saudi tokens fixed), Australian Medicare ADHA validation and context, 167-test Middle East suite, 226-test Asia-Pacific suite, baseline extended to 28 detectors, register and handover |
| Session 7 Kazakhstan IIN validation and PR preparation | Committed on branch 2026-12-27 (`7ec3658` plus audit-fix follow-up `4156083`); no PR opened in Session 7 (due 2026-12-28) | Official two-cycle IIN check digit, obsolete birth-date check removed, official IIN/ИИН/ЖСН labels with boundary guards, 23-test Central Asia suite, 3 validator tests, baseline extended to 29 detectors, consolidated PR title/body prepared, register and handover |
| Session 8 consolidated PR | Opened 2026-12-28 as PR #214 (code head `4156083`; docs follow-up commit updates these records) | Rechecked main `85445e5` and pattern agent `c5fecd0`; scratch integration merge `4d9b3ee` passed lint/build/typecheck and the full suite twice (52 files, 3,922 passed, 35 expected fail); PR #214 has 22 files and five patch changesets, AI-assisted section; PR-head checks, CI and CodeQL passed; open for maintainer review |
| Handover record | Updated in Session 2-8 batch commits (2026-12-22 to 2026-12-28) | `docs/agent-handover/openredaction-testing-research.md` |
| New routine pull request this week | PR #214 opened 2026-12-28 | Weekly allocation for the week of 2026-12-28: one consolidated PR (Africa + Middle East + Asia-Pacific + Central Asia, Sessions 2-7), 22 files, five patch changesets; no second routine PR while it is open |
| Resource consumption and complexity baseline | Completed Sessions 2-8 | `scripts/resource-baseline.mjs`; 29 regional detectors total; 1 MiB timeouts for all presets remain (Session 8 PR-head run in the Session 8 section; all 29 detectors 500/500) |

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

## Session 7 — Kazakhstan IIN validation and consolidated PR preparation (2026-12-27)

### Assignment

Research and test only: pick the highest-value uncovered gap from the register
with published official rules, use synthetic inputs and cite sources; prepare
the consolidated PR for 2026-12-28 without opening it; re-check the timing-test
flake evidence on the combined tree without changing thresholds; rerun
`scripts/resource-baseline.mjs`. No PR before 2026-12-28; no pattern-agent file
edits; no indexed overlap-lookup remediation pending decision 5.

### Status at session start

- Open PRs on `sam247/openredaction`: 1 (#206, Dependabot CodeQL action bump);
  0 agent-generated PRs. The consolidated PR is due 2026-12-28; no PR was
  opened today.
- Working branch `freebuff/574e07ce6dcae9ff480512fc` at `2f4ff8a` (Sessions
  2-6). `origin/main` unchanged at `85445e5` (`@openredaction/core` 2.0.10).
- Pattern agent branch `origin/freebuff/f90b48172fe920147d697392` at `b368a3d`,
  advanced from `6db0ef1` by a docs-only commit ("docs: clear Europe triage and
  design next Europe validators", 7 files under `docs/pattern-research/` and
  `docs/agent-handover/openredaction-pattern-coverage.md`); no code change.
- Known timing flake (decision 7) still open; decision 5 (scaling remediation)
  still open.

### Gap selected: Kazakhstan IIN (KAZAKHSTAN_IIN)

- The register recorded a confirmed defect: `KAZAKHSTAN_IIN` required a
  birth-date-shaped first six digits (month 1-12, day 1-31) and enforced no
  check digit, although the official rules have a published check digit and
  removed the date/sex structure in 2013. The pattern had no tests and was in
  no pattern suite.
- The evidence is solid: the current rules define a 12-digit number whose 12th
  digit is a check digit computed in two cycles; the first six digits do not
  encode birth date or sex.
- Selected over other register gaps:
  - Middle East follow-up (checksum research for Kuwait, Qatar, Bahrain, Oman,
    Jordan and Lebanon): no official checksum algorithm located; no code change
    is justified with published rules only.
  - Remaining Asia-Pacific (Australia TFN, Singapore NRIC, Philippines
    UMID/PhilSys, Vietnam CCCD, Myanmar NRC): already rejected in Session 6 for
    lack of current official rules (TFN weights not public; NRIC checksum not
    published by ICA; UMID/PhilSys no published checksum; CCCD current law sets
    only 12 digits; Myanmar code table not accessible).
  - Generic "national ID" / Cédula / DNI contexts: blocked on decision 3.
  - Resource scaling: blocked on decision 5; docs: blocked on decision 4;
    timing thresholds: blocked on decision 7; Japanese Corporate Number:
    blocked on decision 6.
  - Adversarial Unicode/full-width testing remains a candidate for a later
    session but has no official-rule basis for validation changes.

### Sources used (Session 7)

- **Current IIN rules:** Ministry of Internal Affairs Order No. 521 of 29 June
  2023, registered with the Ministry of Justice No. 32942 (in force from
  14 July 2023; no amendments recorded): the IIN is a unique 12-digit
  combination with a 12th check digit; a12 = sum(a_i * b_i) mod 11; if the
  result is 10, recalculate with weights 3, 4, 5, 6, 7, 8, 9, 10, 11, 1, 2; a
  result 0-9 is the check digit — https://adilet.zan.kz/rus/docs/V2300032942.
  The order prints the formula and the second weight row but not the first
  weight row or the both-cycles-10 rule.
- **Full two-cycle algorithm:** Government Decree No. 565 of 11 June 2003
  (national-register transition programme), section 5 as amended by item 11 of
  Government Decree No. 352 of 30 April 2007: first weights 1, 2, ..., 11;
  second weights 3, ..., 11, 1, 2; if the second result is also 10 the IIN is
  not used — https://adilet.zan.kz/rus/docs/P030000565_ and
  https://adilet.zan.kz/rus/docs/P070000352_. (Decree No. 406 of 22 May 2007
  was repealed on 1 September 2023 by Decree No. 758; Order 521 replaced it.)
- **No date/sex link:** Government Decree No. 853 of 26 August 2013 removed the
  link between IIN digits and personal data; the Ministry of Internal Affairs
  states that a mismatch between the IIN and the birth date is not an error —
  https://www.gov.kz/org/adilet-sko/press/news/details/330136?lang=en and
  https://www.gov.kz/org/adilet/press/news/details/5179?lang=ru.
- **Official names:** eGov.kz English "Individual identification number (IIN)",
  Russian "Индивидуальный идентификационный номер (ИИН)", Kazakh "Жеке
  сәйкестендіру нөмірі (ЖСН)" — https://egov.kz/cms/en/articles/iin_info,
  https://egov.kz/cms/ru/articles/iin_info and
  https://egov.kz/cms/kk/articles/iin_info. Law of 12 January 2007 No. 223 "On
  National Registers of Identification Numbers", Article 1(3) recognizes
  "ИИН" as the official abbreviation on documents (Law of 24 June 2026
  No. 326-VIII, in force 25 August 2026, adds a new subparagraph for
  "ИИН е-резидента"); Article 1 defines the check digit —
  https://adilet.zan.kz/rus/docs/Z070000223_.

### Confirmed defects before the fix

1. `KAZAKHSTAN_IIN` rejected valid IINs whose first six digits do not form a
   month/day (for example month 00 or 13), even though the date structure was
   removed in 2013 and the Ministry states a date mismatch is not an error.
2. `KAZAKHSTAN_IIN` did not check the official 12th check digit, so any 12
   digits labelled "IIN" matched (subject only to the obsolete month/day test).
3. The pattern matched only the Latin "IIN" label; official Russian "ИИН" and
   Kazakh "ЖСН" labels were missed. The regex allowed `\s*` between label and
   value, so a value on the next line could match, and a hyphenated or
   space-separated continuation was not guarded.
4. The `KAZAKHSTAN_IIN` comment said "Format: 12 digits (YYMMDDXXXXXX)" and the
   pattern had no tests.

### Changes delivered

- `packages/core/src/validators/index.ts`: added `validateKazakhstanIIN`
  (12 digits; primary weights 1-11 modulo 11; if 10, secondary weights
  3-11,1,2; if still 10, reject; compare with digit 12; no date or sex check).
  Comment records the sources and the drafting gap in Order 521.
- `packages/core/src/patterns/international/central-asia.ts`: `KAZAKHSTAN_IIN`
  now uses `validateKazakhstanIIN`; comment corrected (12 digits, two-cycle
  check digit, no date link, official names); regex
  `(?<![\p{L}\p{N}_])(?:IIN|ИИН|ЖСН)(?:[^\S\r\n]|-)?(?:NO\.?|NUM|NUMBER)?(?:[^\S\r\n]|-)?[:#№]?[^\S\r\n]*(\d{12})(?![\p{L}\p{N}_-])(?![^\S\r\n]*(?:-[^\S\r\n]*)?\d)`
  with `giu` flags: same-line label/value, optional official "No."/"NUM" and
  ":"/"#"/"№" separators, literal label boundaries, and guards against longer
  or continued numbers. Context regex adds `\biin\b`, `иин` and keeps
  `kazakh|kazakhstan|жсн|individual\s?identification`.
- `packages/core/src/index.ts`: re-exported `validateKazakhstanIIN` (conflict
  site with the pattern agent).
- `packages/core/tests/central-asia-patterns.test.ts`: new 23-test suite.
  Valid: non-date synthetic prefixes (month 00 and month 13), second-cycle
  value `100000000205`, IIN/IIN No./IIN#/IIN NO. forms, Russian `ИИН`,
  lowercase `иин №`, Kazakh `ЖСН`. Rejected: wrong check digit, wrong
  second-cycle digit, both-cycles-10 value, 11 and 13 digits, hyphen- and
  space-extended numbers, newline-split label, label inside Latin or Cyrillic
  word, no label, unrelated label. Also redaction and government-category
  membership.
- `packages/core/tests/validators.test.ts`: 98 -> 101 tests (3
  `validateKazakhstanIIN` cases: valid including second cycle; no birth-date
  requirement; rejections including both-cycles-10 and lengths/letters).
- `packages/core/tests/redaction-resource-limits.test.ts`: appended the
  Session 7 timing evidence to the known-issue comment; thresholds and
  assertions unchanged.
- `scripts/resource-baseline.mjs`: added `CENTRAL_ASIA_TYPES`
  (`KAZAKHSTAN_IIN` fixture `IIN: 991301000014`, 29 regional detectors total)
  and a "Central Asian detectors" section; header comment updated.
- `.changeset/validate-kazakhstan-iin.md`: patch changeset for
  `@openredaction/core` (fifth patch changeset on the branch).
- `docs/RESEARCH_REGISTER.md`,
  `docs/agent-handover/openredaction-testing-research.md`: this Session 7
  record.

### Test results (branch)

- Targeted `cd packages/core && bunx vitest run
  tests/central-asia-patterns.test.ts tests/validators.test.ts
  tests/asia-pacific-patterns.test.ts` -> 3 files, 350 passed (23 + 101 + 226).
- Full core suite: 41 files, 2,798 passed, 35 expected fail (2,833 total),
  exit 0 (no timing failure on this run); 26 tests added since Session 6.
- Core `bun run lint` -> 158 files checked, no fixes, exit 0; `bun run build`
  -> build complete, both attw checks "No problems found", exit 0;
  `bun run typecheck` -> exit 0.
- Synthetic values only; no real personal data.

### Consolidated PR preparation (for 2026-12-28; not opened)

- Branch head before this commit: `2f4ff8a`; main `85445e5`; pattern agent
  branch `b368a3d`.
- `git merge-tree --write-tree HEAD origin/main` exit 0 (main unchanged, no
  conflicts). With `b368a3d`, conflicts remain only in
  `packages/core/src/index.ts` (validator export list) and
  `packages/core/src/patterns/international.ts` (validator imports; Indian
  PAN/EPIC/driving licence/passport/ABHA/UAN block next to the updated
  Australian Medicare block). `packages/core/src/validators/index.ts` and the
  pattern list auto-merge.
- Keep-both resolution still applies and was exercised in the scratch
  integration check below: sorted union of both validator export lists and both
  validator import lists; pattern agent's India block kept; its duplicate old
  "Australian Medicare Number" comment dropped; updated Australian Medicare
  block kept after it. The new `validateKazakhstanIIN` export is in the same
  union.
- Files the PR will contain (22; against `origin/main`): five changesets
  (`.changeset/harden-africa-id-validation.md`,
  `.changeset/harden-asia-pacific-id-validation.md`,
  `.changeset/harden-middle-east-context-and-australian-medicare.md`,
  `.changeset/harden-middle-east-id-validation.md`,
  `.changeset/validate-kazakhstan-iin.md`); `docs/RESEARCH_REGISTER.md`;
  `docs/agent-handover/openredaction-testing-research.md`;
  `packages/core/src/index.ts`;
  `packages/core/src/patterns/international.ts`;
  `packages/core/src/patterns/international/africa.ts`;
  `packages/core/src/patterns/international/central-asia.ts`;
  `packages/core/src/patterns/international/middle-east.ts`;
  `packages/core/src/patterns/international/oceania.ts`;
  `packages/core/src/patterns/international/southeast-asia.ts`;
  `packages/core/src/validators/index.ts`;
  `packages/core/tests/africa-patterns.test.ts`;
  `packages/core/tests/asia-pacific-patterns.test.ts`;
  `packages/core/tests/central-asia-patterns.test.ts`;
  `packages/core/tests/middle-east-patterns.test.ts`;
  `packages/core/tests/redaction-resource-limits.test.ts`;
  `packages/core/tests/validators.test.ts`; `scripts/resource-baseline.mjs`.
- Changeset type: five patch changesets for `@openredaction/core` (one patch
  release when merged).
- PR title: **Harden Africa, Middle East, Asia-Pacific and Central Asia
  identifier validation**
- PR body (draft):

```markdown
## Summary

Consolidated batch from Sessions 2-7 of the OpenRedaction Testing and Research
Agent. All test values are synthetic; every rule follows published official
sources recorded in `docs/RESEARCH_REGISTER.md`.

### Africa (Session 2)
- South Africa ID: calendar date, citizenship digit and Luhn check digit
  validation with bounded `za`/`rsa` context.
- Egypt national ID: century 2/3, date offsets and governorate handling fixed.
- Nigeria BVN classified before NIN (priority 96); tightened NIN, Kenya and
  Morocco contexts.

### Middle East (Sessions 3 and 6)
- Checksums enforced for Saudi National ID/Iqama, UAE Emirates ID, Israel
  Teudat Zehut and Turkey T.C. Kimlik No; added Saudi VAT and UAE TRN patterns.
- Context hardening: removed generic "national ID" from all ten identifier
  contexts (decision 2 implemented; confirm), plus "kingdom", Qatar "resident
  permit" and Oman "Civil ID"; word-bounded tokens; official `Türkiye`/`TR`
  labels for Turkey. Kuwait keeps the published "Civil ID" name.
- 167-test Middle East suite.

### Asia-Pacific (Sessions 4, 5 and 6)
- Japan My Number official Ordinance No. 85 check digit; new 13-digit Japan
  Corporate Number with official check digit (opt-in public identifier;
  decision 6 open).
- New Zealand IRD modulus-11 with the 2026 range and leading-zero form;
  Indonesia NIK province/NIT/date/female-offset validation (no published check
  digit).
- Thailand MOD 11 check digit and official grouping; Malaysia MyKad calendar
  date and official JPN place-of-birth codes (no published check digit); South
  Korea RRN date and sex/century digits with the retired check digit removed.
- Australian Medicare: ADHA format, checksum and issue number 1-9 with
  Australia/Medicare context; compact or printed 4-5-1 single-space grouping
  only.
- 226-test Asia-Pacific suite.

### Central Asia (Session 7)
- Kazakhstan IIN: official two-cycle mod-11 check digit; obsolete birth-date
  check removed (date/sex link removed in 2013); official IIN, ИИН and ЖСН
  labels with value boundary guards; new 23-test Central Asia suite and shared
  validator.

### Tests, baseline and records
- `scripts/resource-baseline.mjs`: bounded isolated baseline for 29 regional
  detectors and five adversarial cases; run recorded in the register.
- `docs/RESEARCH_REGISTER.md` and
  `docs/agent-handover/openredaction-testing-research.md` updated.

## Changesets
Five patch changesets for `@openredaction/core` (Sessions 4 and 5 share one
Asia-Pacific changeset).

## Testing
- Branch: core suite 41 files, 2,798 passed, 35 expected fail; lint (158
  files), typecheck, build and both attw checks passed.
- Scratch integration with `origin/main` (`85445e5`) and pattern agent branch
  `b368a3d`: keep-both resolution in `packages/core/src/index.ts` and
  `packages/core/src/patterns/international.ts`; lint (167 files), typecheck,
  build passed; full suite 50 files, 3,747 passed, 35 expected fail on retry.

## Known issue
`tests/redaction-resource-limits.test.ts` wall-clock timing checks fail
intermittently on the shared VM (evidence in the register; decision 7;
thresholds unchanged). The pattern agent's `tests/india-identifiers.test.ts`
has a similar wall-clock ratio check that failed once on the combined tree and
passed in isolation.

## Notes
- No pattern-agent files, workflows, credentials, versions or release files
  are changed.
- No merge, publish, tag or version bump.
```

### Integration check and timing evidence (Session 7, scratch copy)

- Work-tree snapshot `6776a65` (taken before the register and handover
  update, created with `git write-tree`/`commit-tree`; no branch commit) in a
  detached scratch worktree `/tmp/or-integration-s7`.
- `git merge --no-edit origin-main/main` -> "Already up to date." (`85445e5`).
- `git merge --no-edit b368a3d` -> conflicts only in
  `packages/core/src/index.ts` (two blocks in the validator export list) and
  `packages/core/src/patterns/international.ts` (validator import block and
  the India/Australian Medicare insertion point). Keep-both resolution:
  sorted union of both export lists and both import lists; India block kept;
  the pattern agent's duplicate old "Australian Medicare Number" comment was
  dropped and the updated Australian Medicare comment kept; `/**` restored
  before it. `validators/index.ts` and the pattern list auto-merged. Merge in
  scratch: `726ad05`.
- `bun install --frozen-lockfile` (832 packages); core `bun run lint` -> 167
  files, no fixes, exit 0; `bun run build` -> build complete, both attw checks
  "No problems found", exit 0; `bun run typecheck` -> exit 0.
- Full core suite run 1 (`bunx vitest run`, load average 0.87): 50 files, 1
  failed, 3,746 passed, 35 expected fail (3,782 total). The single failure was
  the pattern agent's `tests/india-identifiers.test.ts > Indian UAN (EPFO) >
  INDIAN_UAN detection > scales roughly linearly on many non-context UAN
  candidates` ("expected 20.76 to be less than 10", line 916). All 31 checks
  in `tests/redaction-resource-limits.test.ts` passed in that run.
- Isolated `tests/india-identifiers.test.ts`: 3/3 runs passed (248 tests each).
- Isolated `tests/redaction-resource-limits.test.ts` on the combined tree: run
  1 failed `scales roughly linearly with input size` (ratio 11.59 vs < 10; 30
  passed, 1 failed); runs 2 and 3 passed 31/31.
- Full core suite retry: 50 files passed, 3,747 passed, 35 expected fail
  (3,782 total), exit 0 (load average 1.62).
- Result: the combined tree (Sessions 2-7 plus pattern-agent Europe/India)
  passes core lint, typecheck, build and every non-timing core test. Every
  failure observed was a wall-clock ratio assertion under shared-VM load; no
  threshold or assertion was changed. No merged tree was pushed; no PR was
  opened. The scratch worktree was removed.
- Observation for the maintainer/pattern agent: their
  `india-identifiers.test.ts` contains a wall-clock ratio check of the same
  class as the known timing flake; it failed once on the combined tree and
  passed 3/3 isolated. This agent did not edit that file.

### Bounded baseline (Session 7)

One run on the Session 7 branch build, 2026-12-27 (Node v24.22.1, heap 256
MiB, 30,000 ms timeout per isolated case, median of 2-3 runs). Reproduction:
`(cd packages/core && bun run build) && node scripts/resource-baseline.mjs`.
The script now reports 29 regional detectors (8 African, 12 Middle East, 8
Asia-Pacific, 1 Central Asian) and five adversarial cases; `RECORD` unchanged.
Exit 1 (three 1 MiB timeouts only).

| preset | 16 KiB | 64 KiB | 256 KiB | 1 MiB | exponent |
| --- | ---: | ---: | ---: | ---: | ---: |
| default | 57.15 ms | 328.28 ms | 1,860.87 ms | timeout at 30 s | incomplete (3/4) |
| government | 25.57 ms | 73.78 ms | 1,261.34 ms | timeout at 30 s | incomplete (3/4) |
| all | 59.59 ms | 318.74 ms | 5,375.20 ms | timeout at 30 s | incomplete (3/4) |

- Detections: default 315 / 1,257 / 5,027; government 364 / 1,463 / 5,860;
  all 627 / 2,511 / 10,049. Peak RSS at 256 KiB: default 111.0 MiB (79.8 at
  16 KiB), government 152.0 MiB (76.1), all 127.9 MiB (81.7).
- Faster than all three Session 6 runs at the completed sizes (default 16 KiB
  57.15 ms vs 134.91-137.37 ms; 256 KiB 1,860.87 ms vs 2,825.61-3,029.00 ms)
  and `all` 256 KiB completed (5,375.20 ms; Session 6 Runs 2-3 timed out).
  The 1 MiB case still times out for all presets, so no exponent is available
  and scaling remains superlinear (Session 5 exponents 1.44/1.52). No
  remediation was implemented (decision 5); no speedup is claimed.
- Detectors: all 29 returned 500/500. Medians: African 12.47-40.67 ms
  (`KENYA_NATIONAL_ID` 40.67); Middle East 14.83-48.31 ms
  (`JORDAN_NATIONAL_ID` 48.31); Asia-Pacific 13.88-42.88 ms
  (`AUSTRALIAN_MEDICARE` 16.70 ms, 33.40 ms/1k, 72.6 MiB;
  `THAILAND_NATIONAL_ID` 42.88 ms; `SOUTH_KOREAN_RRN` 36.75 ms); Central Asian
  `KAZAKHSTAN_IIN` 13.27 ms (26.53 ms/1k), 500 detections, 74.0 MiB. Peak RSS
  72.2-76.1 MiB.
- Adversarial (government, isolated): 1 MiB digit run 115.87 ms, 0; 2,500
  near-miss pairs 64.22 ms, 0; 1 MiB letter run 61.23 ms, 0; Middle East
  near-miss 1,250 repeats (271,250 bytes) 99.87 ms, 0; Asia-Pacific near-miss
  1,000 repeats (233,000 bytes) 98.67 ms, 0; peak RSS 60.8-74.0 MiB.
- Failure behaviour: oversized input blocked; error sanitized; redaction
  removed the synthetic email. All true.

### Audit follow-up (2026-12-27)

- Independent audit of initial Session 7 commit `7ec3658` found no blocking
  functional, security or merge issue. It re-ran the targeted suite (350
  passed), full core suite (41 files, 2,798 passed, 35 expected fail) and
  lint (158 files); compared `validateKazakhstanIIN` with an independent
  implementation on 39,813 checks from 20,000 synthetic prefixes (1,612
  second-cycle cases and 187 both-cycles-10 cases) with 0 mismatches;
  exercised label, separator, newline, continuation and word-boundary cases;
  and confirmed regex scans on 1 MiB inputs stay linear.
- Fixed in the audit-fix follow-up (same commit as the register and handover
  update): refreshed this register header to Session 7 / `b368a3d`; corrected
  the PR-body changeset count (Sessions 4-5 share one Asia-Pacific changeset);
  corrected the Law No. 223 Article 1(3) / Law No. 326-VIII citation;
  clarified the snapshot wording; updated handover baseline/ownership years
  (Sessions 2-7, Asia-Pacific and Central Asia); recorded the parenthetical
  "Individual identification number (IIN):" label limitation.
- Deferred suggestions (not changed): hoist the two weight arrays in
  `validateKazakhstanIIN` to module constants; add one validator test through
  the package-root re-export; add a tab/NBSP separator test row.

### Known flaky timing tests (Session 7 re-check)

- Branch full core suite: clean on this run (41 files, 2,798 passed, 35
  expected fail).
- Combined tree full run 1: the pattern agent's India UAN linear-scaling ratio
  failed once (20.76 vs < 10); isolated India file passed 3/3; full retry
  passed 50 files (3,747 passed, 35 expected fail).
- Combined tree isolated `tests/redaction-resource-limits.test.ts`: first run
  failed one ratio check (`scales roughly linearly with input size`, 11.59 vs
  < 10), then passed 31/31 twice (load average up to 1.62).
- Thresholds, assertions and coverage remain unchanged (decision 7 open).

## Session 8 — Consolidated PR #214 opened, CI/CodeQL watch (2026-12-28)

### Assignment

Recheck `origin/main` and the pattern agent branch; open ONE consolidated PR
against main on this branch (prepared title/body, 22 files, five patch
changesets for `@openredaction/core`, AI-assisted marking); run focused tests,
the full core suite and checks on the PR head; watch CI and CodeQL; keep
decisions 1-7 visible; update register and handover in the same commit as PR
follow-up work; report separately to the maintainer any exploitable
vulnerability (none found). No merge, main push, publish, tag, version bump or
workflow change.

### Status at session start

- `main` `85445e5` (`@openredaction/core` 2.0.10); branch
  `freebuff/574e07ce6dcae9ff480512fc` at `4156083`; pattern agent branch
  `freebuff/f90b48172fe920147d697392` at `b368a3d`.
- Open PRs: #206 and #213 (both Dependabot); open agent PRs: 0; limit 3.
  The pattern agent's single consolidated PR from `c5fecd0` was expected on
  2026-12-28.

### Remote recheck

- `origin/main` unchanged at `85445e5`: `git merge-tree --write-tree HEAD
  origin/main` exit 0 (no conflict).
- Pattern agent branch moved from `b368a3d` to `c5fecd0` by one commit,
  "feat(core): validate Hungarian tax ID and Russian SNILS (Session 7)"
  (13 files: `.changeset/europe-hungary-russia-validators.md`; coverage and
  design docs under `docs/pattern-research/` plus
  `docs/agent-handover/openredaction-pattern-coverage.md`;
  `packages/core/src/index.ts` (+2), `packages/core/src/validators/index.ts`
  (+114), `packages/core/src/patterns/international/eastern-europe.ts`
  (+45/-11; 56 lines changed);
  new tests `hungarian-tax-id-pattern.test.ts` and
  `russian-snils-pattern.test.ts`). No pattern agent PR was open at the
  Session 8 PR check.
- `git merge-tree --write-tree HEAD c5fecd0` conflicts remain only in
  `packages/core/src/index.ts` (validator export list) and
  `packages/core/src/patterns/international.ts` (validator imports; India
  block beside the Australian Medicare block); `validators/index.ts` and the
  pattern list auto-merge.

### Scratch integration check (Session 8)

- Detached scratch worktree `/tmp/or-integration-s8` from `4156083`;
  `git merge --no-edit origin-main/main` -> "Already up to date."; merge with
  `origin-pattern/s8` (`c5fecd0`) conflicted only in the two shared files.
- Keep-both resolution unchanged: sorted union of both validator export lists
  (now including Hungarian tax ID and Russian SNILS) and both validator import
  lists; pattern agent's India block kept; its duplicate old "Australian
  Medicare Number" comment dropped; updated Australian Medicare comment and
  block kept; `/**` markers restored. `validators/index.ts` and the pattern
  list auto-merged. Merge commit in scratch: `4d9b3ee` (not pushed).
- `bun install --frozen-lockfile` (832 packages); core `bun run lint` -> 169
  files, no fixes; `bun run build` -> build complete, both attw checks "No
  problems found"; `bun run typecheck` -> exit 0.
- Full core suite run 1 (load average 0.24): 52 files passed, 3,922 passed, 35
  expected fail (3,957 total), 11.57 s. Run 2 (load average 1.00): 52 files
  passed, 3,922 passed, 35 expected fail, 12.03 s. No timing failure.
- Isolated `tests/redaction-resource-limits.test.ts`: 31/31 passed on three
  consecutive runs. No assertion, threshold or coverage changed (decision 7
  open). The pattern agent's files were not edited.
- The scratch worktree was removed after the checks.

### Pull request #214 (opened 2026-12-28)

- Number and link: #214, https://github.com/sam247/openredaction/pull/214.
  Opened 2026-12-28 10:06 UTC via `cloud_git` (`created: true`), not draft,
  state open, left for maintainer review. Base `main` `85445e5`; code head
  `4156083`; 13 commits; 22 files (+7,213/-570); five patch changesets for
  `@openredaction/core`.
- Title (exact): **Harden Africa, Middle East, Asia-Pacific and Central Asia
  identifier validation**
- Body: the Session 7 draft with two changes: (1) Testing bullet updated to
  "Code head `4156083`: focused suites ... 600 passed; core suite 41 files,
  2,798 passed, 35 expected fail; lint (158 files), typecheck, build and both
  attw checks passed" and a bullet for the Session 8 recheck with `c5fecd0`;
  (2) AI-assisted section added:
  `## AI-assisted contribution` ("This contribution is AI-assisted: prepared
  and validated with Freebuff (AI coding agent) and an internal review pass.
  All checks listed above were run locally. Maintainer review, merging,
  versioning, and publishing remain with the maintainer.") with
  "🤖 Generated with Freebuff" and "Co-Authored-By: Freebuff
  <noreply@freebuff.com>", following PR #207.
- The first body sent at opening had a typo in the co-author email
  (`freffbuff`); re-sent the corrected full body through the connected GitHub
  update-pull-request tool at 10:09 UTC and verified the live PR body
  (`noreply@freebuff.com` present, typo absent, AI-assisted section present).
- No merge, push to main, publish, tag, version bump or workflow change. No
  pattern agent file changed.
- Live PR metadata after opening: `mergeable: true`, `mergeable_state:
  unstable`. The unstable state comes from the third-party Vercel commit
  status `failure` ("Deployment was blocked"; the same Vercel status appears
  on merged PR #207 head `0f675aa`), not from GitHub Actions. There are 0
  human reviews and 0 review comments; two bot issue comments exist: Vercel
  preview comment and an automated Codex pull-request review on `4156083`
  (completed, `has_any_findings: false`). No approval was requested.

### Checks on the PR head (`4156083`)

The workspace dependencies were restored after the environment restore with
`bun install --frozen-lockfile` (832 packages); the initial attempt failed with
exit 127 because `node_modules` was absent, then all checks passed:

- Focused suites `tests/africa-patterns.test.ts`,
  `tests/middle-east-patterns.test.ts`, `tests/asia-pacific-patterns.test.ts`,
  `tests/central-asia-patterns.test.ts`, `tests/validators.test.ts`: 5 files,
  600 passed.
- Full core suite: 41 files, 2,798 passed, 35 expected fail (2,833 total),
  6.48 s, exit 0; no timing failure on this run.
- Core `bun run lint` -> 158 files checked, no fixes, exit 0; `bun run build`
  -> build complete, both attw checks "No problems found", exit 0;
  `bun run typecheck` -> exit 0.
- No timing flake occurred in Session 8 on the PR head or combined tree;
  previous evidence remains recorded above and decision 7 stays open.

### CI and CodeQL (on code head `4156083`)

- Workflow runs triggered by the PR: **CI** run `52272448516` completed
  `success`; **CodeQL** run `52272448776` completed `success`.
- Check runs all completed `success`: Lint, Build, Test (Node 20), Test
  (Node 22), Test (Node 24), Test (Node 26), Consumer smoke (pack
  + npm/pnpm/yarn), Analyze, CodeQL, Vercel Preview Comments.
- Note: one `cloud_git` response briefly reported `checks: "failed"` while the
  jobs were finishing; the check-runs API and workflow-run API confirmed every
  job and both workflows completed `success`.
- A docs-only follow-up commit (this register and handover update) moves the
  PR head; it changes no code, tests, changesets or workflows.

### Bounded baseline (Session 8, PR head build)

One run on the PR head build (`dist` from `4156083`), 2026-12-28 (Node
v24.22.1, heap 256 MiB, 30,000 ms timeout per isolated case, median of 2-3
runs). Reproduction: `(cd packages/core && bun run build) && node
scripts/resource-baseline.mjs`. Exit 1 (three 1 MiB timeouts only).

| preset | 16 KiB | 64 KiB | 256 KiB | 1 MiB | exponent |
| --- | ---: | ---: | ---: | ---: | ---: |
| default | 66.90 ms | 577.64 ms | 2,661.32 ms | timeout at 30 s | incomplete (3/4) |
| government | 55.11 ms | 163.65 ms | 1,922.33 ms | timeout at 30 s | incomplete (3/4) |
| all | 157.51 ms | 652.86 ms | 6,604.49 ms | timeout at 30 s | incomplete (3/4) |

- Detections: default 315 / 1,257 / 5,027; government 364 / 1,463 / 5,860;
  all 627 / 2,511 / 10,049. Peak RSS at 256 KiB: default 111.0 MiB (79.5 at
  16 KiB), government 150.6 MiB (77.8), all 137.9 MiB (85.4).
- Slower than the Session 7 run at every completed size (default 16 KiB 66.90
  vs 57.15 ms, 256 KiB 2,661.32 vs 1,860.87 ms) under shared-VM load variance;
  all 256 KiB cases still complete and all 1 MiB cases time out, so no
  exponent is available and scaling remains superlinear (Session 5 exponents
  1.44/1.52). No remediation implemented (decision 5); no speedup claimed.
- Detectors: all 29 returned 500/500. Medians: African 14.20-79.03 ms
  (`SOUTH_AFRICA_ID` 79.03); Middle East 16.79-42.24 ms (`SAUDI_VAT_NUMBER`
  42.24); Asia-Pacific 14.30-34.26 ms (`JAPANESE_CORPORATE_NUMBER` 34.26,
  `AUSTRALIAN_MEDICARE` 30.46, `SOUTH_KOREAN_RRN` 14.30); Central Asian
  `KAZAKHSTAN_IIN` 17.96 ms (35.92 ms/1k), 500 detections, 74.7 MiB. Peak RSS
  71.7-75.3 MiB.
- Adversarial (government, isolated): 1 MiB digit run 140.99 ms, 0; 2,500
  near-miss pairs 57.78 ms, 0; 1 MiB letter run 56.52 ms, 0; Middle East
  near-miss 1,250 repeats (271,250 bytes) 124.37 ms, 0; Asia-Pacific near-miss
  1,000 repeats (233,000 bytes) 77.72 ms, 0; peak RSS 60.6-73.8 MiB.
- Failure behaviour: oversized input blocked; error sanitized; redaction
  removed the synthetic email. All true.

### Decisions, security and follow-up

- Maintainer decisions 1-7 remain open and visible in this register and the
  handover. Decision 2 remains implemented in Session 6 pending confirmation;
  decision 5 (scaling) not implemented; decision 7 (timing thresholds)
  unchanged; Session 8 observed no timing failure.
- No exploitable vulnerability was found in Session 8; no new regex, validator
  or code change was made in Session 8. PR #214 CI and CodeQL passed. Report
  any future finding privately per `SECURITY.md`; keep it out of the PR,
  register and public text.
- The Session 8 register/handover update is the PR follow-up commit (docs
  only); no human reviews or review comments existed at the time of writing
  (bot comments only: Vercel preview, and automated Codex review with no
  findings).

### Audit follow-up (2026-12-28)

- Independent audit of the Session 8 work found no blocking functional,
  security or merge issue. It checked the live PR #214 (title, body, 22 files,
  five changesets, AI-assisted section), all check runs and workflow runs,
  merge commit `4d9b3ee` and its keep-both resolution, the `/tmp/s8-*.log`
  evidence, and the Session 8 register/handover edits.
- Fixed in the audit-fix follow-up commit (docs only): corrected the pattern
  agent `eastern-europe.ts` diff counts to `+45/-11` (56 lines changed);
  recorded the live `mergeable_state: unstable` caused by the third-party
  Vercel "Deployment was blocked" status separately from passing GitHub
  Actions checks; recorded the automated Codex review on `4156083`
  (completed, no findings) and bot comments.
- Deferred suggestion (not changed): reduce repeated Session 8 facts across
  summary sections to cross-references (full detail stays in this Session 8
  section).

## Confirmed issues for future sessions

- **Status (2026-12-28):** the Session 2-7 fixes below are open for review in
  PR #214 and are not merged. "pending weekly PR" notes describe their
  pre-PR state.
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
- **Central Asia (fixed on Session 7 branch, pending weekly PR):**
  `KAZAKHSTAN_IIN` now enforces the official two-cycle mod-11 check digit,
  applies no birth-date check (the link to personal data was removed in 2013),
  accepts the official IIN, ИИН and ЖСН labels with same-line and value-boundary
  guards, and is covered by a 23-test Central Asia suite and 3 validator tests.
- **Asia-Pacific remaining:** Australia TFN, Singapore, the Philippines,
  Vietnam, Myanmar and the other Pacific/Central Asian patterns still need
  official checksum verification or dedicated tests. Session 6 fixed Australia
  Medicare (ADHA format, issue number 1-9, context; see Session 6); Session 7
  fixed Kazakhstan IIN (official check digit, no birth-date check; see Session
  7) and added the first Central Asia pattern suite. Still open: Australia TFN
  weights are not in the public ATO specification; Singapore NRIC checksum is
  not published by ICA; Philippines UMID and PhilSys have no published check
  digit/structure; Vietnam CCCD's current law (Law on Identification 2023
  Article 12) sets only 12 digits, and Decree 137/2015 / Circular 59/2021
  expired 1 July 2024; Indonesia NPWP for resident individuals is NIK (already
  covered by `INDONESIA_NIK`), with `0` + old 15 digits for others; Myanmar NRC
  code tables are not in an accessible official source. South Korea RRN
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
  runs vs 35-66 ms), consistent with shared-VM load variance. Session 7
  completed 16, 64 and 256 KiB for all presets (default 57.15 -> 1,860.87 ms,
  government 25.57 -> 1,261.34 ms, `all` 59.59 -> 5,375.20 ms) and timed out
  at 1 MiB for all presets, so no exponent was computed; timings were faster
  than the Session 6 runs at completed sizes (load variance), no speedup is
  claimed. The hotspot and indexed-lookup remediation proposal are in the
  Session 2 baseline section; not implemented (decision 5).
- **Known flaky timing tests (`tests/redaction-resource-limits.test.ts`):**
  Session 5 saw `no pattern is super-linear on dots` ("EMAIL: 170ms" vs
  150 ms) and ratio 10.21 / 10.82 vs < 10; the combined-tree Session 6
  integration first run saw "EMAIL: 264ms" vs 150 ms and passed isolated and
  on retry. In the Session 6 audit-fix period under shared-VM load (load
  average about 2.64) the timing checks failed repeatedly on the branch and
  combined tree (EMAIL dot/hyphen scans 160-268 ms; 5,180-6,016 ms vs 3,000 ms;
  ratios 10.90-18.68 vs < 10; 2,232 ms vs 2,000 ms; one 5,000 ms timeout),
  while all other core tests passed and the combined timing file still passed
  31/31 in isolation. In Session 7 the branch full suite passed (2,798 passed,
  35 expected fail); the combined-tree full run 1 failed the pattern agent's
  `india-identifiers.test.ts` India UAN linear-scaling ratio once (20.76 vs
  < 10; isolated India file passed 3/3), the full retry passed 50 files (3,747
  passed, 35 expected fail), and the combined isolated timing file failed one
  ratio check (11.59 vs < 10) before passing 31/31 twice (load average
  0.87-1.62). Thresholds and assertions are unchanged; a known-issue comment
  records the evidence. Maintainer decision 7 asks how to make the timing
  checks stable without weakening coverage.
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
- **Kazakhstan IIN (fixed on Session 7 branch, pending weekly PR):**
  `KAZAKHSTAN_IIN` now enforces the official two-cycle mod-11 check digit,
  applies no birth-date check (current Order No. 521 of 29 June 2023 and
  Decree No. 853 of 2013 removed the date/sex link; a date mismatch is not an
  error), and matches the official IIN, ИИН and ЖСН labels with same-line and
  value-boundary guards. Remaining limitations: Order 521 prints the formula
  and second weight row but not the first weight row (1-11) or the
  both-cycles-10 rule, which come from the 2003 programme as amended by Decree
  No. 352 of 2007;   the new e-resident IIN category (Law No. 326-VIII, in force
  25 August 2026) has no separately described format in the sources reviewed;
  spelled-out "Individual identification number" labels are not matched, and
  parenthetical forms such as "Individual identification number (IIN):
  991301000014" fail because of ")" after the abbreviation.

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
  (Session 3), New Zealand IRD / Japan My Number (Session 4), Thailand /
  Malaysia / South Korea RRN (Session 5), Australian Medicare (Session 6) and
  Kazakhstan IIN (Session 7) are corrected. Remaining: Kuwait's comment still
  mentions a check digit that is not enforced. No README or site docs edits
  were made in Sessions 2-8.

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
   of 2026-12-28 or a later batch. Session 7 baseline completed 16-256 KiB for
   all presets and timed out at 1 MiB for all presets; no remediation
   implemented. Session 8 PR-head baseline also completed 16-256 KiB for all
   presets and timed out at 1 MiB for all presets (slower than Session 7 under
   shared-VM load; no speedup claimed); no remediation implemented.
6. Keep `JAPANESE_CORPORATE_NUMBER` (a public business identifier published
   freely by the National Tax Agency) in the opt-in international/government
   patterns, or exclude public business identifiers from PII detection?
7. Timing tests in `tests/redaction-resource-limits.test.ts` fail intermittently
   on the shared VM (Session 5: EMAIL dot scan 170 ms vs 150 ms, ratios 10.21 /
   10.82 vs < 10; Session 6: EMAIL scans 160-268 ms, 5,180-6,016 ms vs 3,000 ms,
   ratios 10.90-18.68 vs < 10, 2,232 ms vs 2,000 ms, one 5,000 ms timeout; the
   combined timing file still passed 31/31 isolated after the post-audit run;
   Session 7: combined-tree isolated ratio 11.59 vs < 10 once, then 31/31
   twice, and the pattern agent's India UAN ratio 20.76 vs < 10 once, passed
   isolated 3/3; Session 8: PR-head full suite clean, combined-tree full suite
   clean twice, isolated timing file 31/31 three times, no timing failure
   observed). Should the maintainer keep the current wall-clock thresholds,
   raise the per-pattern budget, or switch to process CPU time / a control
   baseline? Thresholds and coverage were not changed in Sessions 6-8.

## Security findings

- No confirmed exploitable vulnerability in Sessions 2-8. PR #214 CI and
  CodeQL checks passed on code head `4156083`; no code change or new security
  finding in Session 8. No public GitHub
  security advisories were found in the Session 1 check. Session 3, Session 4,
  Session 5, Session 6 and Session 7 regexes are bounded literal/digit patterns
  (with fixed or short lookarounds for number boundaries) and the new
  validators are linear; no catastrophic backtracking or unbounded allocation
  was found in review or in the bounded baseline. The Session 7
  `KAZAKHSTAN_IIN` regex uses fixed label alternatives (IIN/ИИН/ЖСН) and
  bounded lookarounds, and its validator is a two-pass linear checksum. The Session 5 adversarial block exposed a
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

1. PR #214 (opened 2026-12-28,
   https://github.com/sam247/openredaction/pull/214) is open for maintainer
   review: monitor reviews, CI and CodeQL, and answer comments. Do not merge,
   push to main, publish, tag or bump versions. Next session: recheck PR #214
   state and checks; recheck `origin/main` and the pattern agent branch (their
   consolidated PR from `c5fecd0` was not yet open at the Session 8 check) and
   rerun the scratch integration check if either head moved. Keep the 22-file
   scope and five patch changesets until review requests changes.
2. Resource-scaling remediation: approve and implement the indexed overlap
   lookup, add regression coverage, and rerun the bounded baseline; target
   near-linear scaling and the `all` 1 MiB case under 30 seconds (Session 5
   exponents 1.44 / 1.52; Session 6-8 runs incomplete with 1 MiB timeouts for
   all presets).
3. Middle East follow-up: Kuwait Civil ID check-digit research; recheck whether
   official Saudi/UAE/Israel check-digit texts are published; official
   checksum research for Qatar, Bahrain, Oman, Jordan and Lebanon; any official
   UAE trade licence format. Generic "national ID" context hardening is done
   (Session 6).
4. Asia-Pacific and Central Asia remaining: verify/complete checksums, dates
   and context for the other regional patterns (Australia TFN, Singapore NRIC,
   Philippines UMID, Vietnam CCCD, Myanmar NRC, Pacific and other Central
   Asian patterns). Kazakhstan IIN was fixed in Session 7; open questions from
   Session 5: South Korea RRN foreigner/overseas sex digits 5-8, Thailand
   first-digit categories, Malaysia serial/gender digit. India Aadhaar is
   complete in merged PR #208; India PAN and other India patterns belong to
   the pattern agent's unmerged branch.
5. Cross-country generic context: "Peru DNI" vs "Argentina DNI", generic
   "Cédula", and generic "national ID" in non-Middle-East patterns; decide
   disambiguation approach.
6. Adversarial testing: Unicode normalization, fullwidth digits, zero-width
   characters, unusual whitespace, nested/overlapping entities, large inputs.
7. Flaky timing tests: maintainer decision 7 on wall-clock thresholds in
   `tests/redaction-resource-limits.test.ts`; report the pattern agent's
   India UAN wall-clock ratio check (observed once on the combined tree in
   Session 7, passed isolated 3/3; combined tree clean in Session 8) to the
   maintainer/pattern agent.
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
- Kazakhstan IIN validation (Session 7, 2026-12-27): official two-cycle mod-11
  check digit enforced, obsolete birth-date check removed, official IIN, ИИН
  and ЖСН labels with same-line and value-boundary guards, 23-test Central Asia
  suite, 3 validator tests, baseline extended to 29 detectors (Kazakhstan IIN
  detector 13.27 ms, 500/500, 74.0 MiB), consolidated PR title/body prepared,
  scratch integration with main `85445e5` and pattern agent `b368a3d`
  completed (keep-both resolution exercised; lint 167 files, typecheck, build
  and full retry 50 files, 3,747 passed, 35 expected fail; timing-only
  failures once each in the India UAN ratio and the isolated combined timing
  file, both passed isolated/on retry).
- Consolidated PR #214 opened and verified (Session 8, 2026-12-28): main
  `85445e5` unchanged and pattern agent branch `c5fecd0` rechecked; scratch
  integration merge `4d9b3ee` passed lint (169 files), typecheck, build and
  the full suite twice (52 files, 3,922 passed, 35 expected fail) plus the
  isolated timing file 31/31 three times; PR #214 opened with 22 files, five
  patch changesets and the AI-assisted section; PR-head focused suites 600
  passed, full suite 41 files, 2,798 passed, 35 expected fail, lint (158
  files), build and typecheck passed; CI and CodeQL completed success; baseline
  rerun on the PR head build (all 29 detectors 500/500, five adversarial cases
  0 detections, three 1 MiB timeouts only); decisions 1-7 remain visible and
  open; no exploitable vulnerability found.
