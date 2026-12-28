# Pattern research session log

Dated record of daily pattern research sessions. Newest entries go at the top.

## 2026-12-28 — Session 8: consolidated PR #215 opened

**Assignment:** Session 8. Recheck `origin/main`, this branch and testing PR
#214; repeat the trial merge with the current testing branch head; open one
non-draft consolidated PR against `main` with the prepared title and body;
run focused and full core tests on the PR head; confirm CI and CodeQL and
report `mergeable_state` and third-party statuses; update registers and
handover with Session 8 and the PR number in one commit.

**Repository state at start:** branch `freebuff/f90b48172fe920147d697392` at
`c5fecd0`, working tree clean. `origin/main` at `85445e5`. Open PRs checked
via the GitHub API: #214 (testing agent's consolidated PR, head `dcb818f`,
base `85445e5`), #213 and #206 (Dependabot); 1 agent PR open. Testing branch
`origin/freebuff/574e07ce6dcae9ff480512fc` at `dcb818f`; code head is
unchanged at `4156083` and `28f287c`/`dcb818f` are docs-only commits.

**Trial merge:** `git merge-tree --write-tree --messages c5fecd0 dcb818f`
repeated on 2026-12-28. Conflicts are unchanged from Session 7: only
`packages/core/src/index.ts` (validator export list) and
`packages/core/src/patterns/international.ts` (validator import block).
`packages/core/src/validators/index.ts` auto-merges with 53 exported functions
(52 `validate*` validators plus the `isEmailShaped` helper), no duplicate
names and distinct private helpers. Keep-both sorted lists and steps unchanged.

**PR #215 opened:** [PR #215](https://github.com/sam247/openredaction/pull/215),
title **Harden Europe and India identifier validation**, non-draft, base
`main` (`85445e5`), head `freebuff/f90b48172fe920147d697392` at `c5fecd0`.
28 files relative to `85445e5`, five patch changesets for
`@openredaction/core` (`india-pan-validation`, `europe-and-india-id-validators`,
`europe-bsn-pesel-nif-validators`, `europe-italy-bulgaria-validators`,
`europe-hungary-russia-validators`). The body includes the AI-assisted
section with `Co-Authored-By: Freebuff <noreply@freebuff.com>`, keep-both
resolution steps, Session 8 test results, the synthetic-fixture statement and
the open maintainer questions (Hungary broad `adó`/`tax` context and unchecked
digits 2-6; Russia low-number threshold; Italy; Bulgaria; Poland; Spain;
Germany, France and PAN conservative choices). After opening: 4 open PRs total
(#215, #214, #213, #206); open agent PRs are 2 of the shared maximum of 3.

**Local checks on PR code head `c5fecd0` (Session 8):** dependencies installed
with `bun install --frozen-lockfile`. Focused tests under
`NODE_OPTIONS=--max-old-space-size=256` and a 30 s timeout: 175 passed
(Hungarian 83, Russian 92); all 11 new test files pass. Full core suite: 49
files, 3,406 passed plus 35 expected failures (`it.fails`); no wall-clock
timing flake on this run. Core `tsc --noEmit`, core Biome lint (166 files),
core build (74 files; both attw checks reported no problems) and
`git diff --check` passed. A root `biome check .` run reported a pre-existing
error in `.github/assets/mark.svg`; package lint and CI Lint passed and no
unrelated file was changed. No assertion was weakened.

**CI and CodeQL on PR head `c5fecd0`:** GitHub Actions CI run `52281531112`:
Lint, Build, Consumer smoke and Test (Node 20, 22, 24) passed; Test (Node 26)
failed only on existing wall-clock timing assertions in
`packages/core/tests/redaction-resource-limits.test.ts` (SPANISH_DNI,
ITALIAN_FISCAL_CODE, INDIAN_ABHA on `tabs`, `spacesBetweenNames` and
`spaces`; times 1548-2689 ms). Recorded as a timing flake, not a functional
failure; thresholds unchanged and no assertion weakened. CodeQL run
`52281531157`: Analyze success. Third-party checks, not GitHub Actions:
Vercel Preview Comments check success; legacy `Vercel` commit status failure
(preview deployment for `sam-pettifords-projects/openredaction`). PR state:
`mergeable: true`, `mergeable_state: unstable` on `c5fecd0`.

**Session 8 docs commit:** updates `docs/pattern-research/missing-identifiers.md`,
`docs/pattern-research/README.md`, `docs/pattern-research/session-log.md` and
`docs/agent-handover/openredaction-pattern-coverage.md` with PR #215, Session 8
checks, trial merge, CI and third-party statuses. Docs only; no code, workflow,
release, version or testing-agent file changed. The docs commit changes the PR
head and triggers fresh CI/CodeQL; recheck the final head in the PR.

**PR state and next assignment:** PR #215 is open and awaits maintainer review
and merge; PR #214 is also open. Next session: confirm CI and CodeQL on the
final PR head and `mergeable_state`; if PR #214 merges first, merge new
`origin/main` into this branch with a normal merge commit, resolve conflicts
only in `index.ts` and `international.ts` with keep-both sorted lists, confirm
`validators/index.ts` auto-merges, rerun both focused suites, full core suite,
lint, typecheck, build and root checks, and push to the same branch. Do not
edit testing-agent files, open another PR or issue, merge, publish, tag or bump
versions. No exploitable vulnerability found; no private report needed.

## 2026-12-27 — Hungary tax ID and Russia SNILS; consolidated PR prepared

**Assignment:** Session 7. Implement `HUNGARIAN_TAX_ID` and `RUSSIAN_SNILS`
from the 2026-12-26 designs; add regression tests and a patch changeset; run
the focused tests and the full core suite; prepare the consolidated PR for
2026-12-28 without opening it; confirm the shared files stay keep-both with the
testing branch at `4156083`; put registers and handover in the same commit.

**Repository state at start:** branch `freebuff/f90b48172fe920147d697392` at
`b368a3d`, working tree clean. `origin/main` at `85445e5`. Open PRs checked via
the GitHub API: only #206 (Dependabot); 0 agent PRs open. The Testing &
Research Agent finished Session 7 at 10:33 on
`origin/freebuff/574e07ce6dcae9ff480512fc` at `4156083` (`7ec3658` adds
`KAZAKHSTAN_IIN` with tests and a new shared validator; `4156083` is the
audit-fix follow-up in its register and PR draft). No PR opened today.

**Implemented in the Session 7 batch commit (the commit adding this entry; hash
not self-referential):**

- **`HUNGARIAN_TAX_ID` / `validateHungarianTaxId`** in
  `packages/core/src/patterns/international/eastern-europe.ts` and
  `packages/core/src/validators/index.ts`, exported from `@openredaction/core`:
  ten contiguous digits; first digit 8; positional mod-11 check digit via the
  private `hungarianTaxIdCheckDigit`; a first-nine remainder of 10 is rejected;
  digits 2-6 are not date-checked (no official range or day-0 convention);
  boundary guards; context keeps existing terms and adds `adóigazolvány`, `NAV`
  and `Nemzeti Adó- és Vámhivatal`. The broad `adó`/`tax` context still matches
  `adószám` (a different 11-digit tax number); this is documented as a
  limitation pending maintainer review. 83 synthetic tests in
  `packages/core/tests/hungarian-tax-id-pattern.test.ts`.
- **`RUSSIAN_SNILS` / `validateRussianSNILS`** in the same files and export:
  accepts only the two official layouts `XXX-XXX-XXX-XX` and `XXX-XXX-XXX XX`;
  rejects all-zero `000-000-000 00`; for numbers above `001-001-998`, check
  digits use weights 9,8,7,6,5,4,3,2,1 from left to right with sum < 100 giving
  the sum, otherwise sum mod 101 with remainder 100 mapped to 00, via the
  private `russianSnilsCheckNumber`; numbers at or below `001-001-998` skip the
  check digits (documented design choice; threshold absent from current ESKS
  and 2025 SFR texts); the unofficial three-identical-digit rule is not
  enforced; boundary guards; context adds `страховой номер`, `ПФР`, `СФР`,
  `ЕФС-1` and `индивидуальный лицевой счёт`. 92 synthetic tests in
  `packages/core/tests/russian-snils-pattern.test.ts`.
- Added `.changeset/europe-hungary-russia-validators.md` (patch for
  `@openredaction/core`). No testing-agent files (Africa, Middle East,
  Asia-Pacific, Central Asia), workflows, release files, versions or overlap
  logic were changed. `packages/core/src/patterns/international.ts` was not
  changed in this session; earlier branch changes to it remain.

**Shared-branch overlap (verified 2026-12-27):** relative to `85445e5`, both
branches still modify exactly the three shared files:
`packages/core/src/index.ts`,
`packages/core/src/patterns/international.ts` and
`packages/core/src/validators/index.ts`. Session 7 added no shared file. Trial
merge of the Session 7 code tree with `4156083`
(`git merge-tree --write-tree --messages`; no branch changed) conflicts only in
`index.ts` (validator export list) and `international.ts` (validator import
block). `validators/index.ts` auto-merges 53 exported functions (52 `validate*`
validators plus the `isEmailShaped` helper; 36 on this branch, 38 on testing,
21 in main) with no duplicate export names and distinct helpers (`isValidPeselCalendarDate`, `hungarianTaxIdCheckDigit`,
`russianSnilsCheckNumber`; testing `isValidCalendarDate`). The
`internationalPatterns` array and Europe/Asia-Pacific/Central Asia pattern
blocks auto-merge. Keep both sides and sort the merged export and import lists;
`validateHungarianTaxId`, `validateRussianSNILS` and `validateBulgarianEGN` are
imported directly by `eastern-europe.ts`, and `validateKazakhstanIIN` by
`central-asia.ts`, so none is in the `international.ts` conflict. The testing
agent's Session 7 register records its own scratch integration check with this
branch at `b368a3d` (scratch merge `726ad05`, keep-both resolution applied);
that check predates this session's Hungarian/Russian code. `origin/main`
remains an ancestor and the trial merge with `origin/main` is clean.

**Consolidated PR prepared for 2026-12-28 (not opened):** title **Harden Europe
and India identifier validation**; 28 files relative to `85445e5`; five patch
changesets for `@openredaction/core` (`india-pan-validation`,
`europe-and-india-id-validators`, `europe-bsn-pesel-nif-validators`,
`europe-italy-bulgaria-validators`, `europe-hungary-russia-validators`). The
full PR body, file list, changeset summary, keep-both resolution steps and
waiting maintainer decisions are in `missing-identifiers.md`. Decisions that
wait: Hungary broad `adó`/`tax` context (matches `adószám`) and unchecked
non-date digits 2-6; Russia low-number threshold skip; Italy omocodia
progression and provisional 11-digit scope; Bulgaria 1800-1899 projection and
context; Poland century offsets; Spain context and K/L/M/legacy scope;
Germany, France and PAN conservative choices; Czech `CZECH_NATIONAL_ID` and
Romanian `ROMANIAN_CNP` design-only scope (not in the PR).

**Checks:** focused tests under `NODE_OPTIONS=--max-old-space-size=256` and a
30 s timeout: 175 passed (Hungarian 83, Russian 92), including the 2,000/8,000
relative-scaling checks. Full core suite (`bunx vitest run`): 49 files, 3,406
passed plus 35 existing expected failures (`it.fails`); no wall-clock timing
flake on this run. Core `tsc --noEmit` passed; Biome lint 166 files passed;
core build passed (74 files; both attw checks reported no problems);
`git diff --check` passed. Coverage generator wrote 582 unique patterns
(16 reviewed, 16 metadata entries, 116 named in tests); metadata JSON parsed
with 16 entries. Trial merge with `4156083` checked textually; no merged-state
test execution in this workspace and no PR CI (no PR open). No exploitable
vulnerability found; no private report needed.

**Files changed in this session's commit:**
`packages/core/src/validators/index.ts`,
`packages/core/src/patterns/international/eastern-europe.ts`,
`packages/core/src/index.ts`,
`packages/core/tests/hungarian-tax-id-pattern.test.ts` (new),
`packages/core/tests/russian-snils-pattern.test.ts` (new),
`.changeset/europe-hungary-russia-validators.md` (new),
`docs/pattern-research/coverage-metadata.json`,
`docs/pattern-research/coverage-register.md` (regenerated; 16 reviewed, 116
named in tests, plus one incidental duplicate-path row-order change for
`RFQ_NUMBER`/`SUPPLIER_ID` from the existing generator scan),
`docs/pattern-research/missing-identifiers.md`,
`docs/pattern-research/validator-designs.md`,
`docs/pattern-research/README.md`, `docs/pattern-research/session-log.md` and
`docs/agent-handover/openredaction-pattern-coverage.md`.

**PR state and next assignment:** 0 agent PRs open; only #206 (Dependabot) is
open; no PR opened today. Next (2026-12-28): recheck `origin/main` and the
testing branch head, repeat the trial merge, open the single consolidated PR
from the prepared draft, watch CI for real failures and timing flakes, and do
not weaken assertions. Then carry or resolve the maintainer decisions above
before any Czech or Romanian implementation; keep the overlap record current.

## 2026-12-26 — Europe triage cleared; factual questions checked; two designs

**Assignment:** Research only. Clear the Europe triage list (Romania, Czechia,
Hungary, Russia) with official-source rankings; close open factual questions
where an official source settles them (Italian omocodia non-progressive
subsets, Bulgarian EGN projection for 1800-1899, Dutch BSN leading zeros,
Polish PESEL century ranges, Spanish DNI/NIE context); choose and design the
next two Europe candidates; record everything and push one docs commit. No code
changes, no PR (weekly allocation used by #208; consolidated PR waits for
2026-12-28); do not edit the three shared files.

**Repository state at start:** Branch `freebuff/f90b48172fe920147d697392` at
`6db0ef1`; working tree clean. `origin/main` at `85445e5`. No agent PR open;
only #206 (Dependabot) is open. The Testing & Research Agent pushed its
Session 6 on `origin/freebuff/574e07ce6dcae9ff480512fc`: `b0f8311` (Middle East
context pass and Australian Medicare) and audit-fix follow-up `2f4ff8a`
(2026-12-26 11:03 UTC; Medicare separator tightening, Turkish labels, resource
notes).

**Shared-branch overlap (verified 2026-12-26):**

- Relative to `85445e5`, both branches still modify exactly the same three
  files: `packages/core/src/index.ts`,
  `packages/core/src/patterns/international.ts` and
  `packages/core/src/validators/index.ts`. Session 6 added no shared file; the
  testing branch also touches
  `packages/core/tests/redaction-resource-limits.test.ts` (comment), its
  regional patterns/tests, changesets, register, handover and resource
  baseline.
- Trial merge of the code tree at `6db0ef1` with `2f4ff8a`
  (`git merge-tree --write-tree --messages`; no branch changed) conflicts in
  exactly two files: `index.ts` (validator export list) and
  `international.ts` (`../validators` import block). `validators/index.ts`
  auto-merges with 49 exported validators (was 48; testing added exported
  `validateAustralianMedicare`), no duplicate export names, and distinct
  private helpers `isValidPeselCalendarDate` and `isValidCalendarDate`. The
  `internationalPatterns` array and the Europe/Asia-Pacific pattern blocks
  auto-merge and contain both sets.
- Keep-both-sides resolution is unchanged: keep all exports/imports from both
  branches and sort the merged lists; `validateBulgarianEGN` is imported
  directly by `eastern-europe.ts` and is not in the import conflict. The
  testing branch's handover records its own scratch integration check of
  `6db0ef1` (scratch merges `737618a` and follow-up `3473a18`; lint, typecheck,
  build and its core/regional tests passed, timing flake handled separately).
  This workspace did not edit testing files or run a merged-state test; the
  landing order for the week of 2026-12-28 is unchanged.
- `origin/main` remains an ancestor of this branch; trial merge with
  `origin/main` is clean. No PR before 2026-12-28.

**Europe triage cleared (all sources checked 2026-12-26; no code changed):**

- **Hungary `HUNGARIAN_TAX_ID` — rank: implement.** Act XX of 1996 Annex 1
  points 1-3 (njt.hu and njt.jog.gov.hu consolidated text current 1 October
  2026): 10 digits; digit 1 constant 8; digits 2-6 days since 1 January 1867;
  digits 7-9 random serial; digit 10 = sum(position×digit, positions 1-9) mod
  11; remainder 10 is never issued. No official birth-date range, day-0
  convention, sex or region rule was found, so the design does not enforce a
  date range. `njt.jog.gov.hu` text verified 2026-12-26. Full design in
  `validator-designs.md`.
- **Russia `RUSSIAN_SNILS` — rank: implement.** PFR information message
  21 February 2013 (annex approved 28 January 2013) section 8 on
  ConsultantPlus; ESKS validation page (Gosuslugi); SFR Order No. 1462 of
  17 November 2025 section 33 (formats `XXX-XXX-XXX-XX` and
  `XXX-XXX-XXX XX`, registered 18 December 2025 No. 84665); SFR Order
  No. 1463 of 17 November 2025 (verify check digits by the SNILS check-number
  algorithm, registered 18 December 2025 No. 84664). Check for numbers above
  `001-001-998`: digits 1-9 weighted 9,8,7,6,5,4,3,2,1 from left to right;
  sum < 100 gives the sum; otherwise sum mod 101 with remainder 100 mapped to
  00 (PFR examples 99→99, 100→00, 101→00, 102→01). ESKS excludes all-zero
  `000-000-000 00`. The "three identical consecutive digits" rule appears only
  in non-official sources and must not be enforced. Both official layouts are
  current; compact/no-separator and tab/newline forms are not official. Full
  design in `validator-designs.md`.
- **Czechia `CZECH_NATIONAL_ID` — rank: design-only.** Act 133/2000 section 13
  (e-Sbirka, current from 1 January 2025): 10 digits divisible by 11, YYMMDD
  with +50 for women, pre-1 January 1954 nine-digit form without divisibility,
  and +20 (men)/+70 (women) additional set, divisible by 11. Official sources
  conflict on exceptions: MZ ČR DASTA value set (FSÚ ČVK 2898/1985) says
  remainder 10 maps to check digit 0 (about 1,000 numbers to 1985, may occur
  later), while ČSSZ standard check treats non-divisible 10-digit numbers as
  invalid; MV page (updated 29 May 2026) repeats the structural rule, says
  9-digit ending `000` is not a birth number, and notes historically issued
  `0000` endings and exceptional issued numbers that fail divisibility or
  encode nonexistent dates. ČSSZ applies a technical century mapping
  (9-digit: YY > 53 → 18YY, else 19YY; 10-digit: YY > 53 → 19YY, else 20YY)
  in its standard check, not a statutory rule. Needs maintainer decisions
  before implementation.
- **Romania `ROMANIAN_CNP` — rank: design-only.** HG 295/2021 article 18 and
  HG 255/2024 article 153 publish the 13-digit structure (`SAALLZZ` + `JJNNN` +
  control digit; first digit 1-6; control digit "assigned by computer") but no
  check-digit formula. ANAF D112 annex (updated 7 September 2026) says only
  "Verificarea cifrei de control..." and permits first-digit values
  1,2,5,6,7,8,9; it contains no weights. The weights `279146358279`, mod 11 and
  remainder 10→1 appear only on the DPCJEP Mehedinți county page
  (`https://dpcjepmh.ro/evidenta/cnp.html`, non-normative) and secondary
  sources. MAI (11 May 2024) says SIIEASC uses county code 70; first-digit 7-9
  are not defined in the normative acts. Needs a maintainer decision on
  formula authority and 7-9 scope.
- **Correction:** the 2026-12-25 log/register statement that "ANAF D112/D300
  validation uses weights 279146358279 and maps remainder 10 to 1" was wrong;
  corrected in `missing-identifiers.md` and the handover. The 2026-12-25 PESEL
  regulation reference ("29 January 2015") was also wrong; corrected to the
  Regulation of 4 January 2012 (consolidated Dz.U. 2015 poz. 1984), section 7
  (check digit only).
- No row was ranked "not worth a detector".

**Factual questions (checked 2026-12-26):**

- **Dutch BSN leading zeros — SETTLED.** RvIG LO BSN 2025.Q4 (11 November
  2025) gives length 8..9 and footnote 22 says an 8-digit BSN receives a
  leading zero in the 11-proof; NederlandWereldwijd says a BSN can start with
  one or more zeros; Belastingdienst 2026 version 3.1 (1 July 2026,
  LH9861T62FD) requires 9-digit supply left-padded with zeros and at least one
  non-zero among the first three positions. Implementation already matches;
  the leading-zero question was removed from open maintainer decisions. The
  old Belastingdienst `lh9861t61fd.pdf` URL returns 404; the direct RvIG URL
  is now recorded.
- **Italian omocodia non-progressive subsets — NOT SETTLED.** D.M. 23 December
  1976 article 6 says substitutions start from the rightmost digit
  ("a partire da quella di destra"). The 2026 guide, FAQ and 2016 audizione
  repeat the order but no official source states that non-progressive subsets
  are invalid or must be rejected. Remains open for the maintainer; the
  current validator accepts any subset.
- **Bulgarian EGN +20 projection for 1800-1899 — NOT SETTLED.** GRAO Ordinance
  RD-02-20-9 article 104(3) adds 20 to the month for persons born up to and
  including 31 December 1899 and gives no lower bound or century; the GRAO
  election page says before 1 January 1900. The 1800-1899 projection is
  validator policy, not an official rule. Remains open.
- **Polish PESEL century ranges — NOT SETTLED.** Act consolidated Dz.U. 2026
  poz. 384 (20 March 2026) article 15(2)(2) lists three ranges (1800-1899,
  1900-1999, 2000-2099); gov.pl updated 18 March 2026 still lists five offsets
  (adds 2100-2199 and 2200-2299). No official reconciliation found; remains
  open, implementation keeps five gov.pl offsets. Current regulation is the
  Regulation of 4 January 2012 (consolidated Dz.U. 2015 poz. 1984), section 7.
- **Spanish DNI/NIE context — NOT SETTLED.** Official sources (Ministerio del
  Interior, AEAT, BOE) define format, holders and control letter only; none
  addresses whether a label or nearby context is required. The context
  requirement and contiguous-only form remain detector design choices for the
  maintainer.

**Next two Europe designs (design only; no code):**

- `HUNGARIAN_TAX_ID` (rank implement) and `RUSSIAN_SNILS` (rank implement) are
  designed in `validator-designs.md`: sources, confirmed rules, validator
  behaviour, synthetic test plan and limitations/open questions. The coverage
  metadata has `in-progress` entries for both; the register is regenerated.
- Both designs keep the existing validator return type (boolean), keep
  helpers private, propose boundary guards and retain context. Hungary does not
  enforce a birth-date range; Russia accepts only the two official layouts,
  excludes all-zero, skips the check for numbers ≤ `001-001-998` per the 2013
  rule and does not enforce the unofficial three-identical-digit rule.
- The design-level questions for maintainers are recorded in
  `missing-identifiers.md`: Hungary's broad `adó`/`tax` context matches
  `adószám` (a different 11-digit tax number); Russia's threshold skip is
  absent from current ESKS/2025 SFR text.

**Files changed (documentation only):**
`docs/pattern-research/coverage-metadata.json` (5 reviewed entries updated,
2 in-progress entries added), `docs/pattern-research/coverage-register.md`
(regenerated; 582 unique patterns, 14 reviewed, 16 metadata overlay entries,
114 named in tests), `docs/pattern-research/missing-identifiers.md`,
`docs/pattern-research/validator-designs.md`,
`docs/pattern-research/session-log.md`, `docs/pattern-research/README.md` and
`docs/agent-handover/openredaction-pattern-coverage.md`. No code, tests,
changesets, shared files, workflow files, release files, African, Middle East
or Asia-Pacific files were changed.

**Checks:** Coverage generator succeeded and metadata JSON parsed; `git diff
--check` passed. No code changed, so no TypeScript build, lint or test suite
was run in this research-only session; the last passing checks remain the
2026-12-25 runs. No merged-state test was run; the textual merge-tree check
above was repeated with `2f4ff8a`.

**PR state and next assignment:** No PR opened (allocation used by #208; #206
is the only open PR). One documentation commit was pushed on
`freebuff/f90b48172fe920147d697392` on top of `6db0ef1` (the hash cannot be
included inside itself; use `git log`). Next session: implement the Hungarian
Tax ID and Russian SNILS designs in the next Europe batch with synthetic
tests, then prepare the single consolidated PR for 2026-12-28; carry the
unresolved factual questions and design-level questions above for the
maintainer. Keep the shared overlap record current when the testing branch
moves.

## 2026-12-25 — Italy codice fiscale, Bulgaria EGN; consolidated PR readiness

**Assignment:** Verify branch readiness for the consolidated PR in the week of
28 December, sync from current `origin/main`, and record exact shared files and
"keep both sides" resolution steps. Implement Italy's codice fiscale only if
official evidence is complete; otherwise keep the design with open questions.
Pick the next highest-value Europe gap from the triage register and take it as
far as the evidence allows. Carry open maintainer questions forward unchanged.
No PR today: weekly allocation used; consolidated PR waits for 2026-12-28.

**Repository state at start:** Branch `freebuff/f90b48172fe920147d697392` at
`ef4fb9e`; `origin/main` at `85445e5`. No agent pull request is open; only #206
(Dependabot) is open. The Testing & Research Agent finished Session 5 today at
10:46 UK on branch `freebuff/574e07ce6dcae9ff480512fc` at `248e89a` (Thailand
13-digit national ID MOD 11 and 1-4-5-2-1 grouping, Malaysia MyKad shape/date/
JPN place codes, rebuilt South Korea RRN). Do not edit its files or duplicate
its Asia-Pacific work.

**Branch sync and overlap verification (2026-12-25):**

- `origin/main` remains `85445e5` and is an ancestor of the branch through
  earlier merge `ad01c47`; `git merge-tree --write-tree --messages HEAD
  origin/main` is clean, so no new sync commit was needed.
- Compared `85445e5..2b5ba28` with `85445e5..248e89a`. Both branches modify
  exactly three shared files: `packages/core/src/index.ts`,
  `packages/core/src/patterns/international.ts` and
  `packages/core/src/validators/index.ts`.
- Trial merge (`git merge-tree --write-tree --messages 2b5ba28 248e89a`)
  conflicts only in `index.ts` (validator export list, two conflict blocks) and
  `international.ts` (the `../validators` import block). `validators/index.ts`
  auto-merges: the trial tree has 48 exported validators with both sides and no
  duplicate export names, plus distinct private helpers (`isValidPeselCalendarDate`
  shared by PESEL, Italian fiscal code and Bulgarian EGN from this branch, and
  `isValidCalendarDate` from the testing branch; the duplicate
  `isValidGregorianMonthDay` was removed in the audit follow-up). The `internationalPatterns`
  array and the Europe/Asia-Pacific pattern blocks auto-merge and contain both
  sets (for example `ITALIAN_FISCAL_CODE` and `JAPANESE_CORPORATE_NUMBER`).
- Resolution steps (recorded in `missing-identifiers.md` and the handover):
  keep both sides in the two conflict files and sort the merged export and
  import lists. All exports from both branches stay (`validateBulgarianEGN`,
  `validateDutchBSN`, `validateFrenchSocialSecurity`, `validateGermanTaxId`,
  `validateIndianABHA`, `validateIndianDrivingLicense`, `validateIndianEPIC`,
  `validateIndianPassport`, `validateIndianUAN`, `validateItalianFiscalCode`,
  `validatePAN`, `validatePolishPESEL`, `validateSpanishDNI`, plus testing
  `validateEgyptNationalID`, `validateEmiratesID`, `validateIndonesiaNIK`,
  `validateIsraelID`, `validateJapaneseCorporateNumber`,
  `validateJapaneseMyNumber`, `validateMalaysiaMyKad`, `validateNewZealandIRD`,
  `validateSaudiNationalID`, `validateSaudiVATNumber`,
  `validateSouthAfricaID`, `validateSouthKoreanRRN`,
  `validateThailandNationalID`, `validateTurkeyID`, `validateUAETRN`).
  `validateBulgarianEGN` is imported directly by
  `patterns/international/eastern-europe.ts` and is not in the
  `international.ts` conflict. In the week of 2026-12-28, merge the first
  consolidated PR, then the second agent merges the new `origin/main` with a
  normal merge commit (no rebase or force-push), keeps both sides, verifies
  the auto-merged blocks, and reruns both focused test sets plus the core suite
  and root checks before merging its PR.

**Research (2026-12-25):**

- Italy: D.M. 23 December 1976 in Gazzetta Ufficiale 29 December 1976 n. 345
  supplement (PDF) and articles 2-10 (including the article 6 omocodia table
  and article 7 check-character tables); Agenzia delle Entrate FAQ, "Che cos'è
  il codice fiscale" (updated 20 October 2026), the 2026 omocodia guide and
  the 10 February 2016 audizione on codice fiscale e omocodie (repeats article
  6's "a partire da quella di destra" wording). Evidence is complete for the
  16-character personal alphanumeric form: shape, month letters, male 01-31
  and female 41-71 day codes, real dates, omocodia substitution and the check
  letter over the first fifteen characters as written. D.M. article 6 says
  substitutions start from the rightmost digit; whether non-progressive
  subsets are invalid is not explicit and is recorded as an open question.
  The 11-digit provisional numeric form (D.M. articles 8-10) uses the article
  9 numeric check digit (same shape as article 8 codes for subjects other than
  natural persons), not the article 7 alphanumeric check character; the
  2026-12-24 design statement to the contrary was corrected.
- Bulgaria: GRAO Ordinance No. RD-02-20-9 of 21 May 2012, article 104
  (consolidated text in force 21 February 2025) and the GRAO election
  information page. EGN is 10 digits: YYMMDD with month +0 (1900-1999), +20
  (born up to 31 December 1899; projected to 1800-1899) or +40 (2000-2099),
  three-digit serial (ninth digit also sex parity), and check digit
  `(sum % 11) % 10` with weights 2,4,8,5,10,9,7,3,6.
- Remaining Europe triage queue reviewed: Romanian CNP (HG 295/2021 article 18
  and MAI 2024 structure; ANAF D112/D300 validation uses weights 279146358279
  and maps remainder 10 to 1, but the normative text does not publish the
  formula; first-digit 7-9 handling needs confirmation), Czech National ID (Act
  133/2000 section 13 and MV guidance: ten-digit divisibility by 11, pre-1954
  nine-digit form, +20/+70 alternative months), Hungarian Tax ID (Act XX of
  1996 Annex 1: constant first digit 8, digits 2-6 days since 1 January 1867,
  digits 7-9 serial, positional 1..9 mod-11 check digit), and Russian SNILS
  (PFR 2013 rules and ESKS page: weights 9..1 mod 101 with 100/101/remainder
  100 mapped to 00; check only above 001-001-998; no three identical digits in
  a row). Sources are in the handover and metadata register. At the start of
  the session the Europe triage queue held only Italy; Bulgaria was selected
  from this same-session review of existing Europe patterns because GRAO
  article 104 provided complete date and checksum rules, while Romania was
  deferred because HG 295/2021 does not publish its control-digit formula.

**Implementation (commit `2b5ba28`):**

- `ITALIAN_FISCAL_CODE` / `validateItalianFiscalCode`: 16-character personal
  form accepting ordinary and omocodia shapes contiguously (case-insensitive),
  guards against longer tokens and separator-plus-digit continuations, month
  letter `ABCDEHLMPRST`, day 01-31 male / 41-71 female, omocodia letters
  decoded for dates, real Gregorian date with 2000 + YY leap rule (29 February
  accepted when YY divisible by 4 including 00), article 7 check letter over
  the first fifteen characters as written; context (`codice fiscale`, `fiscal
  code`,   `Agenzia delle Entrate`, `Italian`, `Italy`, `Italia`, uppercase `CF`);
  syntactic place code only. Any subset of the seven omocodia positions is
  accepted when the table letters, decoded date and check letter pass; D.M.
  article 6's right-to-left progression is an open question. 127 synthetic
  tests in `packages/core/tests/italian-fiscal-code-pattern.test.ts` after the
  audit follow-up. The 11-digit provisional code is not implemented; open
  questions remain recorded.
- `BULGARIAN_PERSONAL_NUMBER` / `validateBulgarianEGN`: 10 contiguous digits,
  month ranges 21-32 projected to 1800-1899, 01-12 to 1900-1999, 41-52 to
  2000-2099, real Gregorian dates including leap years, check digit
  `(sum % 11) % 10`; serial parity and region ranges not validated; context
  requires EGN, егн, Bulgarian/Bulgaria, България, the full Bulgarian registry
  name or GRAO (generic `personal number` alone no longer accepted); guards
  added. 123 synthetic tests in
  `packages/core/tests/bulgarian-egn-pattern.test.ts`.
- Exported both validators from `packages/core/src/index.ts`; added
  `.changeset/europe-italy-bulgaria-validators.md` (patch for
  `@openredaction/core`). Added reviewed metadata for both patterns and
  regenerated the coverage register (582 unique patterns, 14 reviewed, 114
  named in tests).

**Pre-push audit follow-up (2026-12-25):** The single audit found no validator
formula defect. A follow-up commit on the same branch added 11 Italian tests
(progressive omocodia levels 1-7, valid 2024 leap-day omocodia, non-progressive
acceptance pending the open question, and omocodia-encoded 31 April/non-leap
29 February rejection), removed the duplicate `isValidGregorianMonthDay` by
reusing private `isValidPeselCalendarDate`, recorded the omocodia right-to-left
progression open question in validator designs, metadata, missing-identifier
register and handover, and corrected commit/head references. No assertion
threshold was weakened.

**Tests and checks (after audit fixes unless stated):**

- Focused run: 250 tests passed across 2 files under
  `NODE_OPTIONS=--max-old-space-size=256` and a 30 s timeout (Italian 127,
  Bulgarian 123).
- Full core suite with `--no-file-parallelism`: 47 files passed, 3,231 tests
  passed plus 35 existing expected failures (`it.fails`).
- Root checks: `bun run lint` 8/8, `bun run build` 8/8 (attw no problems),
  `bun run typecheck` 8/8, `bun run test` 8/8. An earlier pre-audit root test
  run was 7/8 because existing `tests/caching.test.ts` failed its wall-clock
  assertion ("should improve performance on cache hits": time2 1.4445 ms
  against `< 1.0` at line 98) under parallel worker contention; isolated
  `caching.test.ts` passed 13/13 and the root rerun passed. Recorded as a
  shared-VM timing flake; no assertion was weakened.
- Core `tsc --noEmit` passed; Biome check on changed TypeScript files had no
  errors; `git diff --check` passed. Merge-tree verification after audit fixes
  is recorded above (same two conflict files; 48 auto-merged validators;
  `isValidPeselCalendarDate` and `isValidCalendarDate` distinct helpers).

**Open maintainer questions carried forward (unchanged, not resolved):**

- Dutch BSN leading zeros; Polish PESEL century offsets; Spanish DNI/NIE
  context and scope; Italian omocodia and the other Italy open questions
  (omocodia scope, 11-digit provisional codes, check letter over characters as
  written, two-digit year 00 leap day, mandatory context, lowercase, place-code
  list). Implementation choices on 2026-12-25 are provisional pending review.
- Testing & Research Agent decisions 1-6: Venezuelan RIF check digit, generic
  `TURKEY_ID` context, ambiguous bare labels, opt-in README explanation,
  indexed overlap-lookup remediation timing, and Japanese Corporate Number
  placement. Full unchanged wording is in `missing-identifiers.md` and the
  handover.
- New question recorded 2026-12-25 (additional to the Italy questions above):
  should `validateItalianFiscalCode` reject non-progressive omocodia combinations
  (positions 15, 14, 13, 11, 10, 8, 7), or continue accepting any subset with
  valid letters, decoded date and check letter? The current implementation
  accepts any subset; D.M. article 6 says substitutions start from the
  rightmost digit.
- New Europe evidence questions recorded: Bulgaria +20 month projection and
  tightened context; Romania CNP control-digit authority and first-digit 7-9;
  Czech nine-digit/+20/+70/historical exception/slashless rules; Hungary
  digits 2-6 date range; Russia SNILS current SFR status and spacing.

**PR state:** No agent PR opened. PR #208 used the weekly allocation; the
consolidated PR waits for the week of 2026-12-28. Only #206 (Dependabot) is
open. Branch `freebuff/f90b48172fe920147d697392` holds `2b5ba28` plus the
documentation follow-up `6caeaad` and the post-audit follow-up commit.

**Next assignment:** Push the feature branch, and on 2026-12-28 open the single
consolidated PR after rechecking `origin/main` and the testing branch; consider
the remaining Europe queue (Romanian CNP, Czech National ID, Hungarian Tax ID,
Russian SNILS) only after maintainer decisions or as evidence allows.

## 2026-12-24 — Netherlands BSN, Poland PESEL, Spain NIF/NIE; Italy design

**Assignment:** Extend Europe coverage with Netherlands BSN, Poland PESEL and
Spain NIF/NIE from official settled rules; add synthetic failure, boundary and
context tests; if budget allows, write a design only for Italy's codice
fiscale. Keep all registers, README, designs, session log and handover current;
check shared-file overlap with the Testing & Research Agent; run focused tests,
core suite and root checks. No PR before 2026-12-28. Do not edit African,
Middle Eastern or Asia-Pacific validators, overlap logic or PatternManager.

**Repository state at start:** Branch `freebuff/f90b48172fe920147d697392` at
`a567404`; `origin/main` at `85445e5`. No agent pull request is open; only #206
(Dependabot) is open. The Testing & Research Agent finished its Asia-Pacific
session at 10:54 today on branch `freebuff/574e07ce6dcae9ff480512fc` (commits
`514ce5a` and `4f81b08`), touching Japan, New Zealand, Indonesia, shared
boundary helpers and a new Asia-Pacific test file. The weekly PR allocation is
used, so no PR is opened before 2026-12-28.

**Shared-file overlap with the testing branch (checked 2026-12-24):** Compared
`85445e5..HEAD` on this branch with `85445e5..origin/freebuff/574e07ce6dcae9ff480512fc`.
The files both branches modify are exactly:

- `packages/core/src/index.ts` — both branches add validator exports.
- `packages/core/src/patterns/international.ts` — this branch changes the
  Europe patterns; the testing branch changes Japan, New Zealand and Indonesia
  patterns. Neither branch edited the other's patterns.
- `packages/core/src/validators/index.ts` — this branch adds Europe validators;
  the testing branch adds shared boundary helpers and Asia-Pacific validators.

No other shared file was found. The testing branch's Asia-Pacific test file,
Japan/Indonesia pattern files and resource baseline are separate from our
touched files; our new test files are separate from its test file. For the
consolidated PRs in the week of 2026-12-28, sequence the two branches so the
second one merges the first (or `main` after the first) and preserves both sets
of exports, imports, validators and pattern blocks in these three files; then
rerun both branches' focused tests. Do not merge now.

**Research (2026-12-24):**

- Netherlands BSN: RvIG "Logisch Ontwerp BSN 2025.Q4"
  (<https://www.rvig.nl/media/799/download>); NederlandWereldwijd "Wat is een
  BSN?" (<https://www.nederlandwereldwijd.nl/bsn/wat-is-bsn>); Rijksoverheid
  BSN guidance
  (<https://www.rijksoverheid.nl/onderwerpen/privacy-en-persoonsgegevens/vraag-en-antwoord/hoe-kom-ik-aan-een-burgerservicenummer-bsn>);
  Belastingdienst 2026 payroll specification LH9861T61FD
  (<https://download.belastingdienst.nl/belastingdienst/docs/gegevens_aangifte_loonheffingen_2026_lh9861t61fd.pdf>)
  and Belastingdienst BSN page. Official sources allow leading zeros and
  padding to 9 digits, and Belastingdienst says the first three positions must
  not all be zero. The assignment brief said leading zero rejected; the
  conflict was resolved toward the official sources (see decisions below).
- Poland PESEL: gov.pl "Czym jest numer PESEL" (updated 18 March 2026;
  <https://www.gov.pl/web/gov/czym-jest-numer-pesel>), Ministry of
  Digitalisation PESEL register page
  (<https://www.gov.pl/web/cyfryzacja/rejestr-pesel>), consolidated Act on the
  population register (<https://dziennikustaw.gov.pl/D2025000027401.pdf>),
  regulation § 7 (<https://api.sejm.gov.pl/eli/acts/DU/2015/1984/text.html>)
  and the gov.pl teaching attachment
  (<https://www.gov.pl/attachment/f5fea545-7a8f-4fd0-bfc8-59b533709ec9>).
  The Act lists three century ranges while gov.pl lists five offsets; the
  implementation accepts the five gov.pl offsets and records the discrepancy.
- Spain NIF/NIE: Ministerio del Interior control-digit calculation
  (<https://www.interior.gob.es/opencms/es/servicios-al-ciudadano/tramites-y-gestiones/dni/calculo-del-digito-de-control-del-nif-nie>),
  Agencia Tributaria Modelo 036 personal NIF composition
  (<https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/guia-practica-cumplimentacion-modelo-censal-036/anexos/anexo-01-solicitud-nif-documentacion-aportar/informacion-sobre-numero-identificacion-fiscal/composicion-nif/personas-fisicas.html>)
  and AEAT identification page
  (<https://sede.agenciatributaria.gob.es/Sede/ayuda/consultas-informaticas/firma-digital-sistema-clave-pin-tecnica/identificarte-mediante-numero-dni-nie-contraste.html>).
  K/L/M special NIFs and legacy 10-character NIEs are documented but out of
  scope.
- Italy design only: Agenzia delle Entrate FAQ, "Che cos'è il codice fiscale"
  (updated 20 October 2026), 2026 omocodia guide, D.M. 23 December 1976 in
  Gazzetta Ufficiale and article 7 character tables; URLs are in
  [`validator-designs.md`](validator-designs.md). No Italian code was changed.

**Implementation (commit `bed3f8f`):**

- `DUTCH_BSN` / `validateDutchBSN`: 9 contiguous digits only; official
  11-proof with weights 9..2 and -1, total divisible by 11; first three digits
  must not be all zero. Official leading zeros are accepted (including
  double-leading-zero synthetic values); the 2026-12-24 brief's "leading zero
  rejected" wording was deliberately not followed because all cited Dutch
  official sources allow leading zeros. Separators and line breaks rejected;
  lookaround guards reject longer digit runs and separator-plus-digit
  continuations. Context requires BSN, burgerservicenummer, burger service
  nummer, sofinummer, Dutch, Netherlands, Nederland(s), Belastingdienst, RvIG,
  SVB or citizen service number. The validator returns only a boolean.
- `POLISH_PESEL` / `validatePolishPESEL`: 11 contiguous digits; decodes five
  month offsets (+80, 0, +20, +40, +60), checks real Gregorian dates including
  leap years, and verifies weights 1,3,7,9,1,3,7,9,1,3 with check digit
  `(10 - sum mod 10) mod 10`. Invalid month codes and impossible dates are
  rejected even when the checksum passes. Guards and context match the other
  Europe patterns; `Ewidencji Ludności` context works when the suffix is in the
  50-character validation window.
- `SPANISH_DNI` / `validateSpanishDNI`: contiguous 8 digits + letter for DNI
  (leading zeros allowed) or X/Y/Z + 7 digits + letter for NIE; mod-23 table
  `TRWAGMYFPDXBNJZSQVHLCKE`; X/Y/Z mapped to 0/1/2; case-insensitive detection
  and validation. Spaces, hyphens and dots are rejected. Context is required,
  a behaviour change from the earlier permissive pattern. K/L/M NIFs and
  legacy 10-character NIEs are not covered.
- Exported the three validators from `packages/core/src/index.ts`; registered
  the patterns in `internationalPatterns` in place of the earlier permissive
  definitions; added patch changeset
  `.changeset/europe-bsn-pesel-nif-validators.md`.
- Added synthetic tests: `packages/core/tests/dutch-bsn-pattern.test.ts` (72),
  `packages/core/tests/polish-pesel-pattern.test.ts` (89) and
  `packages/core/tests/spanish-nif-nie-pattern.test.ts` (84), 245 tests total
  after the audit removed two duplicate fixture rows (initial count 247).
  They cover valid/invalid checksums, boundaries, context and negative
  context, separators/non-breaking line separators, redaction,
  `government` category availability and bounded 2,000/8,000 relative-scaling
  checks. All fixtures are synthetic; official examples were not used.
- Italy design only: added a design section and future test plan to
  [`validator-designs.md`](validator-designs.md), and a researched/queued
  triage row to [`missing-identifiers.md`](missing-identifiers.md). Existing
  `ITALIAN_FISCAL_CODE` code and tests were not changed.

**Tests and checks:**

- Focused tests: 245 passed across the 3 new test files under
  `NODE_OPTIONS=--max-old-space-size=256` and a 30 s timeout.
- Full core suite: parallel runs showed flaky wall-clock scaling assertions in
  existing tests: our first run failed `redaction-resource-limits.test.ts`
  (ratio 10.81 against <10) and the auditor's run failed
  `india-identifiers.test.ts` ABHA scaling (ratio 25.5 against <10). Each
  passed in isolation. The full suite passed on rerun (45 test files, 2,983
  tests then 2,981 after duplicate-fixture cleanup, plus 35 existing expected
  failures) and passed with `--no-file-parallelism` (45 files, 2,981 passed,
  35 expected failures).
- Core lint, typecheck and build passed.
- Root `bun run lint` 8/8 passed; after building first, root `bun run build`
  8/8, `bun run typecheck` 8/8 and `bun run test` 8/8 passed; root lint,
  typecheck and test were rerun after the audit follow-up. (A first typecheck
  attempt before the build failed because workspace package declarations were
  not built yet; rerunning after the build passed.)
- Coverage generator wrote 582 unique patterns (12 reviewed); metadata JSON
  parsed and `git diff --check` passed. No workflow, release or credential
  files were changed. No African, Middle Eastern or Asia-Pacific validator or
  overlap logic was touched.

**Register and documentation progress:** Added reviewed metadata for
`DUTCH_BSN`, `POLISH_PESEL` and `SPANISH_DNI` (12 reviewed patterns, 12
metadata entries) and regenerated `coverage-register.md` (586 definitions,
582 unique identifiers, 483 definitions with a validator, 112 named in at
least one test file). Updated `missing-identifiers.md` (three implemented
entries, Italy triage row, corrected German/French test counts to 68/77),
`validator-designs.md` (three implemented Europe sections, Italy design-only
section, corrected counts), `README.md`, this session log and the handover.

**Decisions and open questions:**

- BSN leading zeros: followed official Dutch sources and rejected only the
  `000` first-three-digit prefix. Needs maintainer confirmation because the
  assignment brief said leading zero rejected.
- PESEL century offsets: accepted the five gov.pl offsets; the Act lists a
  narrower set. Open question for maintainers.
- Spain: context is required and separators are rejected (new behaviour);
  confirm context policy and whether K/L/M NIFs or legacy 10-character NIEs
  need separate handling.
- Italy design open questions: omocodia scope, 11-digit provisional codes,
  check letter over omocodia letters as written, two-digit year `00` leap-day
  ambiguity, mandatory context, lowercase acceptance and place-code validation.
- Prior French, German, PAN, EPIC, DL, passport, ABHA, UAN and repository
  settings questions remain open.

**Audit follow-up:** The single freebuff-auditor run found no functional
validator defect and judged the registers, metadata counts, design document and
three-file overlap record consistent. It flagged the pending audit line in the
handover, wall-clock scaling checks that can flake under parallel test workers
(its run failed the existing India ABHA scaling test), and two duplicate
synthetic fixture rows. Follow-up removed the duplicate Dutch `checkDigitZero`
row and duplicate PESEL `letters in the date` row, recorded the parallel timing
flake and sequential full-suite pass, reran checks, and marked the audit
complete in the handover. No validator logic or assertion threshold changed.
Stabilizing the shared scaling-test harness is left as a future maintenance
task because it spans older France/Germany/India/resource-limit tests and
needs coordination with the Testing & Research Agent.

**Pull request state:** No PR opened. Only #206 (Dependabot) is open. The
weekly allocation stays used; this branch holds PAN, the 2026-12-23 Europe and
India batch, the 2026-12-24 Europe batch, tests, changesets and docs for one
consolidated PR on or after 2026-12-28.

**Next assignment:** Keep the branch ready for the consolidated PR on or after
2026-12-28 and sequence it with the testing branch's three shared files. Next
Europe candidate is the Italy codice fiscale design (no code yet); confirm the
BSN leading-zero, PESEL century-offset and Spanish context/scope questions with
maintainers before changing those rules, and consider stabilizing the shared
resource-scaling tests. Do not edit other regions' validators or overlap logic.

## 2026-12-23 — Europe validators and remaining India identifiers

**Assignment:** Sync the working branch from current `main`; implement
`GERMAN_TAX_ID` and `FRENCH_SOCIAL_SECURITY` from the design document with
official sources; continue with the remaining India identifiers from the
missing-identifier register in register order (EPIC, driving licence, passport,
ABHA, UAN) as evidence allows; add synthetic tests; update all registers, docs
and handover. Do not open a PR before 2026-12-28 because the weekly allocation
is used. Do not edit African or Middle Eastern validators or overlap logic.

**Repository state at start:** `origin/main` moved to `85445e5` (includes the
merged community PR #210 and the 2.0.10 release; `openredaction@2.0.10` was
published on 2026-12-22 at 12:09 UTC). The Testing & Research Agent pushed its
Africa and Middle East work on its own branch. Open PRs after the sync: only
#206 (Dependabot); no agent-generated PR is open. The branch was synced by
merging `origin/main` into it (merge commit `ad01c47`) before any changes. The
branch already carried PAN and docs commits `d1e39fc`, `ff6ff06` and `9b65150`.

**Research (2026-12-23):** Confirmed and recorded primary sources for all seven
identifiers in [`validator-designs.md`](validator-designs.md). Germany: ELSTER
specification (Stand 16 November 2026) section 2.2, StIdV § 1, AO § 139b and
the BZSt sample letter. France: INSEE NIR XML schema and key formula, INSEE
definitions and RNIPP article, Service-Public.fr, Ameli and the social
ministry NIR reference. India: ECI Manual on Electoral Rolls section 14.4.1
(EPIC); MoRTH driver's licence card data elements and Parivahan entry format
(driving licence); Embassy of India Yerevan and BRIC BioE3 forms plus Passport
Seva ePassport FAQ (passport); ABDM ABHA FAQ, ABHA presentation, ABHA V3 API
integrator guide and NHA citizens page (ABHA); EPFO FAQ and UAN 2.0 user manual
(UAN). The reported two-letter plus six-digit e-passport format has no official
MEA specification found and was not implemented. Older 2014 EPFO KYC manual
copies mention Verhoeff for UAN, but current official EPFO pages state only 12
digits and official PDFs returned HTTP 403; Verhoeff was not enforced.

**Implementation (commit `2cbf423`):**

- `GERMAN_TAX_ID`: replaced the permissive validator with ELSTER rules in
  `validateGermanTaxId` — 11 digits, no leading zero (test IDs rejected),
  exactly one digit repeated two or three times in the first 10 digits, no
  three equal consecutive digits, and the ELSTER MOD 10/11 check digit computed
  by the internal, unexported `germanIdNrCheckDigit`. The regex accepts
  contiguous digits or the official 2-3-3-3 grouping with inline whitespace
  (including NBSP and tabs), rejects hyphens/dots and line-crossing groups,
  and guards partial captures. Context is German/tax words; `Steuernummer`
  alone does not unlock. ELSTER/ITZ example IDs were used only to verify the
  formula and are not fixtures (the TestID is rejected by the leading-zero
  rule).
- `FRENCH_SOCIAL_SECURITY`: replaced the permissive validator with
  `validateFrenchSocialSecurity` — full 15-character NIR with INSEE shape
  `[0-9]{6}[0-9AB][0-9]{8}` and mod-97 key `97 - (N mod 97)` including the
  Corsica `2A`/`2B` adjustment. The regex accepts contiguous or grouped forms
  with inline spaces/NBSP or hyphens between groups (including
  `1 21 12 77 131 232 - 50`-style); the validator accepts the same separator
  placements, and line breaks (including U+2028/U+2029) end a number. Context
  is required (French/social-security words). Leading digits other than 1/2
  and special month codes remain documented open questions and are not
  restricted; the INSEE schema's position-7 `[0-9AB]` allowance is enforced
  literally, with whether to narrow it to `2A`/`2B` left open. INSEE documentation examples were used
  only for formula verification and are not fixtures.
- India: added `INDIAN_EPIC`, `INDIAN_DRIVING_LICENSE`, `INDIAN_PASSPORT`,
  `INDIAN_ABHA` and `INDIAN_UAN` after `INDIAN_PAN` in `internationalPatterns`,
  with exported validators `validateIndianEPIC`, `validateIndianDrivingLicense`,
  `validateIndianPassport`, `validateIndianABHA` and `validateIndianUAN`.
  EPIC is 3 letters + 7 digits (structural; checksum/FUSN ranges not
  published). Driving licence supports the current 16-character national
  format (contiguous or VIZ `SCACN-yyyy-123456C`) and the legacy 15-character
  Sarathi format with the official hyphen or space placements; the checksum
  digit is structural only. Passport is 1 letter + 7 digits with passport
  context; the reported 2-letter + 6-digit e-passport format is not accepted.
  ABHA is 14 digits in contiguous, 2-4-4-4 or 4-4-4-2 grouped forms with a
  single inline space/NBSP or hyphen between groups (repeated separators and
  spaces around hyphens are rejected); the 91 prefix is not enforced and there
  is no checksum. UAN is contiguous 12 digits with UAN/EPFO/EPF/provident-fund/PF
  context; no checksum is enforced. All use synthetic fixtures; no real
  identifiers are used.
- Exports added in `packages/core/src/index.ts`; patch changeset added in
  `.changeset/europe-and-india-id-validators.md`.
- Tests added: `packages/core/tests/german-tax-id-pattern.test.ts` (68 tests),
  `packages/core/tests/french-social-security-pattern.test.ts` (77 tests) and
  `packages/core/tests/india-identifiers.test.ts` (248 tests covering five
  patterns). They include valid/invalid/checksum cases, context and negative
  context, formatting, boundaries, line breaks, redaction, government-category
  availability and bounded relative-scaling checks (German 4,000/16,000;
  French and each India pattern 2,000/8,000). A pre-push audit follow-up
  tightened line-separator handling (U+2028/U+2029), required a label for EPIC
  context (unlabeled `epic`/`EPIC` no longer unlocks), aligned the German,
  French and ABHA validators with the pattern separator forms, and blocked
  hyphen/space digit continuations at boundaries.

**Tests and checks:**

- Focused tests: 393 passed across the 3 new test files under
  `NODE_OPTIONS=--max-old-space-size=256` and a 30 s timeout (German 68,
  French 77, India 248), re-run after the pre-push audit follow-up.
- Full core suite: 42 test files passed; 2,736 tests passed plus 35 existing
  expected failures (`it.fails`).
- Core lint, typecheck and build passed; build reported no attw problems. The
  root checks were re-run after the audit follow-up.
- Root `bun run lint` 8/8, `bun run build` 8/8, `bun run typecheck` 8/8 and
  `bun run test` 8/8 passed.
- Coverage generator wrote 582 unique patterns (9 reviewed); metadata
  validation passed. `git diff --check` clean. No workflow or release files were
  changed.

**Register and documentation progress:** Added reviewed metadata for all seven
patterns in `coverage-metadata.json` and regenerated `coverage-register.md`
(586 definitions, 582 unique identifiers, 483 definitions with a validator,
109 identifiers named in at least one test file, 9 reviewed patterns, 9
metadata overlay entries, 4 duplicate identifiers). Removed the five India rows
from the missing-identifiers table and the two Europe triage rows; added all
seven patterns to "Implemented on the working branch, awaiting release" with
limitations. Updated `validator-designs.md`, `README.md`, this session log and
the handover. Aadhaar and PAN metadata proposals no longer ask to keep EPIC,
DL, passport, ABHA and UAN in the missing-identifiers register.

**Pull request state:** No PR was opened. Only #206 (Dependabot) is open. This
week's allocation was used by merged PR #208; the branch holds the consolidated
contribution (PAN, Europe validators, India identifiers, tests, changeset and
docs) for the week starting 2026-12-28.

**Blockers and uncertainties:** French open questions remain on provisional
leading digits, special month codes and department letters, and on the context
requirement (implemented as required, pending maintainer confirmation); German
context excludes `Steuernummer` alone and hyphen/dot separators are not
accepted pending evidence. Checksum algorithms are unpublished for PAN tenth
character, EPIC, driving licence, ABHA and (unconfirmed) UAN Verhoeff. The
reported 2-letter + 6-digit e-passport format lacks an official MEA
specification. Repository `npm-publish` and branch-protection settings remain
unreadable here and were not changed.

**Next assignment:** Address any audit follow-up, keep the branch ready for the
consolidated PR on or after 2026-12-28 (do not open before then), and select
the next India/Europe candidate from the triage register once maintainer
feedback is available. Do not edit African or Middle Eastern validators or
change overlap logic.

## 2026-12-22 — India: PAN implementation; Europe design; sync after PR #208 merge

**Assignment:** Sync the working branch from updated `main` after PR #208 merged
and released; research and implement India PAN; start the design for Europe
(`GERMAN_TAX_ID`, `FRENCH_SOCIAL_SECURITY`). The weekly PR allocation is used by
merged PR #208, so do not open another routine pull request before 2026-12-28.

**Repository state at start:** PR #208 was merged by the maintainer on
2026-12-21 at 13:52 UTC (merge commit `370bb8a`); the Testing & Research Agent
PR #207 was merged at 14:15 UTC. Releases `openredaction@2.0.8` and
`openredaction@2.0.9` were published; `@openredaction/core@2.0.9` includes
#208 and #207. The branch was fast-forwarded from `e116a2a` to `main` at
`5ae9241` (which includes PR #207, PR #211 and release commits) before any
changes. Open PRs after the sync are #206 (Dependabot) and #210 (community
contributor); no agent-generated implementation PR is open.

**Region split confirmed (2026-12-22):** This workspace owns India and Europe.
The Testing & Research Agent covered Latin America, then Africa (South Africa
and Egypt on 2026-12-22); at that time its next implementation area was Middle
East checksums and context once the maintainer approves, and it has since
pushed its Africa and Middle East work on its own branch. Do not edit African
or Middle Eastern validators or patterns. Its resource baseline found
superlinear scaling when many detectors
run together, pointing at `PatternManager.overlapsWithExisting`; the proposed
fix waits on maintainer approval. Do not duplicate that work or change overlap
logic. Use the same bounded method (256 MiB heap, 30 s timeout) if adding any
performance check.

**Research — India PAN (2026-12-22):** Official structure from the Income Tax
Department FAQ and TRACES FAQ: ten characters `AAAAA9999A`; characters 1-3 are
the alphabetic series AAA-ZZZ; character 4 is holder status (A, B, C, F, G, H,
J, L, P, T); character 5 is the first letter of the surname (individuals) or
name (non-individuals); characters 6-9 are a serial from 0001 to 9999; character
10 is an alphabetic check character. Neither primary source publishes the
algorithm for the tenth character. No official algorithm was found, so the
validator checks the character as a letter only and does not claim checksum
validation. Design notes, sources, test plan and open questions are recorded in
[`validator-designs.md`](validator-designs.md).

**Implementation — India PAN (commit `d1e39fc`):** Added `INDIAN_PAN` in
`packages/core/src/patterns/international.ts` and `validatePAN` in
`packages/core/src/validators/index.ts`, exported from `@openredaction/core`.
The regex requires the official status letter, serial 0001-9999 and alphabetic
check character, accepts contiguous ten-character values (case-insensitive),
uses word boundaries to reject matches inside longer alphanumeric tokens such
as GSTIN-like values, and requires PAN, tax or India context. Added
`packages/core/tests/pan-pattern.test.ts` (61 synthetic tests), a patch
changeset (`.changeset/india-pan-validation.md`), and a generator tax-id rule
for `PAN`. No real PAN data is used.

**Design — Europe (no code yet):** Added [`validator-designs.md`](validator-designs.md)
with primary-source designs and synthetic test plans for `GERMAN_TAX_ID` and
`FRENCH_SOCIAL_SECURITY`. German IdNr: 11 digits, ELSTER check-digit algorithm
(MOD 10/11 steps), no leading zero except test IDs, one repeated or tripled
digit in the first 10 digits, no three equal consecutive digits, context
gating, and
support for grouped 2-3-3-3 display shown in the BZSt sample letter. French NIR:
13 characters plus 2-digit key, INSEE XML shape `[0-9]{6}[0-9AB][0-9]{8}`,
key `97 - (N mod 97)` with the INSEE Corsica adjustment for 2A/2B, grouped and
contiguous formats, and no semantic rejection of special month codes. Open
questions on provisional leading digits, month codes, department letters and
context are recorded in the design document. ELSTER's ITZ example IDs must not
be used as test fixtures.

**Authoritative sources consulted (2026-12-22):**

- Income Tax Department — How PAN is formed and how it gets its unique identity?:
  <https://www.incometaxindia.gov.in/w/how-pan-is-formed-and-how-it-gets-its-unique-identity->
- TRACES (Income Tax Department) — PAN FAQ (last reviewed 31 March 2026):
  <https://traces61contents.tdscpc.gov.in/en/faq-general-pan.html>
- Income Tax Department — FAQs on Permanent Account Number:
  <https://www.incometaxindia.gov.in/documents/d/guest/faqs-on-permanent-account-number>
- ELSTER — Prüfung der Steuer- und Steueridentifikationsnummer, Stand 16
  November 2026, section 2.2 (algorithm box page 8):
  <https://download.elster.de/download/schnittstellen/Pruefung_der_Steuer_und_Steueridentifikatsnummer.pdf>
- StIdV § 1: <https://www.gesetze-im-internet.de/stidv/BJNR272610006.html>
- Abgabenordnung § 139b:
  <https://www.gesetze-im-internet.de/ao_1977/__139b.html>
- BZSt — Die Identifikationsnummer:
  <https://bzst.de/DE/Privatpersonen/SteuerlicheIdentifikationsnummer/steuerlicheidentifikationsnummer_node.html>
- BZSt sample notification letter (grouped 2-3-3-3 display):
  <https://www.bzst.de/SharedDocs/Downloads/DE/Muster_Mitteilungsschreiben_wasserzeichen.pdf?__blob=publicationFile&v=2>
- INSEE — Identifiant d'individus : NIR (XML schema and key formula):
  <https://xml.insee.fr/schema/nir.html>
- INSEE — NIR definition, composition and RNIPP article:
  <https://www.insee.fr/fr/metadonnees/definition/c1409>,
  <https://www.insee.fr/fr/information/1302169>,
  <https://www.insee.fr/fr/information/6665188>
- Service-Public.fr — Que signifie le numéro de Sécurité sociale ?:
  <https://www.service-public.gouv.fr/particuliers/vosdroits/F33078>
- Ameli — Le numéro de sécurité sociale:
  <https://www.ameli.fr/assure/droits-demarches/principes/numero-securite-sociale>
- Dématérialisation des Démarches Sociales — NIR:
  <https://demat.social.gouv.fr/doc/referentiels/nir.html>

**Tests and checks:**

- Focused PAN tests: 61 passed. Full core suite: 38 test files passed;
  2,271 tests passed plus 35 existing expected failures (`it.fails`).
- Bounded PAN check passed under `NODE_OPTIONS=--max-old-space-size=256` with a
  30 s timeout. The test compares 4,000 and 16,000 near-matching candidates and
  requires less than 10x growth for 4x input; an ad hoc ratio check showed about
  1.7x. No absolute timings are reported as a result.
- Core lint, typecheck and build passed (build reported no attw problems).
- Root `bun run lint` 8/8, `bun run build` 8/8, `bun run typecheck` 8/8 and
  `bun run test` 8/8 passed. The first root typecheck ran before the fresh
  workspace had built package declarations and failed only in the compat
  package; it passed 8/8 after the build.
- Coverage generator wrote 577 unique patterns (2 reviewed); metadata validation
  passed. `git diff --check` clean. No workflow or release files were changed.
- Detection check: `INDIAN_PAN` is opt-in with `patterns` or `government`-family
  categories; the default pattern set does not detect it; a PAN-shaped
  substring inside a GSTIN-like value is not detected.

**Register progress:** Coverage register now has 581 pattern definitions, 577
unique identifiers, 478 definitions with a validator, 102 identifiers named in
at least one test file, 2 reviewed patterns (`INDIAN_AADHAAR`, `INDIAN_PAN`),
and 4 duplicate identifiers. PAN moved from the missing-identifiers table to
"Implemented on the working branch, awaiting release". Europe triage rows for
`GERMAN_TAX_ID` and `FRENCH_SOCIAL_SECURITY` now record the confirmed rules and
are marked `in-progress` (design drafted, implementation pending).

**Pull request state:** No routine PR was opened. PR #208 is merged and released;
this week's allocation is used. The branch contains the next consolidated
contribution (PAN plus research records) ready for the week starting
2026-12-28.

**Blockers and uncertainties:** PAN's tenth-character algorithm is not published;
Europe has open factual questions on provisional French NIR leading digits,
special month codes, department letters and context; no cross-preset or
all-detector resource profile was run (the overlap issue belongs to the Testing
& Research Agent and waits on maintainer approval); repository `npm-publish`
and branch-protection settings remain unreadable here and were not changed.

**Next assignment:** Implement `GERMAN_TAX_ID` and `FRENCH_SOCIAL_SECURITY` per
the design and synthetic test plans, keeping them on this branch for the
consolidated PR on or after 2026-12-28. Then continue with the remaining India
missing identifiers (EPIC, driving licence, passport, ABHA, UAN). Do not edit
African or Middle Eastern validators or change overlap logic.

## 2026-12-21 — Initial inventory and India: Aadhaar hardening

**Assignment:** Establish the persistent pattern coverage registers, verify PR
release safety, and harden one identifier in depth: Indian Aadhaar
(`INDIAN_AADHAAR`).

**Country / identifier family researched:** India · national identification
number (Aadhaar).

**Patterns reviewed:** `INDIAN_AADHAAR` in full. Triage review of existing
validators recorded in `missing-identifiers.md` (Germany tax ID, French NIR,
Israel ID, Turkey ID, South Africa ID, Egypt ID, Kuwait Civil ID, New Zealand
IRD, Argentina CUIT, Indonesia NIK, duplicate identifiers). `AUSTRALIAN_MEDICARE`
was checked and removed from the queue: its checksum matches the Australian
Digital Health Agency conformance profile.

**Contributor input reviewed (issue #75):**

- `@atomicpages` (2026-07-22): recommended integration tests through
  `OpenRedaction` instead of internal helpers, fixture tables (`it.each`), and
  structured metadata (`country`, `region`, `family`, `reference`, `examples`)
  on pattern definitions as a single source of truth.
- Maintainer `@sam247` (2026-07-26): agreed metadata could become the single
  source of truth and is the right foundation before splitting #75 into smaller
  help-wanted issues, with the shape to be iterated as work proceeds.
- `@BilliamBaSH` (2026-11-14 to 2026-12-12): contributed reusable technical and
  everyday-message false-positive fixtures (#171). The technical baseline moved
  from 87 flagged lines to 0; calendar dates and `NAME` remain open. These
  fixtures are reused as regression checks and were not modified.

**Confirmed accuracy improvements (INDIAN_AADHAAR):**

- Validator now enforces the 12-digit structure, a leading digit from 2 to 9,
  and the Verhoeff check digit. The previous validator only checked length,
  digits and context, despite describing a Verhoeff checksum.
- Regex now accepts space, hyphen, non-breaking-space or no separator between
  the three 4-digit groups.
- Boundary guards reject a match that starts or ends inside a longer digit
  group (for example, the trailing 12 digits of a 4-4-4-4 grouped number),
  including when groups are separated by repeated or mixed spaces or hyphens.
- Separators and continuation guards use inline whitespace only, so line
  breaks end a group. A number followed by a newline and a numbered list item,
  and numbers on consecutive lines, are still detected.
- Context matching no longer accepts the substring `uid` inside ordinary words
  such as "guidance"; it uses a word boundary and also accepts `uidai` and
  Hindi `आधार`.

**Missing identifiers identified:** PAN, EPIC/Voter ID, Driving Licence, Indian
Passport, ABHA number; UAN queued. See `missing-identifiers.md` for
authoritative sources, formats and proposed next steps.

**Authoritative sources consulted (2026-12-21):**

- Aadhaar Act 2016, s.3(4) (inserted by Act 14 of 2019, s.4) — twelve-digit
  identification number:
  <https://indiacode.gov.in/server/api/core/bitstreams/afb4d7e0-3925-4b37-b1d0-e1398b13e939/content>
- UIDAI circular on Virtual ID, UID Token and Limited KYC — VID last digit uses
  the Verhoeff checksum "as in Aadhaar number":
  <https://www.uidai.gov.in/images/46Circular_for_Implementation_of_Virtual_ID_UID_Token_and_Limited_KYC_0001_compressed.pdf>
- UIDAI "Approach for Aadhaar Seeding" (June 2015, archived copy) — 12 digits,
  cannot start with 0 or 1, Verhoeff check:
  <https://ia801601.us.archive.org/13/items/aadhaar_seeding_june_2015_v1.1/aadhaar_seeding_june_2015_v1.1.pdf>
- UIDAI Aadhaar Handbook 2026:
  <https://uidai.gov.in/images/LR_Aadhaar_Handbook_2026.pdf>
- Aadhaar (Authentication and Offline Verification) Regulations, 2021 (updated
  2025) — masking obligations for physical copies:
  <https://uidai.gov.in/images/The_Aadhaar_Authentication_and_Offline_Verifications_Regulations_2021-_Clean_copy-30122025.pdf>
- India missing-identifier sources are listed in `missing-identifiers.md`
  (Income Tax Department, Election Commission of India, MoRTH, Embassy of India
  Yerevan / BRIC, ABDM, MoSPI).

**Tests added / improved:**

- New `packages/core/tests/aadhaar-pattern.test.ts`: 47 tests covering
  Verhoeff single-digit and adjacent-transposition errors, valid synthetic
  numbers, leading 0/1 rejection, wrong check digits, boundary cases
  (compact and grouped longer numbers with repeated/mixed separators,
  adjacent letters, trailing punctuation, line breaks), formatting variations
  (space, hyphen, NBSP), context (English, Hindi, UIDAI, standalone UID,
  "guidance" false unlock), false positives, redaction, and a bounded-resource
  scan that runs both the regex and validator on 1,000 near-matching numbers.
- `packages/core/tests/validators.test.ts`: added `validateVerhoeff` and
  `validateAadhaar` checks.

**Test results:** `@openredaction/core`: `bun run lint`, `bun run typecheck`
and `bun run build` passed. Full core test suite: 35 test files passed; 2,099
tests passed plus 35 existing expected failures (`it.fails`). Root
`bun run lint` (8/8 tasks), `bun run build` (8/8 tasks), `bun run typecheck`
(8/8 tasks) and `bun run test` (8/8 tasks) passed after the build.

**Pull request:** [#208](https://github.com/sam247/openredaction/pull/208),
opened from this chat's feature branch (`freebuff/f90b48172fe920147d697392`)
against `main`; linked to issue #75. Changeset included for `@openredaction/core`
(patch).

**Register progress:**

- Coverage register generated from `allPatterns`: 580 definitions, 576 unique
  identifiers; 477 definitions have a validator; 4 duplicate identifiers
  (`EMPLOYEE_ID`, `CONTRACT_REFERENCE`, `SUPPLIER_ID`, `RFQ_NUMBER`).
- 88 unique identifiers are named in at least one test file (name-scan
  heuristic baseline).
- `INDIAN_AADHAAR` marked reviewed (2026-12-21).
- Generator fixes after audit: table-cell backslash escaping (clears CodeQL
  alert), metadata region controls section grouping, reviewed entries must
  include reference, validation and lastReviewed, `VAT`/`TAX` matching is
  token-anchored (no more `RESERVATION` as tax-id), and bare `SSN` is
  classified as national-id.
- Release-safety verification recorded in `README.md` and
  `docs/PUBLISHING.md`: pull requests and feature-branch pushes cannot trigger
  npm publishing or release workflows.
- Session-start GitHub check: open issues #75 and #140; open pull request #206
  (Dependabot CodeQL action bump). At PR creation the other OpenRedaction
  agent's PR #207 was also open; with #208 this makes two agent-generated
  implementation PRs, within the shared limit of three.

**Blockers and uncertainties:**

- Verhoeff validation is syntactic; it cannot prove UIDAI issued a number.
- The leading-digit 2–9 rule comes from an archived UIDAI seeding document; a
  current UIDAI-hosted statement was not located.
- Masked Aadhaar and 16-digit Aadhaar VID are not covered.
- The boundary guards are conservative: a valid number followed by inline
  whitespace or a hyphen and further digits (for example a year, or a second
  number separated only by spaces or hyphens) is not detected, to avoid
  captures inside 4-4-4-4 grouped numbers. Line breaks do not block detection.
- Repository settings for the `npm-publish` environment (required reviewer,
  `main`-only deployment) and branch protection cannot be read from this
  environment; they must stay enabled.

**Weekly handover and operating instruction update (2026-12-21):**

- Created `docs/agent-handover/openredaction-pattern-coverage.md` with agent
  identity, active branch, latest implementation commit `fb32076`, records
  changed, supporting research, validation done and not done, outstanding
  approvals, unresolved factual questions, database changes, review-ready
  work and work on hold.
- Updated `README.md` and this log for weekly handover and contribution
  management: accumulate related changes through the week, submit at most one
  consolidated PR per agent per week, keep PR #208 as the open contribution
  for this week, and continue research and register work without a new PR.
- Coordination: the 10:00 Testing & Research Agent covers Latin America, then
  Africa. Europe work (`GERMAN_TAX_ID`, `FRENCH_SOCIAL_SECURITY`) is on hold
  until the region split is confirmed with that agent.
- Added the resource-consumption policy: assess algorithmic scaling, regex
  execution performance, memory allocation, unbounded detection spans,
  performance across presets and large synthetic documents with bounded
  processes and strict limits. Report relative scaling, not absolute times.
  A full Aadhaar relative-scaling and memory profile is pending; the existing
  test is a bounded 1,000-candidate scan with a wall-clock limit.
- Release restrictions are unchanged. Confirmed security vulnerabilities use
  the private process in `SECURITY.md` and do not wait for the weekly cycle.

**Next planned assignment:** Research India PAN (researched in the missing
identifier register; no implementation yet) and prepare it for a future weekly
batch. Confirm the region split with the Testing & Research Agent before any
Europe work. Do not open another routine pull request while PR #208 is under
review.
