# Pattern research session log

Dated record of daily pattern research sessions. Newest entries go at the top.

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
