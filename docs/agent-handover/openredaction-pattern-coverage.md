# Agent handover: OpenRedaction pattern coverage

Last updated: 2026-12-21
Cadence: daily at 11:00 UK time, after the Testing & Research Agent runs at
10:00 UK time
Tracking issue: [#75](https://github.com/sam247/openredaction/issues/75)

## Identity and current state

- **Agent name:** OpenRedaction Pattern Research & Coverage Manager
- **Repository:** sam247/openredaction
- **Active branch:** `freebuff/f90b48172fe920147d697392`
- **Latest completed implementation batch commit:** `fb32076`
  (`fix(core): keep Aadhaar boundary guards within a line`)
- **Handover update commits:** documentation-only commits on the active branch
  after `fb32076`; run
  `git log --oneline -- docs/agent-handover/openredaction-pattern-coverage.md`
  to list them.
- **Date of completed batch:** 2026-12-21
- **Open pull request:** [#208](https://github.com/sam247/openredaction/pull/208)
  (`fix(core): harden Aadhaar validation and add pattern research registers`)
- **Maintainer and release owner:** Claude (`@sam247`). This agent does not
  approve, merge or release changes.
- **Handover location:** `docs/agent-handover/openredaction-pattern-coverage.md`
- **Registers:** `docs/pattern-research/coverage-register.md` (generated from
  `allPatterns` and `coverage-metadata.json`) and
  `docs/pattern-research/missing-identifiers.md`.
- **Operating guide:** `docs/pattern-research/README.md`
- **Session record:** `docs/pattern-research/session-log.md`

## Completed contributions

First session and batch (2026-12-21), opened as PR #208:

- Replaced the placeholder `INDIAN_AADHAAR` validator with Verhoeff validation
  (`validateVerhoeff`, `validateAadhaar`), enforced a leading digit from 2 to
  9, and exported both validators from `@openredaction/core`.
- Tightened Aadhaar boundaries and formatting: inline separators (space,
  hyphen, NBSP or none), no captures inside longer grouped numbers (including
  repeated or mixed inline separators), and line breaks treated as group
  boundaries. Context matching now uses a word boundary for `uid` and accepts
  `uidai` and Hindi `आधार`.
- Added 47 synthetic Aadhaar tests and 2 validator tests. No existing tests
  were weakened.
- Added `.changeset/india-aadhaar-verhoeff.md` (patch for
  `@openredaction/core`).
- Added the coverage register generator
  (`scripts/build-pattern-coverage-register.ts`), research metadata overlay,
  coverage register, missing-identifier register, session log and research
  workflow README.
- Verified and recorded that pull requests and feature-branch pushes cannot
  trigger npm publishing or release workflows (`docs/PUBLISHING.md` and
  `docs/pattern-research/README.md`).
- Addressed independent audit and bot review findings: CodeQL table escaping,
  Aadhaar Act citation (`s.3(4)`, inserted by Act 14 of 2019 `s.4`), triage
  source paths and evidence, generator family/grouping/metadata validation,
  relative boundary guards within a line, and a 1,000-candidate resource test.
- Recorded issue #75 contributor input from `@atomicpages`, `@sam247` and
  `@BilliamBaSH`, including the reusable technical and everyday-message
  false-positive fixtures (#171).

## Pending contributions and current work

- **PR #208 is open under review.** Do not open another routine pull request
  while it is under review. This week's contribution is PR #208; continue
  research and register updates only.
- **Open agent implementation PRs:** #207 (Testing & Research Agent, Latin
  American ID check digits and classification) and #208 (this agent). Two of
  the shared limit of three.
- **Next research candidate:** India PAN (researched in the missing-identifier
  register; no implementation yet). Prepare findings and tests for a future
  weekly batch.
- **Region coordination:** the 10:00 Testing & Research Agent covers Latin
  America, then Africa. Do not start Europe work (`GERMAN_TAX_ID`,
  `FRENCH_SOCIAL_SECURITY`) until the region split is confirmed with that
  agent.
- **Weekly contribution rule:** accumulate related research and implementation
  through the week and submit at most one consolidated PR per agent per week.
  Keep unrelated or unvalidated changes out. External community PRs are
  unaffected.
- **Security:** confirmed security vulnerabilities follow the private process in
  `SECURITY.md` and do not wait for the weekly cycle.

## Pages and records changed

Implementation and tests:

- `packages/core/src/validators/index.ts`
- `packages/core/src/index.ts`
- `packages/core/src/patterns/international.ts`
- `packages/core/tests/aadhaar-pattern.test.ts` (new)
- `packages/core/tests/validators.test.ts`
- `.changeset/india-aadhaar-verhoeff.md` (new)

Tooling and research records:

- `scripts/build-pattern-coverage-register.ts` (new)
- `docs/pattern-research/README.md`
- `docs/pattern-research/coverage-metadata.json`
- `docs/pattern-research/coverage-register.md`
- `docs/pattern-research/missing-identifiers.md`
- `docs/pattern-research/session-log.md`
- `docs/PUBLISHING.md`

Handover and operating-instruction records:

- `docs/agent-handover/openredaction-pattern-coverage.md` (new, this file)

Register snapshot at handover: 580 pattern definitions, 576 unique identifiers,
477 definitions with a validator, 88 identifiers named in tests, 1 reviewed
pattern (`INDIAN_AADHAAR`), and 4 duplicate identifiers (`EMPLOYEE_ID`,
`CONTRACT_REFERENCE`, `SUPPLIER_ID`, `RFQ_NUMBER`).

## Supporting research and evidence

Aadhaar sources (consulted 2026-12-21):

- Aadhaar Act 2016, s.3(4), inserted by Act 14 of 2019, s.4 (India Code, as
  on 1 July 2026):
  <https://indiacode.gov.in/server/api/core/bitstreams/afb4d7e0-3925-4b37-b1d0-e1398b13e939/content>
- Aadhaar and Other Laws (Amendment) Act, 2019 (Act 14 of 2019), s.4 (Gazette
  of India): <https://egazette.gov.in/WriteReadData/2019/207897.pdf>
- UIDAI circular on Virtual ID, UID Token and Limited KYC (Verhoeff check
  digit "as in Aadhaar number"):
  <https://www.uidai.gov.in/images/46Circular_for_Implementation_of_Virtual_ID_UID_Token_and_Limited_KYC_0001_compressed.pdf>
- Archived UIDAI "Approach for Aadhaar Seeding", June 2015 v1.1 (12 digits,
  cannot start with 0 or 1, Verhoeff check, archived copy):
  <https://ia801601.us.archive.org/13/items/aadhaar_seeding_june_2015_v1.1/aadhaar_seeding_june_2015_v1.1.pdf>
- UIDAI Aadhaar Handbook 2026:
  <https://uidai.gov.in/images/LR_Aadhaar_Handbook_2026.pdf>
- Aadhaar (Authentication and Offline Verification) Regulations, 2021 (clean
  copy dated 2025):
  <https://uidai.gov.in/images/The_Aadhaar_Authentication_and_Offline_Verifications_Regulations_2021-_Clean_copy-30122025.pdf>

Missing-identifier and triage sources are listed in
`docs/pattern-research/missing-identifiers.md`: Income Tax Department (PAN),
Election Commission of India (EPIC), MoRTH (driving licence), Embassy of India
Yerevan and BRIC (passport format), ABDM/ABHA (health identifier), and MoSPI
(UAN). `AUSTRALIAN_MEDICARE` was verified against the Australian Digital Health
Agency conformance profile and removed from the triage queue.

All test fixtures are synthetic. No real personal identifiers are stored.

## Validation completed

- `@openredaction/core`: `bun run lint`, `bun run typecheck` and
  `bun run build` passed.
- Full core test suite: 35 test files passed; 2,099 tests passed and 35
  existing expected failures (`it.fails`).
- Aadhaar tests: 47 in `packages/core/tests/aadhaar-pattern.test.ts`; 2
  validator tests in `packages/core/tests/validators.test.ts`.
- Monorepo: lint 8/8 tasks, build 8/8 tasks, typecheck 8/8 tasks and tests 8/8
  tasks passed. Local runs used a workspace-local Turborepo cache for the
  pre-push hook in this sandbox; the hook was restored unchanged.
- PR #208 GitHub checks at commit `fb32076`: all 10 completed successfully,
  including CodeQL, Lint, Build, Test (Node 20, 22, 24, 26), Consumer smoke,
  Analyze and Vercel Preview Comments.
- Coverage generator is idempotent; it exits non-zero for unknown pattern types
  or reviewed entries missing `reference`, `validation` or `lastReviewed`
  (verified with a temporary missing-reference test).
- Independent audit was completed; its worthwhile findings and the bot review
  findings were fixed before the final commit.
- Release-safety verification is based on reading every workflow in
  `.github/workflows` on 2026-12-21.

## Validation not completed

- No relative-scaling benchmark, memory-allocation measurement or strict
  memory-limited test process exists yet for Aadhaar or across presets. The
  current Aadhaar resource test is a bounded 1,000-candidate scan with a
  1-second wall-clock limit. New resource work must use bounded processes with
  strict timeouts and memory limits and report relative scaling.
- No browser or UI visual review is applicable; no UI changed.
- Repository environment settings (the `npm-publish` required reviewer,
  `main`-only deployment restriction and branch protection) cannot be read
  from this workspace. They were not checked beyond workflow files and must
  stay enabled.
- Only `INDIAN_AADHAAR` has full authoritative review. Other triage-queue
  entries have code-reading evidence only and are not verified against their
  specifications.
- Missing identifiers (PAN, EPIC, driving licence, passport, ABHA, UAN) have
  research notes only; no implementation or synthetic fixture set exists yet.
- Local test runs used the branch tree only. At handover the branch was 3
  commits behind `main` (`652371c` release and bounded-scan commits `a0e6ee1`,
  `39cc77f`); no local merged-state test run was recorded. Use the GitHub
  pull-request checks as the authoritative merged-state signal before merge.
- No tests were run on real-world documents or production data, by design.

## Outstanding approvals and maintainer decisions

- PR #208 requires maintainer review and merge by `@sam247` / Claude. Do not
  approve, merge, publish or release it from the agent.
- Maintainer confirmation is needed that the `npm-publish` environment still
  has its required reviewer and `main`-only deployment restriction, and that
  branch protection remains enabled. The agent must not attempt to change
  these settings.
- Maintainer decision needed on moving the research metadata overlay onto
  `PIIPattern` as the single source of truth (issue #75 discussion with
  `@atomicpages` and `@sam247`).
- Region split with the Testing & Research Agent must be confirmed before any
  Europe implementation work.
- PR #208 must be resolved before another routine implementation PR is opened
  this week; the weekly consolidated PR rule applies from 2026-12-21.

## Unresolved factual questions

- Where is a current UIDAI-hosted primary statement of the Aadhaar leading
  digit 2-9 rule? The current evidence is the archived official UIDAI seeding
  guidance from June 2015. The rule is implemented and recorded as a sourcing
  limitation for re-verification.
- Do the triage-queue validators (German tax ID, French NIR, Israel ID, Turkey
  ID, South Africa ID, Egypt ID, Kuwait Civil ID, New Zealand IRD, Argentina
  CUIT, Indonesia NIK) match their authoritative specifications? This is not
  yet verified, and Europe work is on hold pending the region split.
- Should the `AUSTRALIAN_MEDICARE` header comment be corrected? The checksum
  logic matches the Australian Digital Health Agency profile; the comment's
  "9 digits + 1 check digit" wording is imprecise (8 digits + 9th checksum +
  10th issue number). It was removed from the triage queue but the comment was
  not changed.
- Should pattern metadata live on `PIIPattern` instead of the overlay? Waiting
  for maintainer direction.

## Database changes required

None. There are no database, schema, migration or backend changes. The
registers and handover are Markdown and JSON files stored in git.

## Changes suitable for review

- PR #208: `INDIAN_AADHAAR` implementation, validators, 47 Aadhaar tests,
  2 validator tests, patch changeset, register generator, research registers,
  release-safety record and contributor attribution. All GitHub checks pass at
  `fb32076`.
- Handover file, `README.md` and `session-log.md` updates in the handover
  documentation commits. These are documentation-only changes.
  `docs/PUBLISHING.md` changed earlier in PR #208 (commit `7d177ee`), not in
  the handover commit.
- No database changes and no release automation changes are included.

## Changes that must remain on hold

- New routine implementation PRs while PR #208 is under review, and more than
  one consolidated PR per agent per week.
- Europe pattern work (`GERMAN_TAX_ID`, `FRENCH_SOCIAL_SECURITY`) until the
  Testing & Research Agent confirms the region split.
- Unrelated or unvalidated pattern changes; they must stay out of the weekly
  contribution.
- Europe, Latin America and Africa implementation work that conflicts with the
  Testing & Research Agent's assignments (Latin America, then Africa).
- Release actions: never push to `main`, merge, publish npm packages, bump
  versions, create tags, trigger publishing workflows, modify release
  automation, access publishing credentials or change repository settings from
  this agent.
- Unpublished security vulnerability details: use the private reporting process
  in `SECURITY.md`; do not put them in this handover, registers, branches, CI
  logs or public issues.
