# Missing Identifiers and Coverage Improvement Register

Last updated: 2026-12-22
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
and Egypt on 2026-12-22); its next implementation area is Middle East checksums
and context once the maintainer approves. Do not edit African or Middle Eastern
validators.

## Missing identifiers

| Identifier | Country / region | Family | Privacy relevance | Authoritative reference | Format / checksum notes | Existing related pattern | Priority | Status | Last reviewed | Proposed next step |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| EPIC / Voter ID | IN (India) · South Asia | national-id | High: voter registration identifier; widely requested as identity proof. | [Election Commission of India — Manual on Electoral Rolls](https://www.eci.gov.in/eci-backend/public/api/download?url=LMAhAK6sOPBp%2FNFF0iRfXbEB1EVSLT41NNLRjYNJJP1KivrUxbfqkDatmHy12e%2FzVx8fLfn2ReU7TfrqYobgImepSLHhDs6QMUfhXEGDDAHYzYuVrmdB19m1Nmp2WSGsImRtTgTRO1MFNU4n9O%2ByX3x0GJT8BBOykpekme9tfO1Y7lGP%2Bxeg9RmW2N9UqFTF) | 10 alphanumeric characters: 3 letters (Functional Unique Serial Number code for the Assembly Constituency) + 7 digits (6-digit serial + 1 checksum digit). Checksum algorithm is not published. Older cards can carry superseded or non-standard numbers. | None India-specific. | High | researched | 2026-12-21 | Add a pattern with EPIC/Voter ID/elector context. Verify whether FUSN letter ranges are published before restricting letters. Synthetic fixtures only. |
| Driving Licence | IN (India) · South Asia | driving-licence | High: accepted identity and address proof; used in KYC. | [MoRTH — Required data elements for driver's licence card (2021)](https://cdnbbsr.s3waas.gov.in/s3d30960ce77e83d896503d43ba249caf7/uploads/2021/10/2021111160.pdf); [Parivahan](https://parivahan.gov.in/parivahan//en/content/about-us) | New national format: 16 alphanumeric characters — state code (2 letters) + authority code (2) + issue type `N`/`R`/`D` (1) + issue year (4 digits) + running serial (6 digits) + checksum digit (1). Legacy Parivahan entry format: 15 characters `SS RR YYYY NNNNNNN` (state 2 letters + RTO 2 digits + year 4 digits + serial 7 digits). Older state-specific formats exist. Checksum algorithm not in the cited document. | No India-specific pattern. Only `DRIVING_LICENSE_UK` and `DRIVING_LICENSE_US`. | Medium | researched | 2026-12-21 | Confirm the current national format and checksum specification with MoRTH/Parivahan before implementing. Support current and legacy formats with driving-licence context. |
| Passport number | IN (India) · South Asia | travel-document | High: travel document identity number. | [Embassy of India, Yerevan — registration form](https://eoiyerevan.gov.in/registration-indian-nationals.php) (field states one letter followed by 7 digits); [BRIC BioE3 form](https://bric.nic.in/bioe3challenge/index.php) (format 1 letter + 7 digits) | 8 characters: 1 uppercase letter + 7 digits, for example `K1234567`. No public checksum. Limitation: MEA/Passport Seva does not publish an explicit passport-number format page; the format is confirmed from government receiving forms. | `PASSPORT_MRZ_TD3` and `PASSPORT_MRZ_TD1` detect machine-readable zones only. No Indian passport number pattern. | Medium | researched | 2026-12-21 | Add only with passport/India context because 8-character letter+digit tokens are common. Record the specification limitation in metadata. |
| ABHA number | IN (India) · South Asia | health | Medium–High: health-record identifier that links a person's records across providers. | [ABDM — For Citizens](https://abdm.gov.in/citizens); [ABHA FAQ](https://abha.abdm.gov.in/abha/v3/faq); [ABDM ABHA presentation](https://abdm.gov.in/strapicms/uploads/ABHA_v3_0dd1a68b06_76d7c2e2fc.pdf) | 14-digit random number. Display grouping varies (ABDM deck example `0000-1111-2222-33`; other screens use different grouping). No public checksum specification found. ABHA address (for example `name@abdm`) is a separate self-chosen alias. | None India-specific. | Medium | researched | 2026-12-21 | Add 14-digit ABHA detection with ABHA/Ayushman Bharat/ABDM health context and grouped/plain formats. Consider ABHA address separately as a digital identity identifier. |
| UAN (EPFO Universal Account Number) | IN (India) · South Asia | employment | Medium: provident-fund member identifier. | [MoSPI — List of Unique Identifiers for Official Statistics (revised 2026)](https://mospi.gov.in/uploads/governance/governance1776938773874_f9b22405-e818-4d94-8ca0-3c9281cc046a_List_of_Unique_Identifiers_for_Official_Statistics2.pdf) | Listed as an official identifier. Format and checksum not yet researched from EPFO documentation. | None India-specific. | Low | queued | 2026-12-21 | Research EPFO UAN format and whether a checksum exists before drafting a pattern. |

### Implemented on the working branch, awaiting release

- **PAN (Permanent Account Number), India** — implemented on the active branch
  in commit `d1e39fc` (`INDIAN_PAN`, `validatePAN`, 61 synthetic tests in
  `packages/core/tests/pan-pattern.test.ts`). It is not yet in `main` or a
  released package. The pattern is marked reviewed in
  `coverage-metadata.json` and the coverage register. See
  [`validator-designs.md`](validator-designs.md) for the design, test plan and
  sources. The tenth-character check algorithm is not published, so validation
  is structural only and requires PAN, tax or India context.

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
| `GERMAN_TAX_ID` | No checksum validation; the validator applies only digit-frequency and context rules. It accepts leading zeros and does not check the three-consecutive-equal-digits rule. The regex accepts only contiguous 11 digits, while the official BZSt letter prints groups of 2-3-3-3 digits. | `international.ts`: validator comment says "Checksum validation (simplified - full validation is complex)". Primary sources: [ELSTER specification, 16 Nov 2026, section 2.2](https://download.elster.de/download/schnittstellen/Pruefung_der_Steuer_und_Steueridentifikatsnummer.pdf); [StIdV § 1](https://www.gesetze-im-internet.de/stidv/BJNR272610006.html); [BZSt sample letter](https://www.bzst.de/SharedDocs/Downloads/DE/Muster_Mitteilungsschreiben_wasserzeichen.pdf?__blob=publicationFile&v=2). | Implement the design in [`validator-designs.md`](validator-designs.md): ELSTER check-digit algorithm (MOD 10/11 steps), leading-zero rejection, one repeated/tripled digit rule, no three equal consecutive digits, context and grouped/contiguous formats. Generate new synthetic fixtures; do not use ELSTER/ITZ example IDs. | High | in-progress | 2026-12-22 |
| `FRENCH_SOCIAL_SECURITY` | No mod-97 key check; month accepts 1–20 without a cited rule; regex is digits-only and does not cover Corsica `2A`/`2B`; it also misses the hyphen before the key shown in the official INSEE example. | `international.ts`: validator checks sex, year (a 2-digit year always passes `year > 99`), month 1–20 and no key. Primary sources: [INSEE NIR XML documentation](https://xml.insee.fr/schema/nir.html) (NIR `[0-9]{6}[0-9AB][0-9]{6}`, key `97 - (N mod 97)`, 2A/2B adjustment); [INSEE definition](https://www.insee.fr/fr/metadonnees/definition/c1409); [demat.social.gouv.fr NIR reference](https://demat.social.gouv.fr/doc/referentiels/nir.html). | Implement the design in [`validator-designs.md`](validator-designs.md): full 15-character NIR, INSEE mod-97 key with Corsica adjustment, INSEE XML shape without rejecting special month codes, grouped/contiguous formats and boundary guards. Confirm open questions on provisional leading digits, department letters and context before enforcing them. | High | in-progress | 2026-12-22 |
| `ISRAEL_ID` | Checksum claimed in comment and description; validator checks only length and context. | `international/middle-east.ts`: comment says "9 digits with Luhn checksum". | Verify the Israeli Ministry of Interior check-digit algorithm; implement and add fixtures. | High | queued | 2026-12-21 |
| `TURKEY_ID` | Checksum claimed in comment and description; validator checks only length, first digit and context. | `international/middle-east.ts`: comment and description say "with checksum". | Verify the NVİ TC Kimlik No algorithm; implement both check digits and add fixtures. | High | queued | 2026-12-21 |
| `SOUTH_AFRICA_ID` | Comment claims Luhn checksum; validator does not implement it. Date check accepts any month 1–12 and day 1–31; citizenship digit is not checked. | `international/africa.ts`: comment says "Checksum (Luhn algorithm)". | Verify Home Affairs/SARS specification; add Luhn, real calendar-date validation and citizenship check. | High | queued | 2026-12-21 |
| `EGYPT_NATIONAL_ID` | Validator's date slices are shifted relative to the documented `YYYYMMDD` layout: month is read from `value.substring(5, 7)` and day from `value.substring(7, 9)`. | `international/africa.ts`: comment documents `YYYYMMDDLLLCCG`. | Verify the Egyptian civil-registry ID structure; fix date positions with fixtures. | High | queued | 2026-12-21 |
| `KUWAIT_CIVIL_ID` | Comment describes a check digit, but validator checks only context and month/day range. | `international/middle-east.ts`: comment lists `C: Check digit`; validator has no checksum. | Find PACI/Kuwait specification for the check digit and date format before changing. | Medium | queued | 2026-12-21 |
| `NEW_ZEALAND_IRD` | Comment says "8-9 digits with check digit"; validator checks only length and context. | `international/oceania.ts`: comment and validator. | Check Inland Revenue IRD number check-digit rules and implement. | Medium | queued | 2026-12-21 |
| `ARGENTINA_CUIT` | Comment says "11 digits with check digit"; regex requires hyphen separators; validator checks only length and context. | `international/latin-america.ts`: comment and validator. | Verify AFIP CUIT/CUIL check-digit algorithm and implement. | Medium | queued | 2026-12-21 |
| `INDONESIA_NIK` | Regex accepts any 16-digit number in Indonesian context; no province, birth-date or female day-offset validation. | `international/southeast-asia.ts`: regex `\b(\d{16})\b`; validator checks length and context only. | Verify Dukcapil NIK structure; add province list and date/offset validation. | Medium | queued | 2026-12-21 |
| `EMPLOYEE_ID`, `CONTRACT_REFERENCE`, `SUPPLIER_ID`, `RFQ_NUMBER` | Each identifier is defined in two pattern files; `allPatterns` includes both definitions. | `EMPLOYEE_ID`: `personal.ts` + `industries/hr.ts`; `CONTRACT_REFERENCE`: `industries/legal.ts` + `industries/procurement.ts`; `SUPPLIER_ID`: `industries/procurement.ts` + `industries/manufacturing.ts`; `RFQ_NUMBER`: `industries/manufacturing.ts` + `industries/procurement.ts`. | Inspect both definitions, confirm intended category ownership with maintainers, then de-duplicate in a dedicated PR with tests. | Medium | queued | 2026-12-21 |

`AUSTRALIAN_MEDICARE` was removed from this queue on 2026-12-21 after review:
the validator multiplies the first 8 digits by weights `1, 3, 7, 9, 1, 3, 7, 9`,
takes the sum modulo 10 and compares with the 9th digit; the 10th digit is the
issue number and does not take part. This matches the Australian Digital Health
Agency conformance profile (the pattern's header comment is imprecise, but the
checksum logic is correct).
