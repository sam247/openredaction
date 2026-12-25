# Missing Identifiers and Coverage Improvement Register

Last updated: 2026-12-25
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

## Consolidated PR sequencing (verified 2026-12-25)

- **Heads checked:** `origin/main` at `85445e5`; this branch's implementation
  batch `2b5ba28` on 2026-12-25 (documentation commits follow on top; run
  `git rev-parse HEAD` for the current documentation head); Testing & Research
  Agent branch `origin/freebuff/574e07ce6dcae9ff480512fc` at `248e89a`
  (Session 5, Asia-Pacific). This branch is synced from `origin/main`:
  `origin/main` is an ancestor and
  `git merge-tree --write-tree --messages HEAD origin/main` is clean, so no
  sync merge was needed today. No PR is open from either agent; only #206
  (Dependabot) is open.
- **Files both branches modify relative to `85445e5` (exactly three):**
  `packages/core/src/index.ts` (validator export list),
  `packages/core/src/patterns/international.ts` (validator import block;
  pattern and array additions are in separate hunks) and
  `packages/core/src/validators/index.ts` (validators and helpers). No other
  file is shared. The testing branch's other files are Asia-Pacific, Africa
  and Middle East patterns and tests, changesets, `docs/RESEARCH_REGISTER.md`,
  its handover and `scripts/resource-baseline.mjs`. This branch's other files
  are Europe/India patterns and tests, changesets, metadata and
  `docs/pattern-research/*`.
- **Trial merge of `2b5ba28` with `248e89a`**
  (`git merge-tree --write-tree --messages`; no branch was changed; the trial
  merge uses the code tree at `2b5ba28`, and documentation commits after it do
  not change source files): content conflicts in exactly two files:
  1. `packages/core/src/index.ts` — validator export list. Keep both sides and
     sort alphabetically. This branch adds `validateBulgarianEGN`,
     `validateDutchBSN`, `validateFrenchSocialSecurity`,
     `validateGermanTaxId`, `validateIndianABHA`,
     `validateIndianDrivingLicense`, `validateIndianEPIC`,
     `validateIndianPassport`, `validateIndianUAN`,
     `validateItalianFiscalCode`, `validatePAN`, `validatePolishPESEL` and
     `validateSpanishDNI`. The testing branch adds `validateEgyptNationalID`,
     `validateEmiratesID`, `validateIndonesiaNIK`, `validateIsraelID`,
     `validateJapaneseCorporateNumber`, `validateJapaneseMyNumber`,
     `validateMalaysiaMyKad`, `validateNewZealandIRD`,
     `validateSaudiNationalID`, `validateSaudiVATNumber`,
     `validateSouthAfricaID`, `validateSouthKoreanRRN`,
     `validateThailandNationalID`, `validateTurkeyID` and `validateUAETRN`.
     Keep all of both sets plus the existing exports.
  2. `packages/core/src/patterns/international.ts` — the `../validators`
     import block. Keep both sides: this branch's imports (`validateAadhaar`,
     `validateDutchBSN`, `validateFrenchSocialSecurity`,
     `validateGermanTaxId`, `validateIndianABHA`,
     `validateIndianDrivingLicense`, `validateIndianEPIC`,
     `validateIndianPassport`, `validateIndianUAN`,
     `validateItalianFiscalCode`, `validatePAN`, `validatePolishPESEL`,
     `validateSpanishDNI`) and the testing branch's imports
     (`validateJapaneseCorporateNumber`, `validateJapaneseMyNumber`,
     `validateSouthKoreanRRN`). `validateBulgarianEGN` is imported directly by
     `packages/core/src/patterns/international/eastern-europe.ts` and is not
     part of this conflict.
- **Auto-merged files and hunks:** `packages/core/src/validators/index.ts`
  auto-merges. The trial tree contains 48 exported validators with both sets
  and no duplicate export names, plus distinct private helpers
  (`isValidPeselCalendarDate`, shared by PESEL, Italian fiscal code and
  Bulgarian EGN, from this branch; `isValidCalendarDate` from the testing
  branch). The duplicate `isValidGregorianMonthDay` was removed in the
  2026-12-25 post-audit follow-up, so the trial tree from the final code tree
  has no duplicate helper. The
  `internationalPatterns` array and the Europe/Asia-Pacific pattern blocks in
  `international.ts` auto-merge and contain both sets (for example
  `ITALIAN_FISCAL_CODE` and `JAPANESE_CORPORATE_NUMBER`). The auto-merge is
  textual; the second branch must still run lint, typecheck, the core suite
  and both focused test sets after resolving the two conflicts.
- **Landing order for the week of 2026-12-28:** open one consolidated PR per
  agent when the weekly allocation opens. Merge the first PR to `main`; the
  second agent then merges the new `origin/main` into its branch with a normal
  merge commit (no rebase or force-push), resolves the two conflicts above by
  keeping both sides, verifies the auto-merged validator and pattern blocks,
  and reruns both branches' focused tests plus the core suite and root checks.
  Do not merge the second PR until it contains the first merge. This workspace
  must not resolve or edit the testing agent's files, merge now, or open a PR
  before 2026-12-28.

## Missing identifiers

| Identifier | Country / region | Family | Privacy relevance | Authoritative reference | Format / checksum notes | Existing related pattern | Priority | Status | Last reviewed | Proposed next step |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

No missing identifiers are queued for the India/Europe ownership area as of
2026-12-25. The previous India candidates and the reviewed Europe candidates
are implemented on the working branch (see below). Italy's 16-character
codice fiscale and the Bulgarian EGN were implemented on 2026-12-25; the
Italian 11-digit provisional numeric code remains an open scope question.
Remaining Europe improvement candidates are in the triage queue. Research new
candidates from official primary sources before adding rows.

### Implemented on the working branch, awaiting release

All entries below are on branch `freebuff/f90b48172fe920147d697392`, not in
`main` or a released package. They are marked reviewed in
[`coverage-metadata.json`](coverage-metadata.json) and the coverage register.
All fixtures are synthetic. See [`validator-designs.md`](validator-designs.md)
for the designs, sources, test plans and open questions.

- **Italian fiscal code (codice fiscale)** — implemented in the 2026-12-25
  batch (`ITALIAN_FISCAL_CODE`, `validateItalianFiscalCode`, 127 synthetic
  tests in `packages/core/tests/italian-fiscal-code-pattern.test.ts`). Covers
  the 16-character personal alphanumeric form, including the seven omocodia
  substitution positions with the D.M. article 6 table and the article 7 check
  letter over the first fifteen characters as written. Any subset of the seven
  positions is accepted when the table letters, decoded date and check letter
  pass; the article 6 right-to-left progression is an open question. Validates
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
  2,4,8,5,10,9,7,3,6. The ninth-digit sex parity and region/serial ranges are
  not validated; context now requires Bulgarian/EGN wording rather than the
  generic `personal number` phrase.
- **Dutch BSN (Burgerservicenummer)** — implemented in commit `bed3f8f`
  (`DUTCH_BSN`, `validateDutchBSN`, 72 synthetic tests in
  `packages/core/tests/dutch-bsn-pattern.test.ts`). Enforces 9 contiguous
  digits, the official 11-proof (weights 9..2 and -1, total divisible by 11),
  and a non-zero digit in the first three positions. Official Dutch sources
  allow leading zeros and padding, so the implementation accepts leading-zero
  BSNs and rejects only the `000` prefix; this deliberate departure from the
  2026-12-24 assignment brief is recorded as an open question. Separators are
  not accepted. Context requires BSN, burgerservicenummer, Dutch, Netherlands,
  Belastingdienst, RvIG, SVB or related terms.
- **Polish PESEL** — implemented in commit `bed3f8f` (`POLISH_PESEL`,
  `validatePolishPESEL`, 89 synthetic tests in
  `packages/core/tests/polish-pesel-pattern.test.ts`). Enforces 11 contiguous
  digits, the five official month offsets (+80, 0, +20, +40, +60), a real
  Gregorian birth date including leap years, and the official weighted
  checksum (weights 1,3,7,9,1,3,7,9,1,3; check digit `(10 - sum mod 10) mod
  10`). The Act's three-century list and the gov.pl five-offset page differ;
  the implementation follows gov.pl and records the discrepancy. Context
  requires PESEL, Polish, Poland, Polska or Ewidencji Ludności.
- **Spanish NIF/NIE (personal DNI and NIE)** — implemented in commit `bed3f8f`
  (`SPANISH_DNI`, `validateSpanishDNI`, 84 synthetic tests in
  `packages/core/tests/spanish-nif-nie-pattern.test.ts`). Enforces 8 digits plus
  a mod-23 control letter for DNI (leading zeros allowed) or X/Y/Z plus 7
  digits plus the control letter for NIE, using the table
  `TRWAGMYFPDXBNJZSQVHLCKE` and X/Y/Z to 0/1/2 mapping. Values are contiguous;
  spaces, hyphens and dots are rejected. Context is required, which is a
  behaviour change from the earlier permissive pattern. K/L/M special NIFs and
  legacy 10-character NIEs are not covered.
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
| `ROMANIAN_CNP` | Regex requires a `CNP` label prefix; validator checks 13 digits, first digit 1-9 and month 1-12/day 1-31 only. It does not check real calendar dates, the control digit or county code; context accepts generic `personal`. | `international/eastern-europe.ts`: `ROMANIAN_CNP` regex and inline validator; HG 295/2021 article 18 and MAI 2024 guidance. | HG 295/2021 article 18 and MAI's 2024 page give the 13-digit structure and say the control digit is computer-assigned but do not publish its formula; ANAF D112/D300 validation uses weights 279146358279 mod 11 with remainder 10 mapped to 1, and the auto-generated county code is 70. Decide whether that ANAF software rule is sufficient authority, confirm first-digit 7-9 handling (article 18 lists 1-6 only), then add real dates, checksum tests and tighter context. | High | queued | 2026-12-25 |
| `CZECH_NATIONAL_ID` | Regex requires the `YYMMDD/XXXX` slash form; validator checks month 01-12/51-62 minus 50 and day 1-31 only. It does not check real calendar dates, century or whole-number divisibility by 11; it rejects the pre-1954 nine-digit form and the +20/+70 alternative month offsets. | `international/eastern-europe.ts`: `CZECH_NATIONAL_ID` regex and inline validator; Act 133/2000 section 13 and Ministry of Interior guidance. | Implement real calendar dates and divisibility by 11 for ten-digit numbers; decide whether to accept nine-digit pre-1954 numbers (no divisibility test) and the rare historical remainder-10-to-0 exception, and whether to accept the +20/+70 alternative month offsets and slashless display. Also decide the century rule for YY (YY > 53 mapping) if dates are enforced. | High | queued | 2026-12-25 |
| `HUNGARIAN_TAX_ID` | Validator checks ten digits and context only; it does not enforce the constant first digit 8 or the statutory check digit, and does not check the birth-day count in digits 2-6. | `international/eastern-europe.ts`: `HUNGARIAN_TAX_ID` regex and inline validator; Act XX of 1996 Annex 1. | Act XX of 1996 Annex 1 (verified 2026-12-25) defines: digit 1 is constant 8; digits 2-6 are days since 1 January 1867; digits 7-9 are a serial; digit 10 is the remainder of the sum of digits 1-9 each multiplied by its position (1..9) divided by 11, and a remainder of 10 is never issued. Implement first digit 8, check digit and a real date/range check for digits 2-6; keep the current context unless tightened in a separate review. | High | queued | 2026-12-25 |
| `RUSSIAN_SNILS` | Regex requires `XXX-XXX-XXX` plus an optional single space and two check digits; validator strips hyphens/spaces, checks length 11 and context only. It does not verify the check digit, reject three identical consecutive digits, or handle numbers at or below 001-001-998. | `international/eastern-europe.ts`: `RUSSIAN_SNILS` regex and inline validator. | PFR electronic document-check rules (Board decision 28 January 2013, Annex 2 section 8) and the ESKS validation page give weights 9..1 on the first nine digits, sum < 100 gives the check number, 100 or 101 gives 00, and sums > 101 use remainder mod 101 with remainder 100 mapped to 00; check applies only above 001-001-998. Confirm with current SFR guidance, then implement check digit, consecutive-digit rule and layout tests. | Medium | queued | 2026-12-25 |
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
Hungarian and Russian candidates were added to the queue above with their
evidence gaps. `BULGARIAN_PERSONAL_NUMBER` was therefore added to this triage
queue on 2026-12-25 and implemented in commit `2b5ba28`; the remaining Europe
rows above stay queued for future sessions. `AUSTRALIAN_MEDICARE` was removed
from this queue on 2026-12-21 after review: the validator multiplies the first
8 digits by weights `1, 3, 7, 9, 1, 3, 7, 9`, takes the sum modulo 10 and
compares with the 9th digit; the 10th digit is the issue number and does not
take part. This matches the Australian Digital Health Agency conformance
profile (the pattern's header comment is imprecise, but the checksum logic is
correct).

## Open maintainer decisions carried forward (unchanged, not resolved here)

These questions are Claude's to decide. They were recorded before 2026-12-25
and are carried forward without change; the 2026-12-25 implementation does not
resolve them.

- **Dutch BSN leading zeros:** official RvIG, NederlandWereldwijd,
  Rijksoverheid and Belastingdienst sources allow leading zeros and padding,
  so the implementation accepts them and rejects only the `000`
  first-three-digit prefix; the 2026-12-24 assignment brief said leading zero
  rejected. Confirm the official-source choice.
- **Polish PESEL century offsets:** keep the five gov.pl offsets (current
  behaviour) or restrict to the Act's three ranges.
- **Spanish DNI/NIE:** confirm the mandatory context and contiguous-only
  requirement, and whether K/L/M special NIFs or legacy 10-character NIEs
  should be separate patterns.
- **Italy codice fiscale (including omocodia):** Maintainer feedback helpful
  on the Italy codice fiscale design before implementation: omocodia scope,
  provisional 11-digit codes, check letter over omocodia letters as written,
  two-digit year `00` leap-day handling, mandatory context, lowercase
  acceptance and place-code validation.
- **Italian omocodia progression (new question recorded 2026-12-25, additional
  to the carried-forward Italy question above):** D.M. article 6 says
  substitutions start from the rightmost digit ("a partire da quella di
  destra"). Should `validateItalianFiscalCode` reject omocodia combinations
  that do not progress right-to-left (positions 15, 14, 13, 11, 10, 8, 7), or
  continue accepting any subset of the seven positions with valid letters,
  decoded date and check letter? The current implementation accepts any subset.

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
