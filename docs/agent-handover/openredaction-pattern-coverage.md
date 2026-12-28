# Agent handover: OpenRedaction pattern coverage

Last updated: 2026-12-28
Cadence: daily at 11:00 UK time, after the Testing & Research Agent runs at
10:00 UK time
Tracking issue: [#75](https://github.com/sam247/openredaction/issues/75)

## Identity and current state

- **Agent name:** OpenRedaction Pattern Research & Coverage Manager
- **Repository:** sam247/openredaction
- **Active branch:** `freebuff/f90b48172fe920147d697392`
- **Latest completed implementation batch commit:** `c5fecd0`
  (`feat(core): validate Hungarian tax ID and Russian SNILS (Session 7)`,
  2026-12-27; validators, tests, changeset, registers and handover).
- **Current PR:** [#215](https://github.com/sam247/openredaction/pull/215)
  (**Harden Europe and India identifier validation**), opened non-draft on
  2026-12-28 against `main` at `85445e5` from this branch at `c5fecd0` plus a
  docs-only Session 8 commit. Details are in Pending contributions below.
- **Previous implementation batch commit:** `2b5ba28`
  (`feat(core): harden Italian fiscal code and Bulgarian EGN`)
- **Earlier implementation batches:** `bed3f8f` (hardened Dutch, Polish and
  Spanish identifiers), `2cbf423` (Europe and India identifier validators)
  with audit follow-up `a567404`, and `d1e39fc` (Indian PAN).
- **Handover update commits:** the 2026-12-28 Session 8 docs-only commit
  recording PR #215, the 2026-12-27 Session 7 batch commit `c5fecd0` (code,
  tests, changeset, registers and handover together), the 2026-12-26 research
  documentation commit `b368a3d` (after `6db0ef1`), the documentation
  follow-up commit `6caeaad` after `2b5ba28`, the post-audit follow-up commit
  after `6caeaad`, and earlier handover updates `f8595fc` and `ef4fb9e`; run
  `git log --oneline -- docs/agent-handover/openredaction-pattern-coverage.md`
  to list commits touching this handover.
- **Pre-push audit follow-up (2026-12-25 batch):** completed 2026-12-25 in the
  post-audit follow-up commit on the active branch after `6caeaad`. The single audit found
  no validator formula defect. Fixes: added 11 Italian tests (progressive
  omocodia levels 1-7, valid 2024 leap-day omocodia, non-progressive acceptance
  pending the open question, and omocodia-encoded 31 April/non-leap 29 February
  rejection), removed the duplicate calendar helper by reusing the existing
  private `isValidPeselCalendarDate`, recorded the D.M. article 6 right-to-left
  omocodia progression as an open question, and corrected handover/head
  references. No assertion threshold was weakened.
- **Pre-push audit follow-up (Session 7 batch):** one independent audit on
  2026-12-27 found no blocking defect. Fixes applied before commit: corrected
  the PR draft scaling claim and exported-function wording (53 exported
  functions: 52 `validate*` validators plus `isEmailShaped`), changed the new
  tests to import validators through the public entry `../src`, replaced
  redundant SNILS assertions with distinct layout and 99/102 boundary checks,
  added a Hungarian hyphen-prefix boundary case, added the zero-body SNILS
  threshold edge to tests and docs, clarified the redundant Hungarian context
  alternatives, and wrapped the README resource paragraph. No assertion was
  weakened.
- **Date of latest research session:** 2026-12-26 (Europe triage research and
  documentation only). The 2026-12-27 Session 7 was an implementation and PR
  preparation session; no new source research was needed beyond the recorded
  2026-12-26 official sources.
- **Date of completed implementation batch:** 2026-12-27
- **Date of latest session:** 2026-12-28 (Session 8: consolidated PR #215
  opened; docs-only records update, no new source research or code changes)
- **Previous batches:** PR #208 merged by the maintainer on 2026-12-21 at
  13:52 UTC (merge commit `370bb8a`) and released in
  `@openredaction/core@2.0.9`. The 2026-12-22 PAN batch (`d1e39fc`), the
  2026-12-23 Europe/India batch (`2cbf423`) with audit follow-up `a567404`, the
  2026-12-24 Europe batch (`bed3f8f`), the 2026-12-25 Italy/Bulgaria batch
  (`2b5ba28`) and the 2026-12-27 Hungary/Russia batch (the commit adding this
  handover) are on this branch and not yet in `main` or a release.
- **Main sync (checked 2026-12-28):** `origin/main` remains at `85445e5`,
  which includes the merged community PR #210 and the 2.0.10 release. The
  branch already contains `85445e5` through earlier sync merge `ad01c47`;
  `git merge-base HEAD origin/main` is `85445e5` and a trial merge with
  `origin/main` is clean, so no new sync commit was needed. PR #215 targets
  `main` at `85445e5`. Earlier PAN and docs commits remain on the branch.
- **Open pull requests from this agent:**
  [#215](https://github.com/sam247/openredaction/pull/215) (**Harden Europe
  and India identifier validation**) opened non-draft on 2026-12-28 against
  `main` at `85445e5` from this branch at `c5fecd0` (plus a docs-only Session 8
  commit). Open PRs checked 2026-12-28: 4 total — #215 (this agent), #214
  (testing agent), and #213/#206 (Dependabot). Open agent PRs: 2 of the shared
  maximum of 3.
- **Weekly PR allocation:** PR #215 uses the week of 2026-12-28 allocation
  (PR #208 used the week of 2026-12-21). No PR was opened on 2026-12-27. The
  consolidated PR title, body, 28-file list, five changesets, keep-both steps
  and waiting maintainer decisions are in
  `docs/pattern-research/missing-identifiers.md`; PR #215 waits on maintainer
  review and merge. Do not open another PR or issue while it is open.
- **Maintainer and release owner:** Claude (`@sam247`). This agent does not
  approve, merge or release changes.
- **Handover location:** `docs/agent-handover/openredaction-pattern-coverage.md`
- **Registers:** `docs/pattern-research/coverage-register.md` (generated from
  `allPatterns` and `coverage-metadata.json`),
  `docs/pattern-research/missing-identifiers.md`, and
  `docs/pattern-research/validator-designs.md`.
- **Operating guide:** `docs/pattern-research/README.md`
- **Session record:** `docs/pattern-research/session-log.md`

## Completed contributions

First session and batch (2026-12-21), opened as PR #208 and merged:

- Replaced the placeholder `INDIAN_AADHAAR` validator with Verhoeff validation
  (`validateVerhoeff`, `validateAadhaar`), enforced a leading digit from 2 to
  9, and exported both validators from `@openredaction/core`.
- Tightened Aadhaar boundaries and formatting, context matching, tests (47
  synthetic Aadhaar tests and 2 validator tests), and added a patch changeset.
- Added the coverage register generator
  (`scripts/build-pattern-coverage-register.ts`), research metadata overlay,
  coverage register, missing-identifier register, session log and research
  workflow README.
- Verified and recorded that pull requests and feature-branch pushes cannot
  trigger npm publishing or release workflows (`docs/PUBLISHING.md` and
  `docs/pattern-research/README.md`).
- Addressed independent audit and bot review findings before the final commit.
- PR #208 was merged on 2026-12-21 and included in the published
  `openredaction@2.0.9` release (`2.0.8` contains the earlier security fix).

Second session and batch (2026-12-22), on the active branch and not yet in a
pull request:

- Fast-forwarded the branch from `e116a2a` to `main` at `5ae9241`, which
  includes PR #207, PR #211 and the `2.0.8`/`2.0.9` release commits. No
  conflicts and no reset of earlier work.
- Implemented India PAN in commit `d1e39fc`: added `INDIAN_PAN` in
  `packages/core/src/patterns/international.ts`, added `validatePAN` in
  `packages/core/src/validators/index.ts` and exported it from
  `@openredaction/core`. The validator enforces the official `AAAAA9999A`
  structure: three-letter series, official holder status letter (`A`, `B`, `C`,
  `F`, `G`, `H`, `J`, `L`, `P`, `T`), fifth letter, serial `0001`-`9999`, and
  an alphabetic check character. The tenth-character algorithm is not published,
  so the character is checked as a letter only. Detection is case-insensitive,
  requires PAN/tax/India context, and rejects matches inside longer alphanumeric
  tokens including GSTIN-like values.
- Added 61 synthetic PAN tests in `packages/core/tests/pan-pattern.test.ts`,
  including a bounded relative-scaling check between 4,000 and 16,000
  near-matching candidates, and added `.changeset/india-pan-validation.md`
  (patch for `@openredaction/core`).
- Added a `PAN` tax-id rule to the coverage register generator.
- Started the Europe design in `docs/pattern-research/validator-designs.md`:
  primary-source rules, validator design, synthetic test plan and open questions
  for `GERMAN_TAX_ID` and `FRENCH_SOCIAL_SECURITY`. No Europe code changes in
  that batch; the design and audit follow-up are in `ff6ff06` and `9b65150`.

Third session and batch (2026-12-23), on the active branch and not yet in a pull
request:

- Synced the branch from `main` at `85445e5` by merging it into the branch
  (merge commit `ad01c47`) before changing files. This added the merged
  community PR #210 and release 2.0.10 while keeping the earlier PAN and docs
  commits. No reset or force-push was used.
- Researched official sources (consulted 2026-12-23) for seven identifiers:
  German IdNr (ELSTER, StIdV, AO, BZSt), French NIR (INSEE XML schema and
  definitions, Service-Public.fr, Ameli, social ministry), and five India
  identifiers (EPIC from ECI Manual on Electoral Rolls; driving licence from
  MoRTH and Parivahan; passport from government receiving forms; ABHA from
  ABDM/NHA; UAN from EPFO FAQ and UAN 2.0 manual).
- Implemented in commit `2cbf423`:
  - `GERMAN_TAX_ID` / `validateGermanTaxId`: ELSTER check digit via internal,
    unexported `germanIdNrCheckDigit`; 11 digits; no leading zero (test IDs
    rejected); exactly one digit repeated twice or three times in the first 10
    digits; no three equal consecutive digits; contiguous or 2-3-3-3 grouped
    with inline whitespace; hyphens/dots rejected; guards against partial
    captures; German/tax context with `Steuernummer` alone excluded. The
    validator returns only a boolean.
  - `FRENCH_SOCIAL_SECURITY` / `validateFrenchSocialSecurity`: full
    15-character NIR with INSEE shape `[0-9]{6}[0-9AB][0-9]{8}`, mod-97 key
    `97 - (N mod 97)` with the Corsica `2A`/`2B` adjustment; contiguous or
    grouped forms with inline whitespace/NBSP or hyphens at the official group
    boundaries; line breaks end a number; French/social-security context
    required. Provisional leading digits other than 1/2 and special month codes
    remain open questions and are not enforced; the INSEE schema's position-7
    `[0-9AB]` allowance is enforced literally, with whether to narrow it to
    `2A`/`2B` left open.
  - `INDIAN_EPIC` / `validateIndianEPIC`: structural 3 letters + 7 digits;
    checksum algorithm and FUSN ranges unpublished; labeled EPIC (`EPIC No.`,
    `EPIC number/card/ID`, `EPIC:` or `EPIC=`), voter/elector, Election
    Commission, India/Hindi context; unlabeled `epic`/`EPIC` does not unlock.
  - `INDIAN_DRIVING_LICENSE` / `validateIndianDrivingLicense`: current
    16-character national format (contiguous or VIZ `SCACN-yyyy-123456C`) and
    legacy 15-character Sarathi format (contiguous or official hyphen/space
    placements); checksum is structural only; older state formats not covered;
    bare `DL-...` alone does not unlock context.
  - `INDIAN_PASSPORT` / `validateIndianPassport`: structural 1 letter + 7
    digits; passport/travel-document/Hindi context; reported 2-letter + 6-digit
    e-passport format is not accepted without an official MEA specification.
  - `INDIAN_ABHA` / `validateIndianABHA`: 14 digits, no checksum; contiguous,
    2-4-4-4 and 4-4-4-2 grouped forms with a single inline space/NBSP or hyphen
    between groups (repeated separators and spaces around hyphens rejected);
    91 prefix not enforced; other groupings and ABHA address not covered.
  - `INDIAN_UAN` / `validateIndianUAN`: contiguous 12 digits; no checksum
    enforced (Verhoeff claim only in older manual copies, not current official
    sources); UAN/EPFO/EPF/provident-fund/PF context.
- Added exported validators in `packages/core/src/index.ts`, registered the
  five new India patterns in `internationalPatterns` after `INDIAN_PAN`, and
  added `.changeset/europe-and-india-id-validators.md` (patch for
  `@openredaction/core`).
- Added synthetic tests: 68 German tests, 77 French tests and 248 India tests
  covering five patterns (393 tests total). Fixtures are synthetic; ELSTER/ITZ
  and INSEE documentation examples were used only to verify formulas and are
  not fixtures.
- Updated metadata, registers, design document, README, session log and this
  handover; regenerated the coverage register.
- Applied pre-push audit fixes after `279c969`: excluded U+2028/U+2029 line
  separators from inline whitespace in the new patterns and validators;
  required a labeled EPIC or other voter/India context (unlabeled `epic`/`EPIC`
  such as `EPIC GAMES` is rejected); aligned the German, French and ABHA
  validators with the pattern separator forms; added hyphen/space digit
  boundary guards for EPIC, DL, passport and UAN; added regression tests and
  corrected register wording.

## Pending contributions and current work

- **Consolidated PR #215 is open (2026-12-28) for the 2026-12-22 through
  2026-12-27 batches.** It is non-draft against `main` (`85445e5`) from this
  branch (`c5fecd0` code head), with 28 files and five patch changesets. The
  body, file list, changeset summary, keep-both steps and waiting maintainer
  decisions are in `docs/pattern-research/missing-identifiers.md`. PR #215
  waits on maintainer review and merge; do not open another PR or merge.
- **Session 8 checks and PR status (2026-12-28):** local checks on code head
  `c5fecd0`: focused tests 175 passed (Hungarian 83, Russian 92) under 256 MiB
  heap and 30 s timeout; full core suite 49 files, 3,406 passed plus 35
  expected failures; `tsc`, core Biome lint (166 files), core build (74 files;
  both attw checks reported no problems) and `git diff --check` passed. Trial
  merge with testing branch head `dcb818f` (code head `4156083`; docs-only
  commits `28f287c`, `dcb818f`) conflicts only in `index.ts` and
  `international.ts`; `validators/index.ts` auto-merges 53 exported functions.
  GitHub Actions CI on `c5fecd0`: Lint, Build, Consumer smoke and Test Node
  20/22/24 passed; Test Node 26 failed only on existing wall-clock timing
  assertions in `tests/redaction-resource-limits.test.ts` (SPANISH_DNI,
  ITALIAN_FISCAL_CODE, INDIAN_ABHA; known timing flake, thresholds unchanged).
  CodeQL Analyze passed. Third-party checks (not GitHub Actions): Vercel
  Preview Comments success; legacy Vercel commit status failure (preview
  deployment). PR `mergeable: true`, `mergeable_state: unstable` on `c5fecd0`.
  The Session 8 docs commit after `c5fecd0` triggers fresh CI/CodeQL on the
  final PR head.
- **Region coordination (confirmed 2026-12-22; updated 2026-12-27):** this
  workspace owns India and Europe. The 10:00 Testing & Research Agent owns
  Latin America and the Africa, Middle East, Asia-Pacific and Central Asia work
  on its branch; those areas remain owned by that agent. Do not edit African,
  Middle Eastern, Asia-Pacific or Central Asia validators or patterns.
- **Resource-baseline coordination:** the Testing & Research Agent found
  superlinear scaling when many detectors run together, pointing at
  `PatternManager.overlapsWithExisting`. Its proposed fix waits on maintainer
  approval. Do not duplicate that work or change overlap logic. Any new
  performance check must use the same bounded method (256 MiB heap, 30 s
  timeout) and report relative scaling. Session 7 changed no overlap logic.
- **Testing branch overlap (checked 2026-12-27; trial merge repeated
  2026-12-28):** the Testing & Research
  Agent finished Session 7 at 10:33 on branch
  `freebuff/574e07ce6dcae9ff480512fc` at `4156083` (`7ec3658` adds
  `KAZAKHSTAN_IIN` with a 23-test Central Asia suite and new shared validator;
  `4156083` is the audit-fix follow-up in its register and PR draft). Against
  `origin/main` `85445e5`, the files both branches modify are still exactly
  `packages/core/src/index.ts`,
  `packages/core/src/patterns/international.ts` and
  `packages/core/src/validators/index.ts`; Session 7 added no shared file. A
  trial merge of the Session 7 code tree with `4156083` conflicts only in
  `index.ts` (validator export list) and `international.ts` (validator import
  block). `validators/index.ts` auto-merges with both sides' validators and
  helpers (53 exported functions: 52 `validate*` validators plus the
  `isEmailShaped` helper; no duplicate export names; testing added
  `validateAustralianMedicare` and `validateKazakhstanIIN`, this branch added
  `validateHungarianTaxId` and `validateRussianSNILS`); the
  `internationalPatterns` array and the Europe/Asia-Pacific/Central Asia
  pattern blocks auto-merge and contain both sets. Keep both sides in the two
  conflict files and sort the merged export and import lists.
  `validateBulgarianEGN`, `validateHungarianTaxId` and
  `validateRussianSNILS` are imported directly by `eastern-europe.ts`, and
  `validateKazakhstanIIN` by `central-asia.ts`, so none is in the import
  conflict. The testing branch's Session 7 register records its own scratch
  integration check with this branch at `b368a3d` (scratch merge `726ad05`,
  keep-both resolution applied; combined tree passed its focused and core
  checks with a timing-test retry); that scratch check predates this branch's
  Session 7 Hungarian/Russian code. For the consolidated PRs in the week of
  2026-12-28: after the first PR merges, the second agent merges `origin/main`
  with a normal merge commit, keeps both sides in the two conflict files, then
  reruns both focused test sets plus the core suite and root checks. Full
  conflict lists and steps are in `docs/pattern-research/missing-identifiers.md`.
  Do not merge now, do not edit the other agent's files, and do not open a PR
  before 2026-12-28.
- **Implemented state and next implementation:** Italy's 16-character codice
  fiscale and the Bulgarian EGN are implemented (2026-12-25);
  `HUNGARIAN_TAX_ID` (adóazonosító jel) and `RUSSIAN_SNILS` (СНИЛС) are
  implemented on 2026-12-27 with 83 and 92 synthetic tests and marked reviewed
  in the coverage register. `CZECH_NATIONAL_ID` and `ROMANIAN_CNP` remain
  design-only pending official-source conflicts and maintainer decisions (see
  `missing-identifiers.md`). The Italian 11-digit provisional numeric code is
  not implemented and remains a scope question. The Dutch BSN leading-zero
  question is settled from official sources (2026-12-26; no decision needed).
  Remaining maintainer decisions: PESEL century offsets, Spanish context and
  scope, Italian omocodia and related questions, Bulgarian 1800-1899
  projection, Hungary's broad `adó`/`tax` context and unchecked digits 2-6,
  and Russia's low-number check threshold. Next: open the consolidated PR on
  or after 2026-12-28 after rechecking heads, keep the overlap record current,
  and wait for maintainer decisions on the design-only Czech and Romanian
  identifiers. No missing identifiers are queued for India/Europe as of
  2026-12-27.
- **Weekly contribution rule:** accumulate related research and implementation
  through the week and submit at most one consolidated PR per agent per week.
  Keep unrelated or unvalidated changes out.
- **Security:** confirmed security vulnerabilities follow the private process in
  `SECURITY.md` and do not wait for the weekly cycle. No vulnerability was found
  in these batches or in the 2026-12-26 research check or the 2026-12-27
  implementation.

## Pages and records changed

Session 8 PR-opening records commit (2026-12-28; docs only; hash not
self-referential):

- Opened PR #215 (**Harden Europe and India identifier validation**) on
  `main` at `85445e5` from this branch at `c5fecd0`; non-draft, 28 files.
- Updated `docs/pattern-research/missing-identifiers.md` with Session 8 heads,
  trial merge on `dcb818f`, PR #215 state/body, keep-both steps and AI-assisted
  section; updated `docs/pattern-research/README.md` sequencing,
  `docs/pattern-research/session-log.md` Session 8 entry and this handover.
- No code, test, changeset, workflow, release, version or testing-agent file
  changed in Session 8.

Session 7 implementation batch commit (2026-12-27; code, tests, changeset,
registers and handover in one commit; hash not self-referential):

- `packages/core/src/validators/index.ts` — added private
  `hungarianTaxIdCheckDigit` and `russianSnilsCheckNumber`; exported
  `validateHungarianTaxId` and `validateRussianSNILS`.
- `packages/core/src/patterns/international/eastern-europe.ts` — replaced
  `RUSSIAN_SNILS` and `HUNGARIAN_TAX_ID` with official-layout/guarded regexes,
  validator calls, updated context and comments; imports both validators.
- `packages/core/src/index.ts` — exported `validateHungarianTaxId` and
  `validateRussianSNILS`.
- `packages/core/tests/hungarian-tax-id-pattern.test.ts` (new) — 83 synthetic
  tests with bounded 2,000/8,000 scaling check.
- `packages/core/tests/russian-snils-pattern.test.ts` (new) — 92 synthetic
  tests with bounded 2,000/8,000 scaling check.
- `.changeset/europe-hungary-russia-validators.md` (new) — patch changeset for
  `@openredaction/core`.
- `docs/pattern-research/coverage-metadata.json` — marked `HUNGARIAN_TAX_ID`
  and `RUSSIAN_SNILS` reviewed (lastReviewed 2026-12-27) with implementation
  validation and limitations.
- `docs/pattern-research/coverage-register.md` — regenerated (582 unique
  patterns, 16 reviewed, 16 metadata entries, 116 named in tests); one
  incidental duplicate-path row-order change for `RFQ_NUMBER`/`SUPPLIER_ID`
  from the existing unsorted generator scan.
- `docs/pattern-research/missing-identifiers.md` — updated sequencing for
  2026-12-27, added the consolidated PR draft (title, body, 28-file list, five
  patch changesets, keep-both steps and waiting decisions), added Hungary and
  Russia implemented entries and updated open decisions.
- `docs/pattern-research/validator-designs.md` — replaced the Hungary and
  Russia design-only sections with implemented status/behaviour and kept
  limitations and open questions.
- `docs/pattern-research/README.md`, `docs/pattern-research/session-log.md`
  and this handover — Session 7 record, resource-test list, overlap state and
  PR preparation.
- No testing-agent files, `international.ts`, workflows, release files,
  versions or package files changed in Session 7; no Africa, Middle East,
  Asia-Pacific or Central Asia files were edited.

Research documentation commit (2026-12-26, docs only; parent `6db0ef1`):

- `docs/pattern-research/coverage-metadata.json` — updated reviewed entries for
  `DUTCH_BSN`, `POLISH_PESEL`, `ITALIAN_FISCAL_CODE`,
  `BULGARIAN_PERSONAL_NUMBER` and `SPANISH_DNI`; added `in-progress`
  design-only metadata for `HUNGARIAN_TAX_ID` and `RUSSIAN_SNILS`.
- `docs/pattern-research/coverage-register.md` — regenerated (582 unique
  patterns, 14 reviewed, 16 metadata overlay entries, 114 named in tests).
- `docs/pattern-research/missing-identifiers.md` — cleared the four Europe
  triage rows, added Europe triage outcomes and source corrections, updated
  consolidated PR sequencing for testing head `2f4ff8a`, recorded the settled
  Dutch BSN question, sharpened the remaining factual questions and added
  design-level questions.
- `docs/pattern-research/validator-designs.md` — updated sources and
  limitations for the factual questions; added design-only sections for
  `HUNGARIAN_TAX_ID` and `RUSSIAN_SNILS`.
- `docs/pattern-research/README.md`, `docs/pattern-research/session-log.md` and
  `docs/agent-handover/openredaction-pattern-coverage.md` — 2026-12-26 records,
  source corrections and shared-overlap state.

Implementation batch commit `2b5ba28` (2026-12-25):

- `packages/core/src/validators/index.ts` — added private
  `isValidGregorianMonthDay`, Italian month/odd/even tables and helpers
  (`decodeItalianFiscalCodeDigit`, `italianFiscalCodeCheckLetter`), and
  exported `validateItalianFiscalCode` and `validateBulgarianEGN`.
- `packages/core/src/patterns/international.ts` — replaced
  `ITALIAN_FISCAL_CODE` with the 16-character ordinary/omocodia regex,
  validator call and Italian fiscal-code context; imported
  `validateItalianFiscalCode`.
- `packages/core/src/patterns/international/eastern-europe.ts` — replaced
  `BULGARIAN_PERSONAL_NUMBER` with the guarded 10-digit regex, validator call
  and Bulgarian/EGN context; imported `validateBulgarianEGN`.
- `packages/core/src/index.ts` — exported both new validators.
- `packages/core/tests/italian-fiscal-code-pattern.test.ts` (new) — 116
  synthetic tests at commit `2b5ba28`, expanded to 127 in the post-audit
  follow-up, with bounded 2,000/8,000 scaling check.
- `packages/core/tests/bulgarian-egn-pattern.test.ts` (new) — 123 synthetic
  tests with bounded 2,000/8,000 scaling check.
- `.changeset/europe-italy-bulgaria-validators.md` (new) — patch changeset for
  `@openredaction/core`.

Documentation follow-up commit after `2b5ba28`:

- `docs/pattern-research/coverage-metadata.json` — added reviewed entries for
  `ITALIAN_FISCAL_CODE` and `BULGARIAN_PERSONAL_NUMBER` (14 reviewed entries).
- `docs/pattern-research/coverage-register.md` — regenerated (582 unique
  patterns, 14 reviewed, 114 named in tests).
- `docs/pattern-research/missing-identifiers.md` — added implemented entries,
  removed the Italy triage row, added remaining Europe triage rows, added the
  consolidated PR sequencing section with exact conflict hunks and resolution
  steps, and added the carried-forward maintainer decisions.
- `docs/pattern-research/validator-designs.md` — replaced the Italy design-only
  section with implemented behaviour, corrected the provisional-code check
  rule and added the Bulgaria section; open Italy questions remain unchanged.
- `docs/pattern-research/README.md` — updated document status, resource-check
  scope and consolidated PR sequencing summary.
- `docs/pattern-research/session-log.md` — added the 2026-12-25 entry.
- `docs/agent-handover/openredaction-pattern-coverage.md` — updated this
  handover.

Post-audit follow-up commit after `6caeaad`:

- `packages/core/src/validators/index.ts` — removed duplicate
  `isValidGregorianMonthDay`, reused private `isValidPeselCalendarDate` for
  Italian fiscal code and Bulgarian EGN, and updated the Italian JSDoc for the
  accepted any-subset omocodia choice and open progression question.
- `packages/core/src/patterns/international.ts` — updated the Italian pattern
  comment to record the accepted any-subset omocodia choice and open
  progression question.
- `packages/core/tests/italian-fiscal-code-pattern.test.ts` — added 11 tests
  (progressive omocodia levels 1-7, valid 2024 leap-day omocodia,
  non-progressive acceptance pending the open question, and omocodia-encoded
  31 April/non-leap 29 February rejection); Italian total 127.
- `docs/pattern-research/coverage-metadata.json` and
  `docs/pattern-research/coverage-register.md` — recorded the accepted
  any-subset omocodia choice, progression open question and updated test count.
- `docs/pattern-research/validator-designs.md`,
  `docs/pattern-research/missing-identifiers.md`,
  `docs/pattern-research/README.md`, session log and this handover — recorded
  the audit fixes, the new omocodia progression open question, corrected
  references and final counts.

Implementation batch commit `2cbf423`:

- `packages/core/src/validators/index.ts` — added `validateGermanTaxId` (with
  internal `germanIdNrCheckDigit`), `validateFrenchSocialSecurity`,
  `validateIndianEPIC`, `validateIndianDrivingLicense`,
  `validateIndianPassport`, `validateIndianABHA` and `validateIndianUAN`;
  tightened the DL validator to the documented official formats.
- `packages/core/src/patterns/international.ts` — replaced `GERMAN_TAX_ID` and
  `FRENCH_SOCIAL_SECURITY`, added `INDIAN_EPIC`, `INDIAN_DRIVING_LICENSE`,
  `INDIAN_PASSPORT`, `INDIAN_ABHA` and `INDIAN_UAN`, and registered them in
  `internationalPatterns`.
- `packages/core/src/index.ts` — exported the seven new validators.
- `packages/core/tests/german-tax-id-pattern.test.ts` (new) — 63 synthetic
  tests and bounded 4,000/16,000 scaling check.
- `packages/core/tests/french-social-security-pattern.test.ts` (new) — 72
  synthetic tests and bounded 2,000/8,000 scaling check.
- `packages/core/tests/india-identifiers.test.ts` (new) — 231 synthetic tests
  for EPIC, driving licence, passport, ABHA and UAN, each with a bounded
  2,000/8,000 scaling check.
- `.changeset/europe-and-india-id-validators.md` (new) — patch changeset for
  `@openredaction/core`.

Documentation follow-up commit(s) on the same branch:

- `docs/pattern-research/coverage-metadata.json` — added reviewed metadata for
  `FRENCH_SOCIAL_SECURITY`, `GERMAN_TAX_ID`, `INDIAN_EPIC`,
  `INDIAN_DRIVING_LICENSE`, `INDIAN_PASSPORT`, `INDIAN_ABHA` and
  `INDIAN_UAN`; updated `INDIAN_AADHAAR` and `INDIAN_PAN` proposed
  improvements to remove the now-covered identifiers.
- `docs/pattern-research/coverage-register.md` — regenerated.
- `docs/pattern-research/missing-identifiers.md` — removed the five India rows
  and the two Europe triage rows; added all seven patterns to "Implemented on
  the working branch, awaiting release" with limitations; recorded that no
  missing identifiers remain queued for India/Europe.
- `docs/pattern-research/validator-designs.md` — recorded implemented behaviour,
  tests, limitations and remaining open questions for Europe and added India
  sections for EPIC, driving licence, passport, ABHA and UAN.
- `docs/pattern-research/README.md` — updated design-document status and the
  bounded resource-check description.
- `docs/pattern-research/session-log.md` — added the 2026-12-23 entry.
- `docs/agent-handover/openredaction-pattern-coverage.md` — updated this
  handover.

Pre-push audit follow-up commit on the same branch:

- `packages/core/src/patterns/international.ts` and
  `packages/core/src/validators/index.ts` — line-separator exclusions,
  labeled-context EPIC, exact separator layouts for German/French/ABHA
  validators, and hyphen/space digit boundary guards.
- `packages/core/tests/german-tax-id-pattern.test.ts`,
  `packages/core/tests/french-social-security-pattern.test.ts` and
  `packages/core/tests/india-identifiers.test.ts` — regression tests for the
  audit findings (German 68, French 77, India 248).
- `docs/pattern-research/coverage-metadata.json`,
  `docs/pattern-research/coverage-register.md`,
  `docs/pattern-research/missing-identifiers.md`,
  `docs/pattern-research/validator-designs.md`,
  `docs/pattern-research/README.md`, session log and this handover — corrected
  wording, coordination notes and refreshed counts.

Fourth session and batch (2026-12-24), on the active branch and not yet in a
pull request:

- Implementation commit `bed3f8f`:
  - `DUTCH_BSN` / `validateDutchBSN`: 9 contiguous digits, official 11-proof
    with weights 9..2 and -1, total divisible by 11, and non-zero first three
    digits. Official Dutch sources allow leading zeros and padding; the
    implementation accepts leading-zero BSNs and rejects only the `000` prefix,
    deliberately departing from the 2026-12-24 assignment brief's "leading
    zero rejected" wording. Context and boundary guards added.
  - `POLISH_PESEL` / `validatePolishPESEL`: 11 contiguous digits, five gov.pl
    century month offsets (+80, 0, +20, +40, +60), real Gregorian date and
    leap-year validation, checksum weights 1,3,7,9,1,3,7,9,1,3 with check digit
    `(10 - sum mod 10) mod 10`, context and boundary guards. The Act-versus-
    gov.pl century-offset discrepancy is recorded as an open question.
  - `SPANISH_DNI` / `validateSpanishDNI`: contiguous DNI (8 digits plus letter,
    leading zeros allowed) or NIE (X/Y/Z plus 7 digits plus letter), mod-23
    table `TRWAGMYFPDXBNJZSQVHLCKE`, X/Y/Z mapped to 0/1/2, case-insensitive
    detection and validation, context required, space/hyphen/dot separators
    rejected. K/L/M special NIFs and legacy 10-character NIEs remain out of
    scope.
  - Exported the three validators from `packages/core/src/index.ts`; added
    `.changeset/europe-bsn-pesel-nif-validators.md` (patch for
    `@openredaction/core`).
  - Added `packages/core/tests/dutch-bsn-pattern.test.ts` (72 tests after
    audit cleanup), `packages/core/tests/polish-pesel-pattern.test.ts` (89
    tests after audit cleanup) and
    `packages/core/tests/spanish-nif-nie-pattern.test.ts` (84 tests): 245
    synthetic tests total, with bounded 2,000/8,000 relative-scaling checks.
- Documentation follow-up commit(s) on the same branch: added reviewed
  metadata for the three patterns, regenerated the coverage register, added
  the implemented entries and Italy triage row to `missing-identifiers.md`,
  added three implemented Europe sections and the Italy design-only section to
  `validator-designs.md`, updated `README.md`, added the 2026-12-24 session-log
  entry with the shared-file overlap record, and updated this handover.
- Post-audit follow-up commit after `f8595fc`: removed two duplicate fixture
  rows (Dutch `checkDigitZero` and PESEL `letters in the date`), updated test
  counts to 72/89/84 (245 total), recorded the existing parallel timing-test
  flake and sequential full-suite pass, and marked the audit complete. No
  validator logic or assertion threshold changed.
- Italy design only: the existing permissive `ITALIAN_FISCAL_CODE` code was not
  changed; the design records official sources, gaps, proposed validator and
  future synthetic test plan.

Fifth session and batch (2026-12-25), on the active branch and not yet in a
pull request:

- **Branch readiness for the consolidated PR week of 2026-12-28:**
  - Code batch and trial merge verified: `origin/main` `85445e5`; this
    branch's implementation batch `2b5ba28` (documentation commits follow on
    top; run `git rev-parse HEAD` for the current head); Testing & Research
    Agent branch `origin/freebuff/574e07ce6dcae9ff480512fc` `248e89a` (Session
    5, finished 10:46 UK; Thailand 13-digit national ID, Malaysia MyKad and
    rebuilt South Korean RRN).
  - The branch is synced from `origin/main`: the ancestor check is true and a
    trial merge with `origin/main` is clean, so no new sync commit was made.
  - Files both branches modify relative to `85445e5`: exactly
    `packages/core/src/index.ts`, `packages/core/src/patterns/international.ts`
    and `packages/core/src/validators/index.ts`.
  - Trial merge (`git merge-tree --write-tree --messages 2b5ba28 248e89a`)
    conflicts only in `index.ts` (validator export list) and
    `international.ts` (the `../validators` import block).
    `validators/index.ts` auto-merges with both sides' validators and helpers
    (48 exported validators, no duplicate export names); the pattern array and
    the Europe/Asia-Pacific pattern blocks auto-merge and contain both sets.
  - Resolution steps: keep both sides in the two conflict files and sort the
    merged export and import lists; `validateBulgarianEGN` is imported directly
    by `packages/core/src/patterns/international/eastern-europe.ts`, so it is
    not in the `international.ts` conflict. After the first consolidated PR
    merges, the second agent merges `origin/main` into its branch with a normal
    merge commit (no rebase or force-push), resolves both conflicts by keeping
    both sides, verifies the auto-merged validator and pattern blocks, and
    reruns both focused test sets plus the core suite and root checks. Full
    lists are in `missing-identifiers.md`. Do not edit the other agent's
    files, merge now, or open a PR before 2026-12-28.
- Research (2026-12-25): Italy D.M. 23 December 1976 articles 2-10 (Gazzetta
  Ufficiale PDF and article text), Agenzia delle Entrate FAQ, "Che cos'è il
  codice fiscale" (updated 20 October 2026) and 2026 omocodia guide; Bulgaria
  GRAO Ordinance RD-02-20-9 article 104 (consolidated text in force 21 February
  2025) and GRAO election information page; reviewed Romanian CNP (HG 295/2021
  article 18, MAI 2024 page; the 2026-12-25 attribution of a check formula to
  ANAF D112/D300 was wrong and was corrected on 2026-12-26), Czech Act 133/2000
  section 13 and Ministry of Interior
  guidance, Hungarian Act XX of 1996 Annex 1, and Russian SNILS PFR 2013
  rules/ESKS page for the remaining Europe triage queue.
- Triage selection: at the start of the session the Europe triage queue held
  only the Italy row. After implementing Italy, the session reviewed existing
  Europe patterns against official sources and selected
  `BULGARIAN_PERSONAL_NUMBER` because GRAO article 104 gives complete date
  and checksum rules; Romania was examined and deferred because HG 295/2021
  does not publish its control-digit formula; Czech, Hungarian and Russian
  candidates were added to the queue with their evidence gaps. The rationale
  is recorded in `missing-identifiers.md`.
- Implementation commit `2b5ba28`:
  - `ITALIAN_FISCAL_CODE` / `validateItalianFiscalCode`: 16-character ordinary
    and omocodia personal code; case-insensitive regex
    `[A-Z]{6}[0-9LMNPQRSTUV]{2}[A-Z][0-9LMNPQRSTUV]{2}[A-Z][0-9LMNPQRSTUV]{3}[A-Z]`;
    month letter, male/female day codes, decoded omocodia date, real calendar
    date (2000 + YY leap rule), and D.M. article 7 check letter over the first
    fifteen characters as written; context (`codice fiscale`, `fiscal code`,
    `Agenzia delle Entrate`, `Italian`, `Italy`, `Italia`, uppercase `CF`);
    boundary guards; 127 synthetic tests. Any subset of the seven numeric
    positions is accepted with valid table letters, decoded date and check
    letter; D.M. article 6's right-to-left progression is recorded as an open
    question. The 11-digit provisional numeric form is not implemented. The
    2026-12-24 design statement was corrected: D.M. article 10 provisional
    codes use the article 9 numeric check digit (same shape as article 8
    non-natural-person codes), not the article 7 alphanumeric check
    character.
  - `BULGARIAN_PERSONAL_NUMBER` / `validateBulgarianEGN`: 10 contiguous digits;
    decoded month ranges 21-32 projected to 1800-1899, 01-12 to 1900-1999 and
    41-52 to 2000-2099; real Gregorian date; check digit `(sum % 11) % 10` with
    weights 2,4,8,5,10,9,7,3,6; ninth-digit sex parity and region ranges not
    checked; context requires EGN, егн, Bulgarian/Bulgaria, България, the full
    Bulgarian registry name or GRAO (generic `personal number` alone no longer
    unlocks); boundary guards; 123 synthetic tests.
  - Exported `validateItalianFiscalCode` and `validateBulgarianEGN` from
    `packages/core/src/index.ts`; added
    `.changeset/europe-italy-bulgaria-validators.md` (patch for
    `@openredaction/core`).
- Documentation follow-up commit `6caeaad` on the same branch: reviewed
  metadata for both patterns, regenerated coverage register (582 unique
  patterns, 14 reviewed), updated `missing-identifiers.md` (implemented
  entries, remaining Europe triage rows, consolidated PR sequencing and
  carried-forward maintainer decisions), `validator-designs.md` (implemented
  Italy section and new Bulgaria section with sources, tests, limitations and
  open questions), README, session log and this handover.
- Post-audit follow-up commit on the same branch: added 11 Italian tests
  (progressive omocodia levels 1-7, valid 2024 leap-day omocodia,
  non-progressive acceptance pending the open question, and omocodia-encoded
  31 April/non-leap 29 February rejection), reused the existing private
  calendar helper instead of duplicating it, recorded the omocodia progression
  open question in validator designs, metadata, missing-identifier register
  and this handover, and corrected commit/head references.

Research session (2026-12-26), documentation only — no code batch commit:

- **Assignment:** research only; clear the Europe triage list (Romania,
  Czechia, Hungary, Russia), close open factual questions where an official
  source settles them, choose and design the next two Europe candidates, record
  everything and push one docs commit. No code changes; no shared files; no PR
  (weekly allocation used by #208; consolidated PR waits for 2026-12-28).
- **Europe triage cleared (checked 2026-12-26):** `HUNGARIAN_TAX_ID` and
  `RUSSIAN_SNILS` ranked **implement**; `CZECH_NATIONAL_ID` and `ROMANIAN_CNP`
  ranked **design-only**. No row ranked "not worth a detector". Sources,
  published rules and remaining decisions are in
  `docs/pattern-research/missing-identifiers.md` and the 2026-12-26 session
  log; designs for Hungary and Russia are in `validator-designs.md`.
- **Factual questions checked:** Dutch BSN leading zeros settled from official
  sources (RvIG LO BSN 2025.Q4, NederlandWereldwijd, Belastingdienst 2026
  version 3.1 LH9861T62FD); Italian omocodia non-progressive subsets, Bulgarian
  EGN +20 projection for 1800-1899, Polish PESEL century ranges and Spanish
  DNI/NIE context are not settled by any official source found and remain open
  for the maintainer with exact wording.
- **Corrections:** the 2026-12-25 claim that ANAF D112/D300 validation uses
  weights 279146358279 was wrong (the D112 annex has no such formula; the
  weights appear only on the non-normative DPCJEP Mehedinți county page and
  secondary sources). The 2026-12-25 PESEL regulation reference ("29 January
  2015") was wrong; the check-digit rule is in the Regulation of 4 January
  2012 (consolidated Dz.U. 2015 poz. 1984), section 7. Updated source URLs:
  direct RvIG LO BSN PDF, Belastingdienst 2026 v3.1 (the old `lh9861t61fd.pdf`
  URL returns 404), and PESEL Act consolidated Dz.U. 2026 poz. 384.
- **Next two designs (design only, not implemented or tested):**
  `HUNGARIAN_TAX_ID` (Adóazonosító jel) — 10 digits, constant first digit 8,
  digits 2-6 days since 1 January 1867, random serial, digit 10 positional
  weighted sum mod 11, remainder 10 never issued; no birth-date range enforced.
  `RUSSIAN_SNILS` (СНИЛС) — 11 digits, official layouts `XXX-XXX-XXX-XX` or
  `XXX-XXX-XXX XX`, check for numbers above `001-001-998` with weights 9..1 on
  digits 1-9, sum < 100 gives sum, otherwise sum mod 101 with remainder 100 →
  00; all-zero excluded; no unofficial three-identical-digit rule enforced.
- **Overlap rechecked:** testing branch at `2f4ff8a` (first commit `b0f8311`,
  audit fix `2f4ff8a`); still exactly the same three shared files, conflicts
  only in `index.ts` and `international.ts`, `validators/index.ts` auto-merges
  with 49 exported validators (testing added `validateAustralianMedicare`).
- **Records changed:** `coverage-metadata.json` (5 reviewed entries updated,
  2 in-progress design entries added), `coverage-register.md` (regenerated;
  582 unique, 14 reviewed, 16 metadata entries, 114 named in tests),
  `missing-identifiers.md`, `validator-designs.md`, `README.md`,
  `session-log.md` and this handover. No code, tests, changesets, workflows,
  release files, African, Middle East or Asia-Pacific files changed.
- **Checks:** coverage generator succeeded, metadata JSON parsed,
  `git diff --check` passed; no code build, lint or test suite run because no
  code changed; textual merge-tree check repeated with `2f4ff8a`; no merged
  state test run in this workspace (the testing handover records its own
  scratch integration check against `6db0ef1`).

Seventh session and batch (2026-12-27), on the active branch and not yet in a
pull request:

- **Assignment:** implement `HUNGARIAN_TAX_ID` and `RUSSIAN_SNILS` from the
  2026-12-26 designs; run focused and full core tests; add a patch changeset;
  prepare the consolidated PR for 2026-12-28 without opening it; confirm the
  shared files stay keep-both with testing branch `4156083`; put registers and
  handover in the same commit. No testing-agent files, workflows, releases,
  versions or merges.
- **Implemented in the Session 7 batch commit (the commit adding this
  handover):**
  - `HUNGARIAN_TAX_ID` / `validateHungarianTaxId`: 10 contiguous digits, first
    digit 8, positional mod-11 check digit via private
    `hungarianTaxIdCheckDigit`, remainder 10 rejected, digits 2-6 not
    date-checked, boundary guards. Context keeps existing terms and adds
    `adóigazolvány`, `NAV` and `Nemzeti Adó- és Vámhivatal`; broad `adó`/`tax`
    still matches `adószám` (documented limitation). 83 synthetic tests.
  - `RUSSIAN_SNILS` / `validateRussianSNILS`: only official
    `XXX-XXX-XXX-XX` and `XXX-XXX-XXX XX`; all-zero rejected; check number via
    private `russianSnilsCheckNumber` for numbers above `001-001-998`, skip at
    or below the threshold (documented design choice); no unofficial
    three-identical-digit rule; boundary guards. Context adds `страховой
    номер`, `ПФР`, `СФР`, `ЕФС-1` and `индивидуальный лицевой счёт`. 92
    synthetic tests.
  - Exported both validators from `packages/core/src/index.ts`; added
    `.changeset/europe-hungary-russia-validators.md` (patch for
    `@openredaction/core`).
- **Running state at start:** branch at `b368a3d`; `origin/main` at
  `85445e5`; no agent PR open, only #206; testing branch
  `origin/freebuff/574e07ce6dcae9ff480512fc` at `4156083` (Session 7 finished
  10:33; `7ec3658` adds Kazakhstan IIN with tests; `4156083` audit-fix
  follow-up in its register and PR draft).
- **Shared-branch overlap (verified 2026-12-27):** relative to `85445e5`, both
  branches still modify exactly the three shared files and Session 7 added no
  shared file. Trial merge of the Session 7 code tree with `4156083` conflicts
  only in `packages/core/src/index.ts` and
  `packages/core/src/patterns/international.ts`; `validators/index.ts`
  auto-merges 53 exported functions (52 `validate*` validators plus the
  `isEmailShaped` helper; 36 on this branch, 38 on testing, 21 in main) with no
  duplicate export names and distinct helpers
  (`isValidPeselCalendarDate`, `hungarianTaxIdCheckDigit`,
  `russianSnilsCheckNumber`; testing `isValidCalendarDate`). Exact keep-both
  lists are in `missing-identifiers.md`.
- **Checks:** focused bounded tests 175 passed (Hungarian 83, Russian 92) under
  256 MiB heap and 30 s timeout; full core suite 49 files, 3,406 passed plus
  35 existing expected failures (`it.fails`), with no wall-clock timing flake
  on this run; core `tsc --noEmit`, Biome lint (166 files), core build (74
  files; both attw checks reported no problems) and `git diff --check` passed.
  Coverage generator wrote 582 unique patterns (16 reviewed, 16 metadata
  entries, 116 named in tests).
- **Consolidated PR #215 opened 2026-12-28:** title **Harden Europe and India
  identifier validation**, 28-file list relative to `85445e5`, five patch
  changesets, keep-both steps and waiting maintainer decisions are in
  `missing-identifiers.md` and summarized in Pending contributions above. The
  Session 8 docs commit records PR #215 and the checks above.
- **Records updated in the same commit:** coverage metadata, regenerated
  coverage register, missing-identifier register, validator designs, README,
  session log and this handover.

Earlier branch commits preserved through the main merge: `d1e39fc` (PAN code and
tests), `ff6ff06` (PAN docs and registers) and `9b65150` (audit fixes). Earlier
merged PR #208 changed the Aadhaar validator/pattern/exports,
`packages/core/tests/aadhaar-pattern.test.ts`, `packages/core/tests/validators.test.ts`,
the coverage generator, `docs/PUBLISHING.md` and the initial research registers.

Register snapshot at handover: 586 pattern definitions, 582 unique identifiers,
483 definitions with a validator, 116 identifiers named in at least one test
file, 16 reviewed patterns (`INDIAN_AADHAAR`, `INDIAN_PAN`, `GERMAN_TAX_ID`,
`FRENCH_SOCIAL_SECURITY`, `INDIAN_EPIC`, `INDIAN_DRIVING_LICENSE`,
`INDIAN_PASSPORT`, `INDIAN_ABHA`, `INDIAN_UAN`, `DUTCH_BSN`, `POLISH_PESEL`,
`SPANISH_DNI`, `ITALIAN_FISCAL_CODE`, `BULGARIAN_PERSONAL_NUMBER`,
`HUNGARIAN_TAX_ID`, `RUSSIAN_SNILS`), 16 metadata overlay entries (all
reviewed; no `in-progress` entries), and 4 duplicate identifiers
(`EMPLOYEE_ID`, `CONTRACT_REFERENCE`, `SUPPLIER_ID`, `RFQ_NUMBER`).

## Supporting research and evidence

PAN sources (consulted 2026-12-22):

- Income Tax Department, "How PAN is formed and how it gets its unique
  identity?":
  <https://www.incometaxindia.gov.in/w/how-pan-is-formed-and-how-it-gets-its-unique-identity->
- TRACES (Income Tax Department), "PAN" FAQ (last reviewed 31 March 2026):
  <https://traces61contents.tdscpc.gov.in/en/faq-general-pan.html>
- Income Tax Department, "FAQs on Permanent Account Number":
  <https://www.incometaxindia.gov.in/documents/d/guest/faqs-on-permanent-account-number>

Europe sources (consulted 2026-12-22 and 2026-12-23):

- ELSTER / Bayerisches Landesamt für Steuern, "Prüfung der Steuer- und
  Steueridentifikationsnummer sowie der Ordnungskriterien bei der Grundsteuer",
  Stand 16 November 2026, section 2.2 (check-digit algorithm box on page 8):
  <https://download.elster.de/download/schnittstellen/Pruefung_der_Steuer_und_Steueridentifikatsnummer.pdf>
- Steueridentifikationsnummerverordnung (StIdV), § 1:
  <https://www.gesetze-im-internet.de/stidv/BJNR272610006.html>
- Abgabenordnung, § 139b:
  <https://www.gesetze-im-internet.de/ao_1977/__139b.html>
- BZSt, "Die Identifikationsnummer":
  <https://bzst.de/DE/Privatpersonen/SteuerlicheIdentifikationsnummer/steuerlicheidentifikationsnummer_node.html>
- BZSt sample notification letter (grouped 2-3-3-3 display):
  <https://www.bzst.de/SharedDocs/Downloads/DE/Muster_Mitteilungsschreiben_wasserzeichen.pdf?__blob=publicationFile&v=2>
- INSEE, "Identifiant d'individus : NIR" (XML schema and key formula):
  <https://xml.insee.fr/schema/nir.html>
- INSEE, NIR definition and composition:
  <https://www.insee.fr/fr/metadonnees/definition/c1409>,
  <https://www.insee.fr/fr/information/1302169>,
  <https://www.insee.fr/fr/information/6665188>
- Service-Public.fr, "Que signifie le numéro de Sécurité sociale ?":
  <https://www.service-public.gouv.fr/particuliers/vosdroits/F33078>
- Ameli, "Le numéro de sécurité sociale":
  <https://www.ameli.fr/assure/droits-demarches/principes/numero-securite-sociale>
- Dématérialisation des Démarches Sociales, "Numéro de sécurité sociale (NIR)":
  <https://demat.social.gouv.fr/doc/referentiels/nir.html>

India sources (consulted 2026-12-23):

- Election Commission of India, Manual on Electoral Rolls (2023), section
  14.4.1:
  <https://www.eci.gov.in/eci-backend/public/api/download?url=LMAhAK6sOPBp%2FNFF0iRfXbEB1EVSLT41NNLRjYNJJP1KivrUxbfqkDatmHy12e%2FzVx8fLfn2ReU7TfrqYobgImepSLHhDs6QMUfhXEGDDAHYzYuVrmdB19m1Nmp2WSGsImRtTgTRO1MFNU4n9O%2ByX3x0GJT8BBOykpekme9tfO1Y7lGP%2Bxeg9RmW2N9UqFTF>
- MoRTH, "Required data elements for driver's license card (first
  issuance)" (2021), field 6:
  <https://cdnbbsr.s3waas.gov.in/s3d30960ce77e83d896503d43ba249caf7/uploads/2021/10/2021111160.pdf>
- Parivahan, "Know Your Driving Licence Status" (entry format note):
  <https://parivahan.gov.in/rcdlstatus/?pur_cd=101> and
  <https://parivahan.gov.in/parivahan//en/content/about-us>
- Embassy of India, Yerevan, registration form (passport number format):
  <https://eoiyerevan.gov.in/registration-indian-nationals.php>
- BRIC BioE3 form (passport number format):
  <https://bric.nic.in/bioe3challenge/index.php>
- Passport Seva, ePassport FAQ (no passport-number format specification):
  <https://portal2.passportindia.gov.in/AppOnlineProject/online/faqEPassport>
- ABDM, ABHA FAQ: <https://abdm.gov.in/faq/abhanumber> and
  <https://abha.abdm.gov.in/abha/v3/faq>
- ABDM, ABHA presentation (4-4-4-2 display example):
  <https://abdm.gov.in/strapicms/uploads/ABHA_v3_0dd1a68b06_76d7c2e2fc.pdf>
- ABDM, ABHA V3 API integrator guide (2-4-4-4 examples):
  <https://sandboxcms.abdm.gov.in/uploads/ABDM_ABHA_V3_AP_Is_V1_31_07_2025_869ab8cda9.pdf>
- National Health Authority, "ABDM — For Citizens":
  <https://abdm.gov.in/citizens>
- EPFO FAQ (UAN format questions #107, #135):
  <https://www.epfindia.gov.in/site_en/FAQ.php>,
  <https://www.epfo.gov.in/faq-epfo>
- EPFO, UAN 2.0 user manual (2026):
  <https://pmvbry.epfindia.gov.in/wp-content/uploads/2026/01/UserManual_UAN2.0.pdf>

Netherlands, Poland, Spain and Italy sources (consulted 2026-12-24 and 2026-12-25):

- RvIG, "Logisch Ontwerp BSN 2025.Q4" (11 November 2025):
  <https://rvig.nl/sites/default/files/2025-11/Logisch%20Ontwerp%20BSN%202025.Q4.pdf>
- NederlandWereldwijd, "Wat is een BSN?":
  <https://www.nederlandwereldwijd.nl/bsn/wat-is-bsn>
- Rijksoverheid, BSN guidance:
  <https://www.rijksoverheid.nl/onderwerpen/privacy-en-persoonsgegevens/vraag-en-antwoord/hoe-kom-ik-aan-een-burgerservicenummer-bsn>
- Belastingdienst, payroll specification 2026, version 3.1 (1 July 2026;
  LH9861T62FD):
  <https://download.belastingdienst.nl/belastingdienst/docs/gegevens_aangifte_loonheffingen_2026_lh9861t62fd.pdf>
- Belastingdienst, BSN page:
  <https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/aangifte_doen/praktische_informatie/burgerservicenummer>
- gov.pl, "Czym jest numer PESEL" (updated 18 March 2026):
  <https://www.gov.pl/web/gov/czym-jest-numer-pesel>
- Ministry of Digitalisation, "Rejestr PESEL":
  <https://www.gov.pl/web/cyfryzacja/rejestr-pesel>
- Polish Act on the population register (consolidated text, Dz.U. 2026 poz. 384,
  20 March 2026): <https://dziennikustaw.gov.pl/D2026000038401.pdf> (earlier
  text Dz.U. 2025 poz. 274: <https://dziennikustaw.gov.pl/D2025000027401.pdf>)
- Regulation of the Minister of Internal Affairs of 4 January 2012 on
  assigning or changing the PESEL number, section 7
  (consolidated text Dz.U. 2015 poz. 1984):
  <https://api.sejm.gov.pl/eli/acts/DU/2015/1984/text.html>
- gov.pl PESEL teaching attachment:
  <https://www.gov.pl/attachment/f5fea545-7a8f-4fd0-bfc8-59b533709ec9>
- Ministerio del Interior, NIF/NIE control digit:
  <https://www.interior.gob.es/opencms/es/servicios-al-ciudadano/tramites-y-gestiones/dni/calculo-del-digito-de-control-del-nif-nie>
- Agencia Tributaria, Modelo 036 personal NIF composition:
  <https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/guia-practica-cumplimentacion-modelo-censal-036/anexos/anexo-01-solicitud-nif-documentacion-aportar/informacion-sobre-numero-identificacion-fiscal/composicion-nif/personas-fisicas.html>
- Agencia Tributaria, identifying by DNI/NIE:
  <https://sede.agenciatributaria.gob.es/Sede/ayuda/consultas-informaticas/firma-digital-sistema-clave-pin-tecnica/identificarte-mediante-numero-dni-nie-contraste.html>
- Italy (design 2026-12-24; implementation 2026-12-25): Agenzia delle Entrate
  FAQ and "Che cos'è il codice fiscale" (updated 20 October 2026), 2026
  omocodia guide, D.M. 23 December 1976 in Gazzetta Ufficiale (articles 2-10)
  and article 7 tables; full URLs are in
  `docs/pattern-research/validator-designs.md` and the 2026-12-25 session log.

Italy, Bulgaria and remaining Europe triage sources (consulted 2026-12-25):

- Italy D.M. 23 December 1976, Gazzetta Ufficiale 29 December 1976 n. 345
  supplement (PDF): <https://www.gazzettaufficiale.it/eli/gu/1976/12/29/345/so/0/sg/pdf>
- Italy D.M. 23 December 1976 articles 2-10 (article 6 omocodia table and
  article 7 check-character tables):
  <https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.codiceRedazionale=099A3188&art.dataPubblicazioneGazzetta=1999-04-27&art.flagTipoArticolo=6&art.idArticolo=1&art.idGruppo=0&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.progressivo=0&art.versione=1>
- Agenzia delle Entrate FAQ:
  <https://www.agenziaentrate.gov.it/portale/codice-fiscale-e-tessera-sanitaria/risposte-alle-domande-piu-frequenti>
- Agenzia delle Entrate, "Che cos'è il codice fiscale" (updated 20 October
  2026): <https://www.agenziaentrate.gov.it/portale/codice-fiscale-e-tessera-sanitaria/che-cos->
- Agenzia delle Entrate, omocodia guide (2026):
  <https://www.agenziaentrate.gov.it/portale/documents/20143/9611273/FolderOmocodia_2026.pdf/ef418b5e-7a8a-ed43-12ff-59558ed1c63b>
- Agenzia delle Entrate, audizione del Direttore dell'Agenzia delle Entrate
  (10 February 2016), "Codice Fiscale e Omocodie", section 2 (repeats article
  6 wording on substitutions starting from the right):
  <https://www.agenziaentrate.gov.it/portale/documents/20143/318757/Audizione%2Bdel%2BDirettore%2Bdell%27Agenzia%2Bdelle%2BEntrate%2B10%2B02%2B2016_Audizione%2B-%2BCodice%2BFiscale%2Be%2BOmocodie%2B-%2B10%2Bfeb%2B2016%2Bdf.pdf/202e5395-f622-62e5-219a-7ce894d538a4>
- GRAO, Ordinance No. RD-02-20-9 of 21 May 2012, article 104 (consolidated
  text in force 21 February 2025):
  <https://www.grao.bg/normact/NaredbaFunkcESGR.pdf>
- GRAO election information page (EGN check weights and date coding):
  <https://www.grao.bg/elections/InfoTerms.cshtml?Print=True>
- Romania, Ministry of Internal Affairs CNP guidance (11 May 2024):
  <https://www.mai.gov.ro/precizari-in-ceea-ce-priveste-generarea-codului-numeric-personal>
- Romania, HG 295/2021 (methodological norms, article 18):
  <https://legislatie.just.ro/Public/DetaliiDocument/240117>
- Czech Republic, Act 133/2000 section 13:
  <https://e-sbirka.gov.cz/sb/2000/133>
- Czech Ministry of Interior, "Rodné číslo obecně":
  <https://mv.gov.cz/rodne-cislo-obecne>
- Hungary, Act XX of 1996 Annex 1 (adóazonosító jel):
  <https://njt.hu/jogszabaly/1996-20-00-00>
- Russia, PFR 2013 electronic document-check rules (SNILS algorithm) and
  ESKS validation page:
  <https://www.consultant.ru/document/cons_doc_LAW_142584/1d9155a863a5949b14b95ecbb536aa84856a2a2e/>,
  <https://info.gosuslugi.ru/articles/%D0%92%D0%B0%D0%BB%D0%B8%D0%B4%D0%B0%D1%86%D0%B8%D1%8F>

Europe triage and factual-verification sources (consulted 2026-12-26):

- Hungary, Act XX of 1996 Annex 1 (adóazonosító jel), points 1-3:
  <https://njt.hu/jogszabaly/1996-20-00-00> and consolidated text current
  1 October 2026: <https://njt.jog.gov.hu/jogszabaly/1996-20-00-00>
- Russia, PFR information message of 21 February 2013, Annex approved
  28 January 2013, section 8 (SNILS check-number algorithm):
  <https://www.consultant.ru/document/cons_doc_LAW_142584/1d9155a863a5949b14b95ecbb536aa84856a2a2e/>
- Russia, ESKS (Gosuslugi), "Валидация" (SNILS check rules, all-zero
  exclusion): <https://info.gosuslugi.ru/articles/%D0%92%D0%B0%D0%BB%D0%B8%D0%B4%D0%B0%D1%86%D0%B8%D1%8F>
- Russia, SFR Order No. 1462 of 17 November 2025, section 33 (SNILS layouts
  `XXX-XXX-XXX-XX` and `XXX-XXX-XXX XX`):
  <https://sfr.gov.ru/order/individual_records/~12288>
- Russia, SFR Order No. 1463 of 17 November 2025 (check digits by the SNILS
  check-number algorithm): <https://sfr.gov.ru/order/individual_records/~12285>
- Romania, HG 295/2021 article 18:
  <https://legislatie.just.ro/Public/DetaliiDocument/240117>; HG 255/2024
  article 153: <https://legislatie.just.ro/Public/DetaliiDocument/294571>
- Romania, MAI CNP guidance (11 May 2024):
  <https://www.mai.gov.ro/precizari-in-ceea-ce-priveste-generarea-codului-numeric-personal>
- Romania, ANAF D112 structure annex (updated 7 September 2026; no CNP
  weights, permits first-digit values 1,2,5,6,7,8,9):
  <https://static.anaf.ro/static/10/Anaf/Declaratii_R/AplicatiiDec/structura_D112_0726_070926.pdf>
- Romania, DPCJEP Mehedinți county page (non-normative; publishes weights
  279146358279, mod 11, remainder 10→1):
  <https://dpcjepmh.ro/evidenta/cnp.html>
- Czechia, Act 133/2000 section 13 (e-Sbirka, current from 1 January 2025):
  <https://e-sbirka.gov.cz/sb/2000/133?zalozka=text>
- Czechia, Ministry of Interior "Rodné číslo obecně" (updated 29 May 2026):
  <https://mv.gov.cz/rodne-cislo-obecne>
- Czechia, ČSSZ "Standardní kontrola rodného čísla a evidenčního čísla
  pojištěnce":
  <https://www.cssz.gov.cz/standardni-kontrola-rodneho-cisla-a-evidencniho-cisla-pojistence>
- Czechia, MZ ČR DASTA value-set page (FSÚ ČVK 2898/1985 remainder-10
  exception and 000/0000 endings):
  <https://ciselniky.dasta.mzcr.cz/hypertext/202530/hypertext/DSBET.htm>
- Netherlands, RvIG LO BSN 2025.Q4 (11 November 2025):
  <https://rvig.nl/sites/default/files/2025-11/Logisch%20Ontwerp%20BSN%202025.Q4.pdf>
- Netherlands, NederlandWereldwijd "Wat is een BSN?":
  <https://www.nederlandwereldwijd.nl/bsn/wat-is-bsn>
- Netherlands, Belastingdienst 2026 version 3.1 (1 July 2026; LH9861T62FD):
  <https://download.belastingdienst.nl/belastingdienst/docs/gegevens_aangifte_loonheffingen_2026_lh9861t62fd.pdf>
- Poland, consolidated Act Dz.U. 2026 poz. 384 (20 March 2026):
  <https://dziennikustaw.gov.pl/D2026000038401.pdf>; gov.pl "Czym jest numer
  PESEL" updated 18 March 2026:
  <https://www.gov.pl/web/gov/czym-jest-numer-pesel>; Regulation of 4 January
  2012 (consolidated Dz.U. 2015 poz. 1984), section 7:
  <https://api.sejm.gov.pl/eli/acts/DU/2015/1984/text.html>
- Italy and Bulgaria rechecked on 2026-12-26: D.M. 23 December 1976 articles 2-10
  and the Agenzia delle Entrate FAQ, 2026 guide and 2016 audizione (URLs in the
  2026-12-25 block above); GRAO Ordinance RD-02-20-9 article 104 and GRAO
  election page (URLs in the 2026-12-25 block above).
- Spain, official sources checked 2026-12-26: Ministerio del Interior control
  digit page and Agencia Tributaria Modelo 036 personal NIF composition (URLs
  in the block above), plus the BOE texts of Orden INT/2058/2008, Real Decreto
  255/2025 and Real Decreto 1065/2007. None addresses label or nearby context
  for DNI/NIE numbers.

Aadhaar sources from the first session remain in the 2026-12-21 session log
entry and the `INDIAN_AADHAAR` metadata. The reported two-letter plus six-digit
e-passport format comes from press coverage (2025) and has no official MEA
specification found; it is not implemented. Older 2014 EPFO KYC manual copies
mention Verhoeff for UAN, but current official EPFO pages state only 12 digits
and official PDFs returned HTTP 403; no checksum was enforced. All fixtures are
synthetic. No real personal identifiers are stored in the branch, registers or
tests.

## Validation completed

- 2026-12-27 Session 7: focused bounded tests 175 passed (Hungarian 83,
  Russian 92) under `NODE_OPTIONS=--max-old-space-size=256` with a 30 s
  timeout; the relative-scaling checks passed (less than 10x growth for 4x
  input at 2,000 and 8,000 near-matching candidates; no absolute times
  reported). Full core suite (`bunx vitest run`) 49 files, 3,406 passed plus
  35 existing expected failures (`it.fails`), with no wall-clock timing flake
  on this run. Core `tsc --noEmit` passed; Biome lint 166 files passed; core
  build passed (74 files; both attw checks reported no problems);
  `git diff --check` passed. Coverage generator wrote 582 unique patterns
  (16 reviewed, 16 metadata entries, 116 named in tests) and metadata JSON
  parsed with 16 entries. Trial merge with testing branch `4156083` (textual
  `merge-tree`, no branch changed) conflicts only in `index.ts` and
  `international.ts`; `validators/index.ts` auto-merges 53 exported functions
  (52 `validate*` validators plus `isEmailShaped`) with no duplicate names and
  distinct helpers. No merged-state test was run
  in this workspace; the testing agent's scratch check at `b368a3d` predates
  the Hungarian/Russian code.
- 2026-12-26 research session (documentation only): the coverage generator
  succeeded (582 unique patterns, 14 reviewed, 16 metadata overlay entries, 114
  named in at least one test file); metadata JSON parsed; `git diff --check`
  passed; trial merge checks were repeated with the testing branch at
  `2f4ff8a` (conflicts only in `index.ts` and `international.ts`;
  `validators/index.ts` auto-merges 49 exported validators with no duplicate
  export names and distinct helpers; pattern array and Europe/Asia-Pacific
  blocks auto-merge). No TypeScript build, lint or test suite was run because
  no code changed. No merged-state test was run in this workspace; the testing
  agent's handover records its own scratch integration check against `6db0ef1`.
- Focused tests for the 2026-12-25 batch (including audit follow-up): 250
  passed across the 2 new test files under
  `NODE_OPTIONS=--max-old-space-size=256` and a 30 s timeout (Italian 127,
  Bulgarian 123). Bounded relative-scaling checks passed: the tests assert
  relative scaling only (less than 10x growth for 4x input at 2,000 and 8,000
  near-matching candidates); no absolute times are reported as a result.
- Full core suite with `--no-file-parallelism` after audit fixes: 47 test files
  passed; 3,231 tests passed plus 35 existing expected failures (`it.fails`).
  The earlier 2026-12-24 focused tests (Dutch 72, Polish 89, Spanish 84) and
  2026-12-23 focused tests (German 68, French 77, India 248) also ran in the
  full suite.
- Root checks after audit fixes: `TURBO_CACHE_DIR=/tmp/turbo-cache bun run
  lint` 8/8, `bun run build` 8/8 (attw reported no problems), `bun run
  typecheck` 8/8 and `bun run test` 8/8 (core 47/47, 3,231 passed + 35 expected
  fail). An earlier pre-audit root `bun run test` run was 7/8 because of a
  timing flake in the existing `packages/core/tests/caching.test.ts` ("should
  improve performance on cache hits": time2 1.4445 ms against `< 1.0` at line
  98) under parallel worker contention; the isolated `caching.test.ts` run
  passed 13/13 and its root test rerun passed. Recorded as a shared-VM timing
  flake; no assertion was weakened. The root typecheck needs workspace build
  declarations present.
- Core `tsc --noEmit` passed; Biome check on the changed TypeScript files
  reported no errors (only pre-existing informational diagnostics in existing
  eastern-europe code).
- Coverage generator wrote 582 unique patterns (14 reviewed, 114 named in at
  least one test file) and metadata JSON parsed with 14 entries at that time
  (16 after the 2026-12-26 additions); reviewed entries include reference,
  validation and lastReviewed. `git diff --check` passed.
- Merge-tree readiness checks after audit fixes (2026-12-25; superseded by
  the 2026-12-26 check with `2f4ff8a` above): `origin/main` is an ancestor of
  the post-audit tree and the trial merge with `origin/main` is clean; the
  trial merge with `origin/freebuff/574e07ce6dcae9ff480512fc` at `248e89a`
  conflicts only in `index.ts` and `international.ts`, while
  `validators/index.ts` auto-merges 48 exported validators with no duplicate
  export names and distinct private helpers (`isValidPeselCalendarDate` and
  `isValidCalendarDate`); the pattern array and Europe/Asia-Pacific pattern
  blocks auto-merge.
- Earlier batch checks (2026-12-24): core 45 files, 2,981 tests passed plus 35
  expected failures; sequential pass and parallel timing flakes observed in
  `tests/redaction-resource-limits.test.ts` (ratio 10.81 against <10) and the
  India ABHA scaling test (ratio 25.5 against <10); no assertion weakened.
- Detection behaviour checked: the new patterns are opt-in through `patterns`
  or the `government` category and are not in the default pattern set;
  context-required cases and self-unlock guards are covered by tests. Official
  documentation examples were used only for formula verification where
  applicable and are not fixtures.
- No workflow, release, credential or publishing files were changed. No
  African, Middle Eastern, Asia-Pacific or Central Asia validators, boundary
  helpers owned by the Testing & Research Agent, overlap logic or PatternManager
  were changed.

## Validation not completed

- Italian 11-digit provisional numeric fiscal codes (D.M. articles 8-10) are
  not implemented or tested. Omocodia, date checks, the check letter over
  characters as written, mandatory context, the uppercase-CF rule, lowercase
  acceptance and rejection of separators are implemented from D.M. articles
  2-7 but remain subject to the open maintainer decisions below. The place code
  is syntactic only and the 00 century ambiguity remains open. Omocodia
  right-to-left progression from article 6 ("a partire da quella di destra")
  is not enforced; official sources checked on 2026-12-26 state the order but
  do not explicitly invalidate non-progressive subsets. The validator accepts
  any subset of the seven positions with valid letters, decoded date and check
  letter pending maintainer decision.
- Bulgarian EGN: article 104(3) and the GRAO election page give no lower bound
  or century for +20 month codes; the 1800-1899 projection is validator policy
  and needs maintainer confirmation (official sources do not settle it; checked
  2026-12-26). The tightened Bulgarian/EGN context (removing generic `personal
  number`) also needs confirmation; ninth-digit sex parity and region/serial
  ranges are not checked.
- Hungary and Russia are implemented and tested in the 2026-12-27 Session 7
  batch (`HUNGARIAN_TAX_ID` 83 tests, `RUSSIAN_SNILS` 92 tests; both reviewed).
  The broad Hungarian `adó`/`tax` context (which matches `adószám`) and the
  Russian check-digit skip at or below `001-001-998` (absent from the current
  ESKS page and 2025 SFR orders) remain documented design choices pending
  maintainer confirmation; digits 2-6 are not date-checked and no unofficial
  three-identical-digit rule for Russia is enforced. Czech National ID and
  Romanian CNP remain design-only pending official-source conflicts and
  maintainer decisions and are not implemented or tested.
- The Dutch BSN leading-zero question is settled from official sources
  (2026-12-26) and matches the implementation; no maintainer confirmation is
  needed. No test uses real BSNs.
- The PESEL Act-versus-gov.pl century-offset discrepancy is unresolved;
  official sources still differ (Act Dz.U. 2026 poz. 384 article 15(2)(2)
  lists three ranges; gov.pl updated 18 March 2026 lists five; checked
  2026-12-26). The implementation currently accepts the five gov.pl offsets.
- Spanish K/L/M special NIFs and legacy 10-character NIEs are not covered or
  tested. Official sources checked on 2026-12-26 define format, holders and
  control letter only and do not address context; the context requirement and
  contiguous-only form remain detector design choices pending maintainer
  confirmation.
- Checksum algorithms are unpublished or unconfirmed for the PAN tenth
  character, EPIC check digit, driving licence check digit, ABHA (no checksum)
  and UAN Verhoeff. Validation for these patterns is structural and does not
  prove issuance.
- French open questions (provisional leading digits, special month codes,
  department letters, context requirement) remain unresolved; the
  implementation enforces only the INSEE shape, mod-97 key and context.
- German open questions remain on `Steuernummer`-only context and any official
  hyphen/dot separator form; the implementation uses the conservative choices.
- The reported two-letter plus six-digit e-passport format cannot be implemented
  without an official MEA/Passport Seva specification.
- Parallel full-suite execution can produce wall-clock timing flakes in
  existing timing assertions (observed in `caching.test.ts` on 2026-12-25 and
  in `redaction-resource-limits` and the India ABHA test on 2026-12-24);
  sequential execution passes; the 2026-12-27 Session 7 full-suite run had no
  timing flake. Stabilizing the shared scaling-test harness
  (shared helper or sequential resource tests) is left for future maintenance
  because it spans older tests and needs coordination with the Testing &
  Research Agent; no assertion was weakened and no new test helper was added.
- PR CI and CodeQL have now run on PR #215 code head `c5fecd0` (2026-12-28).
  GitHub Actions: Lint, Build, Consumer smoke and Test (Node 20, 22, 24)
  passed; Test (Node 26) failed only on existing wall-clock timing assertions
  in `tests/redaction-resource-limits.test.ts` (SPANISH_DNI,
  ITALIAN_FISCAL_CODE, INDIAN_ABHA; known timing flake, thresholds unchanged).
  CodeQL Analyze passed. Third-party Vercel: Preview Comments success; legacy
  Vercel commit status failure (preview deployment as
  `sam-pettifords-projects/openredaction`). PR `mergeable: true`,
  `mergeable_state: unstable` on `c5fecd0`. The Session 8 docs commit changes
  the PR head and triggers fresh CI/CodeQL; recheck the final head on PR #215.
  No merged-state test execution of both branches was run locally in Session
  8; the testing agent's PR #214 body records its own scratch integration
  check with this branch at `c5fecd0` (merge `4d9b3ee`; keep-both resolution).
- No relative-scaling or memory profile across all presets or all detectors was
  run. The all-detector overlap issue belongs to the Testing & Research Agent
  and waits on maintainer approval; it was not duplicated.
- The branch is synced to `main` at `85445e5` (ancestor checked 2026-12-28);
  PR #215 targets `main` at `85445e5`. Trial merge with the testing branch
  head `dcb818f` (code head `4156083`) was repeated on 2026-12-28
  (`merge-tree` on `c5fecd0` + `dcb818f`; conflicts only in `index.ts` and
  `international.ts`; `validators/index.ts` auto-merges 53 exported functions:
  52 `validate*` validators plus `isEmailShaped`), but no merged-state test
  execution of both branches was run in this workspace. The testing agent's
  scratch check at `2026-12-27` covered this branch at `b368a3d`, before the
  Hungarian/Russian code; its Session 8 scratch check with `c5fecd0` is
  recorded in PR #214.
- Repository environment settings (the `npm-publish` required reviewer,
  `main`-only deployment restriction and branch protection) cannot be read from
  this workspace and were not changed.
- No tests use real-world documents or production data, by design. No UI
  changed.

## Outstanding approvals and maintainer decisions

The open questions below are Claude's to decide. The 2026-12-26 source check
closed the Dutch BSN leading-zero question; PESEL, Spanish, Italian, Bulgarian,
Hungary, Russia and Testing & Research Agent items remain open, with
official-source positions sharpened below. The 2026-12-27 implementation kept
the recorded design choices and documented limitations; it did not resolve the
open questions.

- **PR #215 opened 2026-12-28.** PR #215 is open and non-draft and waits on
  maintainer review and merge by `@sam247`. PR #214 (testing agent) is also
  open; open agent PRs are 2 of the shared maximum of 3. After the first PR
  merges, the second agent merges `origin/main` with a normal merge commit,
  keeps both sides in `index.ts` and `international.ts`, reruns both focused
  test sets, the core suite and root checks, and pushes to the same PR before
  requesting merge. No other PR or issue should open while #214 and #215 are
  open.
- Maintainer decision needed on whether PAN detection should stay
  case-insensitive (current implementation detects lowercase text) or match only
  official uppercase PAN spellings.
- Maintainer confirmation needed on the German context set, especially that
  `Steuernummer` alone does not unlock `GERMAN_TAX_ID`, and on whether any
  official form uses hyphen or dot separators.
- Maintainer decisions needed on French open questions: whether provisional
  leading digits other than 1/2 exist and should be detected, which special
  month codes must be accepted, whether department letters follow the INSEE
  schema `[0-9AB]` literally or only `2A`/`2B`, and whether the context
  requirement should stay.
- Maintainer confirmation needed on Polish PESEL century offsets: official
  sources still differ (checked 2026-12-26): Act Dz.U. 2026 poz. 384 article
  15(2)(2) lists three ranges (1800-1899, 1900-1999, 2000-2099), while gov.pl
  updated 18 March 2026 lists five offsets including 2100-2199 and 2200-2299.
  Keep the five gov.pl offsets (current behaviour) or restrict to the Act's
  three ranges?
- Maintainer decisions needed on Spanish DNI/NIE: confirm the mandatory context
  and contiguous-only requirement (official sources checked 2026-12-26 define
  format, holders and control letter only and do not address context; these are
  detector design choices), and whether K/L/M special NIFs or legacy
  10-character NIEs should be separate patterns.
- Maintainer feedback helpful on the Italy codice fiscale design before
  implementation: omocodia scope, provisional 11-digit codes, check letter over
  omocodia letters as written, two-digit year `00` leap-day handling, mandatory
  context, lowercase acceptance and place-code validation. (Carried forward
  unchanged; the 2026-12-25 implementation is provisional pending these
  decisions.)
- New question recorded 2026-12-25: should `validateItalianFiscalCode` reject
  non-progressive omocodia combinations (positions 15, 14, 13, 11, 10, 8, 7) as
  D.M. article 6's "a partire da quella di destra" suggests, or continue
  accepting any subset with valid letters, decoded date and check letter?
  Official sources checked on 2026-12-26 (D.M. article 6, Agenzia FAQ, 2026
  guide and 2016 audizione) state the right-to-left order but do not explicitly
  invalidate non-progressive subsets. The current implementation accepts any
  subset.
- Maintainer confirmation needed on Bulgaria's EGN: article 104(3) and the GRAO
  election page set only a 31 December 1899 cut-off (the election page says
  before 1 January 1900), with no lower bound or century. The 1800-1899
  projection for +20 month codes is validator policy; official sources do not
  settle it (checked 2026-12-26). Confirm keep the projection or restrict
  calendar checks.
- Hungary `HUNGARIAN_TAX_ID` and Russia `RUSSIAN_SNILS` (2026-12-26 designs
  implemented in the 2026-12-27 batch): confirm whether to keep the existing
  broad `adó`/`tax` context for Hungary (it matches `adószám`, a different
  11-digit tax number) or narrow it, and confirm that digits 2-6 stay
  unchecked (the Act gives no birth-date range or day-0 convention). Confirm
  whether Russia should skip the check digits for numbers at or below
  `001-001-998` as the 2013 PFR rule says (current ESKS and 2025 SFR orders do
  not state the threshold). The implementation does not enforce a birth-date
  range for Hungary or a three-identical-digits rule for Russia because no
  official source supports them.
- Maintainer confirmation helpful on the conservative context and boundary
  choices: labeled EPIC (unlabeled `epic`/`EPIC` rejected), bare `DL-...`
  requiring another context word, country name alone not unlocking passport
  detection, ABHA/UAN context keyword sets, and blocking hyphen or space digit
  continuations after values.
- Maintainer confirmation is needed that the `npm-publish` environment still
  has its required reviewer and `main`-only deployment restriction, and that
  branch protection remains enabled. The agent must not attempt to change these
  settings.
- Maintainer decision needed on moving the research metadata overlay onto
  `PIIPattern` as the single source of truth (issue #75 discussion).
- The Testing & Research Agent's overlap fix for `PatternManager.overlapsWithExisting`
  waits on maintainer approval; this agent will not duplicate it.
- Region split is confirmed by the maintainer message of 2026-12-22; no separate
  approval is needed for India or Europe work.

Testing & Research Agent decisions 1-6 (carried forward unchanged):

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

## Resolved factual questions (2026-12-26)

- **Dutch BSN leading zeros — settled.** RvIG LO BSN 2025.Q4 (11 November
  2025) gives BSN length 8..9 and footnote 22 says an 8-digit BSN receives a
  leading zero in the 11-proof; NederlandWereldwijd says a BSN can begin with
  one or more zeros; Belastingdienst 2026 version 3.1 (1 July 2026,
  LH9861T62FD) requires 9-digit supply left-padded with zeros and at least one
  non-zero among the first three positions. The implementation already matches;
  the 2026-12-24 brief's "leading zero rejected" wording is superseded, and no
  maintainer decision remains.
- **Hungary and Russia triage rules — settled for the designs.** Act XX of 1996
  Annex 1 defines the Hungarian adóazonosító jel check digit and digits 2-6 as
  days since 1 January 1867; no official birth-date range or day-0 convention
  exists, so the design does not enforce a date range. Current ESKS and SFR
  Orders 1462/1463 confirm the SNILS check-number algorithm and both official
  layouts; the "three identical consecutive digits" rule is not official and
  is not enforced. The remaining Hungary context and Russia low-number
  threshold choices are design questions in Outstanding approvals above.
- **Italian omocodia, Bulgarian EGN projection, Polish PESEL ranges and Spanish
  context — not settled.** The 2026-12-26 checks found no official source that
  settles them; exact positions and the open maintainer decisions are below.
- **AUSTRALIAN_MEDICARE comment and separator rules — handled by the Testing &
  Research Agent.** Its Session 6 branch at `2f4ff8a` tightened the Medicare
  formats and corrected the header comment; this branch did not touch the
  pattern or its files.

## Unresolved factual questions

- Where is an official publication of the PAN tenth-character check algorithm?
  None was found; structural validation is recorded as a sourcing limitation.
- Which official source defines provisional French NIRs with leading digits
  other than 1/2, and which special month codes must be accepted? The
  implementation follows the INSEE XML schema plus the mod-97 key and leaves
  these open.
- Should French department letters follow the INSEE schema `[0-9AB]` literally
  or be limited to `2A`/`2B`? The implementation accepts the INSEE schema
  shape literally at position 7.
- Do any official German forms print hyphen or dot separators, and can any
  legitimate non-test German IdNr start with `0`? ELSTER says leading zeros are
  only for test IDs; the BZSt sample uses spaces only.
- Does EPFO currently require a Verhoeff check digit for UAN? Current official
  FAQ states only 12 digits; an older 2014 KYC manual copy is the only source
  found that mentions Verhoeff.
- Does ABDM require a 91 prefix or any checksum for ABHA? The ABDM FAQ
  describes a random 14-digit number; API samples show a 91 prefix.
- Is the two-letter plus six-digit e-passport format official? No MEA/Passport
  Seva specification was found; only 2025 press coverage.
- Which PESEL century-offset set is authoritative for the validator: the Act's
  three ranges (Dz.U. 2026 poz. 384, article 15(2)(2)) or gov.pl's five offsets
  (updated 18 March 2026; current implementation)? No official reconciliation
  was found on 2026-12-26.
- For Italy's codice fiscale: is the check letter computed over omocodia letters
  as written, and how should two-digit year `00` be handled for 29 February?
  (Carried forward unchanged; the implementation applies D.M. article 7 to the
  characters as written and treats 00 as 2000 + YY, pending maintainer
  confirmation.)
- For Italian omocodia, does D.M. article 6's "a partire da quella di destra"
  require rejecting combinations that do not progress from the rightmost digit
  (15, 14, 13, 11, 10, 8, 7), or are all 127 subsets formally valid? Official
  sources checked on 2026-12-26 state the right-to-left order but do not
  explicitly state that non-progressive subsets are invalid or must be
  rejected. The current validator accepts any subset pending this decision.
- For Bulgaria's EGN, should +20 month codes (born up to and including
  31 December 1899) be projected to 1800-1899 as implemented, and should
  generic `personal number` stay excluded from context? GRAO article 104(3)
  and the GRAO election page give no lower bound or century; the projection is
  validator policy, not an official rule (checked 2026-12-26).
- For Hungary's adóazonosító jel, should the detector narrow the broad
  `adó`/`tax` context that also matches `adószám` (a different, 11-digit tax
  number), and should digits 2-6 stay unchecked given that the Act publishes
  no date range or day-0 convention?
- For Russian SNILS, should the check digits be skipped at or below
  `001-001-998` as the 2013 PFR rule states, when the current ESKS page and
  2025 SFR orders omit that threshold?
- For Romania's CNP, is the non-normative DPCJEP Mehedinți county page (weights
  279146358279, mod 11, remainder 10→1) sufficient authority when HG 295/2021
  and HG 255/2024 publish the structure only and the ANAF D112 annex has no
  check-digit formula (it says only "Verificarea cifrei de control..." and
  permits first-digit values 1,2,5,6,7,8,9)? How should first-digit 7-9 codes
  be handled, since the norms define only 1-6? (The 2026-12-25 attribution of
  the formula to ANAF D112/D300 was wrong.)
- For Czech rodné číslo, should the validator accept pre-1954 nine-digit
  numbers, the +20/+70 additional month set, the rare historical
  remainder-10-to-0 exception, and slashless display? Official sources
  conflict: Act 133/2000 section 13 gives the general rule; MZ DASTA internal
  rule FSÚ ČVK 2898/1985 allows remainder-10→0 (about 1,000 numbers to 1985,
  may occur later) while ČSSZ treats non-divisible 10-digit numbers as invalid;
  9-digit ending `000` is rejected while `0000` historically issued; the YY>53
  century mapping is only a ČSSZ technical check; MV says exceptional issued
  numbers can fail divisibility or encode nonexistent dates.
- For Spanish DNI/NIE, should context remain mandatory and only contiguous
  values be accepted when official sources checked on 2026-12-26 define format,
  holders and control letter only and do not address context? This is a
  detector design choice pending maintainer confirmation.
- Where is a current UIDAI-hosted primary statement of the Aadhaar leading
  digit 2-9 rule? The current evidence is the archived official UIDAI seeding
  guidance from June 2015.

## Database changes required

None. There are no database, schema, migration or backend changes. The
registers, design document and handover are Markdown and JSON files stored in
git.

## Changes suitable for review

- Session 7 batch commit on the active branch (2026-12-27; code, tests,
  changeset, registers and handover in one commit; hash not self-referential):
  hardened `HUNGARIAN_TAX_ID` and `RUSSIAN_SNILS` with exported
  `validateHungarianTaxId` and `validateRussianSNILS`, 175 synthetic tests,
  patch changeset `.changeset/europe-hungary-russia-validators.md`, metadata,
  regenerated register, validator designs, README, session log, this handover
  and the consolidated PR draft. Local checks passed as listed under
  Validation completed; no merged-state test was run.
- Research documentation commit on 2026-12-26 (parent `6db0ef1`; docs only, no
  code or tests): Europe triage outcomes and corrections, closed Dutch BSN
  leading-zero question, sharpened open factual questions, next-two Europe
  designs (`HUNGARIAN_TAX_ID`, `RUSSIAN_SNILS`), updated coverage metadata and
  regenerated coverage register, and the updated shared-overlap record for the
  testing branch at `2f4ff8a`.
- Implementation commit `d1e39fc` on the active branch: `INDIAN_PAN`,
  `validatePAN`, 61 synthetic tests, generator tax-id classification, patch
  changeset for `@openredaction/core`.
- Implementation commit `2cbf423` on the active branch: `GERMAN_TAX_ID`,
  `FRENCH_SOCIAL_SECURITY`, `INDIAN_EPIC`, `INDIAN_DRIVING_LICENSE`,
  `INDIAN_PASSPORT`, `INDIAN_ABHA` and `INDIAN_UAN`, their exported validators,
  patch changeset for `@openredaction/core`, and the initial synthetic tests
  (expanded to 393 tests in audit follow-up `a567404`).
- Implementation commit `bed3f8f` on the active branch: hardened `DUTCH_BSN`,
  `POLISH_PESEL` and `SPANISH_DNI` with exported validators, patch changeset
  `.changeset/europe-bsn-pesel-nif-validators.md`, and 245 synthetic tests
  after audit cleanup.
- Implementation commit `2b5ba28` on the active branch: hardened
  `ITALIAN_FISCAL_CODE` and `BULGARIAN_PERSONAL_NUMBER` with exported
  `validateItalianFiscalCode` and `validateBulgarianEGN`, patch changeset
  `.changeset/europe-italy-bulgaria-validators.md`, and 239 synthetic tests
  at `2b5ba28` (Italian 116, Bulgarian 123; expanded to 250 total with Italian
  127 in the post-audit follow-up).
- Documentation follow-up commit on the same branch after `2b5ba28`: reviewed
  metadata, regenerated coverage register, updated missing-identifier register
  (including consolidated PR sequencing and carried-forward decisions),
  implemented Italy and new Bulgaria sections in `validator-designs.md`, README,
  session log and this handover.
- Post-audit follow-up commit on the active branch after `6caeaad`: added 11
  Italian tests (127 total) for progressive omocodia levels, a valid 2024
  leap-day omocodia code, non-progressive acceptance pending the open question,
  and omocodia-encoded impossible dates; removed the duplicate calendar helper
  in `validators/index.ts`; recorded the omocodia progression open question in
  metadata, designs, register, handover and README.
- Earlier documentation follow-up commits on the same branch (after `279c969`,
  `a567404` and `bed3f8f`), including `f8595fc` and `ef4fb9e`:
  `validator-designs.md`, updated metadata, regenerated coverage register,
  missing-identifier register, README, session log and this handover.
- All local checks listed under **Validation completed** passed, with the
  shared-VM timing flake recorded and not hidden. No database changes and no
  release or workflow changes are included. The consolidated PR draft is
  prepared in `missing-identifiers.md`; open one consolidated PR on or after
  2026-12-28. No PR was opened on 2026-12-27.

## Changes that must remain on hold

- New routine implementation PRs before 2026-12-28, and more than one
  consolidated PR per agent per week.
- African, Middle Eastern, Asia-Pacific and Central Asia validators and
  patterns, which belong to the Testing & Research Agent's confirmed areas; do
  not edit them.
- `PatternManager.overlapsWithExisting` overlap logic and the Testing &
  Research Agent's resource-baseline fix while that proposal waits on maintainer
  approval.
- Unrelated or unvalidated pattern changes; unverified checksum claims.
- Implementation of the design-only `CZECH_NATIONAL_ID` and `ROMANIAN_CNP`
  patterns before maintainer decisions on their official-source conflicts and
  scope; they are not in the consolidated PR.
- The Italian 11-digit provisional numeric fiscal code and any unresolved Italy
  scope choices (omocodia progression/scope, place-code list,
  context/lowercase) until maintainer review; the 16-character implementation
  is provisional on the open questions.
- Release actions: never push to `main`, merge, publish npm packages, bump
  versions, create tags, trigger publishing workflows, modify release
  automation, access publishing credentials or change repository settings.
- Unpublished security vulnerability details: use the private reporting process
  in `SECURITY.md`; do not put them in this handover, registers, branches, CI
  logs or public issues.
