# Validator designs and synthetic test plans

Design notes for identifier validators in the OpenRedaction pattern coverage
workspace. Each section records the primary sources checked, the confirmed
rules, the implemented validator and regex behaviour, the synthetic test plan,
and open questions. Implementation status is recorded in the session log and the
handover.

Sources were consulted on 2026-12-22 and 2026-12-23. No real personal
identifiers are used in this document or in tests.

Status overview (2026-12-23): India PAN (`INDIAN_PAN`, `validatePAN`) is
implemented on the active branch in commit `d1e39fc`. `GERMAN_TAX_ID`,
`FRENCH_SOCIAL_SECURITY`, `INDIAN_EPIC`, `INDIAN_DRIVING_LICENSE`,
`INDIAN_PASSPORT`, `INDIAN_ABHA` and `INDIAN_UAN` are implemented on the active
branch in commit `2cbf423`. None of these changes is in `main` or a released
package yet. All tests use synthetic values only.

## India — PAN (Permanent Account Number)

Status: implemented on the active branch in commit `d1e39fc`
(`INDIAN_PAN`, `validatePAN`); not yet released. The validator and tests are in
`packages/core/src/validators/index.ts`,
`packages/core/src/patterns/international.ts` and
`packages/core/tests/pan-pattern.test.ts`.

### Primary sources

- Income Tax Department, Ministry of Finance, Government of India, FAQ "How
  PAN is formed and how it gets its unique identity?":
  <https://www.incometaxindia.gov.in/w/how-pan-is-formed-and-how-it-gets-its-unique-identity->
- TRACES (Income Tax Department), FAQ "(b) PAN" (last reviewed 31 March 2026):
  <https://traces61contents.tdscpc.gov.in/en/faq-general-pan.html>
- Income Tax Department, "FAQs on Permanent Account Number" (PDF):
  <https://www.incometaxindia.gov.in/documents/d/guest/faqs-on-permanent-account-number>

### Confirmed structure

PAN is ten alphanumeric characters in the form `AAAAA9999A`:

| Position | Rule |
| --- | --- |
| 1-3 | Alphabetic series running from `AAA` to `ZZZ`. |
| 4 | Holder status: `A` (Association of Persons), `B` (Body of Individuals), `C` (Company), `F` (Firm/LLP), `G` (Government Agency), `H` (Hindu Undivided Family), `J` (Artificial Juridical Person), `L` (Local Authority), `P` (Individual), `T` (Trust). |
| 5 | First letter of the surname for an individual, or first letter of the name for a non-individual holder. |
| 6-9 | Sequential number from `0001` to `9999` (not `0000`). |
| 10 | Alphabetic check character. |

### Check-character finding

Both the Income Tax Department FAQ and the TRACES FAQ state that the tenth
character is an alphabetic check character. Neither publishes the algorithm
that calculates it. No official algorithm was found in the primary sources.
Third-party implementations therefore verify the structure only; an unofficial
algorithm is not implemented here. The tenth character is checked as an
uppercase/lowercase ASCII letter (`[A-Z]`), not as a checksum.

### Validator design

- Normalise ASCII case to uppercase; accept the official uppercase format and
  lowercase text found in free-text documents. No primary source publishes an
  explicit case-sensitivity rule for free text.
- Require exactly ten characters matching
  `^[A-Z]{3}[ABCFGHJLPT][A-Z](?!0000)\d{4}[A-Z]$`.
- Reject values embedded in longer alphanumeric tokens (including GSTIN-like
  15-character values), values with spaces or hyphens inside, serial `0000`,
  invalid status letters, and wrong lengths.
- Detection requires nearby PAN, tax or India context:
  `\bpan\b`, `permanent account number`, `income tax` (with optional space or
  hyphen), `\btax\b`, `taxpayer`, `assessee`, or `india`/`indian`. Word
  boundaries stop `panel`, `pandemic` and `guidance` from unlocking the pattern.
- The check is structural. It cannot prove that the Income Tax Department
  issued the PAN, and it cannot detect a wrong tenth character.

### Synthetic test plan (implemented)

- Valid synthetic values covering every status letter `A B C F G H J L P T`,
  plus serial boundaries `0001` and `9999`.
- Lowercase spelling accepted and redacted.
- Every status letter outside the official list rejected (all 26 letters
  checked).
- Invalid shapes: serial `0000`, 9 and 11 characters, digits in the letter
  positions, letters in the serial, digit check character, separator
  characters, empty value.
- Context matrix: `PAN`, `Permanent Account Number`, `Income Tax`, `Indian`,
  `Tax ID`, `taxpayer`, `assessee`, punctuation, parentheses, lowercase,
  multiple values and line breaks. Negative context: missing context, `panel`,
  `pandemic`, `guidance`.
- Boundaries: adjacent letters, digits and underscores on both sides, and a
  PAN-shaped substring inside a 15-character GSTIN-like token.
- Integration: detection and redaction through `OpenRedaction` with
  `patterns: ["INDIAN_PAN"]` and in the `government` category.
- Resource check: 4,000 and 16,000 near-matching candidates; relative scaling
  must stay below 10x for 4x input. Verified with a bounded test command
  (256 MiB heap via `NODE_OPTIONS`, 30 s timeout); no absolute timings are
  recorded in the design.

### Known limitations and open questions

- The tenth-character check algorithm is not published. If the Income Tax
  Department or an authorised agency publishes it, add checksum validation in a
  later batch with new fixtures.
- Lowercase detection is a deliberate recall choice. Confirm whether
  maintainers prefer uppercase-only matching.
- International patterns are opt-in through `patterns` or `categories`; the
  default pattern set does not include `INDIAN_PAN`.
- GSTIN and other identifiers that embed a PAN need their own patterns and
  validation; PAN detection alone does not redact the surrounding identifier.

## Europe — GERMAN_TAX_ID (Steueridentifikationsnummer / IdNr)

Status: implemented on the working branch in commit `2cbf423`
(`GERMAN_TAX_ID`, `validateGermanTaxId`); not yet released. The pattern,
validator and 63 synthetic tests are in
`packages/core/src/patterns/international.ts`,
`packages/core/src/validators/index.ts` and
`packages/core/tests/german-tax-id-pattern.test.ts`. Owned by this agent after
the region split confirmed on 2026-12-22.

### Primary sources

- ELSTER / Bayerisches Landesamt für Steuern, "Prüfung der Steuer- und
  Steueridentifikationsnummer sowie der Ordnungskriterien bei der Grundsteuer",
  Stand 16 November 2026, section 2.2 (check-digit algorithm box on page 8):
  <https://download.elster.de/download/schnittstellen/Pruefung_der_Steuer_und_Steueridentifikatsnummer.pdf>
- Steueridentifikationsnummerverordnung (StIdV), § 1:
  <https://www.gesetze-im-internet.de/stidv/BJNR272610006.html>
- Abgabenordnung (AO), § 139b:
  <https://www.gesetze-im-internet.de/ao_1977/__139b.html>
- Bundeszentralamt für Steuern (BZSt), "Die Identifikationsnummer":
  <https://bzst.de/DE/Privatpersonen/SteuerlicheIdentifikationsnummer/steuerlicheidentifikationsnummer_node.html>
- BZSt sample notification letter (shows the printed grouping `99 999 999 999`):
  <https://www.bzst.de/SharedDocs/Downloads/DE/Muster_Mitteilungsschreiben_wasserzeichen.pdf?__blob=publicationFile&v=2>

### Confirmed rules

- The IdNr is eleven digits. The eleventh digit is a check digit calculated
  from positions 1-10.
- The first digit must not be `0`, except for test identification numbers
  (`Testidentifikationsnummern`). Test IDs are not personal identifiers and
  are not detected as real IdNr values.
- Among the first ten digits, exactly one digit appears twice or three times.
  All other digits appear at most once (ten digits total: one repeated twice
  with eight single digits, or one repeated three times with seven single
  digits).
- If three identical digits appear in positions 1-10, they must never stand at
  directly consecutive positions.
- Check digit algorithm (ELSTER IdNr algorithm; section 2.2, algorithm box on
  page 8):

  ```text
  product = 10
  for each digit d in positions 1..10:
    sum = (d + product) mod 10
    if sum == 0: sum = 10
    product = (2 * sum) mod 11
  check = 11 - product
  if check == 10: check = 0
  valid when check equals position 11
  ```

  The formula reproduces all six examples in ELSTER table 2-1, including the
  TestID `02476291358`. ELSTER states that the example IDs from the ITZ Bund
  concept must not be used for test or real transmissions; they are not used as
  test fixtures. New synthetic IDs were generated for the tests.
- ELSTER requires that a failed check-digit calculation must not reveal the
  correct check digit in an external error message. The validator returns only
  a boolean and never exposes a computed check digit.
- The BZSt sample letter prints the IdNr in groups of 2-3-3-3 digits separated
  by spaces (`99 999 999 999`). Contiguous 11-digit forms are also common.

### Implemented validator behaviour

- `validateGermanTaxId` accepts only contiguous 11 digits or the 2-3-3-3
  grouped form with inline whitespace (spaces, tabs, NBSP) between the official
  groups. Hyphens, dots, line breaks (CR, LF, U+2028, U+2029) and other
  separator placements are rejected by both the validator and the pattern.
- It rejects a leading `0`, enforces exactly one digit repeated two or three
  times among positions 1-10 with no other repetitions, and rejects three equal
  digits at directly consecutive positions.
- The internal, unexported helper `germanIdNrCheckDigit` applies the ELSTER
  MOD 10/11 algorithm over positions 1-10; the validator compares its result
  with position 11 and returns only `true` or `false`.
- Regex guards use a negative lookbehind and lookahead so a match cannot start
  or end inside a longer digit run, including 2-3-3-3 groups separated by
  repeated inline whitespace.
- Detection requires German or tax context matching `steuer`,
  `steuer-id`, `steueridentifikationsnummer`, `idnr`, `identifikationsnummer`,
  `lohnsteuer`, `elster`, `bzst`, `finanzamt`, `german`, `deutschland` or
  `tax` with word boundaries. `Steuernummer` alone does not unlock the pattern.

### Synthetic test plan (implemented)

- Six synthetic valid values generated with the formula: a repeated digit,
  repeated digit at both ends, repeated zero in the body (the check digit is not
  counted in the frequency rule), a triple spread across non-consecutive
  positions, a triple with two adjacent positions, and a value starting with 9
  with two adjacent 9s. ELSTER/ITZ example IDs are not fixtures.
- Reject a synthetic leading-zero value with a valid check digit, wrong check
  digits, a wrong check digit on a triple case, adjacent transposition, single
  body-digit change, two repeated digits, one digit four times, all digits
  distinct, three equal consecutive digits, wrong lengths, letters, hyphens,
  dots and empty values.
- Accept contiguous, spaced 2-3-3-3, tab and NBSP grouped forms; reject
  LF/CR/U+2028/U+2029 line breaks inside groups, wrong or arbitrary grouping,
  individually spaced digits and values with extra digits, letters or
  underscores on either side. The validator rejects the same separator
  placements as the pattern.
- Context matrix: `Steuer-ID`, `Steueridentifikationsnummer`, `IdNr`,
  `Identifikationsnummer`, `Finanzamt`, `ELSTER`, `BZSt`, `Lohnsteuer`,
  `German tax ID`, `Deutschland`, `Tax ID`, punctuation and multiple values.
  Negative context: missing context and `Steuernummer` only.
- Integration: redaction and availability in the `government` category.
- Resource check: 4,000 and 16,000 near-matching candidates that trigger the
  regex and validator but fail the check digit; relative scaling must stay
  below 10x for 4x input. Verified with a bounded command
  (`NODE_OPTIONS=--max-old-space-size=256`, 30 s timeout). No absolute times are
  reported.
- Existing tests: no test referenced `GERMAN_TAX_ID`; no fixture updates were
  needed.

### Limitations and open questions

- The check is syntactic and does not prove that the BZSt issued the number.
- Leading-zero test IDs are rejected as required by ELSTER and are not
  detected.
- Hyphens and dots are not accepted because no official evidence shows them as
  printed separators; confirm with maintainers if an official form uses them.
- `Steuernummer` alone is excluded from context; the context keyword set is
  conservative and pending maintainer confirmation.
- If a legitimate non-test IdNr with a leading zero is confirmed, the
  leading-zero rule needs review.

## Europe — FRENCH_SOCIAL_SECURITY (NIR / numéro de sécurité sociale)

Status: implemented on the working branch in commit `2cbf423`
(`FRENCH_SOCIAL_SECURITY`, `validateFrenchSocialSecurity`); not yet released.
The pattern, validator and 72 synthetic tests are in
`packages/core/src/patterns/international.ts`,
`packages/core/src/validators/index.ts` and
`packages/core/tests/french-social-security-pattern.test.ts`.

### Primary sources

- INSEE, "Identifiant d'individus : NIR" (official XML schema documentation,
  including NIR types and the check-key formula):
  <https://xml.insee.fr/schema/nir.html>
- INSEE, "Numéro d'inscription au répertoire" definition:
  <https://www.insee.fr/fr/metadonnees/definition/c1409>
- INSEE, "Comment est constitué mon Numéro d'Identification au répertoire
  (NIR) ?": <https://www.insee.fr/fr/information/1302169>
- INSEE, "Le Répertoire national d'identification des personnes physiques
  (RNIPP) au cœur de la vie administrative française" (2022):
  <https://www.insee.fr/fr/information/6665188>
- Service-Public.fr, "Que signifie le numéro de Sécurité sociale ?" (verified
  14 September 2026): <https://www.service-public.gouv.fr/particuliers/vosdroits/F33078>
- Assurance Maladie (Ameli), "Le numéro de sécurité sociale" (19 January 2026):
  <https://www.ameli.fr/assure/droits-demarches/principes/numero-securite-sociale>
- Ministère chargé des affaires sociales, Dématérialisation des Démarches
  Sociales, "Numéro de sécurité sociale (NIR)":
  <https://demat.social.gouv.fr/doc/referentiels/nir.html>
- Décret n° 82-103 du 22 janvier 1982, article 4, as quoted in the INSEE XML
  documentation.

### Confirmed structure

- The NIR has 13 characters and a 2-digit check key (15 characters with the
  key). INSEE's NIR XML type is `[0-9]{6}[0-9AB][0-9]{6}`; the NIR with key is
  `[0-9]{6}[0-9AB][0-9]{8}`.
- Positions: 1 = sex (1 male, 2 female in INSEE descriptions); 2-3 = last two
  digits of birth year; 4-5 = birth month, or a special code when unknown;
  6-10 = place of birth (five characters): metropolitan births use positions
  6-7 for the department (including 2A/2B for Corsica) and 8-10 for the commune;
  DOM births use positions 6-8 for the three-digit department (97x/98x) and
  9-10 for the commune; foreign-born births use 6-7 = 99 and 8-10 for the
  three-digit INSEE country code; 11-13 = order number; 14-15 = check key.
- Check key: the complement to 97 of the remainder of the 13-character NIR
  divided by 97: `key = 97 - (N mod 97)`, written on two digits (`01` to `97`).
  For Corsica, replace `A` or `B` with `0`, subtract `1,000,000` for `A` or
  `2,000,000` for `B`, then take the remainder. This is equivalent to treating
  `2A` as `19` and `2B` as `18` in the 13-digit number.
- The INSEE XML documentation gives worked examples: `278112B050002` with key
  `86`, `1211277131232` with key `50`, and `1510246102043` with key `25`.
  These were checked against the formula as a developer check; they are
  documentation examples, not detection fixtures.
- INSEE advises applications to treat the NIR as an opaque identifier rather
  than inferring personal characteristics from its structure. Sources also
  describe special month codes (for example 20-99 or 31-42/62/63 in different
  official or administrative references).

### Implemented validator behaviour

- `validateFrenchSocialSecurity` requires the full 15-character NIR with key.
  A bare 13-character body is not detected because the key is the main
  false-positive control and is present on official documents.
- It accepts only contiguous input or groups at the official boundaries,
  separated by inline whitespace and/or one optional hyphen (for example the
  INSEE example shape `1 21 12 77 131 232 - 50` and common printed forms such as
  `1 85 05 75 123 456 73`). Line breaks (CR, LF, U+2028, U+2029), dots,
  parentheses, arbitrary separator placements and individually spaced digits
  are rejected by both the validator and the pattern.
- The shape is the INSEE XML pattern `^[0-9]{6}[0-9AB][0-9]{8}$`. The key is
  computed as `97 - (N mod 97)` with the INSEE Corsica adjustment and compared
  with the final two digits; the validator returns only `true` or `false` and
  never exposes the correct key.
- Leading digits other than 1/2 and special month codes are not validated or
  restricted. The INSEE schema's `[0-9AB]` is enforced literally at position 7:
  only digits or the letters `A`/`B` are accepted there; `2A`/`2B` are accepted,
  and whether to narrow department letters to `2A`/`2B` remains an open
  question.
- Regex guards prevent partial captures inside longer digit runs and avoid
  joining groups across line breaks. Detection requires French or
  social-security context: `NIR`, `sécurité sociale`, `social security`,
  `numéro de sécurité`, `INSEE`, `CPAM`, `Ameli`, `assurance maladie`,
  `caisse primaire`, `French`, `France` or `français`.

### Synthetic test plan (implemented)

- Synthetic 15-character bodies with valid keys: metropolitan, Corsica `2A`,
  Corsica `2B`, overseas department 971, foreign-born 99, special month 20 and
  a schema-letter `A` in position 7. Values were generated for these tests; the
  INSEE documentation examples are not fixtures.
- Accept contiguous and grouped forms: spaces, NBSP, hyphen before the key,
  hyphens between all groups, lowercase `a`/`b` (both asserted); reject dot
  separators, individually spaced digits, hyphens inside groups,
  CR/LF/U+2028/U+2029 line breaks inside groups, spaces only and empty values.
- Reject wrong keys, key `00`, key `98`, 13/14/16-digit values, letters in
  wrong positions, and lowercase/uppercase `A`/`B` outside position 7.
- Context matrix: `NIR`, `Numéro de sécurité sociale`, accentless
  `Securite sociale`, English label, `INSEE`, `CPAM`, `Ameli`, `France`,
  punctuation, multiple values and line breaks across separate numbers.
  Negative context: missing context and `nirvana` (word boundary).
- Near-match corpus: six arbitrary 15-digit values with invalid keys in NIR
  context are not detected, showing the key check reduces false positives.
- Boundaries: prefix/suffix digits, letters and underscores; leading/trailing
  grouped digits with spaces or hyphens; adjacent letters; LF/CR/U+2028/U+2029
  line breaks inside grouped digits; invalid department letter.
- Integration: redaction and availability in the `government` category.
- Resource check: 2,000 and 8,000 near-matching candidates with invalid keys;
  relative scaling must stay below 10x for 4x input. Verified with a bounded
  command (`NODE_OPTIONS=--max-old-space-size=256`, 30 s timeout). No absolute
  times are reported.
- Existing tests: no test referenced `FRENCH_SOCIAL_SECURITY`; no fixture
  updates were needed.

### Limitations and open questions

- The check proves only the INSEE shape and key; it does not prove that INSEE
  issued the number.
- Provisional NIRs with leading digits other than 1/2 remain an open question;
  the implementation does not enforce `^[12]`. Which official source defines
  them and whether they should be detected need maintainer confirmation.
- Special month codes remain an open question; INSEE's XML schema allows any
  digits, and the implementation leaves month values unvalidated.
- Department letters: the implementation follows the INSEE XML `[0-9AB]`
  allowance literally at position 7; confirm whether `2A`/`2B` only should be
  enforced.
- Context is required by design because the key rejects about 96% of arbitrary
  15-digit strings; confirm this choice with maintainers.
- Only inline whitespace and hyphens are accepted as separators; dots,
  parentheses and line-crossing groups are not covered.

## India — INDIAN_EPIC (Elector Photo Identity Card / Voter ID)

Status: implemented on the working branch in commit `2cbf423`
(`INDIAN_EPIC`, `validateIndianEPIC`); not yet released. Tests are in
`packages/core/tests/india-identifiers.test.ts`.

### Primary sources

- Election Commission of India, Manual on Electoral Rolls (2023), section
  14.4.1:
  <https://www.eci.gov.in/eci-backend/public/api/download?url=LMAhAK6sOPBp%2FNFF0iRfXbEB1EVSLT41NNLRjYNJJP1KivrUxbfqkDatmHy12e%2FzVx8fLfn2ReU7TfrqYobgImepSLHhDs6QMUfhXEGDDAHYzYuVrmdB19m1Nmp2WSGsImRtTgTRO1MFNU4n9O%2ByX3x0GJT8BBOykpekme9tfO1Y7lGP%2Bxeg9RmW2N9UqFTF>

### Confirmed structure

- Ten characters: three letters (Functional Unique Serial Number code for the
  Assembly Constituency) + six-digit running serial + one check digit.
- The Election Commission of India does not publish the check-digit algorithm
  or the FUSN letter ranges. Older cards can carry superseded or non-standard
  numbers.

### Implemented behaviour

- `validateIndianEPIC` checks `^[A-Z]{3}\d{7}$` after uppercasing; the pattern
  matches `\b([A-Z]{3}\d{7})\b` case-insensitively and rejects matches inside
  longer alphanumeric tokens. Spaces, hyphens and letters in the serial are not
  accepted.
- Detection requires a labeled EPIC (`EPIC No.`, `EPIC number/card/ID`,
  `EPIC:` or `EPIC=`), photo identity card, voter/elector, Election Commission,
  India(n) or Hindi `मतदाता` context. Unlabeled `epic`/`EPIC` is not accepted
  as context, so ordinary prose such as "an epic movie" and unrelated acronyms
  such as "EPIC GAMES" do not unlock the pattern.

### Synthetic tests

- Validator accepts synthetic uppercase values and lowercase spelling; rejects
  six-digit and eight-digit serials, two or four letters, a letter in the
  serial, hyphenated or spaced values and empty input.
- Detection covers labeled EPIC/voter/elector/Election Commission/Indian/Hindi
  context, lowercase values, punctuation, multiple values, line breaks,
  redaction, government-category availability, missing context, unlabeled
  lowercase/uppercase `epic` and `EPIC GAMES`, malformed shapes, hyphen-digit
  continuations, and prefix/suffix letters, digits and underscores.
- Bounded relative-scaling check: 2,000 and 8,000 non-context candidates;
  verified with a 256 MiB heap and 30 s timeout.

### Limitations and open questions

- Format check only: the check digit and FUSN ranges cannot be validated
  without an official algorithm, and issuance is not proven.
- Older cards with superseded or non-standard numbers are not covered.
- Spaces or hyphens inside an EPIC are not accepted.

## India — INDIAN_DRIVING_LICENSE

Status: implemented on the working branch in commit `2cbf423`
(`INDIAN_DRIVING_LICENSE`, `validateIndianDrivingLicense`); not yet released.
Tests are in `packages/core/tests/india-identifiers.test.ts`.

### Primary sources

- Ministry of Road Transport and Highways (MoRTH), "Required data elements for
  driver's license card (first issuance)" (2021), field 6 (DL number):
  <https://cdnbbsr.s3waas.gov.in/s3d30960ce77e83d896503d43ba249caf7/uploads/2021/10/2021111160.pdf>
- Parivahan, "Know Your Driving Licence Status" (entry format note):
  <https://parivahan.gov.in/rcdlstatus/?pur_cd=101>
- Parivahan, "About us":
  <https://parivahan.gov.in/parivahan//en/content/about-us>

### Confirmed structure

- Current national format: 16 alphanumeric characters — two-letter state code
  + two-character authority code + issue type `N`/`R`/`D` + four-digit issue
  year + six-digit running serial + one check digit. The printed VIZ layout
  uses two hyphens: `SCACN-yyyy-123456C`.
- Legacy Sarathi entry format: `SS RR YYYY NNNNNNN` — two-letter state code +
  two-digit RTO code + four-digit year + seven-digit serial (15 digits). The
  Parivahan entry note accepts the forms `SS-RRYYYYNNNNNNN` (hyphen after the
  state code) and `SSRR YYYYNNNNNNN` (space after the RTO code).
- Older state-specific formats exist. The checksum algorithm is not given in
  the cited MoRTH document.

### Implemented behaviour

- `validateIndianDrivingLicense` accepts the legacy contiguous 15-digit form,
  the official legacy hyphen and inline-whitespace forms, the current
  16-character contiguous form, and the printed VIZ `SCACN-yyyy-123456C` form.
  Other separator placements (multiple hyphens, a hyphen after the RTO code, a
  space after the state code) are rejected. State codes, authority codes and
  issue years are not validated semantically.
- The checksum digit is checked as a digit only; the algorithm is not
  published.
- The pattern is case-insensitive and accepts the same formats. Detection
  requires driving licence, driver's licence, driving permit, motor driving,
  Parivahan, Sarathi, RTO, a DL label (`DL No.`, `DL Number`, `DL:`, etc.) or
  India(n) context. A bare `DL-...` value does not unlock the pattern on its
  own. A value followed by a hyphen or inline whitespace and further digits is
  not matched (boundary guard).

### Synthetic tests

- Validator accepts legacy contiguous, legacy hyphen/space/NBSP forms, current
  contiguous values with `N`, `R` and `D`, authority letters, VIZ forms and
  lowercase; rejects 14- and 16-character legacy values, wrong issue type,
  missing or letter check digits, multiple hyphens, hyphen after the RTO code,
  space after the state code, letters in the serial, digit state codes and
  empty input.
- Detection covers all supported formats with driving-licence, DL-label,
  Parivahan, Sarathi, RTO, Indian and lowercase contexts; multiple values;
  punctuation; line breaks; redaction; government-category availability;
  missing context; the bare `DL-1420110012345` value (not detected without
  context); malformed values; LF/CR/U+2028/U+2029 separators; and prefix/suffix
  letters, digits, underscores, trailing digits and hyphen-digit continuations.
- Bounded relative-scaling check: 2,000 and 8,000 non-context candidates;
  verified with a 256 MiB heap and 30 s timeout.

### Limitations and open questions

- The checksum algorithm is unpublished; the final digit is structural only.
- Older state-specific DL formats are not covered. State/authority codes and
  years are not validated semantically.
- Only the official separator placements documented by MoRTH/Parivahan are
  accepted; confirm whether any other official separator form exists.
- A `DL-...` value without another context word is not detected by design.

## India — INDIAN_PASSPORT

Status: implemented on the working branch in commit `2cbf423`
(`INDIAN_PASSPORT`, `validateIndianPassport`); not yet released. Tests are in
`packages/core/tests/india-identifiers.test.ts`.

### Primary sources

- Embassy of India, Yerevan, registration form for Indian nationals (field
  format one letter followed by seven digits):
  <https://eoiyerevan.gov.in/registration-indian-nationals.php>
- BRIC BioE3 form (format one letter + seven digits):
  <https://bric.nic.in/bioe3challenge/index.php>
- Passport Seva, ePassport FAQ (no passport-number format specification):
  <https://portal2.passportindia.gov.in/AppOnlineProject/online/faqEPassport>

### Confirmed structure and limitation

- Eight characters: one uppercase letter followed by seven digits (for example
  the shape `K1234567`); no public checksum.
- MEA/Passport Seva does not publish an explicit passport-number format page;
  the format is confirmed from government receiving forms. A two-letter plus
  six-digit e-passport format reported in press coverage (2025) has no official
  MEA specification found and is not accepted.

### Implemented behaviour

- `validateIndianPassport` checks `^[A-Z]\d{7}$` after uppercasing. The pattern
  matches `\b([A-Z]\d{7})\b` case-insensitively and rejects partial matches
  inside longer alphanumeric tokens (including three-letter-plus-seven-digit
  tokens) and values with separators.
- Detection requires passport, travel document or Hindi `पासपोर्ट` context.
  The country name alone is not accepted.

### Synthetic tests

- Validator accepts synthetic one-letter-plus-seven-digit values and lowercase;
  rejects six or eight digits, digits only, two letters plus six or seven
  digits, a letter in the digits, hyphenated values and empty input.
- Detection covers passport, Passport No., Passport Seva, Indian passport,
  travel document, Hindi and lowercase contexts; multiple values; punctuation;
  line breaks; redaction; government-category availability; missing context;
  India alone; the reported two-letter e-passport format; malformed shapes; and
  prefix/suffix letters, digits, underscores and hyphen-digit continuations.
- Bounded relative-scaling check: 2,000 and 8,000 non-context candidates;
  verified with a 256 MiB heap and 30 s timeout.

### Limitations and open questions

- Structural check only; no public checksum and no proof of MEA or Passport
  Seva issuance. A value followed by a hyphen or inline whitespace and further
  digits is not matched (boundary guard).
- The two-letter plus six-digit e-passport format can be added only if an
  official MEA/Passport Seva specification is published.
- Passport context is required; confirm whether the keyword set needs more
  Indian-language terms.

## India — INDIAN_ABHA (Ayushman Bharat Health Account number)

Status: implemented on the working branch in commit `2cbf423`
(`INDIAN_ABHA`, `validateIndianABHA`); not yet released. Tests are in
`packages/core/tests/india-identifiers.test.ts`.

### Primary sources

- Ayushman Bharat Digital Mission (ABDM), ABHA FAQ:
  <https://abdm.gov.in/faq/abhanumber> and
  <https://abha.abdm.gov.in/abha/v3/faq>
- ABDM, ABHA presentation (example display grouping `0000-1111-2222-33`):
  <https://abdm.gov.in/strapicms/uploads/ABHA_v3_0dd1a68b06_76d7c2e2fc.pdf>
- ABDM, ABHA V3 API integrator guide (2-4-4-4 examples such as
  `91-1601-4548-XXXX`):
  <https://sandboxcms.abdm.gov.in/uploads/ABDM_ABHA_V3_AP_Is_V1_31_07_2025_869ab8cda9.pdf>
- National Health Authority, "ABDM — For Citizens":
  <https://abdm.gov.in/citizens>

### Confirmed structure

- ABHA is a random 14-digit number. No checksum or internal structure is
  published. Display grouping varies: the ABDM presentation uses 4-4-4-2 and
  the ABHA V3 integrator guide uses 2-4-4-4; the number is also shown
  contiguous.
- ABHA address (for example `name@abdm`) is a separate self-chosen alias.

### Implemented behaviour

- `validateIndianABHA` accepts contiguous 14 digits, 2-4-4-4 or 4-4-4-2
  groups with a single inline space/NBSP or hyphen between groups, and checks
  the 14-digit shape only.
- The regex accepts the same forms. Repeated separators, spaces around
  hyphens, other groupings (for example 3-4-4-3), dots and line breaks (CR, LF,
  U+2028, U+2029) are rejected by both the validator and the pattern.
  Lookaround guards reject captures inside longer digit runs or hyphen/space
  digit continuations.
- The 91 prefix seen in API samples is not enforced because the ABDM FAQ
  describes the number as a random 14-digit number.
- Detection requires ABHA, Ayushman Bharat, ABDM, NHA, health account, health
  ID or digital health context.

### Synthetic tests

- Validator accepts synthetic 14-digit values and the official grouped forms
  (2-4-4-4, 4-4-4-2, spaces, hyphens, NBSP); rejects 12/13/15/16 digits,
  letters, dot separators, spaces around hyphens, double hyphens, double
  spaces, U+2028 line separators and empty/spaces-only input.
- Detection covers ABHA and Ayushman Bharat/ABDM/NHA/digital-health/health
  account contexts, ABHA address suffix `@abdm`, contiguous and grouped forms,
  lowercase label, punctuation, multiple values, line breaks, redaction,
  government-category availability, missing context, a word ending in `abha`,
  wrong lengths, 3-4-4-3 grouping, dots, spaces around hyphens, double hyphens,
  extra grouped digits, LF/CR/U+2028/U+2029 line breaks inside a grouped value,
  letters and prefix/suffix boundaries.
- Bounded relative-scaling check: 2,000 and 8,000 non-context candidates;
  verified with a 256 MiB heap and 30 s timeout.

### Limitations and open questions

- No published checksum; any 14-digit string near matching context can be
  detected, and validation cannot prove ABHA issuance.
- Confirm with ABDM/NHA whether the 91 prefix or any checksum is required.
- Other display groupings and the separate ABHA address alias are not covered.

## India — INDIAN_UAN (EPFO Universal Account Number)

Status: implemented on the working branch in commit `2cbf423` (`INDIAN_UAN`,
`validateIndianUAN`); not yet released. Tests are in
`packages/core/tests/india-identifiers.test.ts`.

### Primary sources

- Employees' Provident Fund Organisation (EPFO), FAQ (questions on UAN format
  and definition):
  <https://www.epfindia.gov.in/site_en/FAQ.php>
- EPFO, FAQ portal: <https://www.epfo.gov.in/faq-epfo>
- EPFO, UAN 2.0 user manual (2026):
  <https://pmvbry.epfindia.gov.in/wp-content/uploads/2026/01/UserManual_UAN2.0.pdf>

### Confirmed structure and checksum finding

- Current EPFO FAQ describes the UAN as a 12-digit number and gives no internal
  structure or checksum.
- Copies of an older 2014 EPFO employer KYC file-structure manual state that the
  UAN must follow the Verhoeff algorithm and include the example
  `100015374649`, which passes standard Verhoeff. Current official EPFO PDFs
  returned HTTP 403 to the research tools, and no current official
  specification of a Verhoeff check was located. The checksum is therefore not
  enforced.

### Implemented behaviour

- `validateIndianUAN` checks `^\d{12}$` only; contiguous digits are required
  and separators are rejected.
- The pattern matches `\b(\d{12})\b`; grouped forms such as `1234 5678 9012`
  are not accepted. Detection requires UAN, Universal Account, EPFO, EPF,
  provident fund or PF context.

### Synthetic tests

- Validator accepts synthetic 12-digit values; rejects 10, 11, 13 and 14
  digits, letters, spaces, hyphens, dots and empty input.
- Detection covers UAN, Universal Account Number, EPFO, EPF, Provident Fund,
  PF and lowercase contexts; multiple values; punctuation; line breaks;
  redaction; government-category availability; missing context; a word ending in
  `uan`; wrong lengths; grouped/hyphenated/dotted values; letters; and
  prefix/suffix boundaries plus hyphen-digit continuations.
- Bounded relative-scaling check: 2,000 and 8,000 non-context candidates;
  verified with a 256 MiB heap and 30 s timeout.

### Limitations and open questions

- No checksum is enforced because no current official specification was found.
  Confirm with EPFO whether UANs use a Verhoeff check digit; if an official
  current specification is published, add checksum validation with new
  synthetic fixtures.
- Grouped UAN display forms are not covered; check whether they are officially
  used.
- A bare 12-digit number without UAN/EPFO/PF context is not detected. A value
  followed by a hyphen or inline whitespace and further digits is not matched
  (boundary guard).
