# Missing Identifiers and Coverage Improvement Register

Last updated: 2026-12-24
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

## Missing identifiers

| Identifier | Country / region | Family | Privacy relevance | Authoritative reference | Format / checksum notes | Existing related pattern | Priority | Status | Last reviewed | Proposed next step |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

No missing identifiers are queued for the India/Europe ownership area as of
2026-12-24. The previous India candidates and the next three Europe candidates
are implemented on the working branch (see below). Italy's codice fiscale is in
the triage queue with a design only. Research new candidates from official
primary sources before adding rows.

### Implemented on the working branch, awaiting release

All entries below are on branch `freebuff/f90b48172fe920147d697392`, not in
`main` or a released package. They are marked reviewed in
[`coverage-metadata.json`](coverage-metadata.json) and the coverage register.
All fixtures are synthetic. See [`validator-designs.md`](validator-designs.md)
for the designs, sources, test plans and open questions.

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
| `ITALIAN_FISCAL_CODE` | Existing validator checks 16-character shape, month letter and day 1-31/41-71 only; it does not reject impossible calendar dates (for example 31 April) or non-leap 29 February, rejects valid omocodia substitutions and 11-digit provisional numeric codes, and has no context requirement. | `international.ts`: `ITALIAN_FISCAL_CODE` regex and inline validator. | Design recorded in [`validator-designs.md`](validator-designs.md) on 2026-12-24 (no code change); implement in a future session from D.M. 23 December 1976 and Agenzia guidance, deciding omocodia, provisional codes, context and place-code scope. | High | researched | 2026-12-24 |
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
`ITALIAN_FISCAL_CODE` entered this queue on 2026-12-24 with a design only; no
code was changed. `AUSTRALIAN_MEDICARE` was removed
from this queue on 2026-12-21 after review: the validator multiplies the first
8 digits by weights `1, 3, 7, 9, 1, 3, 7, 9`, takes the sum modulo 10 and
compares with the 9th digit; the 10th digit is the issue number and does not
take part. This matches the Australian Digital Health Agency conformance
profile (the pattern's header comment is imprecise, but the checksum logic is
correct).
