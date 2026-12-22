# Agent handover: OpenRedaction pattern coverage

Last updated: 2026-12-22
Cadence: daily at 11:00 UK time, after the Testing & Research Agent runs at
10:00 UK time
Tracking issue: [#75](https://github.com/sam247/openredaction/issues/75)

## Identity and current state

- **Agent name:** OpenRedaction Pattern Research & Coverage Manager
- **Repository:** sam247/openredaction
- **Active branch:** `freebuff/f90b48172fe920147d697392`
- **Latest completed implementation batch commit:** `d1e39fc`
  (`feat(core): add Indian PAN detection and structural validator`)
- **Handover update commits:** documentation and follow-up commits on the active
  branch after `d1e39fc`; run
  `git log --oneline -- docs/agent-handover/openredaction-pattern-coverage.md`
  to list them.
- **Date of completed batch:** 2026-12-22
- **Previous batch:** PR #208 merged by the maintainer on 2026-12-21 at
  13:52 UTC (merge commit `370bb8a`). The Aadhaar work is in `main` and was
  released in `@openredaction/core@2.0.9`.
- **Open pull requests from this agent:** none. Shared repository open PRs are
  #206 (Dependabot) and #210 (community contributor); neither is agent-generated.
  The Testing & Research Agent's PR #207 was merged on 2026-12-21 at 14:15 UTC.
- **Weekly PR allocation:** used by merged PR #208 in the week of 2026-12-21.
  Do not open another routine pull request before 2026-12-28. This branch holds
  the next consolidated contribution, ready for the week starting 2026-12-28.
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
  for `GERMAN_TAX_ID` and `FRENCH_SOCIAL_SECURITY`. No Europe code changes yet.

## Pending contributions and current work

- **No PR is open for the 2026-12-22 batch.** Keep it on this branch and open
  one consolidated pull request in the week starting 2026-12-28, including only
  validated changes. PR #208 used this week's allocation.
- **Region coordination (confirmed 2026-12-22):** this workspace owns India and
  Europe. The 10:00 Testing & Research Agent covered Latin America, then Africa
  (South Africa and Egypt on 2026-12-22); its next implementation area is Middle
  East checksums and context once the maintainer approves. Do not edit African
  or Middle Eastern validators.
- **Resource-baseline coordination:** the Testing & Research Agent found
  superlinear scaling when many detectors run together, pointing at
  `PatternManager.overlapsWithExisting`. Its proposed fix waits on maintainer
  approval. Do not duplicate that work or change overlap logic. Any new
  performance check must use the same bounded method (256 MiB heap, 30 s
  timeout) and report relative scaling.
- **Next implementation:** Europe `GERMAN_TAX_ID` and `FRENCH_SOCIAL_SECURITY`
  per `validator-designs.md`, then the remaining India missing identifiers.
- **Weekly contribution rule:** accumulate related research and implementation
  through the week and submit at most one consolidated PR per agent per week.
  Keep unrelated or unvalidated changes out.
- **Security:** confirmed security vulnerabilities follow the private process in
  `SECURITY.md` and do not wait for the weekly cycle. No vulnerability was found
  in this batch.

## Pages and records changed

Implementation batch commit `d1e39fc`:

- `packages/core/src/validators/index.ts` — added `validatePAN`.
- `packages/core/src/index.ts` — exported `validatePAN`.
- `packages/core/src/patterns/international.ts` — added `INDIAN_PAN` and
  registered it in `internationalPatterns`.
- `packages/core/tests/pan-pattern.test.ts` (new) — 61 synthetic PAN tests.
  A later audit follow-up clarified the resource-test comment only; no
  assertion or behaviour changed.
- `scripts/build-pattern-coverage-register.ts` — classify `PAN` names as
  `tax-id`.
- `.changeset/india-pan-validation.md` (new) — patch changeset for
  `@openredaction/core`.

Documentation follow-up commit(s) on the same branch:

- `docs/pattern-research/validator-designs.md` (new).
- `docs/pattern-research/coverage-metadata.json` — added reviewed
  `INDIAN_PAN` metadata and PR link for `INDIAN_AADHAAR`.
- `docs/pattern-research/coverage-register.md` — regenerated.
- `docs/pattern-research/missing-identifiers.md` — moved PAN to implemented
  awaiting release; updated Europe triage rows and region ownership.
- `docs/pattern-research/README.md` — added design-document row, confirmed
  region split, bounded resource method and PAN scaling check.
- `docs/pattern-research/session-log.md` — added 2026-12-22 entry.
- `docs/agent-handover/openredaction-pattern-coverage.md` — updated this
  handover.

Earlier merged PR #208 changed the Aadhaar validator/pattern/exports,
`packages/core/tests/aadhaar-pattern.test.ts`, `packages/core/tests/validators.test.ts`,
the coverage generator, `docs/PUBLISHING.md` and the initial research registers.

Register snapshot at handover: 581 pattern definitions, 577 unique identifiers,
478 definitions with a validator, 102 identifiers named in at least one test
file, 2 reviewed patterns (`INDIAN_AADHAAR`, `INDIAN_PAN`), 2 metadata overlay
entries, and 4 duplicate identifiers (`EMPLOYEE_ID`, `CONTRACT_REFERENCE`,
`SUPPLIER_ID`, `RFQ_NUMBER`).

## Supporting research and evidence

PAN sources (consulted 2026-12-22):

- Income Tax Department, "How PAN is formed and how it gets its unique
  identity?":
  <https://www.incometaxindia.gov.in/w/how-pan-is-formed-and-how-it-gets-its-unique-identity->
- TRACES (Income Tax Department), "PAN" FAQ (last reviewed 31 March 2026):
  <https://traces61contents.tdscpc.gov.in/en/faq-general-pan.html>
- Income Tax Department, "FAQs on Permanent Account Number":
  <https://www.incometaxindia.gov.in/documents/d/guest/faqs-on-permanent-account-number>

Europe design sources (consulted 2026-12-22):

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

Aadhaar sources from the first session remain in the 2026-12-21 session log
entry and the `INDIAN_AADHAAR` metadata. All fixtures are synthetic. No real
personal identifiers are stored in the branch, registers or tests.

## Validation completed

- Core focused PAN test file: 61 tests passed.
- Full core test suite: 38 test files passed; 2,271 tests passed and 35
  existing expected failures (`it.fails`).
- Bounded PAN resource check passed with a bounded test command
  (`NODE_OPTIONS=--max-old-space-size=256` and a 30 s timeout); the test itself
  asserts relative scaling only. The test requires less than 10x growth when
  candidate count grows 4x (4,000 to 16,000); an ad hoc relative check showed
  about 1.7x. No absolute times are reported as a result.
- Core `bun run lint`, `bun run typecheck` and `bun run build` passed; build
  reported no attw problems.
- Monorepo: `bun run lint` 8/8, `bun run build` 8/8, `bun run typecheck` 8/8
  and `bun run test` 8/8 passed. The first root typecheck ran before the fresh
  workspace had built package declarations and failed only in the `compat`
  package; it passed 8/8 after the build.
- Coverage generator wrote 577 unique patterns (2 reviewed) and metadata
  validation passed; reviewed entries include reference, validation and
  lastReviewed. `git diff --check` passed.
- Detection behaviour checked: `INDIAN_PAN` is opt-in through `patterns` or the
  `government` category, is not in the default set or GDPR preset, and does not
  capture a PAN-shaped substring inside a GSTIN-like token.
- No workflow, release, credential or publishing files were changed.

## Validation not completed

- PAN check-character validation cannot be implemented: the Income Tax
  Department does not publish the algorithm. Validation is structural and does
  not prove issuance.
- Europe validators are design-only; no implementation or tests exist yet.
- No PR CI checks have run for the 2026-12-22 batch because no PR is open before
  2026-12-28. The branch will be pushed for storage; local checks above are the
  only checks on `d1e39fc`.
- No relative-scaling or memory profile across all presets or all detectors was
  run. The all-detector overlap issue belongs to the Testing & Research Agent
  and waits on maintainer approval; it was not duplicated.
- The branch was synced to `main` at `5ae9241` at session start; `main` may move
  before the PR opens. No local merged-state test was run after the PAN batch.
- Repository environment settings (the `npm-publish` required reviewer,
  `main`-only deployment restriction and branch protection) cannot be read from
  this workspace and were not changed.
- No tests use real-world documents or production data, by design. No UI
  changed.

## Outstanding approvals and maintainer decisions

- **No routine PR before 2026-12-28.** PR #208 used this week's allocation;
  submit one consolidated PR on or after 2026-12-28 with maintainer review and
  merge by `@sam247`.
- Maintainer decision needed on whether PAN detection should stay
  case-insensitive (current implementation detects lowercase text) or match only
  official uppercase PAN spellings.
- Maintainer confirmation is needed that the `npm-publish` environment still
  has its required reviewer and `main`-only deployment restriction, and that
  branch protection remains enabled. The agent must not attempt to change these
  settings.
- Maintainer decision needed on moving the research metadata overlay onto
  `PIIPattern` as the single source of truth (issue #75 discussion).
- The Testing & Research Agent's overlap fix for `PatternManager.overlapsWithExisting`
  waits on maintainer approval; this agent will not duplicate it.
- Region split is confirmed by the maintainer message of 2026-12-22; no separate
  approval is needed for India or Europe design work.

## Unresolved factual questions

- Where is an official publication of the PAN tenth-character check algorithm?
  None was found; structural validation is recorded as a sourcing limitation.
- Do any legitimate non-test German IdNr values start with `0`? ELSTER says
  leading zeros are only allowed for test IDs. Do official printed forms ever
  use hyphen or dot separators (the BZSt sample uses spaces only)?
- Which official source defines provisional French NIRs with leading digits
  other than 1/2, and which special month codes must be accepted? The design
  follows the INSEE XML schema plus the mod-97 key and leaves these open.
- Should French department letters follow the INSEE schema `[0-9AB]` literally
  or be limited to `2A`/`2B`? Should French detection require context?
- Where is a current UIDAI-hosted primary statement of the Aadhaar leading
  digit 2-9 rule? The current evidence is the archived official UIDAI seeding
  guidance from June 2015.
- Should the `AUSTRALIAN_MEDICARE` header comment be corrected? Its checksum
  logic matches the Australian Digital Health Agency profile, but the comment
  wording is imprecise; it remains untouched.

## Database changes required

None. There are no database, schema, migration or backend changes. The
registers, design document and handover are Markdown and JSON files stored in
git.

## Changes suitable for review

- Implementation commit `d1e39fc` on the active branch: `INDIAN_PAN`,
  `validatePAN`, 61 synthetic tests, generator tax-id classification, patch
  changeset for `@openredaction/core`.
- Documentation follow-up on the same branch: `validator-designs.md`, updated
  metadata, regenerated coverage register, missing-identifier register, README,
  session log and this handover.
- All local checks listed under **Validation completed** passed. No database
  changes and no release or workflow changes are included. Open one consolidated
  PR on or after 2026-12-28.

## Changes that must remain on hold

- New routine implementation PRs before 2026-12-28, and more than one
  consolidated PR per agent per week.
- Europe implementation changes stay out of the weekly PR unless implemented and
  fully validated; currently Europe material is design-only.
- African and Middle Eastern validators, which belong to the Testing & Research
  Agent's confirmed areas; do not edit them.
- `PatternManager.overlapsWithExisting` overlap logic and the Testing &
  Research Agent's resource-baseline fix while that proposal waits on maintainer
  approval.
- Unrelated or unvalidated pattern changes; unverified checksum claims.
- Release actions: never push to `main`, merge, publish npm packages, bump
  versions, create tags, trigger publishing workflows, modify release
  automation, access publishing credentials or change repository settings.
- Unpublished security vulnerability details: use the private reporting process
  in `SECURITY.md`; do not put them in this handover, registers, branches, CI
  logs or public issues.
