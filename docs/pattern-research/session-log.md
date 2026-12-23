# Pattern research session log

Dated record of daily pattern research sessions. Newest entries go at the top.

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
