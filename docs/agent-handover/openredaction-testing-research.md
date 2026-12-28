# Agent Handover — OpenRedaction Testing and Research

GitHub handover record for the permanent OpenRedaction Testing and Research
Agent. Update this file as part of normal work. Do not store private
information, credentials, or unpublished security details here.

## Handover summary

- **Agent name:** OpenRedaction Testing and Research Agent
- **Runtime:** Freebuff AI coding agent (AI-assisted)
- **Repository:** `sam247/openredaction`
- **Active branch:** `freebuff/574e07ce6dcae9ff480512fc`
- **Latest completed batch commit:** Session 8 consolidated PR opened and
  verified: the commit that adds this handover (2026-12-28) on the working
  branch (PR #214 opened, AI-assisted section, PR-head checks, CI and CodeQL
  green, Session 8 register and handover update; code unchanged from
  `4156083`).
  The handover cannot contain the hash of the commit that adds it; find the
  batch with
  `git log --oneline -- docs/agent-handover/openredaction-testing-research.md`.
  Previous completed batches: Session 7 Kazakhstan IIN validation and PR
  preparation (`7ec3658` plus audit-fix follow-up `4156083`, 2026-12-27);
  Session 6 Middle East context pass, Australian Medicare and PR integration
  check `b0f8311` plus audit-fix follow-up (2026-12-26); Session 5 Asia-Pacific
  remainder `6b8e144` with audit-fix follow-up (2026-12-25); Session 4
  Asia-Pacific `514ce5a` with audit-fix follow-up (2026-12-24); Session 3
  Middle East `f3cf3e2` with audit-fix follow-up `235fa18` (2026-12-23);
  Session 2 Africa `696c4d0` with `f45a579` (2026-12-22); Session 1 merged in
  `61f8f59`.
- **Current follow-up batch:** Session 8 (2026-12-28): rechecked `main`
  `85445e5` (unchanged) and pattern agent branch `c5fecd0` (advanced from
  `b368a3d`); scratch integration merge `4d9b3ee` passed lint (169 files),
  build, typecheck and full suite twice (52 files, 3,922 passed, 35 expected
  fail) and isolated timing file 31/31 three times; opened PR #214 with the
  prepared title/body (22 files, five patch changesets) plus AI-assisted
  section; PR-head checks (focused 600 passed, full 41 files/2,798 passed/35
  expected fail, lint/build/typecheck) and CI/CodeQL green; register and
  handover updated in this docs-only commit.
- **Date of completed batch:** 2026-12-28 for Session 8; 2026-12-27 for
  Session 7; 2026-12-26 for Session 6; 2026-12-25 for Session 5; 2026-12-24
  for Session 4; 2026-12-23 for Session 3; 2026-12-22 for Session 2;
  2026-12-21 for merged PR #207.
- **Base commit inspected:** `85445e5` (`main`, `@openredaction/core` 2.0.10).
  The branch was synced to main by merge commit `0e5b960` before Session 3
  edits; main did not change during Sessions 4-8. `git merge-tree --write-tree
  HEAD origin/main` is clean (exit 0). Pattern agent branch inspected at
  `c5fecd0` in Session 8; scratch integration check passed all checks and the
  full suite twice (see Coordination). PR #214 is open against main.
- **Research register:**
  [docs/RESEARCH_REGISTER.md](../RESEARCH_REGISTER.md)
- **Handover record:**
  `docs/agent-handover/openredaction-testing-research.md`
- **Routine cadence:** Daily at 10:00 UK time. The Pattern Research & Coverage
  Manager runs at 11:00 UK time.
- **Contribution limit:** At most one consolidated pull request per agent per
  week; maximum three outstanding agent-generated pull requests. PR #207 was
  merged in the week of 2026-12-21. PR #214, opened 2026-12-28, is this
  agent's single consolidated PR for the week of 2026-12-28; do not open a
  second routine PR while PR #214 is open.

## Standing instructions applied

Both standing updates remain in force and are recorded in
[docs/RESEARCH_REGISTER.md](../RESEARCH_REGISTER.md) under **Standing operating
instructions**:

1. **Weekly handover and contribution management:** dedicated working branch,
   persistent register, this GitHub handover record, records of completed and
   pending contributions, one consolidated pull request per agent per week,
   coordination with the 11:00 Pattern Research & Coverage Manager, private
   security reporting, and unchanged release restrictions.
2. **Resource consumption and algorithmic complexity testing:** bounded,
   isolated processes with strict timeouts and memory limits, reproducible
   baselines and relative scaling measurements. Baselines were run in Sessions
   2-8; results are in the register and summarized below.

## Contribution status

- **Completed and merged (Session 1):** PR #207 merged as `61f8f59` (head
  `0f675aa`) on 2026-12-21. It added Latin American check-digit validation,
  classification fixes, 77 regression tests, a patch changeset, and the
  register. Releases `openredaction@2.0.8` and `openredaction@2.0.9` were
  published. Latin American fixes and the maintainer DNI boundary commit
  `22b5b27` are present in main.
- **Completed and merged (pattern agent):** PR #208 merged as `370bb8a` on
  2026-12-21 at 13:52:54 UTC (Aadhaar Verhoeff validation and coverage
  registers). No Africa overlap. PR #211 merged at `2ab2333`.
- **Main advanced during Session 3:** PR #210 (community name false-positive
  fixes) merged at `c8d15e7`; release PR #212 merged at `85445e5` (release
  commit `31a2550`), publishing `openredaction@2.0.10` for eight packages.
  `@openredaction/core` is 2.0.10. The session brief listed 2.0.9; the observed
  remote tags and package version are 2.0.10.
- **Open for review: PR #214 (2026-12-28):**
  https://github.com/sam247/openredaction/pull/214 — one consolidated PR for
  Sessions 2-7 (Africa, Middle East, Asia-Pacific, Central Asia): 22 files
  against main `85445e5`, five patch changesets for `@openredaction/core`,
  prepared title and body plus AI-assisted section; code head `4156083`;
  not draft; CI and CodeQL passed. Maintainer review, merge, versioning and
  publishing remain with the maintainer.
- **In PR #214 (Session 7 work):** commit adding the Session 7 handover:
  `KAZAKHSTAN_IIN` now enforces the official two-cycle mod-11 check digit
  (primary weights 1-11; secondary 3-11,1,2 when 10; both-cycles-10 rejected),
  applies no birth-date check (the link to personal data was removed in 2013),
  and matches the official IIN, ИИН and ЖСН labels with same-line and
  value-boundary guards; new 23-test Central Asia suite and new shared
  `validateKazakhstanIIN` (validators 98 -> 101 tests); baseline extended to
  29 regional detectors (Kazakhstan IIN 13.27 ms, 500/500, 74.0 MiB); fifth
  patch changeset; consolidated PR title/body, file list and changeset type
  recorded in the register; PR not opened in Session 7 (opened as PR #214 in
  Session 8).
- **In PR #214 (Session 6 work):** initial commit `b0f8311` plus
  audit-fix follow-up: all ten non-VAT Middle East identifier contexts hardened
  (generic "national ID" removed; over-broad Oman/Qatar/Saudi tokens removed;
  word-boundary country tokens added; official `Türkiye` and `TR Identity
  Number` labels supported); the `OMAN_CIVIL_ID` generic-context baseline false
  positive is fixed and covered by a passing regression test;
  `AUSTRALIAN_MEDICARE` now enforces the ADHA v5.1 format (10 digits, first
  digit 2-6, weights 1,3,7,9,1,3,7,9 modulo 10, issue number 1-9; compact or
  printed 4-5-1 single ASCII-space grouping only) and Australia/AU/Medicare
  context; Middle East suite 144 -> 167 tests, Asia-Pacific 206 -> 226 tests,
  validators 96 -> 98 tests, targeted 491 passed; an updated changeset, the
  known flaky timing test record (thresholds unchanged), and a baseline
  extended to 28 regional detectors.
- **In PR #214 (Session 5 work):** initial commit `6b8e144` plus
  audit-fix follow-up add `THAILAND_NATIONAL_ID` MOD 11 validation with official
  1-4-5-2-1 hyphen/ASCII-space grouping and Thai context, `MALAYSIA_MYKAD`
  calendar date and official JPN state/country place-of-birth code validation
  with no check digit (JPN publishes none; the serial and final digit are not
  checked), `SOUTH_KOREAN_RRN` date and sex/century digit validation with the
  retired pre-2020 check digit removed, the 206-test Asia-Pacific suite (up
  from 100), 7 validator tests, an extended baseline (27 regional detectors,
  five adversarial cases), updated patch changeset, register and handover.
- **In PR #214 (Session 4 work):** initial commit `514ce5a` plus
  audit-fix follow-up add official Japan My Number check digit enforcement, the
  new 13-digit Japan Corporate Number pattern, New Zealand IRD modulus-11 with
  the 2026 range and leading-zero form, Indonesia NIK province/NIT/date/female-
  offset validation (no published check digit), the 100-test Asia-Pacific
  suite, 12 validator tests, boundary hardening (full-width colon, attached
  and newline guards, `IRD No.`), an extended baseline (24 regional detectors,
  five adversarial cases), a patch changeset, register and handover.
- **In PR #214 (Session 2 and 3 work):** `696c4d0` plus `f45a579`
  (Africa: South Africa and Egypt validation, context fixes, 83-test suite,
  baseline harness) and `f3cf3e2` plus `235fa18` (Middle East: Saudi/UAE/
  Israel/Turkey checksums, Saudi VAT and UAE TRN patterns, 144-test suite with
  1 expected-fail guard, 12 validator tests). Keep all six batches (Sessions
  2-7) in the one consolidated PR (#214).
- **Open agent-generated PRs:** 1 (PR #214, this agent).
- **On hold:** any second routine PR while PR #214 is open; resource-scaling
  remediation pending maintainer decision 5; confirming the Session 6
  direction on generic "national ID" removal from Middle East contexts
  (implemented per the Session 6 assignment; decision 2); Venezuelan RIF
  decision 1; README/docs decision 4; placement of the public Japanese
  Corporate Number pattern pending decision 6; timing-threshold changes in
  `tests/redaction-resource-limits.test.ts` pending decision 7; bare
  Cédula/DNI changes pending decision 3; Europe and India work belonging to
  the pattern agent.
- **Coordination:** the pattern agent branch
  `origin/freebuff/f90b48172fe920147d697392` is at `b368a3d` (unmerged, no PR),
  advanced from `a567404` by Europe batches (Netherlands/Poland/Spain,
  Italy/Bulgaria and audit fixes), India identifiers and, after `6db0ef1`, a
  docs-only commit ("docs: clear Europe triage and design next Europe
  validators", 7 files under `docs/pattern-research/` and
  `docs/agent-handover/openredaction-pattern-coverage.md`; no code change).
  Their validators
  include `validateDutchBSN`, `validateGermanTaxId`,
  `validateFrenchSocialSecurity`, `validateItalianFiscalCode`,
  `validatePolishPESEL`, `validateSpanishDNI`, `validatePAN` and the Indian
  EPIC/driving licence/passport/ABHA/UAN validators. Their tests include
  `german-tax-id-pattern.test.ts`, `french-social-security-pattern.test.ts`,
  `india-identifiers.test.ts`, `pan-pattern.test.ts` and the Europe batch
  tests. The pattern agent owns India and Europe; this agent owns the
  Asia-Pacific and Central Asia batches. Sessions 4-8 did not edit
  `docs/pattern-research/*`,
  `docs/agent-handover/openredaction-pattern-coverage.md`,
  `scripts/build-pattern-coverage-register.ts`, their tests or their new
  validators. Session 6 performed the integration check in a scratch worktree
  (detached, not the working branch): merged the Session 6 snapshot
  `d86d22f` with `origin/main` (already up to date) and `6db0ef1`; kept both
  sides in `packages/core/src/index.ts` (validator export list) and
  `packages/core/src/patterns/international.ts` (validator imports; Indian
  block beside the updated Australian Medicare comment);
  `validators/index.ts` and the `internationalPatterns` list auto-merged.
  Merge commit `737618a`; combined core lint (166 files), typecheck and build
  (both attw checks OK) passed; core suite 49 files, first run 3,711 passed +
  1 known timing flake, isolated rerun 31/31, full retry 3,712 passed and 35
  expected fail (3,747 total). After the audit-fix follow-up, a fresh scratch
  snapshot `dbab51e` merged with `origin/main` and `6db0ef1` as `3473a18`;
  lint (166 files), typecheck and build passed; all non-timing tests passed
  (3,718 passed, 35 expected fail on retry; 3 timing failures) and the timing
  file passed 31/31 isolated. The merged trees were not pushed and no PR was
  opened; the scratch worktree was removed. Their generated coverage register
  does not list Session 3/5/6/7 patterns; do not edit it in this batch.
  Session 7 performed a fresh scratch integration check: work-tree snapshot
  `6776a65` (before the register/handover update) merged with `origin/main`
  (already up to date) and `b368a3d` as `726ad05`;
  keep-both resolution in the same two files (sorted union of validator export
  and import lists; India block kept; duplicate old Australian Medicare
  comment dropped); `validators/index.ts` and the pattern list auto-merged;
  core lint (167 files), typecheck and build passed; full suite run 1: 50
  files, one failure in their `india-identifiers.test.ts` India UAN wall-clock
  ratio (20.76 vs < 10; 3,746 passed, 35 expected fail; 3,782 total), isolated
  India file 3/3 (248 tests each), full retry 50 files passed (3,747 passed, 35
  expected fail); combined isolated timing file failed one ratio (11.59 vs
  < 10) and passed 31/31 twice. Their India UAN test is a wall-clock ratio
  check of the same class as the known timing flake; report it to the
  maintainer/pattern agent (this agent did not edit their file). No merged
  tree pushed, no PR opened; scratch worktree removed.
  Session 8 reran the scratch integration check against pattern agent head
  `c5fecd0` (advanced from `b368a3d` by "feat(core): validate Hungarian tax ID
  and Russian SNILS (Session 7)", 13 files: one patch changeset, pattern
  research docs and coverage handover, `index.ts` (+2), `validators/index.ts`
  (+114), `eastern-europe.ts` (+45/-11; 56 lines changed), and two new
  tests; no PR open at the
  Session 8 PR check). Detached scratch worktree from `4156083` merged with
  `origin/main` (already up to date) and `c5fecd0` as `4d9b3ee`; keep-both
  resolution unchanged in the same two files (sorted union of validator export
  and import lists, including Hungarian tax ID and Russian SNILS; India block
  kept; duplicate old Australian Medicare comment dropped; updated Australian
  Medicare block kept; `/**` restored); `validators/index.ts` and the pattern
  list auto-merged. Lint (169 files), build (attw OK) and typecheck passed;
  full suite run 1: 52 files, 3,922 passed, 35 expected fail (3,957 total),
  11.57 s; run 2: 52 files, 3,922 passed, 35 expected fail, 12.03 s; isolated
  timing file 31/31 three times; no timing failure. No merged tree pushed, no
  pattern agent file edited; scratch worktree removed.

## Pages or records changed

### Session 8 PR follow-up (docs-only commit adding this handover, 2026-12-28)

- No code, test, changeset, script or workflow file changed in Session 8
  (code head remains `4156083`).
- `docs/RESEARCH_REGISTER.md` — Session 8 record: status, main/pattern branch
  recheck, scratch integration merge `4d9b3ee`, PR #214 record (number, link,
  title, body changes, AI-assisted section, typo fix), PR-head checks,
  CI/CodeQL results, Session 8 bounded baseline, decision 5/7 updates,
  security status, next priorities, completed areas and contribution table.
- `docs/agent-handover/openredaction-testing-research.md` — this handover:
  Session 8 summary, PR #214 status, coordination update, validation record,
  baseline summary, approvals and hold list.
- PR #214 body updated through the connected GitHub tool at 10:09 UTC to the
  corrected final text (AI-assisted section added; co-author email typo
  fixed; Testing bullet refreshed for Session 8).
- Audit-fix follow-up commit (docs only): corrected the pattern agent
  `eastern-europe.ts` diff counts to `+45/-11` (56 lines changed), recorded
  the live `mergeable_state: unstable` from the third-party Vercel "Deployment
  was blocked" status separately from GitHub Actions success, recorded the
  automated Codex review (no findings) and added the Session 8 audit note.

### Session 7 batch (commit adding this handover, 2026-12-27)

- `packages/core/src/validators/index.ts` — added `validateKazakhstanIIN`
  (12 digits; primary weights 1-11 modulo 11; secondary weights 3-11,1,2 when
  the first result is 10; reject if 10 in both cycles; compare with digit 12;
  no date or sex check). Comments cite Order No. 521 of 2023, Decree No. 565
  of 2003 as amended by Decree No. 352 of 2007, Decree No. 853 of 2013 and the
  Ministry statement that a date mismatch is not an error.
- `packages/core/src/patterns/international/central-asia.ts` — `KAZAKHSTAN_IIN`
  now uses `validateKazakhstanIIN`; comment corrected; regex
  `(?<![\p{L}\p{N}_])(?:IIN|ИИН|ЖСН)(?:[^\S\r\n]|-)?(?:NO\.?|NUM|NUMBER)?(?:[^\S\r\n]|-)?[:#№]?[^\S\r\n]*(\d{12})(?![\p{L}\p{N}_-])(?![^\S\r\n]*(?:-[^\S\r\n]*)?\d)`
  with `giu` flags (same-line label/value, optional official separators,
  literal label boundaries, longer/continued-number guards); context adds
  `\biin\b` and `иин`.
- `packages/core/src/index.ts` — re-exported `validateKazakhstanIIN` (conflict
  site with the pattern agent).
- `packages/core/tests/central-asia-patterns.test.ts` — new 23-test suite:
  non-date prefixes (month 00 and 13), second-cycle value, IIN/IIN No./IIN#/
  IIN NO., Russian `ИИН`, lowercase `иин №`, Kazakh `ЖСН`; rejects wrong
  check digits, both-cycles-10, 11/13 digits, hyphen/space continuations,
  newline split, label inside Latin/Cyrillic words, missing or unrelated
  label; redaction and government-category membership.
- `packages/core/tests/validators.test.ts` — 98 -> 101 tests: valid (including
  second cycle), no birth-date requirement, rejections (wrong check digits,
  both-cycles-10, lengths, letters, empty).
- `packages/core/tests/redaction-resource-limits.test.ts` — appended Session 7
  timing evidence to the known-issue comment; thresholds and assertions
  unchanged.
- `scripts/resource-baseline.mjs` — added `CENTRAL_ASIA_TYPES` with the
  `KAZAKHSTAN_IIN` fixture (`IIN: 991301000014`, 29 regional detectors total)
  and a "Central Asian detectors" section; header comment updated.
- `.changeset/validate-kazakhstan-iin.md` — patch changeset for
  `@openredaction/core` (fifth patch changeset on the branch).
- `docs/RESEARCH_REGISTER.md` — Session 7 record: status, gap selection,
  sources, defects, changes, test results, PR preparation (title, body, files,
  changeset type), integration/timing evidence, baseline table, decisions and
  priorities updates.
- `docs/agent-handover/openredaction-testing-research.md` — this handover.

### Session 6 batch (initial commit `b0f8311` plus audit-fix follow-up, 2026-12-26)

- `packages/core/src/patterns/international/middle-east.ts` — hardened context
  for all ten non-VAT Middle East identifiers: removed generic "national ID"
  from UAE, Saudi, Israel, Turkey, Qatar, Kuwait, Bahrain, Oman, Jordan and
  Lebanon; removed "kingdom" (Saudi), "resident permit" (Qatar), "civil ID"
  (Oman); bounded country/token regexes (`\boman(?:i)?\b`,
  `\bqatar(?:i)?\b`, `\bcpr\b`, `\bqid\b`, `\bpaci\b`, `\btc\b`,
  `\bt\.c\.(?![\w.])`, etc.); Oman requires Oman/Omani/Muscat or
  "Civil Status"/"Civil number"; Kuwait keeps "Civil ID" as the published
  PACI/OECD name; comments updated with official naming. Audit fix: `TURKEY_ID`
  also accepts `t[uü]rkiye` and word-bounded `tr` (UNESCAP "TR Identity
  Number").
- `packages/core/src/validators/index.ts` — added `validateAustralianMedicare`
  (10 digits, first digit 2-6, weights 1,3,7,9,1,3,7,9 modulo 10, issue number
  1-9); audit fix restricts input to compact 10 digits or printed 4-5-1 single
  ASCII-space grouping and strips spaces only.
- `packages/core/src/patterns/international.ts` — `AUSTRALIAN_MEDICARE` now uses
  `validateAustralianMedicare`, requires `\bau\b|australia|australian|medicare`
  context, and matches only `\b([2-6]\d{9}|[2-6]\d{3} \d{5} \d)\b` (audit
  fix); comment/description corrected; import updated.
- `packages/core/src/index.ts` — re-exported `validateAustralianMedicare`.
- `packages/core/tests/middle-east-patterns.test.ts` — extended from 144 to 167
  tests: generic-context rejection for all ten patterns, Oman substring and
  generic "Civil ID" rejections, Omani/Civil Status/Civil number valid cases,
  the cross-country generic-label guard converted from `it.fails` to a passing
  test, an IRD-beside-"Thai national ID" regression for `OMAN_CIVIL_ID`, and
  audit rows for `TR Identity Number`, `Türkiye`, `Republic of Türkiye` and a
  `Transaction` boundary rejection.
- `packages/core/tests/asia-pacific-patterns.test.ts` — extended from 206 to
  226 tests with an Australian Medicare block (ADHA example `2123 45670 1`,
  synthetic value, issue number 9, wrong check digit/first digit/issue number
  0/shape/context, newline/tab/double-space/partial-grouping rejections,
  longer-number guard, redaction, classification and resource near-miss).
- `packages/core/tests/validators.test.ts` — added 2 tests for
  `validateAustralianMedicare` (96 -> 98 tests), including audit assertions
  for issue 9 and newline/tab/double-space/partial-grouping rejection.
- `packages/core/tests/redaction-resource-limits.test.ts` — added a known-issue
  comment recording flaky wall-clock checks (Sessions 5-6 evidence); thresholds,
  assertions and coverage unchanged.
- `.changeset/harden-middle-east-context-and-australian-medicare.md` — patch
  changeset for `@openredaction/core`.
- `scripts/resource-baseline.mjs` — added `AUSTRALIAN_MEDICARE` fixture and
  detector (27 -> 28 regional detectors); restored the Asia-Pacific near-miss
  label "Thai national ID" and added a Medicare near-miss line (233,000 bytes);
  added generic "National ID" and "Civil ID" lines to the Middle East near-miss
  block (271,250 bytes).
- `docs/RESEARCH_REGISTER.md` — Session 6 record: sources, defects, changes,
  test results, integration steps/results, flaky-test evidence, baseline tables,
  decisions update (decision 2 implemented; decision 7 added), priorities.
- `docs/agent-handover/openredaction-testing-research.md` — this handover.

### Session 5 batch (initial commit `6b8e144` plus audit-fix follow-up,
2026-12-25)

- `packages/core/src/validators/index.ts` — added
  `validateThailandNationalID` (13 digits, weights 13..2 from the left,
  `(11 - sum mod 11) mod 10`, first digit unrestricted for 00-prefixed foreign
  worker numbers), private `isMalaysiaPlaceOfBirthCode` and
  `validateMalaysiaMyKad` (12 digits, calendar date, JPN place-of-birth code
  ranges, no check digit), and `validateSouthKoreanRRN` (13 digits, sex/century
  digit 1-4, calendar date with 1900s/2000s century, no check digit).
- `packages/core/src/index.ts` — re-exported all three validators.
- `packages/core/src/patterns/international/southeast-asia.ts` —
  `THAILAND_NATIONAL_ID` enforces the validator, accepts compact, 1-4-5-2-1
  hyphen and single ASCII-space grouping, rejects attached/spaced/newline/tab/
  non-breaking-space runs, requires Thai/ID context; `MALAYSIA_MYKAD` enforces
  the validator,
  accepts compact or 6-2-4 hyphenated values, requires
  Malaysia/MyKad/Kad Pengenalan context, and rejects generic IC/national ID and
  Singapore NRIC context; comments updated.
- `packages/core/src/patterns/international.ts` — `SOUTH_KOREAN_RRN` enforces
  the validator, context
  `korea|korean|주민등록번호|\brrn\b|resident registration number`, accepts
  compact or 6-7 hyphenated values, rejects attached/spaced/newline grouping;
  import updated.
- `packages/core/tests/asia-pacific-patterns.test.ts` — extended from 100 to
  206 tests (192 initial + 14 audit-fix cases) with Thailand, Malaysia and
  South Korea blocks (official and synthetic fixtures, 00-prefixed Thai
  foreign-worker number, place-code range boundaries, leap-day dates, retired
  checksum, sex digit 2, tab/non-breaking-space grouping rejection, value
  boundaries, context and redaction, classification/integration, 150 near-miss
  lines per pattern including 7 Asia-Pacific patterns under 1,000 ms).
- `packages/core/tests/validators.test.ts` — added 7 tests for the three new
  validators (89 -> 96 tests in the file).
- `.changeset/harden-asia-pacific-id-validation.md` — updated patch changeset
  for `@openredaction/core`.
- `scripts/resource-baseline.mjs` — added three Asia-Pacific detectors (24 ->
  27 regional detectors), fixture entries, three near-miss lines to the
  Asia-Pacific adversarial block (194,000 bytes; Thai near-miss label "Thai
  ID" avoids unlocking the existing Oman pattern through generic "national ID"
  context).
- `docs/RESEARCH_REGISTER.md` — Session 5 record, official sources, defects,
  branch readiness and conflict forecast, baseline table/comparison, counts,
  decisions and priorities.
- `docs/agent-handover/openredaction-testing-research.md` — this handover.

### Session 4 batch (initial commit `514ce5a` plus audit-fix follow-up,
2026-12-24)

- `packages/core/src/validators/index.ts` — added `validateJapaneseMyNumber`
  (12 digits, Ordinance No. 85 weights 6,5,4,3,2,7,6,5,4,3,2 from the left,
  remainder 0 or 1 gives 0, otherwise 11 - remainder),
  `validateJapaneseCorporateNumber` (13 digits, base from the right with
  alternating 1,2 weights, 9 - mod 9, first digit),
  `validateNewZealandIRD` (8/9 digits, range 10,000,000-200,000,000, left-pad
  base to 8 digits, primary and secondary mod-11 weights) and
  `validateIndonesiaNIK` (16 digits, 38 province codes or NIT 99 prefix,
  DDMMYY calendar date, female +40 day offset; no check digit).
- `packages/core/src/index.ts` — re-exported all four validators.
- `packages/core/src/patterns/international.ts` — `JAPANESE_MY_NUMBER`
  enforces the validator, fixes context to
  `my[\s.-]?number|japan(?:ese)?|マイナンバー|個人番号` and adds boundary
  guards: single horizontal-space 4-4-4 grouping, a leading digit lookahead
  for linear whitespace scanning, and rejection of attached letter/digit/
  hyphen runs, spaced or hyphenated trailing digits and newline grouping; adds
  `JAPANESE_CORPORATE_NUMBER` (`[JP_CORPORATE_NUMBER_{n}]`, priority 85,
  medium, explicit Corporate Number / Houjin Bangou / 法人番号 label with
  ASCII or full-width colon, optional 1-4-4-4 grouping, single-line label and
  grouping, trailing-digit rejection); adds it to `internationalPatterns`
  after `JAPANESE_MY_NUMBER`. It stays beside `JAPANESE_MY_NUMBER` to keep the
  Japan block together and limit merge-conflict surface; a regional module is
  deferred.
- `packages/core/src/patterns/international/oceania.ts` — `NEW_ZEALAND_IRD`
  enforces the validator; accepts compact or grouped 8/9-digit values after an
  IRD label (including `IRD No.` and `IRD No.:`), restricts labels and grouping
  to one line, rejects attached or spaced trailing digits, and uses `\bnz\b`
  context; comment/description updated.
- `packages/core/src/patterns/international/southeast-asia.ts` —
  `INDONESIA_NIK` enforces the validator; context requires Indonesia/
  Indonesian, `\bnik\b`, `\bnit\b`, Nomor Induk or `\bktp\b`; generic
  "national ID" removed; value boundaries reject attached longer digit runs;
  comment updated.
- `packages/core/tests/asia-pacific-patterns.test.ts` — new 100-test suite for
  all four patterns (official and synthetic fixtures, check digit 0 cases,
  leading-zero IRD forms, 2026 upper range, NIT, dates, full-width colon,
  `IRD No.` labels, attached/spaced/newline boundary rejections, context/
  redaction, classification/integration, 600 near-miss lines under 1,000 ms).
- `packages/core/tests/validators.test.ts` — added 12 tests for the four new
  validators (77 -> 89 tests in the file).
- `.changeset/harden-asia-pacific-id-validation.md` — patch changeset for
  `@openredaction/core`.
- `scripts/resource-baseline.mjs` — added four Asia-Pacific detectors, fixture
  entries, a 1,000-repeat Asia-Pacific near-miss adversarial case (109,000
  bytes) and an Asia-Pacific detector table; `RECORD` unchanged; now 24
  regional detectors and five adversarial cases; table column widths grow with
  the longest detector or case name.
- `docs/RESEARCH_REGISTER.md` — Session 4 record, sources, defects, baseline
  table/comparison, counts, decisions and priorities.
- `docs/agent-handover/openredaction-testing-research.md` — this handover.

### Session 3 batch (commit `f3cf3e2` plus audit-fix follow-up, 2026-12-23)

- `packages/core/src/validators/index.ts` — added `validateSaudiNationalID`
  (10 digits, 1/2 prefix, Luhn), `validateSaudiVATNumber` (15 digits, starts
  and ends 3), `validateEmiratesID` (15 digits, 784 prefix, Luhn),
  `validateUAETRN` (15 digits, starts 1, ends 03), `validateIsraelID` (9
  digits, Luhn variant, rejects `000000000`), `validateTurkeyID` (11 digits,
  two check digits, first digit non-zero).
- `packages/core/src/index.ts` — re-exported all six validators.
- `packages/core/src/patterns/international/middle-east.ts` — enforce the new
  validators in `UAE_EMIRATES_ID`, `SAUDI_NATIONAL_ID`, `ISRAEL_ID` and
  `TURKEY_ID`; add `UAE_VAT_NUMBER` (`[AE_VAT_{n}]`, priority 90, medium) and
  `SAUDI_VAT_NUMBER` (`[SA_VAT_{n}]`, priority 90, medium); fix `TURKEY_ID`
  context to word-boundary `tc` and token-safe `T.C.`
  (`(?![\w.])` lookahead after audit so domain prefixes such as `t.com` do not
  match); keep existing patterns, priorities, placeholders and generic
  "national ID" contexts; update descriptions/comments; add radix 10 to
  Kuwait/Bahrain `parseInt`.
- `packages/core/tests/middle-east-patterns.test.ts` — rewritten as the
  144-test Middle East suite (143 passing + 1 expected-fail residual guard)
  for all 12 patterns (synthetic valid/invalid fixtures, published
  documentation examples, domain/context/boundary/redaction checks,
  classification, separated integration document, 1,200 near-miss lines under
  1,000 ms).
- `packages/core/tests/validators.test.ts` — added 12 tests for the six new
  validators (65 -> 77 tests in the file).
- `.changeset/harden-middle-east-id-validation.md` — patch changeset for
  `@openredaction/core`.
- `scripts/resource-baseline.mjs` — added 12 Middle East detectors to the
  isolated per-detector sweep and a 1,250-repeat Middle East near-miss
  adversarial case; `RECORD` unchanged for comparability; per-group detector
  output.
- `docs/RESEARCH_REGISTER.md` — Session 3 record, sources, defects, baseline
  table/comparison, Turkey recommendation, counts, decisions and priorities.
- `docs/agent-handover/openredaction-testing-research.md` — this handover.

### Session 2 batch (commits `696c4d0` and `f45a579`, 2026-12-22)

- `packages/core/src/validators/index.ts` — added private
  `isValidCalendarDate`, exported `validateSouthAfricaID` and
  `validateEgyptNationalID`.
- `packages/core/src/index.ts` — re-exported both new validators.
- `packages/core/src/patterns/international/africa.ts` — enforced validators,
  fixed Egypt century/date/governorate handling, word-boundary South Africa
  context, BVN priority 96 and BVN-before-NIN order, tightened NIN/Kenya/Morocco
  contexts, updated comments.
- `packages/core/tests/validators.test.ts` — added 5 validator tests (2 South
  Africa, 3 Egypt; 60 before, 65 total in the file).
- `packages/core/tests/africa-patterns.test.ts` — new 83-test suite covering all
  8 African patterns.
- `.changeset/harden-africa-id-validation.md` — patch changeset for
  `@openredaction/core`.
- `scripts/resource-baseline.mjs` — new bounded baseline harness with true
  median, 1.30 exponent budget and timeout checks.
- `docs/RESEARCH_REGISTER.md` and this handover — Session 2 records.

### Session 1 batch (merged in PR #207 at `61f8f59`)

- `packages/core/src/validators/index.ts`,
  `packages/core/src/index.ts`,
  `packages/core/src/patterns/international/latin-america.ts`,
  `packages/core/src/patterns/international.ts`,
  `packages/core/tests/latin-america-patterns.test.ts`,
  `packages/core/tests/validators.test.ts`,
  `.changeset/harden-latam-id-check-digits.md`,
  `docs/RESEARCH_REGISTER.md`, and this handover record.

No workflow, credential, release, version, or publishing files were changed in
any batch. Merge `0e5b960` only brought main's PR #210/release 2.0.10 commits
and the existing Session 2 commits together; it added no new edits.

## Supporting research

Session 7 validated Kazakhstan IIN numbers and prepared the consolidated PR
(issue #75 track 1 continuation). Detailed sources, defects and evidence are
in [docs/RESEARCH_REGISTER.md](../RESEARCH_REGISTER.md).

- **Kazakhstan IIN (Session 7):** Ministry of Internal Affairs Order No. 521 of
  29 June 2023 (registered with the Ministry of Justice No. 32942): 12 digits
  with a 12th check digit computed in two cycles (formula; second weights
  3,4,5,6,7,8,9,10,11,1,2; result 0-9 is the check digit) —
  https://adilet.zan.kz/rus/docs/V2300032942. Government Decree No. 565 of
  11 June 2003, section 5 as amended by item 11 of Government Decree No. 352
  of 30 April 2007 prints the full algorithm (first weights 1-11; both cycles
  10 means the IIN is not used) —
  https://adilet.zan.kz/rus/docs/P030000565_ and
  https://adilet.zan.kz/rus/docs/P070000352_. Order 521 omits the first weight
  row and the both-cycles-10 rule; this drafting gap is recorded. Government
  Decree No. 853 of 26 August 2013 removed the date/sex link and the Ministry
  states a date mismatch is not an error —
  https://www.gov.kz/org/adilet-sko/press/news/details/330136?lang=en and
  https://www.gov.kz/org/adilet/press/news/details/5179?lang=ru. Official
  names: eGov.kz IIN / ИИН / ЖСН — https://egov.kz/cms/en/articles/iin_info,
  https://egov.kz/cms/ru/articles/iin_info and
  https://egov.kz/cms/kk/articles/iin_info; Law No. 223 of 12 January 2007,
  Article 1(3) recognizes ИИН as the official abbreviation; Law No. 326-VIII of
  24 June 2026 (in force 25 August 2026) adds "ИИН е-резидента" —
  https://adilet.zan.kz/rus/docs/Z070000223_. Rejected alternatives: Middle
  East checksum research (no official algorithm found for Kuwait, Qatar,
  Bahrain, Oman, Jordan or Lebanon) and remaining Asia-Pacific identifiers
  (same reasons as Session 6). Limitations: spelled-out "Individual
  identification number" labels are not matched, and parenthetical forms such
  as "Individual identification number (IIN): 991301000014" fail because of
  ")" after the abbreviation; the new e-resident IIN category has no
  separately described format in the sources reviewed.
- **Consolidated PR preparation (Session 7):** main unchanged at `85445e5`;
  pattern agent branch at `b368a3d` (docs-only commit after `6db0ef1`).
  Work-tree snapshot `6776a65` (before the register and handover update)
  merged with main (already up to date) and `b368a3d` as `726ad05`; keep-both
  resolution in
  `packages/core/src/index.ts` and `packages/core/src/patterns/international.ts`;
  core lint (167 files), typecheck and build passed; full suite run 1 had one
  failure in the pattern agent's India UAN wall-clock ratio (3,746 passed, 35
  expected fail; 3,782 total), isolated India file 3/3 (248 tests), full retry
  50 files passed (3,747 passed, 35 expected fail); combined isolated timing
  file failed one ratio once and passed 31/31 twice. PR title/body, file list
  and changeset type are in the register Session 7 section; PR not opened in
  Session 7 (opened as PR #214 in Session 8); scratch worktree removed.

Session 6 hardened the Middle East identifier contexts and completed Australian
Medicare (issue #75 track 1 continuation). Detailed sources, defects and
evidence are in [docs/RESEARCH_REGISTER.md](../RESEARCH_REGISTER.md).

- **Middle East official naming and context (Session 6):** ROP "Issuing Civil
  Status Card Service" uses "civil status card" and "civil number"
  (https://www.rop.gov.om/english/e_id.aspx); Gov.om "Update Civil Status
  Data" (https://gov.om/en/w/update-civil-status-data); Hukoomi/MOI "Qatari
  Documents Service for Citizens (Passport – QID Card)" uses "Qatari ID" and
  "QID"
  (https://hukoomi.gov.qa/en/services/qatari-documents-service-for-citizens-passport-qid-card);
  OECD Kuwait TIN PDF: 12-digit Civil ID issued by PACI
  (https://www.oecd.org/content/dam/oecd/en/topics/policy-issue-focus/aeoi/kuwait-tin.pdf);
  Bahrain.bh "ID Card": 9-digit personal number
  (https://www.bahrain.bh/new/en/identity-idcard_en.html); CSPD "Create
  National Number" (https://www.cspd.gov.jo/EN/ListDetails/Services__Guide/45/16);
  OMSAR Unified National Number Project, Law 241/2012
  (https://omsar.gov.lb/projects/unified-national-number-project) and World
  Bank Lebanon ID Diagnostic 2024 (Decree 168/2017 UIN). Session 3 sources
  remain current for Saudi/UAE/Israel/Turkey. Context changes and tests are
  listed above; Kuwait keeps "Civil ID" because it is the published name.
- **Australian Medicare (Session 6):** ADHA Healthcare Identifiers Service
  Conformance Profile v5.1 (4 June 2026, DH-4289:2026), Appendix E: eight
  digits, one check digit and a one-digit issue number; first digit 2-6;
  weights 1,3,7,9,1,3,7,9 modulo 10; worked example `2123 45670 1` —
  https://implementer.digitalhealth.gov.au/resources/download/component/10738/136f9a95-4c24-4340-aab3-47a02efc81ba;
  ADHA namespace (10 or 11 characters including optional IRN) —
  https://implementer.digitalhealth.gov.au/namespaces/id/medicare-number/index.html;
  Services Australia (issue number 1-9, then reverts to 1) —
  http://operational.servicesaustralia.gov.au/public/Pages/your-health/011-44150000-01.html.
  This was the one queued improvement selected: the existing validator ignored
  context entirely, accepted issue 0 and had no tests; ADHA publishes the full
  rule. Rejected queued alternatives: Vietnam CCCD (current Law on
  Identification 2023 Article 12 sets only 12 digits; Decree 137/2015 and
  Circular 59/2021 expired 1 July 2024); Singapore NRIC (ICA publishes no
  checksum); Philippines UMID/PhilSys (no published checksum/structure);
  Indonesia NPWP (resident individuals use NIK, already covered); Australia TFN
  (weights not in public ATO spec); Myanmar NRC (no accessible official code
  table); Kazakhstan IIN (official check digit exists but the date-link rule was
  removed in 2013; current date check is a recorded separate defect).
- **Integration check (Session 6):** scratch worktree `/tmp/or-integration-s6`
  with snapshot `d86d22f`; `origin/main` already up to date; merged pattern
  agent branch `origin/freebuff/f90b48172fe920147d697392` at `6db0ef1`
  (advanced from `a567404` by Europe and audit-fix commits); keep-both
  resolution in `packages/core/src/index.ts` and
  `packages/core/src/patterns/international.ts`; merge `737618a`; core lint,
  typecheck, build and full suite passed (49 files, 3,712 passed, 35 expected
  fail after one retry for the known timing flake). After the audit-fix
  follow-up, a fresh scratch snapshot `dbab51e` merged with `origin/main` and
  `6db0ef1` as merge `3473a18`; lint (166 files), typecheck and build passed;
  all non-timing tests passed (3,718 passed, 35 expected fail on retry; 3
  timing failures) and the timing file passed 31/31 isolated. No merged tree
  pushed, no PR opened; scratch worktree removed.

Session 5 completed the Asia-Pacific remainder and PR readiness (issue #75 track
1 continuation). Detailed sources for Session 5 and earlier are in the register.

- **Thailand national ID:** DOPA/Ministry of Social Development and Human
  Security data standard: 13 digits, digit 1 person category, digits 2-5
  registration office, digits 6-12 sequence, digit 13 check digit —
  https://datastandard.m-society.go.th/datatable/index/1; DOPA page
  https://multi.dopa.go.th/secofdopa/news/cate10/view207; DOPA STAT-BORA
  https://stat.bora.dopa.go.th/fop/pid13.htm. OECD TIN guide for Thailand:
  digit 13 is the check digit calculated with the same method as DOPA
  13-digit numbers —
  https://www.oecd.org/content/dam/oecd/en/topics/policy-issue-focus/aeoi/thailand-tin.pdf;
  Revenue Department notice https://www.rd.go.th/46203.html. The MOD 11
  formula weights the first 12 digits 13..2 and uses
  `(11 - (sum mod 11)) mod 10` (remainder 0 gives 1, remainder 1 gives 0).
  DOPA data standard example `3-1006-02602-43-6`; worked example
  `1-2345-67890-12-1` (Thai university course PDF
  https://nawin.ece.engr.tu.ac.th/cn102/problem/a12/thai_id.pdf). BORA
  regulation for registered foreign workers assigns 00-prefixed 13-digit
  numbers with a check digit —
  https://bora.dopa.go.th/wp-content/uploads/2022/01/rules61.pdf; the first
  digit is not restricted. Limitation: no located official DOPA page prints
  the weights; the published formula is enforced per the assignment.
- **Malaysia MyKad:** National Registration Act 1959 and National Registration
  Regulations 1990 define the 12-digit number (JPN presentation at UNESCAP,
  9 September 2025: YYMMDD birth date, two-digit birth state/country code,
  four-digit system-generated identifier) —
  https://www.unescap.org/sites/default/d8files/event-documents/StatsCafe_UI_in_Civil_Registration_9Sep2025.pdf.
  JPN state code table (01-16, 21-59, 82 state unknown) —
  https://www.jpn.gov.my/en/information-2/state-code; JPN country code table
  (60-68, 71, 72, 74-79, 83-93, 98, 99) —
  https://www.jpn.gov.my/en/information/country-code. Inland Revenue Board of
  Malaysia TIN note (`YYMMDD-PB-###G`, examples `770625-01-5324` and
  `830913-13-5679`, final digit odd/even gender) —
  https://phl.hasil.gov.my/pdf/pdfam/MALAYSIA_TIN_NUMBER_AND_TIN_REGISTRATION_02122020.pdf.
  JPN publishes no check digit; validation covers shape, calendar date,
  place-of-birth code and Malaysian context only. Serial and final digit are
  not checked; codes absent from the JPN tables (00, 17-20, 69, 70, 73, 80,
  81, 94-97) are rejected.
- **South Korea RRN:** Resident Registration Act Enforcement Rule Article 2
  (13 digits showing birth date, sex, etc.; 2020-10-05 amendment removed
  region) —
  https://www.law.go.kr/LSW/lsInfoR.do?chrClsCd=010202&efYd=20261029&lsiSeq=285757
  and https://www.law.go.kr/LSW/lsRvsDocInfoR.do?chrClsCd=010202&lsiSeq=222265;
  MOIS press release 2019-12-17 —
  https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=74731;
  Government briefing 2020-05-25 —
  https://www.korea.kr/briefing/policyBriefingView.do?newsId=148872723;
  Resident Registration Number Change Committee —
  https://www.rrncc.go.kr/frt/biz/contents/0000000104/getContents.do.
  Sex/century digit mapping (1/2 1900s, 3/4 2000s; foreigners 5-8):
  https://m.korea.kr/news/policyNewsView.do?newsId=148818721 and OECD TIN
  guide Korea
  https://www.oecd.org/content/dam/oecd/en/topics/policy-issue-focus/aeoi/korea-tin.pdf.
  The six digits after the sex digit are random since October 2020, so the
  retired mod-11 check digit is not enforced and digits 5-8 are not matched.
- **Why South Korea was the third identifier:** it was a queued Asia-Pacific
  entry with no dedicated tests, and its validator rejected valid
  post-October-2020 numbers under the retired checksum; official rules give
  date and sex/century digit constraints that can be enforced without a check
  digit.
- **Confirmed Session 5 defects:** Thailand accepted generic "national ID" and
  broad Thai words, only matched 13 compact digits (not official grouping) and
  could match inside longer attached/spaced runs; Malaysia checked only range
  dates (accepting 31 April and 29 February in non-leap years), ignored
  place-of-birth codes, used generic `ic number` context, allowed spaces/
  newlines as separators, and had no tests; South Korea enforced the retired
  pre-2020 checksum and rejected valid random-digit numbers, allowed
  whitespace separators and `rrn` substring context, and had no tests.
- **Repository evidence:** 583 patterns / 579 unique in `allPatterns` on this
  branch (main `85445e5`: 580 / 576), 111 default, 99 government, 79
  international; 40 core test files (2,726 passed, 36 expected fail).
  Sessions 1-5 plus Aadhaar leave 39 of 79 international patterns without
  dedicated cases.
- **Branch readiness:** `origin/main` unchanged at `85445e5` and
  `git merge-tree --write-tree HEAD origin/main` exit 0; pattern agent branch
  at `a567404` has content conflicts only in `packages/core/src/index.ts`
  (export list) and `packages/core/src/patterns/international.ts` (import
  block); `validators/index.ts` and pattern list auto-merge. Sessions 6-7
  supersede this snapshot: pattern agent branch is at `b368a3d`, 41 core test
  files (2,798 passed, 35 expected fail nominal; timing checks can flake on a
  loaded VM), 37 of 79 international patterns without dedicated cases, and the
  scratch integration check passed for all non-timing tests (see above).

Session 4 hardened Asia-Pacific identifiers (issue #75 track 1 continuation).
Detailed sources, defects and evidence are in
[docs/RESEARCH_REGISTER.md](../RESEARCH_REGISTER.md).

- **Japan My Number (individual):** Cabinet Order No. 155 of 2014, Article 6
  (11 digits + trailing check digit) —
  https://laws.e-gov.go.jp/law/426CO0000000155; Ordinance No. 85 of 2014,
  Article 5 (weights 6,5,4,3,2,7,6,5,4,3,2 from the left; remainder 0 or 1
  gives 0, otherwise 11 - remainder) —
  https://laws.e-gov.go.jp/law/426M60000008085. Official worked example
  `123456789018`; `python-stdnum` cross-check `621498320257`. Old code used a
  Luhn-like mod-10 rule and rejected the official example; now fixed.
- **Japan Corporate Number (法人番号):** National Tax Agency publication site:
  https://www.houjin-bangou.nta.go.jp/shitsumon/shosai.html?selQaId=00007 and
  PDFs `houjinbangounokousei.pdf` / `checkdigit.pdf`; 13 digits, 12-digit base
  with leading check digit 1-9 = 9 - (Σ Pn×Qn mod 9), weights 1 (odd) and 2
  (even) from the right of the base; legal basis Cabinet Order No. 155/2014
  Article 35 and Ministry of Finance Ordinance No. 70/2014 Article 2. Examples
  `8700110005901` and NTA's own `7000012050002`. This is a public identifier;
  detection requires an explicit label (ASCII or full-width colon); placement
  is maintainer decision 6. It stays beside `JAPANESE_MY_NUMBER` in
  `international.ts`; a regional module is deferred (see register).
- **New Zealand IRD:** Inland Revenue Payroll calculations and business rules
  specification (2026-2027) section 5 and Payday Filing File Upload
  Specification 2026-2027 section 5.8: 8 or 9 digits (7/8-digit base + trailing
  check digit); range 10,000,000-200,000,000; pad base to 8 digits with a
  leading zero; primary weights 3,2,7,6,5,4,3,2; secondary weights
  7,4,3,2,5,2,7,6 when the check digit would be 10; a second 10 is invalid;
  examples `49091850`, `35901981`, `49098576`, `136410132` (invalid
  `136410133`, `9125568`). Upper limit rose from 150,000,000 in 2026 (IRD news
  10 February 2026); 8-digit numbers take a leading zero in 9-digit fields.
- **Indonesia NIK:** PP No. 40 of 2019 Articles 31-32 (16 digits: 6-digit
  region code, DDMMYY birth date with +40 for women, 4-digit serial; NIT for
  citizens abroad = 99 + 3-digit country code + 1-digit representative code):
  https://peraturan.go.id/files/pp40-2019bt.pdf. Province codes 11-96 for the
  38 provinces per Kepmendagri 300.2.2-2138 of 2025. No published check digit;
  shape, province/NIT prefix, calendar date, female offset and context only.
  Chosen as the third identifier from the coverage queue; regency/district/
  country/representative codes and the serial are not validated.
- **Confirmed Session 4 defects:** wrong Luhn-like My Number checksum (rejected
  official `123456789018`, accepted `123456789012`); `my.number` wildcard and
  spaced-number window; no Corporate Number pattern; NZ IRD check digit,
  range, leading-zero and grouped display missing; Indonesia NIK province/
  date/offset missing with `nik` substring and generic "national ID" context.
- **Repository evidence:** 583 patterns / 579 unique in `allPatterns` on this
  branch (main `85445e5`: 580 / 576), 111 default, 99 government (main 96), 79
  international; 40 core test files (2,613 passed, 36 expected fail).
  Sessions 1-4 plus Aadhaar leave 42 of 79 international patterns without
  dedicated cases.

Session 3 hardened Middle East identifiers (issue #75 track 1 continuation);
its sources remain recorded below and in the register.

- **Saudi Arabia National ID / Iqama:** NPHIES patient profile rules
  BV-00797/BV-00798 (10 digits; leading 1 national, 2 Iqama) —
  https://portal.nphies.sa/ig/StructureDefinition-patient.html. SAP
  SuccessFactors validation rules document the Luhn (mod 10) check digit over
  all 10 digits —
  https://help.sap.com/docs/successfactors-employee-central/countryregion-specifics/validation-rules-saudi-arabia.
  Saudi DGA open-source "Saudi ID Validator" (product 763, May 2025) also
  validates a check digit —
  https://oss.dga.gov.sa/en/products/2efb54db4afb400e8d663688954baa31. No
  Ministry-published algorithm text was found; Luhn is enforced per the
  assignment and the limitation is recorded.
- **Saudi VAT:** ZATCA E-Invoice XML Implementation Standard v1.2, rules
  BR-KSA-40 (seller) and BR-KSA-44 (buyer): 15 digits, numeric, first and last
  digit 3 —
  https://zatca.gov.sa/ar/E-Invoicing/SystemsDevelopers/Documents/20230519_ZATCA_Electronic_Invoice_XML_Implementation_Standard_%20vF.pdf.
  No check-digit algorithm is published; shape and country/tax context only.
- **UAE Emirates ID:** u.ae and ICP (15 digits) —
  https://u.ae/en/information-and-services/visa-and-emirates-id/emirates-id and
  https://icp.gov.ae/en/id-card-benefits/id-card-features/. DoH Abu Dhabi
  Standard 1 requires the continuous 15-digit form and gives example
  `784198012345678` —
  https://doh.gov.ae/-/media/Feature/Resources/Health-Information-Exchange-standards/Standard-1---Patient-Identifier---Emirates-ID-and-Passport.ashx.
  UAE Design System display example is `784-1945-1234567-0` —
  https://designsystem.gov.ae/docs/patterns/emirates-id-input. SAP
  SuccessFactors documents a Luhn check digit (ISO/IEC 7812-1) with example
  `784-1967-73868136` —
  https://help.sap.com/docs/successfactors-employee-central/countryregion-specifics/validation-rules-united-arab-emirates.
  ICP publishes no check-digit formula; Luhn is enforced per the assignment.
  The DoH and SAP examples pass Luhn; the Design System display example fails
  and is an invalid fixture.
- **UAE VAT / TRN:** PINT AE rule IBR-132-AE (15 digits, starts with 1, ends
  with 03) —
  https://docs.peppol.eu/poac/ae/pint-ae/trn-invoice/rule/ibr-132-ae. FTA: TIN
  is the first 10 digits of the 15-digit TRN —
  https://www.tax.gov.ae/en/taxes/Vat/uae.einvoicing.aspx. MoF E-Invoicing
  Guidelines —
  https://mof.gov.ae/wp-content/uploads/2026/10/UAE-Electronic-Invoicing-Guidelines_En.pdf.
  No check-digit algorithm is published; shape and country/tax context only.
  UAE trade licences have no national format (each emirate or free zone issues
  its own numbers under Federal Decree-Law No. 37 of 2021; u.ae/MoET), so no
  trade licence pattern was added.
- **Israel:** OECD TIN guide for Israel: nine numeric characters (identity
  card) —
  https://www.oecd.org/content/dam/oecd/en/topics/policy-issue-focus/aeoi/israel-tin.pdf.
  Luhn variant (weights 1,2 from the left; digit sum divisible by 10) is
  documented by public validators (Aiterra, TNAADO; `python-stdnum`
  `il/idnr.py`) and official forms require the check digit. The Population and
  Immigration Authority publishes no formula; enforced per the assignment;
  `000000000` is rejected.
- **Turkey:** Civil Registration Services Law No. 5490 English translation
  (articles 46-47, "Turkish Republic identity number") —
  https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/ingilizce/CIVIL_REGISTRATION_SERVICES_LAW_5490.pdf;
  NVİ T.C. Kimlik No service —
  https://tckimlik.nvi.gov.tr/Modul/TcKimlikNoDogrula; TDMS data dictionary
  (11 digits) — https://tdmsvs.saglik.gov.tr/TR,51198/tc-kimlik-numarasi.html;
  UNESCAP presentation ("TR Identity Number") —
  http://crvs.unescap.org/system/files/sites/default/files/Day2_Apr%2016_DG-Civilregistry_ENG.pdf;
  OECD Türkiye TIN guide ("National Identity Number") —
  https://www.oecd.org/content/dam/oecd/en/topics/policy-issue-focus/aeoi/turkiye-tin.pdf.
  The two-check-digit formula (d10 from odd/even sums, d11 from first ten
  digits) is widely documented and was checked on synthetic values; NVİ's page
  does not print the formula.
- **Turkey context decision (Session 3; superseded in Session 6):** Session 3
  kept generic "national ID" in `TURKEY_ID` for that batch. The Session 6
  assignment authorised a Middle East context pass, so generic "national ID"
  was removed from `TURKEY_ID` and the other nine Middle East identifier
  contexts; the `it.fails` guard became a passing test and the IRD-beside-
  "Thai national ID" regression is passing. English official/source naming
  remains mixed ("Turkish Republic identity number", "TR Identity Number",
  "National Identity Number"); the audit fix added `Türkiye`/`Turkiye` and
  word-bounded `TR`, so `TR Identity Number` and `Türkiye national ID` are
  detected; a record labelled only "National Identity Number" remains
  undetected. Confirm the removal direction or ask to revert (decision 2). The
  `tc` boundary fix and `T.C.` negative lookahead remain.
- **Confirmed Session 3 defects:** no Luhn for UAE Emirates ID, Saudi ID/Iqama
  or Israel Teudat Zehut; no two-check-digit validation for Turkey (and the
  Session 2 note "should be 55" was wrong; the valid synthetic value is
  `12345678950`); `tc` matched inside words; the initial `T.C.` token matched
  domain prefixes such as `t.com` (found by audit and fixed); no Saudi VAT or
  UAE TRN patterns; 24 shallow Middle East tests with checksum-invalid fixtures
  and no Oman, Jordan or Lebanon cases.
- **Repository evidence (updated Session 6):** 583 patterns / 579 unique in
  `allPatterns` on this branch (main `85445e5`: 580 / 576), 111 default, 99
  government (main 96) and 79 international (Session 4 added Japan Corporate
  Number). Session 1's 12 Latin American patterns, Session 2's 8 African
  patterns, Session 3's 12 Middle East patterns, Session 4's four Asia-Pacific
  patterns, Session 5's three Asia-Pacific patterns, Session 6's Australian
  Medicare and Aadhaar (PR #208) leave 38 of 79 international patterns without
  dedicated cases.
- **Workflow safety:** PR events trigger CI and CodeQL only. Publishing requires
  a push to `main`, package version changes, the `npm-publish` environment
  approval, and OIDC trusted publishing. Opening or updating a PR cannot
  publish or release.

## Resource consumption and complexity baseline

Session 8 ran the bounded baseline once on the PR head build on 2026-12-28
(Node v24.22.1, `--max-old-space-size=256`, 30,000 ms timeout per isolated
case, median of 2-3 runs). Reproduction: `(cd packages/core && bun run build)
&& node scripts/resource-baseline.mjs`. The script reports 29 regional
detectors and five adversarial cases; exit 1 (three 1 MiB timeouts only). Full
tables are in the register Session 8 record.

- **Scaling (Session 8):** default 66.90 / 577.64 / 2,661.32 ms at 16/64/256
  KiB, 1 MiB timeout (incomplete 3/4); government 55.11 / 163.65 / 1,922.33 ms,
  1 MiB timeout (3/4); `all` 157.51 / 652.86 / 6,604.49 ms, 1 MiB timeout (3/4).
  Detections default 315 / 1,257 / 5,027; government 364 / 1,463 / 5,860; all
  627 / 2,511 / 10,049. Slower than Session 7 at completed sizes under
  shared-VM load; 1 MiB still times out, so no exponent is available and
  scaling remains superlinear (Session 5 exponents 1.44/1.52). No remediation
  implemented (decision 5); no speedup claimed.
- **Detectors (Session 8):** all 29 returned 500/500. Medians: African
  14.20-79.03 ms (`SOUTH_AFRICA_ID` 79.03); Middle East 16.79-42.24 ms
  (`SAUDI_VAT_NUMBER` 42.24); Asia-Pacific 14.30-34.26 ms
  (`JAPANESE_CORPORATE_NUMBER` 34.26; `AUSTRALIAN_MEDICARE` 30.46;
  `SOUTH_KOREAN_RRN` 14.30); Central Asian `KAZAKHSTAN_IIN` 17.96 ms
  (35.92 ms/1k), 500 detections, 74.7 MiB; peak RSS 71.7-75.3 MiB.
- **Adversarial (Session 8, government):** 1 MiB digit run 140.99 ms, 0;
  2,500 near-miss pairs 57.78 ms, 0; 1 MiB letter run 56.52 ms, 0; Middle East
  near-miss 1,250 repeats (271,250 bytes) 124.37 ms, 0; Asia-Pacific near-miss
  1,000 repeats (233,000 bytes) 77.72 ms, 0; peak RSS 60.6-73.8 MiB. Failure
  behaviour all true.
- **Timing-test re-check (Session 8):** PR head full suite clean (41 files,
  2,798 passed, 35 expected fail, 6.48 s); combined tree full suite clean twice
  (52 files, 3,922 passed, 35 expected fail, 11.57 s and 12.03 s); isolated
  `tests/redaction-resource-limits.test.ts` 31/31 three times. No timing
  failure observed in Session 8; thresholds unchanged (decision 7).

Session 7 ran the bounded baseline once on 2026-12-27 (Node v24.22.1,
`--max-old-space-size=256`, 30,000 ms timeout per isolated case, median of 2-3
runs, branch build). Reproduction: `(cd packages/core && bun run build) && node
scripts/resource-baseline.mjs`. The script now reports 29 regional detectors
(8 African + 12 Middle East + 8 Asia-Pacific + 1 Central Asian) and five
adversarial cases; `RECORD` is unchanged. Full tables are in the register
Session 7 record. The run exited 1 (three 1 MiB timeouts only).

- **Scaling (Session 7):** default 57.15 / 328.28 / 1,860.87 ms at 16/64/256
  KiB, 1 MiB timeout (incomplete 3/4); government 25.57 / 73.78 / 1,261.34 ms,
  1 MiB timeout (3/4); `all` 59.59 / 318.74 / 5,375.20 ms, 1 MiB timeout (3/4).
  Detections default 315 / 1,257 / 5,027; government 364 / 1,463 / 5,860; all
  627 / 2,511 / 10,049. Faster than the Session 6 runs at completed sizes and
  `all` 256 KiB completed; 1 MiB still times out, so no exponent is available
  and scaling remains superlinear (Session 5 exponents 1.44/1.52). No
  remediation implemented (decision 5); no speedup claimed.
- **Detectors (Session 7):** all 29 returned 500/500. Medians: African
  12.47-40.67 ms; Middle East 14.83-48.31 ms; Asia-Pacific 13.88-42.88 ms
  (`AUSTRALIAN_MEDICARE` 16.70 ms, 33.40 ms/1k, 72.6 MiB); Central Asian
  `KAZAKHSTAN_IIN` 13.27 ms (26.53 ms/1k), 500 detections, 74.0 MiB; peak RSS
  72.2-76.1 MiB.
- **Adversarial (Session 7, government):** 1 MiB digit run 115.87 ms, 0;
  2,500 near-miss pairs 64.22 ms, 0; 1 MiB letter run 61.23 ms, 0; Middle
  East near-miss 1,250 repeats (271,250 bytes) 99.87 ms, 0; Asia-Pacific
  near-miss 1,000 repeats (233,000 bytes) 98.67 ms, 0; peak RSS 60.8-74.0 MiB.
  Failure behaviour (oversized blocked, error sanitized, redaction removes
  email) true.
- **Timing-test re-check (Session 7):** branch full suite clean (41 files,
  2,798 passed, 35 expected fail). Combined tree full run 1 failed the pattern
  agent's India UAN wall-clock ratio once (20.76 vs < 10; isolated India file
  3/3, 248 tests each); combined full retry 50 files passed (3,747 passed, 35
  expected fail). Combined isolated `tests/redaction-resource-limits.test.ts`:
  first run failed `scales roughly linearly with input size` (11.59 vs < 10),
  then passed 31/31 twice (load average 0.87-1.62). Thresholds unchanged
  (decision 7).

### Session 6 baseline details (Runs 1-3, 2026-12-26)

Session 6 ran the bounded baseline three times on 2026-12-26 (Node v24.22.1,
`--max-old-space-size=256`, 30,000 ms timeout per isolated case, true median of
2-3 runs, branch build; Runs 1-2 on `b0f8311`, Run 3 after the audit fixes).
Reproduction: `(cd packages/core && bun run build) && node
scripts/resource-baseline.mjs`. The script reports 28 regional detectors (8
African + 12 Middle East + 8 Asia-Pacific) and five adversarial cases; `RECORD`
is unchanged. Full tables are in the register Session 6 record. All three runs
exited 1 with timeouts; no exponents could be computed.

- **Scaling (Session 6):** Run 1 default 135.06 / 413.57 / 2,275.25 ms at
  16/64/256 KiB, 1 MiB timeout (incomplete 3/4); government 27.06 / 105.39 /
  2,828.55 ms, 1 MiB timeout; `all` 88.16 / 495.58 / 9,372.18 ms, 1 MiB
  timeout. Run 2 default 134.91 / 684.25 / 3,029.00 ms, 1 MiB timeout;
  government 40.20 / 358.88 / 1,903.22 ms, 1 MiB timeout; `all` 130.61 /
  535.41 ms at 16/64 KiB, then 256 KiB and 1 MiB timeouts (incomplete 2/4).
  Run 3: default 137.37 / 767.18 / 2,825.61 ms, 1 MiB timeout (3/4);
  government 62.72 / 151.20 / 2,692.49 ms, 1 MiB timeout (3/4); `all` 95.09 /
  400.19 ms, then 256 KiB and 1 MiB timeouts (2/4). All three runs were much
  slower than Session 5 Run 2 (default 16 KiB 135-137 ms vs 35-66 ms),
  indicating large shared-VM load variance; no speedup is claimed and no
  remediation was implemented (decision 5).
- **Detectors (Session 6):** all 28 returned 500/500 in all three runs. Run 1
  medians: African 22.30-75.77 ms, Middle East 19.63-75.82 ms, Asia-Pacific
  21.90-47.90 ms (`AUSTRALIAN_MEDICARE` 47.90 ms, 95.80 ms/1k, 72.8 MiB).
  Run 2: African 21.04-139.81 ms (Kenya outlier), Middle East 19.61-34.60 ms,
  Asia-Pacific 24.88-41.43 ms (`AUSTRALIAN_MEDICARE` 32.49 ms, 64.98 ms/1k,
  72.1 MiB). Run 3: African 44.31-86.76 ms, Middle East 18.05-327.70 ms
  (Kuwait outlier), Asia-Pacific 18.47-303.95 ms (`AUSTRALIAN_MEDICARE`
  65.62 ms, 131.23 ms/1k, 74.4 MiB).
- **Adversarial (Session 6, government):** Run 1: 1 MiB digit run 117.69 ms,
  0; 2,500 near-miss pairs 116.78 ms, 0; 1 MiB letter run 75.45 ms, 0; Middle
  East near-miss 1,250 repeats (271,250 bytes) 228.66 ms, 0; Asia-Pacific
  near-miss 1,000 repeats (233,000 bytes) 196.97 ms, 0. Run 2: 129.07, 63.75,
  67.06, 176.92 and 86.70 ms, all 0 detections. Run 3: 345.22, 107.20, 74.21,
  131.86 and 86.19 ms, all 0 detections. Failure behaviour (oversized blocked,
  error sanitized, redaction removes email) true in all three runs.
- **OMAN_CIVIL_ID regression fixed:** the Asia-Pacific near-miss block restored
  the "Thai national ID" label and added a Medicare line; the Middle East
  near-miss block added generic "National ID" and "Civil ID" 8-digit lines.
  Both return 0 detections in all three runs, confirming the Session 6 context
  hardening.

### Session 5 baseline details (Run 3, 2026-12-25)

Run 3 used Node v24.22.1, 27 regional detectors (8 African + 12 Middle East +
7 Asia-Pacific) and the same five adversarial cases; `RECORD` unchanged. The
VM showed large run-level variance; no speedup is claimed.

- **Scaling (Run 3):** default 16 KiB -> 256 KiB: 66.48 ms -> 1,999.07 ms
  (1 MiB timed out at 30 s; incomplete 3/4). Government: 32.23 ms -> 62.35 ms
  -> 1,186.53 ms -> 13,805.44 ms (exponent 1.46; 4x steps 1.93x, 19.03x,
  11.64x). `all` completed 16 KiB, 64 KiB and 256 KiB (74.68, 260.29,
  6,180.26 ms) but 1 MiB exceeded the 30 s timeout. Run 2 gave default 35.41 ms
  -> 13,872.19 ms (exponent 1.44; steps 7.00x, 8.53x, 6.56x), government 20.00
  ms -> 11,314.19 ms (exponent 1.52; steps 2.88x, 14.70x, 13.36x), and `all`
  39.99 -> 4,944.46 ms at 256 KiB with 1 MiB timeout. Default/government
  exponents exceeded the 1.30 budget in both runs where measured.
- **Change vs Session 4:** Run 2 absolute timings were mixed (default 16 KiB
  29.83 -> 35.41 ms, 1 MiB 12,034.43 -> 13,872.19 ms; government 16 KiB 22.90
  -> 20.00 ms, 1 MiB 11,366.54 -> 11,314.19 ms); Run 3 was slower everywhere
  under environment load. `RECORD` is unchanged, so detection counts are
  unchanged. Peak RSS Run 3: default 80.1 -> 111.4 MiB at 256 KiB; government
  78.0 -> 265.5 MiB at 1 MiB; all 80.7 -> 125.9 MiB at 256 KiB (Run 2 at 1
  MiB: 187.8 default, 215.8 government; all 125.0 at 256 KiB). No speedup is
  claimed.
- **Asia-Pacific detectors (Run 3):** all 7 returned 500/500 detections;
  median 12.99-19.75 ms for 500 candidates (25.97-39.50 ms/1k); peak RSS
  72.2-73.0 MiB. `JAPANESE_MY_NUMBER` 17.43 ms (34.86 ms/1k);
  `JAPANESE_CORPORATE_NUMBER` 15.33 ms (30.66 ms/1k); `NEW_ZEALAND_IRD`
  13.81 ms (27.62 ms/1k); `INDONESIA_NIK` 12.99 ms (25.97 ms/1k);
  `THAILAND_NATIONAL_ID` 19.75 ms (39.50 ms/1k); `MALAYSIA_MYKAD` 13.65 ms
  (27.29 ms/1k); `SOUTH_KOREAN_RRN` 13.23 ms (26.47 ms/1k). Run 2 range:
  12.15-23.96 ms (24.30-47.92 ms/1k).
- **Middle East and African detectors (Run 3):** all 12 Middle East returned
  500/500 (13.72-25.47 ms; 27.43-50.94 ms/1k; RSS 72.4-73.9 MiB); all 8
  African returned 500/500 (11.97-27.17 ms; 23.95-54.33 ms/1k; RSS 72.2-74.9
  MiB).
- **Adversarial (Run 3, government):** 1 MiB digit run 135.41 ms, 0 detections;
  2,500 near-miss ID pairs 39.72 ms, 0 detections; 1 MiB letter run 50.39 ms,
  0 detections; 1,250 Middle East near-miss blocks (220,000 bytes) 57.21 ms,
  0 detections; 1,000 Asia-Pacific near-miss blocks (194,000 bytes) 61.68 ms,
  0 detections; peak RSS 59.5-73.6 MiB (Run 2: 106.99, 35.78, 44.58, 58.91,
  63.60 ms, all 0 detections).
- **Failure behaviour:** oversized input blocked; error sanitized (no input
  echo); redaction removes the synthetic email. All true.
- **Near-miss context finding (fixed Session 6):** the added "Thai national
  ID" label in the near-miss block put "national ID" within 50 characters of
  the 8-digit IRD line (`IRD number: 49091851`), so the existing
  `OMAN_CIVIL_ID` pattern claimed it (1,000 detections in Run 1). The fixture
  label was changed to "Thai ID" in Session 5; Session 6 fixed the generic
  context, restored "Thai national ID" as a regression guard and added a
  Medicare near-miss line; both Session 6 runs return 0 detections.
- **Finding and proposal:** multi-pattern scaling remains superlinear, `all`
  1 MiB times out in both runs, and default 1 MiB also timed out in Run 3
  under load (it completed in about 12-14 s in Session 4, Run 2 and the
  Session 5 initial baseline build). A CPU profile of the default 256 KiB case in
  Session 2 attributed about 39% of samples to
  `PatternManager.overlapsWithExisting` (linear scan of accepted ranges per
  candidate match). Proposed remediation: indexed overlap lookup (sorted
  disjoint intervals with binary search or an input-bounded occupancy index)
  preserving pattern priority, match order and first-match semantics; keep the
  1.30 exponent budget and 30 s timeout as regression coverage and rerun. Not
  implemented; approval required (decision 5). `scripts/resource-baseline.mjs`
  exits 1 for the `all` 1 MiB timeout and the default/government exponent
  failures.

## Validation completed

- Session 8 (2026-12-28): PR #214 opened (22 files, five patch changesets,
  base `85445e5`, code head `4156083`, AI-assisted section). PR-head focused
  suites 5 files, 600 passed; full core suite 41 files, 2,798 passed, 35
  expected fail (2,833 total), exit 0 (6.48 s); core lint (158 files), build
  (both attw checks OK) and typecheck passed; no timing flake. Scratch
  integration with pattern agent `c5fecd0` (merge `4d9b3ee`): lint (169
  files), build, typecheck passed; full suite 52 files, 3,922 passed, 35
  expected fail (3,957 total) twice; isolated timing file 31/31 three times.
  Bounded baseline on PR head build: exit 1 (three 1 MiB timeouts only), all 29
  detectors 500/500, five adversarial cases 0 detections, failure behaviour
  true. CI run `52272448516` success; CodeQL run `52272448776` success; all
  check runs (Lint, Build, Test Node 20/22/24/26, Consumer smoke, Analyze,
  CodeQL, Vercel Preview Comments) completed success. Thresholds and coverage
  unchanged.
- Independent audit of Session 8 completed on 2026-12-28: no blocking
  functional, security or merge issue. It verified live PR #214 (title, body,
  22 files, five changesets, AI-assisted section, corrected email), workflow
  runs and all check runs, scratch merge `4d9b3ee` and its keep-both
  resolution, logs and the Session 8 register/handover edits. Fixed in the
  audit-fix follow-up: `eastern-europe.ts` diff counts corrected to `+45/-11`
  (56 changed lines), live `mergeable: true` / `mergeable_state: unstable`
  recorded with the third-party Vercel "Deployment was blocked" status
  separated from passing GitHub Actions, and the automated Codex review
  (completed, no findings) noted. Deferred: reduce repeated facts across
  summary sections.
- Session 7 commit adding this handover: targeted `tests/central-asia-patterns.test.ts`
  (23), `tests/validators.test.ts` (101) and `tests/asia-pacific-patterns.test.ts`
  (226) — 350 passed; full core suite 41 files, 2,798 passed, 35 expected fail
  (2,833 total), exit 0; core lint (158 files), build (both attw checks OK) and
  typecheck passed; baseline run on the branch build (29 detectors all 500/500,
  five adversarial cases 0 detections, failure behaviour true, exit 1 from
  three 1 MiB timeouts); scratch integration (`6776a65` + main `85445e5` +
  pattern agent `b368a3d`, merge `726ad05`): lint 167 files, typecheck, build
  passed; full suite run 1 50 files with one timing failure in the pattern
  agent's India UAN ratio (3,746 passed, 35 expected fail; 3,782 total),
  isolated India file 3/3, full retry 50 files passed (3,747 passed, 35
  expected fail), combined isolated timing file failed one ratio once and
  passed 31/31 twice. Thresholds and coverage were not changed.
- Independent audit of Session 7 initial commit `7ec3658` completed on
  2026-12-27: no blocking issue. The auditor re-ran the targeted suite (350)
  and full core suite (41 files, 2,798 passed, 35 expected fail), checked
  lint, compared `validateKazakhstanIIN` with an independent implementation on
  39,813 checks from 20,000 synthetic prefixes (0 mismatches) and confirmed
  linear scans on 1 MiB inputs. Findings fixed in the audit-fix follow-up:
  refreshed the register header to Session 7 / `b368a3d`, corrected the PR-body
  changeset count (Sessions 4-5 share one Asia-Pacific changeset) and the Law
  No. 223 / Law No. 326-VIII citation, updated baseline/ownership text (Sessions
  2-7; Asia-Pacific and Central Asia), clarified the snapshot wording and
  recorded the parenthetical "Individual identification number (IIN):" label
  limitation. Deferred: hoist validator weight arrays; a package-root re-export
  test; a tab/NBSP separator test row.
- Session 6 initial commit `b0f8311`: targeted `tests/middle-east-patterns.test.ts`
  (163), `tests/asia-pacific-patterns.test.ts` (221) and
  `tests/validators.test.ts` (98) — 482 passed; full core suite 40 files,
  2,763 passed, 35 expected fail (2,798 total); core lint (157 files),
  typecheck, build and both attw checks passed; isolated
  `redaction-resource-limits` 31/31 (2.64 s). Initial scratch integration
  (`d86d22f` + `origin/main` + pattern agent `6db0ef1`, merge `737618a`):
  lint 166 files, typecheck, build and attw passed; full suite first run 49
  files with 1 known timing flake (3,711 passed, 35 expected fail), isolated
  timing file 31/31, full retry 3,712 passed, 35 expected fail (3,747 total).
- Session 6 audit-fix follow-up: targeted 491 passed (167 + 226 + 98); core
  lint (157 files), typecheck, build and both attw checks passed. Full core
  suite (40 files, 2,807 total) had all 39 other files pass; the only failures
  were in `redaction-resource-limits.test.ts` under shared-VM load (run 1: 2
  failed, 2,770 passed, 35 expected fail; run 2: 3 failed, 2,769 passed —
  EMAIL dot scan 268 ms vs 150 ms, 6,016 ms vs 3,000 ms, linear-scaling test
  timed out at 5,000 ms; isolated timing file failed a ratio check at 11.71 vs
  < 10 while load average was about 2.64). Post-audit scratch integration
  (fresh snapshot `dbab51e` + `origin/main` + `6db0ef1`, merge `3473a18`):
  lint 166 files, typecheck, build and attw passed; full suite run 1: 3,717
  passed, 4 failed timing checks, 35 expected fail (3,756 total); retry: 3,718
  passed, 3 failed timing checks, 35 expected fail; isolated timing file 31/31
  (9.32 s). Thresholds and coverage were not changed.
- Independent audit of Session 6 initial commit `b0f8311` completed on
  2026-12-26: no blocking functional, security or merge issue. Findings fixed
  in the audit-fix follow-up: tightened `AUSTRALIAN_MEDICARE` to compact or
  printed 4-5-1 single ASCII-space grouping (rejecting newline, tab, double
  space and partial grouping), added `Türkiye` and word-bounded `TR` to
  `TURKEY_ID` (covering official `TR Identity Number` and `Türkiye national
  ID`), added regression tests, removed the scratch worktree, recorded this
  audit and documented the Kuwait 12-digit generic "Civil ID" trade-off (the
  baseline line is 8 digits; a 12-digit generic value is covered by a passing
  unit test). Deferred suggestions: official-label-only context for Bahrain
  "Personal Number", Jordan "National No." and Lebanon "National Number";
  shared Medicare format helper; Middle East context helper; Medicare
  test-matrix consolidation. Baseline Run 3 after the audit fixes: all 28
  detectors 500/500, all five adversarial cases 0 detections, default and
  government 1 MiB plus all 256 KiB and 1 MiB timed out, exit 1.
- Session 5 targeted tests after audit fixes:
  `tests/asia-pacific-patterns.test.ts` (206 tests) and
  `tests/validators.test.ts` (96 tests) — 302 passed (initial run 288). Core
  suite after audit fixes: 40 files, 2,726 passed, 36 expected fail (2,762
  total; +113 passed vs Session 4; initial full run 2,712 passed).
  Timing-sensitive checks in `tests/redaction-resource-limits.test.ts` failed
  intermittently under shared-VM load (an earlier ratio 10.21 vs < 10; after
  the audit fixes an EMAIL dot-scan 170 ms and ratio 10.82 vs < 10); the file
  passed 31/31 on isolated reruns and the full core run and root test retry
  passed. Core `tsc --noEmit` and Biome lint passed (Biome auto-formatted two
  changed files first), core build and attw passed after the audit fixes. Root
  checks with `TURBO_CACHE_DIR=/tmp/turbo-cache`: lint 8/8, build 8/8,
  typecheck 8/8 after the audit fixes; root test 8/8 on retry (build before
  typecheck).
- Independent audit of Session 5 completed on 2026-12-25 on initial commit
  `6b8e144`: no blocking defect; targeted and full core tests matched; extra
  probes verified Thai official and 00-prefixed numbers, both Malaysian
  final-digit parities, rejected place codes, Korean sex digit 2 and both
  retired-checksum outcomes, merge-tree claims and baseline fixture/byte
  values. Findings fixed in the audit-fix follow-up commit: corrected the
  register contribution-table baseline status, added the missing "and" in the
  coverage paragraph, tightened Thai space grouping to single ASCII spaces
  with tab/non-breaking-space rejection tests, added 14 official-edge
  regression cases (Thai 00-prefixed foreign-worker values, Korean sex digit 2,
  nine Malaysian place-code boundaries), updated counts and re-ran the
  bounded baseline. Deferred suggestions: explicit Malaysia place-of-birth
  code table/set, shared boundary-guard helper and validator/pattern file
  split.
- `scripts/resource-baseline.mjs` ran every bounded case after the Session 5
  changes and again after the audit fixes (Run 3): failure behaviour checks
  passed; all 27 regional detectors returned 500/500 detections; the
  Asia-Pacific near-miss case (194,000 bytes) had 0 detections; default and
  `all` 1 MiB timed out, government exponent 1.46 exceeded the 1.30 budget,
  so the script exited 1 while those findings remain open. Run 2 (initial
  commit) gave default 1.44 / government 1.52 exponents and `all` 1 MiB
  timeout; Run 1 (before near-miss label change) gave default 1.24 from an
  outlying 16 KiB median and 1,000 `OMAN_CIVIL_ID` false positives; the label
  change to "Thai ID" resolved the detections (recorded in the register).
- Session 4 targeted tests: `tests/asia-pacific-patterns.test.ts` (100 tests)
  and `tests/validators.test.ts` (89 tests) — 189 passed. Core suite: 40 files,
  2,613 passed, 36 expected fail (2,649 total; +112 passed vs Session 3). Core
  `tsc --noEmit`, Biome lint, core build and attw passed. Root checks with
  `TURBO_CACHE_DIR=/tmp/turbo-cache` rerun after audit fixes: lint 8/8, build
  8/8, typecheck 8/8, test 8/8 (build before typecheck).
- Independent audit of Session 4 completed on 2026-12-24 on initial commit
  `514ce5a`: no blocking defect; checksum logic correct; 5,000 randomised
  values per validator cross-checked against separate implementations with 0
  mismatches. Findings fixed in the audit-fix follow-up commit: full-width
  colon for Corporate Number; stronger value boundaries and horizontal-only
  grouping across all four patterns (plus a fast leading digit guard, checked
  with 0.5-1 MiB whitespace inputs under 500 ms); `IRD No.` / `IRD No.:`
  labels; baseline table column alignment; 20 new suite cases; stale register
  text, counts and handover fields updated. Deferred suggestions: regional
  module refactor for Corporate Number and validator file split.
- `scripts/resource-baseline.mjs` ran every bounded case after the audit fixes;
  failure behaviour checks passed; all 24 regional detectors returned 500/500
  detections; the Asia-Pacific near-miss case (109,000 bytes) had 0 detections;
  `all` 1 MiB hit the 30 s timeout and default/government exceeded the 1.30
  exponent budget, so the script exited 1 while those findings remain open.
- No real personal data used; all fixtures are synthetic or published
  documentation examples.
- Workflow safety check remains as recorded in Session 1; no workflow files
  changed.

## Validation not completed

- No CI or CodeQL run for the Session 7 commit: no PR is opened and branch
  pushes do not trigger CI. PR checks are expected when the consolidated PR
  opens on 2026-12-28.
- Node 20, 22 and 26 matrix was not run locally (local Node is v24.22.1); only
  Node 24 core tests and the baseline ran.
- Resource-scaling remediation was not implemented; the Session 7 baseline and
  all Session 6 runs timed out at 1 MiB for all presets, so no exponent was
  computed and the cases are not validated after a fix.
- The local pre-push hook cannot run with the default Turbo cache path (see
  **Container cache limitation**); core checks were run directly and the root
  checks passed with the override in earlier sessions.
- No maintainer review, merge, version bump, publish, tag, or release was
  performed.
- No manual browser or UI validation; Session 7 changes affect core library
  detection, tests, a benchmark script, and documentation only.
- The consolidated PR was not opened (weekly allocation used by #207; due
  2026-12-28).

## Container cache limitation

- In this sandbox, `/workspace/.turbo/cache` is not writable
  (`Permission denied (os error 13)`). Root Turbo commands (`lint`, `build`,
  `typecheck`, `test`) and the repo pre-push hook fail when they try to create
  that directory.
- The working override is `TURBO_CACHE_DIR=/tmp/turbo-cache`. All root checks
  pass with it; run `build` before `typecheck` because the `openredaction`
  compatibility package resolves built workspace type declarations.
- This is an environment limitation, not a library defect. Cloud Git is used
  to push the working branch. Do not change repository workflows or cache
  configuration for this sandbox issue.

## Outstanding approvals

- **Consolidated pull request #214 (opened 2026-12-28):**
  https://github.com/sam247/openredaction/pull/214 — 22 files, five patch
  changesets for `@openredaction/core` (Session 2 Africa + Session 3 Middle
  East + Session 4 Asia-Pacific + Session 5 Asia-Pacific remainder + Session
  6 Middle East context/Australian Medicare + Session 7 Kazakhstan IIN),
  AI-assisted section, open and not draft. CI and CodeQL passed on code head
  `4156083`. Maintainer review, merge, versioning and publishing remain with
  the maintainer.
- **Resource-scaling remediation:** maintainer approval of the indexed
  overlap-lookup proposal and its batch placement (decision 5).
- **PR #207:** merged and released; no approval outstanding.
- **Existing maintainer decisions 1-7:** see below.

## Outstanding maintainer decisions (seven)

1. Enforce the unofficial Venezuelan RIF mod-11 check digit, or keep format
   validation only? (Risk: rejecting exceptional issued RIFs. RIF prefixes P
   and C are also not recognized yet.)
2. `TURKEY_ID` context: **implemented in Session 6** — the Session 6
   assignment authorised a Middle East context pass, so generic "national ID"
   was removed from `TURKEY_ID` and the other nine Middle East identifier
   contexts; the `it.fails` guard became a passing test. Confirm or ask to
   revert. (The Session 3 assignment already authorized replacing the old
   Middle East fixtures and enforcing checksums.)
3. Should ambiguous bare labels (Cédula, DNI) require a country name, or stay
   order-dependent?
4. Should README and docs explain that international patterns are opt-in and
   list validated identifier families?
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
   10.82 vs < 10; Session 6: EMAIL scans 160-268 ms vs 150 ms, 5,180-6,016 ms
   vs 3,000 ms, ratios 10.90-18.68 vs < 10, 2,232 ms vs 2,000 ms, one 5,000 ms
   timeout; the combined timing file still passed 31/31 isolated after the
   post-audit integration run; Session 7: combined-tree isolated ratio 11.59 vs
   < 10 once, then 31/31 twice, and the pattern agent's India UAN ratio 20.76
   vs < 10 once, passed isolated 3/3; Session 8: PR-head full suite clean,
   combined-tree full suite clean twice, isolated timing file 31/31 three
   times, no timing failure observed). Should the maintainer keep the current
   wall-clock thresholds, raise the per-pattern budget, or switch to process CPU
   time / a control baseline? Thresholds and coverage were not changed in
   Sessions 6-8.

## Unresolved factual questions

- Saudi Arabia National ID: no Ministry-published check-digit algorithm text
  was found; SAP SuccessFactors and the DGA open-source validator use Luhn. Is
  Luhn mandated by the Ministry? Current enforcement follows the assignment.
- UAE Emirates ID: ICP publishes no check-digit formula; SAP/industry
  documentation uses Luhn and the DoH example passes. Is Luhn the official
  rule for all issued IDs?
- Israel Teudat Zehut: the Population and Immigration Authority publishes no
  check-digit formula; official forms require the check digit and public
  sources use the Luhn variant. Is the Luhn variant the official rule?
- Saudi VAT and UAE TRN: no check-digit algorithm is published; should any
  future official algorithm be enforced?
- UAE trade licence: no national format exists today; is a federal format
  planned?
- Turkey: NVİ's page does not print the check-digit formula, though the formula
  is widely documented and checked on synthetic values. English naming is
  mixed; generic "national ID" was removed from `TURKEY_ID` in Session 6 per
  the assignment — confirm the direction or ask to revert (decision 2).
  `Türkiye`/`Turkiye` and word-bounded `TR` are supported after the audit fix;
  a record labelled only "National Identity Number" without those tokens is not
  detected.
- Middle East other identifiers: Kuwait Civil ID has no official check-digit
  algorithm verified; Qatar, Bahrain, Oman, Jordan and Lebanon remain shape/
  date/context only. Are official checksum specifications published for any of
  them? Oman's official English name is "Civil Status Card"/"civil number"; is
  "Omani ID" or "Muscat" enough context for records that omit the published
  wording? Bahrain "Personal Number", Jordan "National No." and Lebanon
  "National Number" are official labels but still require a country/city token;
  should those labels be accepted on their own?
- Australian Medicare: ADHA namespaces allow 10 or 11 characters (optional
  IRN). Should the 11th IRN be captured/redacted, and can issue number 0 ever
  appear on an issued card? Current validation requires issue 1-9 per Services
  Australia, accepts compact or printed 4-5-1 single ASCII-space grouping only
  (audit fix) and does not capture the IRN.
- South Africa: the Western Cape Government example `9202204720082` fails the
  SARS Appendix L Luhn rule (computed control digit 3). Is the page example a
  typo, or does it use another rule? The validator follows the SARS formula
  and its `8001015009087` example passes.
- Egypt: the governorate code set (01-04, 11-19, 21-29, 31-35, 88) comes from
  public secondary sources; no official published table was found. Is an
  official check-digit algorithm published anywhere, and do any issued IDs
  carry a check digit that can be validated?
- Venezuela RIF: do any issued RIFs validly fail the common mod-11 rule? Are
  P and C prefixes valid for current RIFs?
- New Zealand IRD upper limit: the 2026-2027 specification and the 10 February
  2026 IRD news use 200,000,000, while the 2025 specification and older guides
  use 150,000,000. Is 200,000,000 the limit for the current period? It is
  enforced as the 2026 limit.
- Indonesia NIK: PP 40/2019 publishes no check digit and does not state whether
  serial 0000 is invalid (a local Dukcapil page says serials start at 0001);
  NIT country and representative codes have no public lookup table. Should
  serial 0000 be rejected, and are those codes validated elsewhere?
- Thailand national ID: DOPA and OECD confirm digit 13 is a check digit but no
  located official DOPA page prints the weights 13..2 and formula; is the
  published method the authoritative official formula? First-digit personnel
  categories (1-8, plus 00-prefixed foreign-worker numbers) are not enforced.
- Malaysia MyKad: JPN publishes no check digit; the IRB TIN note documents
  odd/even final-digit gender parity. Should parity be enforced, or stay
  shape/date/state/context only? The leap-year check treats YY as 2000+YY, so
  a 29 February 1900-equivalent date is accepted; should a pivot be added?
- South Korea RRN: should foreigner/overseas sex digits 5-8 be matched in a
  separate pattern, and are the same century rules official for them? Future
  birth dates are not rejected.
- Kazakhstan IIN: Order No. 521 of 29 June 2023 prints the formula and the
  second weight row but not the first weight row (1-11) or the both-cycles-10
  rule; both are taken from the 2003 programme as amended by Decree No. 352 of
  2007. Is that the intended reading of the current order?
- Kazakhstan e-resident IIN: Law No. 326-VIII of 24 June 2026 (in force
  25 August 2026) adds "ИИН е-резидента"; no separately described format or
  check digit was located. Does it use the same 12-digit IIN format?
- Kazakhstan IIN labels: should the spelled-out "Individual identification
  number" label be matched without the IIN/ИИН/ЖСН abbreviation? The law
  recognizes only ИИН as the official abbreviation; eGov uses IIN and ЖСН.
- Documentation: which counts and opt-in statements are considered correct for
  `allPatterns`, `internationalPatterns`, and the default preset?

## Database changes required

None. Sessions 2-7 change library validation, patterns, tests, a baseline
script, and documentation only; Session 8 changes documentation and the PR
body only. No schema, persistence, service, or production data changes are
required.

## Changes suitable for review

- **PR #214 (opened 2026-12-28):**
  https://github.com/sam247/openredaction/pull/214 — Sessions 2-7
  consolidated batch, 22 files against main `85445e5`, five patch changesets
  for `@openredaction/core`; all files listed under **Pages or records changed**
  for the Session 2-7 batches; docs follow-up commits add the Session 8
  records.
- Session 7 commit adding this handover (plus any audit-fix follow-up) on the
  working branch: all files listed under **Pages or records changed** for the
  Session 7 batch. It includes a fifth patch changeset for
  `@openredaction/core`. Ready with the Session 2-6 batches for the
  consolidated PR on 2026-12-28.
- Session 6 commits `b0f8311` plus the audit-fix follow-up on the working
  branch: all files listed under **Pages or records changed** for the Session 6
  batch. It includes an updated patch changeset for `@openredaction/core`.
  Ready with the Session 2-5 and Session 7 batches for the consolidated PR on
  2026-12-28.
- Session 5 commits (commit that adds this handover plus audit-fix follow-up
  if any) on the working branch: all files listed under **Pages or records
  changed** for the Session 5 batch. It includes an updated patch changeset for
  `@openredaction/core`. Ready with the Session 2, Session 3 and Session 4
  batches for the consolidated PR in the week of 2026-12-28.
- Session 4 commits (initial commit `514ce5a` plus audit-fix follow-up) on
  the working branch: all files listed under **Pages or records changed** for
  the Session 4 batch. It includes a patch changeset for `@openredaction/core`. Ready with
  the Session 2, Session 3 and Session 5 batches for the consolidated PR in the week of
  2026-12-28.
- Session 3 commits `f3cf3e2` plus `235fa18` on the working branch: Middle East
  validation, suite, baseline extension, register/handover and patch
  changeset.
- Session 2 commits `696c4d0` and `f45a579` on the working branch: Africa
  validation, suite, baseline harness, register/handover and patch changeset.
- Session 1 PR #207 is merged and released; it is not pending review.
- No database changes and no release automation changes are included.

## Changes that must remain on hold

- Any second routine pull request while PR #214 is open, more than one
  consolidated PR per agent per week, or a new PR while an agent PR is under
  review. (The consolidated PR for the week of 2026-12-28 is PR #214, opened
  2026-12-28.)
- Resource-scaling remediation (indexed overlap lookup) pending maintainer
  decision 5.
- Confirming the Session 6 removal of generic "national ID" from Middle East
  contexts (implemented per the Session 6 assignment; decision 2); other
  regions' generic "national ID" contexts (South Africa, Egypt, Ghana,
  Philippines, Vietnam) and bare Cédula/DNI changes pending decision 3.
- Timing-threshold changes in `tests/redaction-resource-limits.test.ts` pending
  decision 7; do not weaken coverage.
- Venezuelan RIF checksum enforcement and RIF P/C prefix support, pending
  decision 1.
- Bare "Cédula"/"DNI" classification changes pending decision 3.
- README and docs corrections, pending decision 4.
- Placement of the public Japanese Corporate Number pattern pending decision 6.
- Regional-module refactor for `JAPANESE_CORPORATE_NUMBER` and validator file
  split (audit suggestions deferred; rationale recorded in the register).
- Europe pattern work (`GERMAN_TAX_ID`, `FRENCH_SOCIAL_SECURITY`, Hungarian
  tax ID, Russian SNILS) and India work (PAN, EPIC, driving licence, passport,
  ABHA, UAN) belong to the 11:00 pattern agent; their unmerged branch is not
  part of this batch.
- Any unvalidated performance or security remediation. Potentially exploitable
  findings stay private until the maintainer approves disclosure.
- Any workflow, credential, release, version, or publishing change, which is
  prohibited.

## Security status

- No confirmed exploitable vulnerability in Sessions 2-8. PR #214 CI and
  CodeQL checks passed on code head `4156083`; no code change or new security
  finding in Session 8. Sessions 3-7 regexes
  are bounded literal/digit patterns with short lookarounds, and the new
  validators are linear; catastrophic backtracking or unbounded allocation was
  not found. The Session 7 `KAZAKHSTAN_IIN` regex uses fixed label alternatives
  (IIN/ИИН/ЖСН) and bounded lookarounds; its validator is a two-pass linear
  checksum, and the baseline measured 13.27 ms for 500 candidates and 0
  detections on all adversarial blocks. The resource-scaling finding is triaged as a performance/resource
  defect, not a vulnerability: input is bounded by `maxInputSize` (10 MiB
  default), per-execution regex timeouts and per-pattern match caps remain
  active, and no confidentiality or integrity bypass was found. The Session 5
  non-security generic-context false positive in `OMAN_CIVIL_ID` was fixed in
  Session 6 (both near-miss blocks return 0 detections). The Session 6
  timing-test failures are a shared-VM test-environment flake, not a security
  finding. The scaling finding remains flagged to the maintainer for a decision
  on whether untrusted large-input exposure should be handled as a security
  report. No unpublished security details are recorded here. Future findings
  follow the private reporting process in [SECURITY.md](../../SECURITY.md).
