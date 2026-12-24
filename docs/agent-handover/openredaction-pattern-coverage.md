# Agent handover: OpenRedaction pattern coverage

Last updated: 2026-12-24
Cadence: daily at 11:00 UK time, after the Testing & Research Agent runs at
10:00 UK time
Tracking issue: [#75](https://github.com/sam247/openredaction/issues/75)

## Identity and current state

- **Agent name:** OpenRedaction Pattern Research & Coverage Manager
- **Repository:** sam247/openredaction
- **Active branch:** `freebuff/f90b48172fe920147d697392`
- **Latest completed implementation batch commit:** `bed3f8f`
  (`feat(core): harden Dutch, Polish and Spanish identifiers`)
- **Previous implementation batch commit:** `2cbf423`
  (`feat(core): add Europe and India identifier validators`), with audit
  follow-up `a567404` (`fix(core): harden Europe and India patterns after audit`)
- **Earlier implementation batches:** `d1e39fc`
  (`feat(core): add Indian PAN detection and structural validator`)
- **Handover update commits:** documentation follow-up commit `f8595fc` and
  the post-audit follow-up commit on the active branch after `f8595fc`; run
  `git log --oneline -- docs/agent-handover/openredaction-pattern-coverage.md`
  to list commits touching this handover.
- **Pre-push audit follow-up:** completed 2026-12-24 in the post-audit follow-up
  commit after `f8595fc`; the single audit found no functional validator
  defect, removed two duplicate synthetic fixture rows (counts 72/89/84, 245
  total), and recorded the parallel timing-test flake and sequential pass. No
  validator logic or test assertion threshold changed.
- **Date of completed batch:** 2026-12-24
- **Previous batches:** PR #208 merged by the maintainer on 2026-12-21 at
  13:52 UTC (merge commit `370bb8a`) and released in
  `@openredaction/core@2.0.9`. The 2026-12-22 PAN batch (`d1e39fc`), the
  2026-12-23 Europe/India batch (`2cbf423`) with audit follow-up `a567404`, and
  the 2026-12-24 Europe batch (`bed3f8f`) are on this branch and not yet in
  `main` or a release.
- **Main sync (2026-12-23):** `origin/main` was at `85445e5`, which includes the
  merged community PR #210 and the 2.0.10 release (`openredaction@2.0.10`
  published on 2026-12-22 at 12:09 UTC). The branch was synced by merging
  `origin/main` into it before changes (merge commit `ad01c47`). Earlier PAN
  and docs commits `d1e39fc`, `ff6ff06` and `9b65150` remain on the branch.
- **Open pull requests from this agent:** none. The only open repository PR
  after the sync is #206 (Dependabot); no agent-generated implementation PR is
  open.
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

- **No PR is open for the 2026-12-22, 2026-12-23 or 2026-12-24 batches.** Keep
  them on this branch and open one consolidated pull request in the week
  starting 2026-12-28, including only validated changes. PR #208 used that
  week's allocation.
- **Region coordination (confirmed 2026-12-22):** this workspace owns India and
  Europe. The 10:00 Testing & Research Agent covered Latin America, then Africa
  (South Africa and Egypt on 2026-12-22) and has pushed its Africa and Middle
  East work on its own branch; those areas remain owned by that agent. Do not
  edit African or Middle Eastern validators or patterns.
- **Resource-baseline coordination:** the Testing & Research Agent found
  superlinear scaling when many detectors run together, pointing at
  `PatternManager.overlapsWithExisting`. Its proposed fix waits on maintainer
  approval. Do not duplicate that work or change overlap logic. Any new
  performance check must use the same bounded method (256 MiB heap, 30 s
  timeout) and report relative scaling.
- **Testing branch overlap (checked 2026-12-24):** the Testing & Research
  Agent finished its Asia-Pacific session at 10:54 today on branch
  `freebuff/574e07ce6dcae9ff480512fc` (commits `514ce5a` and `4f81b08`). It
  touched Japan, New Zealand, Indonesia, shared boundary helpers and a new
  Asia-Pacific test file. Relative to merge-base `85445e5`, the files both
  branches modify are exactly `packages/core/src/index.ts`,
  `packages/core/src/patterns/international.ts` and
  `packages/core/src/validators/index.ts`. For the consolidated PRs in the week
  of 2026-12-28, sequence the branches so the second preserves both sets of
  exports, imports, validators and pattern blocks in these files, then rerun
  both focused test sets. Do not merge now. Neither branch edited the other's
  validators or patterns.
- **Next implementation:** the planned Europe validators, the 2026-12-24
  Dutch/Polish/Spanish batch and all five queued India identifiers are
  implemented on the branch. The next Europe candidate is Italy's codice
  fiscale: design and future test plan are recorded in `validator-designs.md`,
  with no code change. Confirm official-source decisions with maintainers (BSN
  leading zeros, PESEL century offsets, Spanish context and scope, Italy
  design). The remaining triage queue is mostly in other regions (Africa,
  Middle East, Latin America, Oceania, Southeast Asia) or duplicate identifiers
  and needs coordination before changes.
- **Weekly contribution rule:** accumulate related research and implementation
  through the week and submit at most one consolidated PR per agent per week.
  Keep unrelated or unvalidated changes out.
- **Security:** confirmed security vulnerabilities follow the private process in
  `SECURITY.md` and do not wait for the weekly cycle. No vulnerability was found
  in this batch.

## Pages and records changed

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

Earlier branch commits preserved through the main merge: `d1e39fc` (PAN code and
tests), `ff6ff06` (PAN docs and registers) and `9b65150` (audit fixes). Earlier
merged PR #208 changed the Aadhaar validator/pattern/exports,
`packages/core/tests/aadhaar-pattern.test.ts`, `packages/core/tests/validators.test.ts`,
the coverage generator, `docs/PUBLISHING.md` and the initial research registers.

Register snapshot at handover: 586 pattern definitions, 582 unique identifiers,
483 definitions with a validator, 112 identifiers named in at least one test
file, 12 reviewed patterns (`INDIAN_AADHAAR`, `INDIAN_PAN`, `GERMAN_TAX_ID`,
`FRENCH_SOCIAL_SECURITY`, `INDIAN_EPIC`, `INDIAN_DRIVING_LICENSE`,
`INDIAN_PASSPORT`, `INDIAN_ABHA`, `INDIAN_UAN`, `DUTCH_BSN`, `POLISH_PESEL`,
`SPANISH_DNI`), 12 metadata overlay entries, and 4 duplicate identifiers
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

Netherlands, Poland, Spain and Italy sources (consulted 2026-12-24):

- RvIG, "Logisch Ontwerp BSN 2025.Q4": <https://www.rvig.nl/media/799/download>
- NederlandWereldwijd, "Wat is een BSN?":
  <https://www.nederlandwereldwijd.nl/bsn/wat-is-bsn>
- Rijksoverheid, BSN guidance:
  <https://www.rijksoverheid.nl/onderwerpen/privacy-en-persoonsgegevens/vraag-en-antwoord/hoe-kom-ik-aan-een-burgerservicenummer-bsn>
- Belastingdienst, payroll specification 2026 (LH9861T61FD):
  <https://download.belastingdienst.nl/belastingdienst/docs/gegevens_aangifte_loonheffingen_2026_lh9861t61fd.pdf>
- Belastingdienst, BSN page:
  <https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/aangifte_doen/praktische_informatie/burgerservicenummer>
- gov.pl, "Czym jest numer PESEL" (updated 18 March 2026):
  <https://www.gov.pl/web/gov/czym-jest-numer-pesel>
- Ministry of Digitalisation, "Rejestr PESEL":
  <https://www.gov.pl/web/cyfryzacja/rejestr-pesel>
- Polish Act on the population register (consolidated text):
  <https://dziennikustaw.gov.pl/D2025000027401.pdf>
- Regulation of 29 January 2015, § 7:
  <https://api.sejm.gov.pl/eli/acts/DU/2015/1984/text.html>
- gov.pl PESEL teaching attachment:
  <https://www.gov.pl/attachment/f5fea545-7a8f-4fd0-bfc8-59b533709ec9>
- Ministerio del Interior, NIF/NIE control digit:
  <https://www.interior.gob.es/opencms/es/servicios-al-ciudadano/tramites-y-gestiones/dni/calculo-del-digito-de-control-del-nif-nie>
- Agencia Tributaria, Modelo 036 personal NIF composition:
  <https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/guia-practica-cumplimentacion-modelo-censal-036/anexos/anexo-01-solicitud-nif-documentacion-aportar/informacion-sobre-numero-identificacion-fiscal/composicion-nif/personas-fisicas.html>
- Agencia Tributaria, identifying by DNI/NIE:
  <https://sede.agenciatributaria.gob.es/Sede/ayuda/consultas-informaticas/firma-digital-sistema-clave-pin-tecnica/identificarte-mediante-numero-dni-nie-contraste.html>
- Italy design only: Agenzia delle Entrate FAQ, "Che cos'è il codice fiscale"
  (updated 20 October 2026), 2026 omocodia guide, D.M. 23 December 1976 in
  Gazzetta Ufficiale and article 7 tables; full URLs are in
  `docs/pattern-research/validator-designs.md`.

Aadhaar sources from the first session remain in the 2026-12-21 session log
entry and the `INDIAN_AADHAAR` metadata. The reported two-letter plus six-digit
e-passport format comes from press coverage (2025) and has no official MEA
specification found; it is not implemented. Older 2014 EPFO KYC manual copies
mention Verhoeff for UAN, but current official EPFO pages state only 12 digits
and official PDFs returned HTTP 403; no checksum was enforced. All fixtures are
synthetic. No real personal identifiers are stored in the branch, registers or
tests.

## Validation completed

- Focused tests for the 2026-12-24 batch after audit cleanup: 245 passed
  across the 3 new test files under `NODE_OPTIONS=--max-old-space-size=256`
  and a 30 s timeout (Dutch 72, Polish 89, Spanish 84).
- Full core suite: 45 test files passed with `--no-file-parallelism`: 2,981
  tests passed plus 35 existing expected failures (`it.fails`). Parallel runs
  showed wall-clock scaling flake in existing tests: our first run failed
  `tests/redaction-resource-limits.test.ts` (ratio 10.81 against <10), and the
  auditor's run failed the existing India ABHA scaling test (ratio 25.5 against
  <10); each passed in isolation, and the parallel full suite passed on rerun
  before duplicate cleanup. The earlier 2026-12-23 focused tests (German 68,
  French 77, India 248) also ran in the full suite.
- Bounded relative-scaling checks passed in the focused run. The tests assert
  relative scaling only (less than 10x growth for 4x input; Dutch, Polish,
  Spanish, French and each India pattern 2,000/8,000; German 4,000/16,000). No
  absolute times are reported as a result.
- Core `bun run lint`, `bun run typecheck` and `bun run build` passed; build
  reported no attw problems.
- Monorepo: `bun run lint` 8/8, `bun run build` 8/8, `bun run typecheck` 8/8
  and `bun run test` 8/8 passed; root lint, typecheck and test were rerun after
  the audit follow-up. The root typecheck needs workspace build declarations
  present; the first attempt before the build failed on missing workspace
  module declarations, and the post-build run passed.
- Coverage generator wrote 582 unique patterns (12 reviewed) and metadata JSON
  parsed; reviewed entries include reference, validation and lastReviewed.
  `git diff --check` passed.
- Detection behaviour checked: the new patterns are opt-in through `patterns`
  or the `government` category and are not in the default pattern set;
  context-required cases and self-unlock guards are covered by tests. Official
  documentation examples were used only for formula verification where
  applicable and are not fixtures.
- No workflow, release, credential or publishing files were changed. No
  African, Middle Eastern or Asia-Pacific validators, boundary helpers owned by
  the Testing & Research Agent, overlap logic or PatternManager were changed.

## Validation not completed

- Italy's codice fiscale is design only; no Italian code or tests were changed,
  so omocodia, provisional numeric codes, date hardening and context behaviour
  are not implemented or tested.
- The Dutch BSN leading-zero departure from the assignment brief follows
  official sources but needs maintainer confirmation; no test uses real BSNs.
- The PESEL Act-versus-gov.pl century-offset discrepancy is unresolved; the
  implementation currently accepts the five gov.pl offsets.
- Spanish K/L/M special NIFs and legacy 10-character NIEs are not covered or
  tested; the context requirement is a behaviour change pending maintainer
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
- Parallel full-suite execution can produce wall-clock scaling flakes in
  existing timing assertions (observed in `redaction-resource-limits` and the
  India ABHA test); sequential execution passes. Stabilizing the shared
  scaling-test harness (shared helper or sequential resource tests) is left for
  future maintenance because it spans older tests and needs coordination with
  the Testing & Research Agent; no assertion was weakened and no new test helper
  was added in this batch.
- No PR CI checks have run for the 2026-12-22, 2026-12-23 or 2026-12-24 batches
  because no PR is open before 2026-12-28. The branch is pushed for storage;
  local checks above are the only checks on the pushed commits.
- No relative-scaling or memory profile across all presets or all detectors was
  run. The all-detector overlap issue belongs to the Testing & Research Agent
  and waits on maintainer approval; it was not duplicated.
- The branch was synced to `main` at `85445e5` on 2026-12-23; `main` may move
  before the PR opens. The testing branch overlap was checked by diff, but no
  merged-state test of both branches was run.
- Repository environment settings (the `npm-publish` required reviewer,
  `main`-only deployment restriction and branch protection) cannot be read from
  this workspace and were not changed.
- No tests use real-world documents or production data, by design. No UI
  changed.

## Outstanding approvals and maintainer decisions

- **No routine PR before 2026-12-28.** PR #208 used the week of 2026-12-21
  allocation; submit one consolidated PR on or after 2026-12-28 with maintainer
  review and merge by `@sam247`.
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
- Maintainer decision needed on Dutch BSN leading zeros: official RvIG,
  NederlandWereldwijd, Rijksoverheid and Belastingdienst sources allow leading
  zeros and padding, so the implementation accepts them and rejects only the
  `000` first-three-digit prefix; the 2026-12-24 assignment brief said leading
  zero rejected. Confirm the official-source choice.
- Maintainer confirmation needed on Polish PESEL century offsets: keep the five
  gov.pl offsets (current behaviour) or restrict to the Act's three ranges.
- Maintainer decisions needed on Spanish DNI/NIE: confirm the mandatory context
  and contiguous-only requirement, and whether K/L/M special NIFs or legacy
  10-character NIEs should be separate patterns.
- Maintainer feedback helpful on the Italy codice fiscale design before
  implementation: omocodia scope, provisional 11-digit codes, check letter over
  omocodia letters as written, two-digit year `00` leap-day handling, mandatory
  context, lowercase acceptance and place-code validation.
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
- Should the Dutch BSN validator follow the official leading-zero rule (current
  implementation) or the 2026-12-24 assignment brief's "leading zero rejected"
  wording?
- Which PESEL century-offset set is authoritative for the validator: the Act's
  three ranges or gov.pl's five offsets (current implementation)?
- For Italy's codice fiscale: is the check letter computed over omocodia letters
  as written, and how should two-digit year `00` be handled for 29 February?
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
- Implementation commit `2cbf423` on the active branch: `GERMAN_TAX_ID`,
  `FRENCH_SOCIAL_SECURITY`, `INDIAN_EPIC`, `INDIAN_DRIVING_LICENSE`,
  `INDIAN_PASSPORT`, `INDIAN_ABHA` and `INDIAN_UAN`, their exported validators,
  patch changeset for `@openredaction/core`, and the initial synthetic tests
  (expanded to 393 tests in audit follow-up `a567404`).
- Implementation commit `bed3f8f` on the active branch: hardened `DUTCH_BSN`,
  `POLISH_PESEL` and `SPANISH_DNI` with exported validators, patch changeset
  `.changeset/europe-bsn-pesel-nif-validators.md`, and 245 synthetic tests
  after audit cleanup.
- Documentation follow-up commits on the same branch (after `279c969`,
  `a567404` and `bed3f8f`), including `f8595fc` and the post-audit follow-up:
  `validator-designs.md` (including the Italy design-only section), updated
  metadata, regenerated coverage register, missing-identifier register, README,
  session log and this handover.
- All local checks listed under **Validation completed** passed. No database
  changes and no release or workflow changes are included. Open one consolidated
  PR on or after 2026-12-28.

## Changes that must remain on hold

- New routine implementation PRs before 2026-12-28, and more than one
  consolidated PR per agent per week.
- African and Middle Eastern validators and patterns, which belong to the
  Testing & Research Agent's confirmed areas; do not edit them.
- `PatternManager.overlapsWithExisting` overlap logic and the Testing &
  Research Agent's resource-baseline fix while that proposal waits on maintainer
  approval.
- Unrelated or unvalidated pattern changes; unverified checksum claims.
- Italy codice fiscale implementation until the design questions are reviewed;
  only the design and future test plan are recorded in this batch.
- Release actions: never push to `main`, merge, publish npm packages, bump
  versions, create tags, trigger publishing workflows, modify release
  automation, access publishing credentials or change repository settings.
- Unpublished security vulnerability details: use the private reporting process
  in `SECURITY.md`; do not put them in this handover, registers, branches, CI
  logs or public issues.
