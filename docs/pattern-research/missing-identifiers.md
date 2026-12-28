# Missing Identifiers and Coverage Improvement Register

Last updated: 2026-12-28
Tracking issue: [#75](https://github.com/sam247/openredaction/issues/75)

This is the companion register to
[`coverage-register.md`](coverage-register.md). It records identifiers that are
not yet implemented and existing patterns with a documented or suspected
accuracy gap. Entries stay here until implemented and marked reviewed in
[`coverage-metadata.json`](coverage-metadata.json).

Priority values are qualitative: **High** = strong privacy relevance, common
identifier, practical detection method; **Medium** = clear privacy relevance
but higher false-positive risk or uncertain specification; **Low** = niche or
context-heavy. Status values: `researched`, `queued`, `in-progress`, `blocked`.

Region ownership confirmed 2026-12-22: this workspace owns India and Europe.
The Testing & Research Agent covered Latin America, then Africa (South Africa
and Egypt on 2026-12-22), and has pushed its Africa and Middle East work on its
own branch. Do not edit African or Middle Eastern validators or patterns.

## Consolidated PR sequencing and PR #215 (opened 2026-12-28)

- **Session 8 (2026-12-28): PR #215 opened.** Heads rechecked:
  `origin/main` at `85445e5`; this branch at `c5fecd0`; testing branch
  `origin/freebuff/574e07ce6dcae9ff480512fc` at `dcb818f` (code head
  `4156083` unchanged; `28f287c` and `dcb818f` are docs-only commits for
  Session 8 records and audit follow-up). Open PRs before opening: #214
  (testing agent's consolidated PR, head `dcb818f`, base `85445e5`), #213 and
  #206 (Dependabot). PR #215 opened non-draft against `main` from
  `freebuff/f90b48172fe920147d697392` at `c5fecd0` (Session 8 adds a docs-only
  commit recording this PR). Open agent PRs after opening: 2 of the shared
  maximum of 3 (#214 and #215). Open PRs total: 4 (#215, #214, #213, #206).
- **Heads checked (2026-12-27):** `origin/main` at `85445e5`; this branch's
  Session 7 batch commit adding this record (run `git log --oneline -1` for the
  exact hash; it includes the Hungarian and Russian implementation, tests,
  changeset, registers and handover). Earlier code batches on this branch are
  `d1e39fc` (PAN), `2cbf423` with `a567404` (Germany, France and five India
  patterns), `bed3f8f` (Netherlands, Poland, Spain) and `2b5ba28` (Italy,
  Bulgaria); the last documentation-only commit was `b368a3d`. Testing &
  Research Agent branch `origin/freebuff/574e07ce6dcae9ff480512fc` is at
  `4156083` (Session 7 finished 10:33; `7ec3658` adds Kazakhstan IIN with tests
  and PR preparation, and `4156083` is the audit-fix follow-up in its register
  and PR draft). This branch is synced from `origin/main`: `origin/main` is an
  ancestor and a trial merge with `origin/main` is clean. No PR is open from
  either agent; only #206 (Dependabot) is open. No PR opened on 2026-12-27.
- **Files both branches modify relative to `85445e5` (still exactly three):**
  `packages/core/src/index.ts` (validator export list),
  `packages/core/src/patterns/international.ts` (validator import block;
  pattern and array additions are in separate hunks) and
  `packages/core/src/validators/index.ts` (validators and helpers). Session 7
  added no shared file: this branch added Hungarian and Russian validators to
  `validators/index.ts` and their exports to `index.ts`; the pattern changes
  are in `eastern-europe.ts`, which the testing branch does not touch. The
  testing branch's other files are Africa, Middle East, Asia-Pacific and
  Central Asia patterns and tests including
  `packages/core/src/patterns/international/central-asia.ts` (Kazakhstan IIN),
  `packages/core/tests/central-asia-patterns.test.ts`,
  `packages/core/tests/redaction-resource-limits.test.ts` (comment only),
  changesets, `docs/RESEARCH_REGISTER.md`, its handover and
  `scripts/resource-baseline.mjs`. This branch's other files are Europe/India
  patterns and tests, changesets, metadata, `scripts/build-pattern-coverage-register.ts`
  and `docs/pattern-research/*`.
- **Trial merge of the Session 7 code tree with `4156083`**
  (`git merge-tree --write-tree --messages`; 2026-12-27; no branch changed):
  content conflicts in exactly two files:
  1. `packages/core/src/index.ts` — validator export list. Keep both sides and
     sort alphabetically. This branch adds `validateBulgarianEGN`,
     `validateDutchBSN`, `validateFrenchSocialSecurity`,
     `validateGermanTaxId`, `validateHungarianTaxId`, `validateIndianABHA`,
     `validateIndianDrivingLicense`, `validateIndianEPIC`,
     `validateIndianPassport`, `validateIndianUAN`,
     `validateItalianFiscalCode`, `validatePAN`, `validatePolishPESEL`,
     `validateRussianSNILS` and `validateSpanishDNI`. The testing branch adds
     `validateAustralianMedicare`, `validateEgyptNationalID`,
     `validateEmiratesID`, `validateIndonesiaNIK`, `validateIsraelID`,
     `validateJapaneseCorporateNumber`, `validateJapaneseMyNumber`,
     `validateKazakhstanIIN`, `validateMalaysiaMyKad`,
     `validateNewZealandIRD`, `validateSaudiNationalID`,
     `validateSaudiVATNumber`, `validateSouthAfricaID`,
     `validateSouthKoreanRRN`, `validateThailandNationalID`,
     `validateTurkeyID` and `validateUAETRN`. Keep all of both sets plus the
     existing exports.
  2. `packages/core/src/patterns/international.ts` — the `../validators`
     import block. Keep both sides: this branch's imports (`validateAadhaar`,
     `validateDutchBSN`, `validateFrenchSocialSecurity`,
     `validateGermanTaxId`, `validateIndianABHA`,
     `validateIndianDrivingLicense`, `validateIndianEPIC`,
     `validateIndianPassport`, `validateIndianUAN`,
     `validateItalianFiscalCode`, `validatePAN`, `validatePolishPESEL`,
     `validateSpanishDNI`) and the testing branch's imports
     (`validateAustralianMedicare`, `validateJapaneseCorporateNumber`,
     `validateJapaneseMyNumber`, `validateSouthKoreanRRN`).
     `validateBulgarianEGN`, `validateHungarianTaxId` and
     `validateRussianSNILS` are imported directly by
     `packages/core/src/patterns/international/eastern-europe.ts`, and
     `validateKazakhstanIIN` by `central-asia.ts`, so none of them is part of
     this conflict.
- **Auto-merged files and hunks:** `packages/core/src/validators/index.ts`
  auto-merges. The trial tree contains 53 exported functions in
  `validators/index.ts` with both sets and no duplicate export names (52
  `validate*` validators plus the `isEmailShaped` helper; 36 on this branch,
  38 on the testing branch, 21 in `85445e5`; the union adds both branches' new
  validators), plus distinct
  private helpers (`isValidPeselCalendarDate`, `hungarianTaxIdCheckDigit` and
  `russianSnilsCheckNumber` from this branch; `isValidCalendarDate` from the
  testing branch). No duplicate helper is present. The `internationalPatterns`
  array and the Europe/Asia-Pacific/Central Asia pattern blocks in
  `international.ts` auto-merge and contain both sets. The auto-merge is
  textual; the second branch must still run lint, typecheck, the core suite
  and both focused test sets after resolving the two conflicts. The Testing &
  Research Agent's Session 7 register records its own scratch integration
  check of this branch at `b368a3d` with main (scratch merge `726ad05`,
  keep-both resolution applied; its combined tree passed its focused and core
  checks with a timing-test retry). That scratch check predates this branch's
  Session 7 Hungarian/Russian code, so it is not a substitute for post-merge
  checks. This workspace did not run a merged-state test and did not edit the
  testing agent's files.
- **Session 8 trial merge (2026-12-28):** repeated
  `git merge-tree --write-tree --messages c5fecd0 dcb818f` on the current
  testing branch head. Result is unchanged from Session 7: conflicts only in
  `packages/core/src/index.ts` (validator export list) and
  `packages/core/src/patterns/international.ts` (validator import block);
  `packages/core/src/validators/index.ts` auto-merges with 53 exported
  functions (52 `validate*` validators plus the `isEmailShaped` helper), no
  duplicate names and distinct private helpers (`isValidPeselCalendarDate`,
  `hungarianTaxIdCheckDigit`, `russianSnilsCheckNumber`; testing
  `isValidCalendarDate`). The two new testing commits touch only its register
  and handover, not code. Keep-both lists and steps below are unchanged.
- **Landing order for the week of 2026-12-28:** open one consolidated PR per
  agent when the weekly allocation opens. Merge the first PR to `main`; the
  second agent then merges the new `origin/main` into its branch with a normal
  merge commit (no rebase or force-push), resolves the conflicts below by
  keeping both sides, verifies the auto-merged validator and pattern blocks,
  and reruns both branches' focused tests plus the core suite and root checks.
  Do not merge the second PR until it contains the first merge. This workspace
  must not resolve or edit the testing agent's files or merge now. PR #214 and
  PR #215 opened on 2026-12-28; the landing order above applies.

### Consolidated PR #215 (opened 2026-12-28; non-draft)

- **PR:** [#215](https://github.com/sam247/openredaction/pull/215) — **Harden
  Europe and India identifier validation**, opened non-draft on 2026-12-28.
- **Base / head:** `main` (`85445e5`) ←
  `freebuff/f90b48172fe920147d697392` (code head `c5fecd0`; Session 8 adds a
  docs-only commit recording this PR; run `git log --oneline -1` for the
  current head).
- **PR state checked 2026-12-28 after opening:** `open`, `draft: false`,
  `mergeable: true`, `mergeable_state: unstable`. Metadata on PR code head
  `c5fecd0`: 28 files, 15 commits, +9,490/-466 lines relative to `85445e5`;
  the Session 8 docs-only commit adds one commit and line edits but no new
  files.
- **Changeset summary:** five patch changesets for `@openredaction/core`
  (`.changeset/india-pan-validation.md`,
  `.changeset/europe-and-india-id-validators.md`,
  `.changeset/europe-bsn-pesel-nif-validators.md`,
  `.changeset/europe-italy-bulgaria-validators.md` and
  `.changeset/europe-hungary-russia-validators.md`). When merged they produce
  one patch release for `@openredaction/core`; no version bump was made here.
- **File list relative to `85445e5` (28 files):**
  - Changesets (5): `.changeset/india-pan-validation.md`,
    `.changeset/europe-and-india-id-validators.md`,
    `.changeset/europe-bsn-pesel-nif-validators.md`,
    `.changeset/europe-italy-bulgaria-validators.md`,
    `.changeset/europe-hungary-russia-validators.md`.
  - Core source (4): `packages/core/src/index.ts`,
    `packages/core/src/patterns/international.ts`,
    `packages/core/src/patterns/international/eastern-europe.ts`,
    `packages/core/src/validators/index.ts`.
  - Core tests (11): `packages/core/tests/pan-pattern.test.ts`,
    `packages/core/tests/german-tax-id-pattern.test.ts`,
    `packages/core/tests/french-social-security-pattern.test.ts`,
    `packages/core/tests/india-identifiers.test.ts`,
    `packages/core/tests/dutch-bsn-pattern.test.ts`,
    `packages/core/tests/polish-pesel-pattern.test.ts`,
    `packages/core/tests/spanish-nif-nie-pattern.test.ts`,
    `packages/core/tests/italian-fiscal-code-pattern.test.ts`,
    `packages/core/tests/bulgarian-egn-pattern.test.ts`,
    `packages/core/tests/hungarian-tax-id-pattern.test.ts` and
    `packages/core/tests/russian-snils-pattern.test.ts`.
  - Repository script (1): `scripts/build-pattern-coverage-register.ts` (PAN
    `tax-id` classification from the 2026-12-22 batch).
  - Research records (7): `docs/pattern-research/validator-designs.md`,
    `docs/pattern-research/coverage-metadata.json`,
    `docs/pattern-research/coverage-register.md`,
    `docs/pattern-research/missing-identifiers.md`,
    `docs/pattern-research/README.md`,
    `docs/pattern-research/session-log.md` and
    `docs/agent-handover/openredaction-pattern-coverage.md`.
- **PR body (as opened on PR #215):**

```markdown
## Summary

Consolidated batch from Sessions 2-7 of the OpenRedaction Pattern Research and
Coverage Manager (2026-12-22 to 2026-12-27; PR opened in Session 8 on
2026-12-28). All test values are synthetic;
every rule follows published official sources recorded in
`docs/pattern-research/coverage-metadata.json` and
`docs/pattern-research/validator-designs.md`.

### Europe (Sessions 3, 4, 5 and 7)
- Germany `GERMAN_TAX_ID`: ELSTER check digit, no leading zero, repeated-digit
  rule, 2-3-3-3 or contiguous layout, German/tax context (68 tests).
- France `FRENCH_SOCIAL_SECURITY`: full 15-character NIR, INSEE XML shape,
  mod-97 key with the Corsica adjustment and official grouped layouts (77).
- Netherlands `DUTCH_BSN`: 9 digits and the 11-proof; leading zeros accepted
  with a non-zero digit among the first three (72).
- Poland `POLISH_PESEL`: 11 digits, five gov.pl century month offsets, real
  calendar date and 1-3-7-9 checksum (89).
- Spain `SPANISH_DNI`: DNI/NIE mod-23 control letter with X/Y/Z mapping (84).
- Italy `ITALIAN_FISCAL_CODE`: 16-character personal shape including omocodia
  substitutions, month/day codes, real dates and the article 7 check letter;
  omocodia progression remains open (127).
- Bulgaria `BULGARIAN_PERSONAL_NUMBER`: 10-digit EGN with century month codes,
  real calendar dates and the article 104 check digit; the 1800-1899
  projection is recorded as validator policy (123).
- Hungary `HUNGARIAN_TAX_ID`: 10 digits, constant first digit 8, Act XX of 1996
  positional mod-11 check digit; remainder 10 rejected; no birth-date range
  enforced; broad `adó`/`tax` context retained as a documented limitation (83).
- Russia `RUSSIAN_SNILS`: official `XXX-XXX-XXX-XX` and `XXX-XXX-XXX XX`
  layouts, all-zero rejected, official check number above `001-001-998` and
  threshold skip for low numbers as a documented design choice; no unofficial
  three-identical-digit rule (92).

### India (Sessions 2 and 3)
- PAN `INDIAN_PAN`: structural `AAAAA9999A` validation (the tenth-character
  algorithm is not published), context and boundary guards (61).
- EPIC `INDIAN_EPIC`, driving licence `INDIAN_DRIVING_LICENSE`, passport
  `INDIAN_PASSPORT`, ABHA `INDIAN_ABHA` and UAN `INDIAN_UAN`: documented
  structures and official layouts where published; structural validation where
  checksum algorithms are unpublished; context required; boundary guards (248).

### Tests and records
- 1,124 synthetic tests across 11 new test files, including bounded
  relative-scaling checks (2,000/8,000, and 4,000/16,000 for PAN and German
  tax ID).
- Coverage metadata, generated coverage register, missing-identifier register,
  validator designs, README, session log and handover updated.
- No workflow, release, credential, version or package-file changes.

## Changesets
Five patch changesets for `@openredaction/core` (one patch release when merged): `.changeset/india-pan-validation.md`, `.changeset/europe-and-india-id-validators.md`, `.changeset/europe-bsn-pesel-nif-validators.md`, `.changeset/europe-italy-bulgaria-validators.md`, `.changeset/europe-hungary-russia-validators.md`.

## Testing
- Focused tests under `NODE_OPTIONS=--max-old-space-size=256` and a 30 s
  timeout on PR head `c5fecd0` (Session 8 run): 175 passed (Hungarian 83,
  Russian 92); all 11 new test files pass.
- Full core suite on PR head `c5fecd0` (Session 8 run): 49 files, 3,406 passed,
  35 expected fail (`it.fails`); no wall-clock timing flake.
- Core `tsc --noEmit`, Biome lint (166 files), core build (74 files; both attw
  checks reported no problems) and `git diff --check` passed on PR head
  `c5fecd0`.
- Trial keep-both merge with testing branch head `dcb818f` (code head
  `4156083`, plus two docs-only commits): conflicts only in
  `packages/core/src/index.ts` and `packages/core/src/patterns/international.ts`;
  `validators/index.ts` auto-merges with 53 exported functions (52 `validate*`
  validators plus the `isEmailShaped` helper) and no duplicate names.

## Open maintainer decisions
- Hungary: keep broad `adó`/`tax` context (matches `adószám`, a different
  11-digit tax number) or narrow it; confirm digits 2-6 stay unchecked (no
  official date range).
- Russia: keep the check-digit skip at or below `001-001-998` (2013 PFR rule,
  absent from current ESKS and 2025 SFR texts).
- Italy: accept any omocodia subset (current) or require right-to-left
  progression; scope of the 11-digit provisional numeric code.
- Bulgaria: 1800-1899 projection for +20 month codes; tightened context.
- Poland: five gov.pl century offsets (current) vs the Act's three ranges.
- Spain: mandatory context and contiguous-only form; K/L/M NIFs and legacy
  10-character NIEs.
- Other conservative context/separator choices: `Steuernummer`-only German
  context, French provisional leading digits/month codes/department letters and
  context, PAN lowercase acceptance.

## Keep-both resolution steps after PR #214 merges
If PR #214 merges first, fetch `origin/main` and merge it into
`freebuff/f90b48172fe920147d697392` with a normal merge commit (no rebase or
force-push). Resolve the two recorded conflicts in `packages/core/src/index.ts`
and `packages/core/src/patterns/international.ts` by keeping both sides: the
sorted union of validator exports/imports and all pattern definitions and
`internationalPatterns` entries. Confirm `packages/core/src/validators/index.ts`
auto-merges with all 53 exported functions (52 `validate*` validators plus the
`isEmailShaped` helper) and distinct private helpers. Do not edit the testing
agent's Africa, Middle East, Asia-Pacific or Central Asia files. Rerun both
branches' focused tests, the full core suite, lint, typecheck, build and root
checks before pushing.

## AI-assisted contribution
This contribution is AI-assisted: prepared and validated with Freebuff (AI
coding agent) and an internal review pass. All checks listed above were run
locally. Maintainer review, merging, versioning, and publishing remain with the
maintainer.

🤖 Generated with Freebuff
Co-Authored-By: Freebuff <noreply@freebuff.com>

## Notes
- All fixtures are synthetic; official documentation examples were used only
  to verify formulas and are not fixtures.
- The regenerated coverage register includes one incidental generated row-order
  change for duplicate-identifier paths (`RFQ_NUMBER`/`SUPPLIER_ID`) from the
  existing unsorted generator scan; no pattern behaviour changed.
- Existing shared-VM timing test `tests/redaction-resource-limits.test.ts` can
  flake; the pattern agent's `tests/india-identifiers.test.ts` has a similar
  wall-clock ratio check; thresholds are unchanged and no assertion was
  weakened.
- No merge, publish, tag or version bump.
```

- **Keep-both resolution steps for the second consolidated PR (after the first
  PR merges):** fetch `origin/main`, merge it into
  `freebuff/f90b48172fe920147d697392` with a normal merge commit (no rebase or
  force-push); in `packages/core/src/index.ts`, keep the sorted union of both
  branches' validator exports (15 from this branch and 17 from the testing
  branch in this PR, plus existing exports); in
  `packages/core/src/patterns/international.ts`, keep the sorted union of the
  `../validators` imports (keep `validateAadhaar`, this branch's 12 additions
  and the testing branch's 4 additions) and keep all pattern definitions and
  `internationalPatterns` entries; confirm `packages/core/src/validators/index.ts`
  auto-merges with all 53 exported functions (52 `validate*` validators plus
  `isEmailShaped`) and distinct private helpers; do not edit the other agent's
  Africa, Middle East, Asia-Pacific or Central Asia files; then run both
  branches' focused tests, the full core suite and root checks before pushing
  the second PR. PR #215 is open; resolve conflicts only after the first PR
  merges.
- **What waits on maintainer decisions before or after merge:** the open
  decisions above (Hungary context and unchecked digits 2-6; Russia low-number
  threshold; Italy omocodia progression and provisional code scope; Bulgaria
  1800-1899 projection and context; Poland century offsets; Spain context and
  K/L/M/legacy scope; Germany, France and PAN conservative choices) plus the
  Testing & Research Agent's decisions 1-6 in the handover. These are recorded
  design choices or documented limitations in the merged code; none blocks
  opening the PR. The design-only Czech `CZECH_NATIONAL_ID` and Romanian
  `ROMANIAN_CNP` patterns wait on official-source conflict and scope decisions
  and are not in this PR.

## Missing identifiers

| Identifier | Country / region | Family | Privacy relevance | Authoritative reference | Format / checksum notes | Existing related pattern | Priority | Status | Last reviewed | Proposed next step |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

The Europe triage queue was cleared on 2026-12-26: all four rows were reviewed
against primary sources and ranked (see "Europe triage outcomes" below). No
missing identifiers are queued for the India/Europe ownership area as of
2026-12-27. The previous India candidates and the reviewed Europe candidates
are implemented on the working branch (see below). Italy's 16-character
codice fiscale and the Bulgarian EGN were implemented on 2026-12-25.
`HUNGARIAN_TAX_ID` and `RUSSIAN_SNILS` were implemented on 2026-12-27 in the
Session 7 batch with 175 synthetic tests and are marked reviewed in the
coverage register. The Italian 11-digit provisional numeric code remains an
open scope question. `CZECH_NATIONAL_ID` and `ROMANIAN_CNP` remain design-only
pending official-source conflicts and maintainer decisions. Research new
candidates from official primary sources before adding rows.

### Europe triage outcomes (cleared 2026-12-26)

All four queued Europe rows were reviewed against official primary sources on
2026-12-26. No row was ranked "not worth a detector": each is a national
tax or identity number with either an official checksum or enough official
structure to justify a future validator. None was implemented in this
research-only session.

| Pattern | Official published rule? | Official sources (checked 2026-12-26) | Rank | Next step and remaining points |
| --- | --- | --- | --- | --- |
| `HUNGARIAN_TAX_ID` (adóazonosító jel) | Yes: structure and check digit | Act XX of 1996, Annex 1 points 1-3, on njt.hu and njt.jog.gov.hu (consolidated text current 1 October 2026) | **Implement** | 10 digits; first digit 8; digits 2-6 days since 1 January 1867; digits 7-9 random serial; no sex or region rule; digit 10 equals the weighted sum of positions 1-9 modulo 11; remainder 10 is never issued. No official birth-date range or day-0 convention was found, so none is enforced. Implemented 2026-12-27 in the Session 7 batch (83 synthetic tests); see `validator-designs.md`. |
| `RUSSIAN_SNILS` | Yes: check number and layouts; all-zero exclusion | PFR information message 21 February 2013 (annex approved 28 January 2013), section 8; ESKS "Валидация" (Gosuslugi); SFR Order No. 1462 of 17 November 2025, section 33 (formats); SFR Order No. 1463 of 17 November 2025 (verify by the algorithm name) | **Implement** | 11 digits; only `XXX-XXX-XXX-XX` or `XXX-XXX-XXX XX`; for numbers above `001-001-998`, weights 9,8,7,6,5,4,3,2,1 on digits 1-9 from left to right, sum < 100 gives the sum, otherwise sum mod 101 with remainder 100 mapped to 00; numbers at or below `001-001-998` skip the check; exclude `000-000-000 00`. "Three identical consecutive digits" is NOT official and is not enforced. Implemented 2026-12-27 in the Session 7 batch (92 synthetic tests); the threshold choice is noted there. |
| `CZECH_NATIONAL_ID` (rodné číslo) | Yes for the general rule; official sources conflict on exceptions | Act 133/2000 section 13 (current from 1 January 2025, e-Sbirka); Ministry of Interior "Rodné číslo obecně" (updated 29 May 2026); ČSSZ "Standardní kontrola rodného čísla"; MZ ČR DASTA value-set page (FSÚ ČVK 2898/1985) | **Design-only** | Act 133/2000 section 13: 10 digits divisible by 11, YYMMDD with +50 for women, +20 (men)/+70 (women) additional set; pre-1 January 1954 nine-digit form without divisibility. Conflicts: the MZ DASTA internal rule says remainder 10 historically mapped to check digit 0 (about 1,000 numbers to 1985, may occur later), while ČSSZ treats non-divisible 10-digit numbers as invalid; 9-digit ending `000` is rejected by ČSSZ and MV as a birth number, but ending `0000` was historically issued; the YY>53 century rule is only a ČSSZ technical mapping; MV says exceptional issued numbers can fail divisibility or encode non-existent dates. Needs maintainer scope decisions before implementation. |
| `ROMANIAN_CNP` | Structure only; no official check-digit formula | HG 295/2021 article 18; HG 255/2024 article 153; MAI CNP guidance (11 May 2024); ANAF D112 annex (updated 7 September 2026) | **Design-only** | HG 295/2021 article 18 and HG 255/2024 article 153 publish the 13-digit `SAALLZZ` + `JJNNN` + control-digit structure; first digit 1-6; control digit "assigned by computer". No formula appears in either act or the ANAF D112 annex, which says only "Verificarea cifrei de control..." and permits first-digit values `1,2,5,6,7,8,9`. Weights `279146358279`, mod 11 and remainder 10→1 appear only on the DPCJEP Mehedinți county page (non-normative) and secondary sources. MAI 2024 says SIIEASC uses county code 70; first-digit 7-9 are not defined in the norms. Needs a maintainer decision on formula authority and 7-9 scope before implementation. |

`HUNGARIAN_TAX_ID` and `RUSSIAN_SNILS` were implemented on 2026-12-27 in the
Session 7 batch (83 and 92 synthetic tests; see below).
`CZECH_NATIONAL_ID` and `ROMANIAN_CNP` remain design-only.

**Corrections from the 2026-12-26 source check:** the 2026-12-25 statement
that "ANAF D112/D300 validation uses weights 279146358279 mod 11 with remainder
10 mapped to 1" was incorrect. The ANAF D112 annex contains no such formula;
the weights appear only on the DPCJEP Mehedinți county page and secondary
sources. The PESEL regulation reference was also corrected: the relevant
instrument is the Regulation of the Minister of Internal Affairs of
4 January 2012 (consolidated text Dz.U. 2015 poz. 1984),
section 7, which gives only the check digit; the century ranges are in
article 15(2)(2) of the consolidated Act (Dz.U. 2026 poz. 384, 20 March
2026).

### Implemented on the working branch, awaiting release

All entries below are on branch `freebuff/f90b48172fe920147d697392`, not in
`main` or a released package. They are marked reviewed in
[`coverage-metadata.json`](coverage-metadata.json) and the coverage register.
All fixtures are synthetic. See [`validator-designs.md`](validator-designs.md)
for the designs, sources, test plans and open questions.

- **Hungarian tax ID (adóazonosító jel)** — implemented in the 2026-12-27
  batch (`HUNGARIAN_TAX_ID`, `validateHungarianTaxId`, 83 synthetic tests in
  `packages/core/tests/hungarian-tax-id-pattern.test.ts`). Enforces ten
  contiguous digits, constant first digit 8, digits 7-9 as an unchecked random
  serial, and digit 10 = sum(position × digit, positions 1-9) mod 11; a
  first-nine remainder of 10 is rejected because such a value is never issued.
  Digits 2-6 (days since 1 January 1867) are not checked as a date range
  because the Act publishes no range or day-0 convention. Context keeps the
  existing Hungarian/adó/tax terms and adds `adóigazolvány`, `NAV` and
  `Nemzeti Adó- és Vámhivatal`; the broad `adó` term still matches `adószám`
  (a different 11-digit tax number) and generic `tax`, recorded as a
  documented limitation pending maintainer review. Boundary guards reject
  captures inside longer digit runs and separator-plus-digit continuations.
- **Russian SNILS (СНИЛС)** — implemented in the 2026-12-27 batch
  (`RUSSIAN_SNILS`, `validateRussianSNILS`, 92 synthetic tests in
  `packages/core/tests/russian-snils-pattern.test.ts`). Accepts only the two
  official layouts `XXX-XXX-XXX-XX` and `XXX-XXX-XXX XX` (SFR Order No. 1462
  of 17 November 2025, section 33) and rejects the all-zero value
  `000-000-000 00`. For numbers above `001-001-998`, digits 10-11 are the
  check number with weights 9,8,7,6,5,4,3,2,1 on digits 1-9 from left to
  right: sum < 100 gives the check number, otherwise sum mod 101 with remainder
  100 mapped to 00. Numbers at or below `001-001-998` skip the check-digit
  comparison as the 2013 PFR rule states; that threshold is absent from the
  current ESKS page and 2025 SFR orders and is a documented design choice
  pending maintainer confirmation. The unofficial three-identical-digit rule
  is not enforced. Only the exact all-zero value `000-000-000 00` is rejected;
  a zero first-nine body with non-zero check digits falls below the threshold
  and is accepted. Context keeps Russia/SNILS/pension terms and adds
  `страховой номер`, `ПФР`, `СФР`, `ЕФС-1` and `индивидуальный лицевой счёт`.
  Boundary guards reject longer digit runs and separator-plus-digit
  continuations.
- **Italian fiscal code (codice fiscale)** — implemented in the 2026-12-25
  batch (`ITALIAN_FISCAL_CODE`, `validateItalianFiscalCode`, 127 synthetic
  tests in `packages/core/tests/italian-fiscal-code-pattern.test.ts`). Covers
  the 16-character personal alphanumeric form, including the seven omocodia
  substitution positions with the D.M. article 6 table and the article 7 check
  letter over the first fifteen characters as written. Any subset of the seven
  positions is accepted when the table letters, decoded date and check letter
  pass. Official sources checked on 2026-12-26 (D.M. article 6, Agenzia FAQ,
  2026 guide and 2016 audizione) state the right-to-left order but do not state
  that non-progressive subsets are invalid or must be rejected; the progression
  question remains open for the maintainer. Validates
  the month letter, day/sex codes, a real calendar date (using 2000 + YY for
  leap days) and the check letter; requires Italian fiscal-code context and
  rejects separators. The 11-digit provisional numeric form (D.M. articles
  8-10) is not covered; its check digit is numeric (article 9), not the
  alphanumeric article 7 check character. Open questions remain in the design
  document.
- **Bulgarian personal number (ЕГН / EGN)** — implemented in the 2026-12-25
  batch (`BULGARIAN_PERSONAL_NUMBER`, `validateBulgarianEGN`, 123 synthetic
  tests in `packages/core/tests/bulgarian-egn-pattern.test.ts`). Enforces ten
  contiguous digits, the three century-coded month ranges (21-32 projected to
  1800-1899, 01-12 to 1900-1999, 41-52 to 2000-2099), real Gregorian dates
  and the article 104 check digit `(sum mod 11) mod 10` with weights
  2,4,8,5,10,9,7,3,6. The official text gives no lower bound or century for
  +20 month codes (checked 2026-12-26); projecting them to 1800-1899 is
  validator policy, not an official rule, and remains a maintainer question.
  The ninth-digit sex parity and region/serial ranges are not validated;
  context now requires Bulgarian/EGN wording rather than the generic
  `personal number` phrase.
- **Dutch BSN (Burgerservicenummer)** — implemented in commit `bed3f8f`
  (`DUTCH_BSN`, `validateDutchBSN`, 72 synthetic tests in
  `packages/core/tests/dutch-bsn-pattern.test.ts`). Enforces 9 contiguous
  digits, the official 11-proof (weights 9..2 and -1, total divisible by 11),
  and a non-zero digit in the first three positions. Official Dutch sources
  allow leading zeros and padding: RvIG LO BSN 2025.Q4 (11 November 2025)
  gives length 8..9 and adds a leading zero to an 8-digit value in the
  11-proof; NederlandWereldwijd says a BSN can start with one or more zeros;
  Belastingdienst 2026 version 3.1 (1 July 2026, LH9861T62FD) requires
  left-padding to 9 digits and at least one non-zero among the first three
  positions. The implementation accepts leading-zero BSNs and rejects only the
  `000` prefix. The 2026-12-24 brief's "leading zero rejected" wording is
  superseded; this factual question was closed on 2026-12-26, and no
  maintainer decision remains. Separators are
  not accepted. Context requires BSN, burgerservicenummer, Dutch, Netherlands,
  Belastingdienst, RvIG, SVB or related terms.
- **Polish PESEL** — implemented in commit `bed3f8f` (`POLISH_PESEL`,
  `validatePolishPESEL`, 89 synthetic tests in
  `packages/core/tests/polish-pesel-pattern.test.ts`). Enforces 11 contiguous
  digits, the five official month offsets (+80, 0, +20, +40, +60), a real
  Gregorian birth date including leap years, and the official weighted
  checksum (weights 1,3,7,9,1,3,7,9,1,3; check digit
  `(10 - sum mod 10) mod 10`). The Act's three-century list (consolidated
  Dz.U. 2026 poz. 384, article 15(2)(2): 1800-1899, 1900-1999, 2000-2099) and
  the gov.pl page updated 18 March 2026 (five offsets, adding 2100-2199 and
  2200-2299) still differ; no official reconciliation was found on 2026-12-26.
  The implementation follows gov.pl and records the open discrepancy. The
  check-digit regulation is the Regulation of the Minister of Internal Affairs
  of 4 January 2012 (consolidated Dz.U. 2015 poz. 1984),
  section 7; it gives the check digit only. Context requires PESEL, Polish,
  Poland, Polska or Ewidencji Ludności.
- **Spanish NIF/NIE (personal DNI and NIE)** — implemented in commit `bed3f8f`
  (`SPANISH_DNI`, `validateSpanishDNI`, 84 synthetic tests in
  `packages/core/tests/spanish-nif-nie-pattern.test.ts`). Enforces 8 digits plus
  a mod-23 control letter for DNI (leading zeros allowed) or X/Y/Z plus 7
  digits plus the control letter for NIE, using the table
  `TRWAGMYFPDXBNJZSQVHLCKE` and X/Y/Z to 0/1/2 mapping. Values are contiguous;
  spaces, hyphens and dots are rejected. Context is required, which is a
  behaviour change from the earlier permissive pattern. Official sources
  checked on 2026-12-26 (Interior, AEAT, BOE) define format, holders and
  control letter only; no official source addresses whether a label or nearby
  context is needed, so the context requirement is a detector design choice
  pending maintainer confirmation. K/L/M special NIFs and legacy 10-character
  NIEs are not covered.
- **PAN (Permanent Account Number), India** — implemented in commit `d1e39fc`
  (`INDIAN_PAN`, `validatePAN`, 61 synthetic tests in
  `packages/core/tests/pan-pattern.test.ts`). The tenth-character check
  algorithm is not published, so validation is structural only and requires
  PAN, tax or India context.
- **German tax ID (Steueridentifikationsnummer / IdNr)** — implemented in
  commit `2cbf423` (`GERMAN_TAX_ID`, `validateGermanTaxId`, 68 synthetic tests
  in `packages/core/tests/german-tax-id-pattern.test.ts`). Enforces the ELSTER
  check digit, 11-digit shape, no leading zero, one repeated or tripled digit in
  the first 10 digits, and no three equal consecutive digits. Accepts
  contiguous or 2-3-3-3 grouped forms with inline whitespace; hyphens and dots
  are not accepted. Context requires German/tax words; `Steuernummer` alone does
  not unlock the pattern (conservative open question). Leading-zero test IDs
  are not detected.
- **French social security number (NIR)** — implemented in commit `2cbf423`
  (`FRENCH_SOCIAL_SECURITY`, `validateFrenchSocialSecurity`, 77 synthetic tests
  in `packages/core/tests/french-social-security-pattern.test.ts`). Enforces
  the full 15-character INSEE XML shape and mod-97 key with the Corsica `2A`/
  `2B` adjustment; accepts contiguous or grouped forms with inline whitespace
  or hyphens. Detection requires French/social-security context (pending
  maintainer confirmation). Provisional leading digits other than 1/2 and
  special month codes remain open questions and are not restricted. The INSEE
  `[0-9AB]` shape is enforced literally at position 7 (only digits or `A`/`B`
  are accepted there); whether to narrow department letters to `2A`/`2B` remains
  open. Dots, parentheses, other separator placements and line breaks
  (CR/LF/U+2028/U+2029) are not accepted.
- **EPIC / Voter ID, India** — implemented in commit `2cbf423`
  (`INDIAN_EPIC`, `validateIndianEPIC`, tests in
  `packages/core/tests/india-identifiers.test.ts`). Structural check only for
  3 letters + 7 digits; the ECI does not publish the check-digit algorithm or
  FUSN letter ranges. Detection requires a labeled EPIC (`EPIC No.`,
  `EPIC number/card/ID`, `EPIC:` or `EPIC=`), voter/elector, Election
  Commission, India(n) or Hindi context; unlabeled `epic`/`EPIC` (ordinary
  prose or unrelated acronyms such as `EPIC GAMES`) does not unlock. Older
  cards with superseded or non-standard numbers are not covered.
- **Driving Licence, India** — implemented in commit `2cbf423`
  (`INDIAN_DRIVING_LICENSE`, `validateIndianDrivingLicense`, tests in
  `packages/core/tests/india-identifiers.test.ts`). Supports the current
  16-character national format (contiguous or VIZ `SCACN-yyyy-123456C` layout)
  and the legacy 15-character Sarathi entry format (contiguous or official
  hyphen/space placements). The checksum algorithm is not published, so the
  final digit is checked as a digit only; state codes, authority codes and
  years are not validated semantically. Older state-specific formats are not
  covered. A bare `DL-...` value does not unlock the pattern. A value followed
  by a hyphen or inline whitespace and further digits is not detected
  (conservative boundary guard).
- **Passport number, India** — implemented in commit `2cbf423`
  (`INDIAN_PASSPORT`, `validateIndianPassport`, tests in
  `packages/core/tests/india-identifiers.test.ts`). Structural check only for
  1 letter + 7 digits from government receiving forms; no public checksum and
  no explicit MEA/Passport Seva format page. Requires passport or travel-document
  context; the country name alone is not enough. A value followed by a hyphen
  or inline whitespace and further digits is not detected (conservative
  boundary guard). The reported two-letter plus six-digit e-passport format has
  no official MEA specification found and is not accepted.
- **ABHA number, India** — implemented in commit `2cbf423` (`INDIAN_ABHA`,
  `validateIndianABHA`, tests in `packages/core/tests/india-identifiers.test.ts`).
  Checks the 14-digit shape only (no published checksum). Accepts contiguous,
  2-4-4-4 and 4-4-4-2 grouped forms with a single inline space/NBSP or hyphen
  between groups; repeated separators, spaces around hyphens and line breaks
  (CR/LF/U+2028/U+2029) are rejected by both pattern and validator. The 91
  prefix seen in API samples is not enforced because the ABDM FAQ describes the
  number as a random 14-digit number. Other groupings and the separate ABHA
  address alias (`name@abdm`) are not covered. Requires ABHA/ABDM/NHA/health
  context.
- **UAN (EPFO Universal Account Number), India** — implemented in commit
  `2cbf423` (`INDIAN_UAN`, `validateIndianUAN`, tests in
  `packages/core/tests/india-identifiers.test.ts`). Checks contiguous 12 digits
  only and requires UAN/EPFO/EPF/provident-fund/PF context. No checksum is
  enforced: current EPFO FAQ states only 12 digits; an older 2014 KYC manual
  copy   mentions Verhoeff, but no current official specification was located.
  Grouped forms are not covered. A value followed by a hyphen or inline
  whitespace and further digits is not detected (conservative boundary guard).

### Business and public identifiers (not personal PII by default)

- **GSTIN** identifies a business (with a PAN embedded). It is not personal PII
  by default; do not add it without a documented personal-data use case.
- **Vehicle registration numbers** are generally public reference numbers.
  Existing vehicle patterns cover jurisdiction-specific plates; do not broaden
  them to all plates without context.

## Potential coverage improvements (triage queue)

These are observations from reading the current pattern source on 2026-12-21.
They are not yet implemented and have not all been checked against
authoritative specifications. Verify the specification first; change code only
with synthetic tests that show an improvement.

Paths in the Evidence column are relative to `packages/core/src/patterns/`.

| Pattern | Observed gap | Evidence | Proposed next step | Priority | Status | Last checked |
| --- | --- | --- | --- | --- | --- | --- |
| `ISRAEL_ID` | Checksum claimed in comment and description; validator checks only length and context. | `international/middle-east.ts`: comment says "9 digits with Luhn checksum". | Verify the Israeli Ministry of Interior check-digit algorithm; implement and add fixtures. | High | queued | 2026-12-21 |
| `TURKEY_ID` | Checksum claimed in comment and description; validator checks only length, first digit and context. | `international/middle-east.ts`: comment and description say "with checksum". | Verify the NVİ TC Kimlik No algorithm; implement both check digits and add fixtures. | High | queued | 2026-12-21 |
| `SOUTH_AFRICA_ID` | Comment claims Luhn checksum; validator does not implement it. Date check accepts any month 1–12 and day 1–31; citizenship digit is not checked. | `international/africa.ts`: comment says "Checksum (Luhn algorithm)". | Verify Home Affairs/SARS specification; add Luhn, real calendar-date validation and citizenship check. | High | queued | 2026-12-21 |
| `EGYPT_NATIONAL_ID` | Validator's date slices are shifted relative to the documented `YYYYMMDD` layout: month is read from `value.substring(5, 7)` and day from `value.substring(7, 9)`. | `international/africa.ts`: comment documents `YYYYMMDDLLLCCG`. | Verify the Egyptian civil-registry ID structure; fix date positions with fixtures. | High | queued | 2026-12-21 |
| `KUWAIT_CIVIL_ID` | Comment describes a check digit, but validator checks only context and month/day range. | `international/middle-east.ts`: comment lists `C: Check digit`; validator has no checksum. | Find PACI/Kuwait specification for the check digit and date format before changing. | Medium | queued | 2026-12-21 |
| `NEW_ZEALAND_IRD` | Comment says "8-9 digits with check digit"; validator checks only length and context. | `international/oceania.ts`: comment and validator. | Check Inland Revenue IRD number check-digit rules and implement. | Medium | queued | 2026-12-21 |
| `ARGENTINA_CUIT` | Comment says "11 digits with check digit"; regex requires hyphen separators; validator checks only length and context. | `international/latin-america.ts`: comment and validator. | Verify AFIP CUIT/CUIL check-digit algorithm and implement. | Medium | queued | 2026-12-21 |
| `INDONESIA_NIK` | Regex accepts any 16-digit number in Indonesian context; no province, birth-date or female day-offset validation. | `international/southeast-asia.ts`: regex `\b(\d{16})\b`; validator checks length and context only. | Verify Dukcapil NIK structure; add province list and date/offset validation. | Medium | queued | 2026-12-21 |
| `EMPLOYEE_ID`, `CONTRACT_REFERENCE`, `SUPPLIER_ID`, `RFQ_NUMBER` | Each identifier is defined in two pattern files; `allPatterns` includes both definitions. | `EMPLOYEE_ID`: `personal.ts` + `industries/hr.ts`; `CONTRACT_REFERENCE`: `industries/legal.ts` + `industries/procurement.ts`; `SUPPLIER_ID`: `industries/procurement.ts` + `industries/manufacturing.ts`; `RFQ_NUMBER`: `industries/manufacturing.ts` + `industries/procurement.ts`. | Inspect both definitions, confirm intended category ownership with maintainers, then de-duplicate in a dedicated PR with tests. | Medium | queued | 2026-12-21 |

`GERMAN_TAX_ID` and `FRENCH_SOCIAL_SECURITY` left this queue on 2026-12-23
after implementation on the working branch. `DUTCH_BSN`, `POLISH_PESEL` and
`SPANISH_DNI` were reviewed and implemented on 2026-12-24 in commit `bed3f8f`.
`ITALIAN_FISCAL_CODE` was researched on 2026-12-24 with a design only and
implemented on 2026-12-25 in commit `2b5ba28`. At the start of 2026-12-25 this
register's Europe triage queue held only the Italy row. After implementing
Italy, the session reviewed the existing Europe patterns against official
sources and selected `BULGARIAN_PERSONAL_NUMBER` because GRAO Ordinance article
104 gives complete date and checksum rules; Romania was examined and deferred
because HG 295/2021 does not publish its control-digit formula; Czech,
Hungarian and Russian candidates were added to the queue with their evidence
gaps. `BULGARIAN_PERSONAL_NUMBER` was implemented in commit `2b5ba28`. The
four remaining Europe rows (Romania, Czechia, Hungary and Russia) were
re-checked on 2026-12-26 and the Europe triage queue was cleared: Hungary
(`HUNGARIAN_TAX_ID`) and Russia (`RUSSIAN_SNILS`) were ranked implement and
were implemented on 2026-12-27 in the Session 7 batch (83 and 92 synthetic
tests; both marked reviewed in the coverage register); Czechia
(`CZECH_NATIONAL_ID`) and Romania (`ROMANIAN_CNP`) remain ranked design-only
pending official-source conflicts and maintainer decisions. See
"Europe triage outcomes" above. The 2026-12-25 statement that ANAF D112/D300
validation uses weights 279146358279 was wrong and is corrected above.
`AUSTRALIAN_MEDICARE` was removed from this queue on 2026-12-21 after review:
the validator multiplies the first 8 digits by weights `1, 3, 7, 9, 1, 3, 7, 9`,
takes the sum modulo 10 and compares with the 9th digit; the 10th digit is the
issue number and does not take part. This matches the Australian Digital Health
Agency conformance profile; the Testing & Research Agent tightened the
separator rules and corrected the header comment in Session 6 on its branch at
`2f4ff8a`. This branch does not own that pattern.

## Resolved factual questions (2026-12-26)

- **Dutch BSN leading zeros — settled.** RvIG LO BSN 2025.Q4 (11 November
  2025) gives BSN length 8..9 and footnote 22 says an 8-digit BSN receives a
  leading zero in the 11-proof; NederlandWereldwijd states that a BSN can begin
  with one or more zeros; Belastingdienst 2026 specification version 3.1
  (1 July 2026, LH9861T62FD) requires 9-digit supply left-padded with zeros and
  at least one non-zero among the first three positions. The implementation
  already matches. The 2026-12-24 assignment brief's "leading zero rejected"
  wording is superseded; no maintainer decision is needed.
- **Other Europe factual questions — not settled by official sources.** The
  2026-12-26 checks did not resolve Italian omocodia non-progressive subsets,
  Bulgarian EGN +20 projection for 1800-1899, Polish PESEL century ranges, or
  Spanish DNI/NIE label context. Each remains listed as an open maintainer
  decision below with the exact official-source position.

## Open maintainer decisions

These questions are Claude's to decide. The 2026-12-26 source check closed the
Dutch BSN leading-zero question and left the other factual questions open with
sharper wording; the 2026-12-25 Italy and Bulgaria implementations and the
2026-12-27 Hungary and Russia implementation keep the recorded design choices
and do not resolve the remaining choices.

- **Polish PESEL century offsets:** official sources still differ. Act
  (Dz.U. 2026 poz. 384) article 15(2)(2) lists three ranges (1800-1899,
  1900-1999, 2000-2099); gov.pl updated 18 March 2026 still lists five offsets
  including 2100-2199 and 2200-2299. No official reconciliation was found on
  2026-12-26. Keep the five gov.pl offsets (current behaviour) or restrict to
  the Act's three ranges?
- **Spanish DNI/NIE:** official sources checked on 2026-12-26 define format,
  holders and control letter only and do not address label context. Confirm
  the mandatory context and contiguous-only requirement (detector design
  choices), and whether K/L/M special NIFs or legacy 10-character NIEs should
  be separate patterns.
- **Italy codice fiscale (including omocodia):** Maintainer feedback helpful
  on the Italy codice fiscale design before implementation: omocodia scope,
  provisional 11-digit codes, check letter over omocodia letters as written,
  two-digit year `00` leap-day handling, mandatory context, lowercase
  acceptance and place-code validation.
- **Italian omocodia progression (recorded 2026-12-25):** D.M. article 6 says
  substitutions start from the rightmost digit ("a partire da quella di
  destra"). Official sources checked on 2026-12-26 (D.M. article 6, Agenzia
  FAQ, 2026 guide and 2016 audizione) state that order but do not state that
  non-progressive subsets are invalid or must be rejected. Should
  `validateItalianFiscalCode` reject omocodia combinations that do not
  progress right-to-left (positions 15, 14, 13, 11, 10, 8, 7), or continue
  accepting any subset of the seven positions with valid letters, decoded date
  and check letter? The current implementation accepts any subset.
- **Bulgarian EGN projection:** GRAO Ordinance article 104(3) and the GRAO
  election page say only that +20 applies to persons born up to and including
  31 December 1899 (the election page says before 1 January 1900), with no
  lower bound or century. The 1800-1899 projection is validator policy;
  official sources do not settle it (checked 2026-12-26). Confirm keep the
  projection or restrict calendar checks.
- **Hungary `HUNGARIAN_TAX_ID` and Russia `RUSSIAN_SNILS` (2026-12-26 designs
  implemented in the 2026-12-27 batch):** confirm whether to keep the existing
  broad `adó`/`tax` context for Hungary (it matches `adószám`, a different
  11-digit tax number) or narrow it, and confirm that digits 2-6 stay
  unchecked (the Act gives no birth-date range or day-0 convention). Confirm
  whether Russia should skip the check digits for numbers at or below
  `001-001-998` as the 2013 PFR rule says (current ESKS and 2025 SFR orders do
  not state the threshold). The implementation does not enforce a birth-date
  range for Hungary or a three-identical-digits rule for Russia because no
  official source supports them.

**Testing & Research Agent decisions 1-6 (carried forward unchanged):**

1. Enforce the unofficial Venezuelan RIF mod-11 check digit, or keep format
   validation only? (Risk: rejecting exceptional issued RIFs. RIF prefixes P
   and C are also not recognized yet.)
2. `TURKEY_ID` context: recommendation is to keep generic "national ID"
   because official English naming is mixed and the checksum now filters most
   collisions. Confirm keep, or ask for removal in a follow-up (with a review
   of generic "national ID" in the Saudi, UAE and Israel contexts). The Session
   3 assignment already authorized replacing the old Middle East fixtures and
   enforcing checksums.
3. Should ambiguous bare labels (Cédula, DNI) require a country name, or stay
   order-dependent?
4. Should README and docs explain that international patterns are opt-in and
   list validated identifier families?
5. Approve the indexed overlap-lookup remediation for the resource-scaling
   defect, and confirm whether it belongs in the consolidated PR for the week
   of 2026-12-28 or a later batch.
6. Keep `JAPANESE_CORPORATE_NUMBER` (a public business identifier published
   freely by the National Tax Agency) in the opt-in international/government
   patterns, or exclude public business identifiers from PII detection?
