# Validator designs and synthetic test plans

Design notes for identifier validators in the OpenRedaction pattern coverage
workspace. Each section records the primary sources checked, the confirmed
rules, the implemented validator and regex behaviour, the synthetic test plan,
and open questions. Implementation status is recorded in the session log and the
handover.

Sources were consulted on 2026-12-22, 2026-12-23, 2026-12-24, 2026-12-25 and
2026-12-26. No real personal identifiers are used in this document or in
tests.

Status overview (2026-12-27): India PAN (`INDIAN_PAN`, `validatePAN`) is
implemented on the active branch in commit `d1e39fc`. `GERMAN_TAX_ID`,
`FRENCH_SOCIAL_SECURITY`, `INDIAN_EPIC`, `INDIAN_DRIVING_LICENSE`,
`INDIAN_PASSPORT`, `INDIAN_ABHA` and `INDIAN_UAN` are implemented on the active
branch in commit `2cbf423`, with audit follow-up `a567404`. `DUTCH_BSN`,
`POLISH_PESEL` and `SPANISH_DNI` are implemented in commit `bed3f8f`.
`ITALIAN_FISCAL_CODE` (`validateItalianFiscalCode`) and
`BULGARIAN_PERSONAL_NUMBER` (`validateBulgarianEGN`) are implemented in the
2026-12-25 batch. `HUNGARIAN_TAX_ID` (`validateHungarianTaxId`) and
`RUSSIAN_SNILS` (`validateRussianSNILS`) are implemented in the 2026-12-27
batch with 175 synthetic tests (83 and 92). The Italy 11-digit provisional
numeric form remains an open scope question. `CZECH_NATIONAL_ID` and
`ROMANIAN_CNP` remain design-only pending official-source conflicts and
maintainer decisions (see `missing-identifiers.md`).
None of these changes is in `main` or a released package yet. All tests use
synthetic values only.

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
(`GERMAN_TAX_ID`, `validateGermanTaxId`), with audit follow-up `a567404`; not
yet released. The pattern, validator and 68 synthetic tests are in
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
The pattern, validator and 77 synthetic tests are in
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

## Europe — DUTCH_BSN (Burgerservicenummer)

Status: implemented in commit `bed3f8f` (`DUTCH_BSN`, `validateDutchBSN`); not
yet released. The pattern, validator and 72 synthetic tests are in
`packages/core/src/patterns/international.ts`,
`packages/core/src/validators/index.ts` and
`packages/core/tests/dutch-bsn-pattern.test.ts`. The leading-zero factual
question was closed on 2026-12-26 from official sources.

### Primary sources

- RvIG, "Logisch Ontwerp BSN 2025.Q4" (11 November 2025; BSN length 8..9,
  padding to 9 digits and the 11-proof; footnote 22):
  <https://rvig.nl/sites/default/files/2025-11/Logisch%20Ontwerp%20BSN%202025.Q4.pdf>
- NederlandWereldwijd, "Wat is een BSN?" (notes that a BSN can begin with one
  or more zeros): <https://www.nederlandwereldwijd.nl/bsn/wat-is-bsn>
- Rijksoverheid, "Hoe kom ik aan een burgerservicenummer (BSN)?":
  <https://www.rijksoverheid.nl/onderwerpen/privacy-en-persoonsgegevens/vraag-en-antwoord/hoe-kom-ik-aan-een-burgerservicenummer-bsn>
- Belastingdienst, "Gegevens voor de aangifte loonheffingen 2026", version 3.1
  (1 July 2026; LH9861T62FD; leading-zero padding, first three positions not
  all zero and the 11-proof):
  <https://download.belastingdienst.nl/belastingdienst/docs/gegevens_aangifte_loonheffingen_2026_lh9861t62fd.pdf>
- Belastingdienst, "Burgerservicenummer":
  <https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/aangifte_doen/praktische_informatie/burgerservicenummer>

### Confirmed rules and resolution of the leading-zero conflict

- A BSN has 9 digits in exchange and display form. Dutch sources describe
  8-digit values that are padded with a leading zero to 9 digits; official
  pages also state that a BSN can begin with one or more zeros.
- The first three digits must contain a non-zero digit. An all-zero `000`
  prefix is rejected, following the Belastingdienst 2026 specification.
- The 11-proof uses weights `9, 8, 7, 6, 5, 4, 3, 2, -1` on the nine digits;
  the weighted sum must be divisible by 11.
- RvIG LO BSN 2025.Q4 gives length 8..9 and footnote 22 says an 8-digit BSN
  receives a leading zero in the 11-proof; NederlandWereldwijd says a BSN can
  begin with one or more zeros; Belastingdienst version 3.1 requires 9 digits
  with left-padding and at least one non-zero among the first three positions.
- The 2026-12-24 assignment brief said "leading zero rejected". The official
  sources settle the question in the other direction, and the implementation
  follows them: leading-zero BSNs are accepted when the 11-proof passes and
  the first three digits are not all zero. The factual question was closed on
  2026-12-26; no maintainer decision remains.

### Implemented validator behaviour

- `validateDutchBSN` accepts only exact 9 contiguous digits, rejects the
  `000` prefix, and checks the 11-proof. It returns only `true` or `false`.
- Separators (spaces, hyphens, dots), line breaks and 8- or 10-digit values
  are rejected by both validator and pattern. An 8-digit unpadded value is not
  detected; only the 9-digit padded form is covered.
- Regex guards reject captures inside longer digit runs and separator-plus-digit
  continuations (including leading/trailing grouped digits).
- Detection requires BSN, burgerservicenummer, burger service nummer,
  sofinummer, Dutch, Netherlands, Nederland(s), Belastingdienst, RvIG, SVB or
  citizen service number context. Unrelated words containing `bsn` or
  `burger` do not unlock the pattern.

### Synthetic test plan (implemented)

- Valid synthetic values satisfying the 11-proof: double-leading-zero,
  one-leading-zero, sequential, repeated-digit and high-digit values,
  including check digit zero. Official documentation examples are not
  fixtures.
- Reject wrong check digit, single-digit change, adjacent transposition,
  body remainder 10, `000` prefix, all zeros, 8/10/12 digits, letters, spaces,
  hyphens, dots, CR/LF/U+2028/U+2029 line separators and empty input.
- Context matrix: BSN, burgerservicenummer, Dutch citizen service number,
  Netherlands, Nederland, Belastingdienst, RvIG and SVB; multiple values,
  punctuation and line breaks; negative context without a keyword, words
  ending in `burger` and words containing `bsn`.
- Boundaries: prefix/suffix digits, letters and underscores; grouped leading
  and trailing digits; hyphen or space plus digit continuation.
- Integration: redaction and `government` category availability.
- Resource check: 2,000 and 8,000 near-matching BSN candidates with invalid
  11-proofs; relative scaling below 10x for 4x input. Verified with the
  bounded command (`NODE_OPTIONS=--max-old-space-size=256`, 30 s timeout). No
  absolute times are reported.

### Limitations and open questions

- The check proves only shape, prefix and 11-proof; it does not prove that the
  RvIG or Belastingdienst issued the number.
- Leading zeros are settled from official sources (2026-12-26); no maintainer
  confirmation is needed. If an official source later changes the display rule,
  revisit the pattern and tests.
- Only the contiguous 9-digit form is covered; 8-digit unpadded values and any
  printed separators are not detected.
- The context keyword set includes `SVB` and `sofinummer`; confirm with
  maintainers whether these are too broad or insufficient.

## Europe — POLISH_PESEL (Powszechny Elektroniczny System Ewidencji Ludności)

Status: implemented in commit `bed3f8f` (`POLISH_PESEL`, `validatePolishPESEL`);
not yet released. The pattern, validator and 89 synthetic tests are in
`packages/core/src/patterns/international.ts`,
`packages/core/src/validators/index.ts` and
`packages/core/tests/polish-pesel-pattern.test.ts`.

### Primary sources

- gov.pl, "Czym jest numer PESEL" (updated 18 March 2026; five century month
  offsets, checksum weights and real-date requirement):
  <https://www.gov.pl/web/gov/czym-jest-numer-pesel>
- Ministry of Digitalisation, "Rejestr PESEL":
  <https://www.gov.pl/web/cyfryzacja/rejestr-pesel>
- Act on the population register (consolidated text, Dz.U. 2025 poz. 274):
  <https://dziennikustaw.gov.pl/D2025000027401.pdf>
- Act on the population register (consolidated text, Dz.U. 2026 poz. 384,
  20 March 2026; article 15(2)(2)):
  <https://dziennikustaw.gov.pl/D2026000038401.pdf>
- Regulation of the Minister of Internal Affairs of 4 January 2012 on
  assigning or changing the PESEL number, section 7
  (check-digit rule; consolidated text Dz.U. 2015 poz. 1984):
  <https://api.sejm.gov.pl/eli/acts/DU/2015/1984/text.html>
- gov.pl teaching attachment (five century offsets):
  <https://www.gov.pl/attachment/f5fea545-7a8f-4fd0-bfc8-59b533709ec9>

### Confirmed rules and century-offset discrepancy

- A PESEL has 11 digits: YY, encoded month, DD, a four-digit serial with the
  sex digit last among the first 10 digits, and a check digit.
- The month code carries the century offset: +80 for 1800-1899, +0 for
  1900-1999, +20 for 2000-2099, +40 for 2100-2199 and +60 for 2200-2299.
- The encoded date must be a real Gregorian date, including leap-year rules.
- Checksum weights are `1, 3, 7, 9, 1, 3, 7, 9, 1, 3` over the first 10 digits.
  The check digit is `(10 - (weighted sum mod 10)) mod 10`.
- The consolidated Act (Dz.U. 2026 poz. 384, article 15(2)(2)) lists three
  century ranges: 1800-1899 (+80), 1900-1999 (+0) and 2000-2099 (+20). The
  gov.pl service page updated 18 March 2026 and its teaching attachment list
  five offsets, adding 2100-2199 (+40) and 2200-2299 (+60). The 2026-12-26
  source check found no official reconciliation. The implementation accepts
  the five gov.pl offsets; this discrepancy remains an open question.
- The check-digit regulation is the Regulation of 4 January 2012 (consolidated
  Dz.U. 2015 poz. 1984), section 7. It gives the check digit only. The
  2026-12-25 reference to a "Regulation of 29 January 2015" was incorrect and
  was corrected on 2026-12-26.

### Implemented validator behaviour

- `validatePolishPESEL` requires 11 contiguous digits, decodes the five month
  offsets, checks the real calendar date and leap years, and verifies the
  checksum. It returns only `true` or `false`.
- Invalid month codes (including 00, 13, 20, 33, 40, 53, 60, 73, 80, 93 and
  99), invalid days (00, 32, 31 April, 30 February and 29 February in 1900,
  2100 and 2200) are rejected even when the checksum is valid.
- Separators (spaces, hyphens, dots), line breaks, 10/12 digits and letters
  are rejected by both validator and pattern.
- Regex guards reject captures inside longer digit runs and separator-plus-digit
  continuations.
- Detection requires PESEL, Polish, Poland, Polska, or `Ewidencji Ludności`
  (including the full registry name when its suffix is inside the context
  window). Words containing `pesel` do not unlock the pattern.

### Synthetic test plan (implemented)

- Valid synthetic values covering all five offsets, century boundaries 1800,
  1900, 1999, 2000 and boundary centuries 2100/2200, and leap days in 1896 and
  2004.
- Reject wrong check digits, changed tenth digit, every invalid month-code
  group listed above, day 00/32, month-specific impossible dates, 29 February
  in non-leap years (1900, 2100, 2200), 10/12 digits, letters, separators,
  line breaks (CR/LF/U+2028/U+2029) and empty input.
- Context matrix: PESEL label, numer PESEL, Polish PESEL, Poland, Polska, full
  registry name, lowercase label; multiple values, punctuation and line
  breaks; negative context without a keyword and words containing `pesel`.
- Boundaries: prefix/suffix digits, letters and underscores; grouped leading
  and trailing digits; hyphen or space plus digit continuation.
- Integration: redaction and `government` category availability.
- Resource check: 2,000 and 8,000 near-matching PESEL candidates with invalid
  checksums; relative scaling below 10x for 4x input, verified with the
  bounded command (`NODE_OPTIONS=--max-old-space-size=256`, 30 s timeout).
  No absolute times are reported.

### Limitations and open questions

- The check proves only format, calendar date and checksum; it does not prove
  that a Polish authority issued the number.
- The Act-versus-gov.pl century-offset discrepancy needs maintainer
  confirmation (official sources still differ; checked 2026-12-26): keep the
  five gov.pl offsets (current behaviour) or restrict to the Act's three
  ranges.
- Serial and sex-digit semantics are not validated beyond their role in the
  checksum. Only contiguous 11 digits are covered.

## Europe — SPANISH_DNI (DNI, NIE and personal NIF)

Status: implemented in commit `bed3f8f` (`SPANISH_DNI`, `validateSpanishDNI`);
not yet released. The pattern, validator and 84 synthetic tests are in
`packages/core/src/patterns/international.ts`,
`packages/core/src/validators/index.ts` and
`packages/core/tests/spanish-nif-nie-pattern.test.ts`.

### Primary sources

- Ministerio del Interior, "Cálculo del dígito de control del NIF/NIE"
  (mod-23 table, DNI/NIE format and X/Y/Z mapping):
  <https://www.interior.gob.es/opencms/es/servicios-al-ciudadano/tramites-y-gestiones/dni/calculo-del-digito-de-control-del-nif-nie>
- Agencia Tributaria, Modelo 036, "Composición del NIF de personas físicas"
  (DNI 9 characters and leading zeros, X/Y/Z NIE, K/L/M special NIFs and
  legacy 10-character NIEs):
  <https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/guia-practica-cumplimentacion-modelo-censal-036/anexos/anexo-01-solicitud-nif-documentacion-aportar/informacion-sobre-numero-identificacion-fiscal/composicion-nif/personas-fisicas.html>
- Agencia Tributaria, "Identificarte mediante número DNI/NIE" (no spaces or
  hyphens):
  <https://sede.agenciatributaria.gob.es/Sede/ayuda/consultas-informaticas/firma-digital-sistema-clave-pin-tecnica/identificarte-mediante-numero-dni-nie-contraste.html>

### Confirmed rules

- DNI: 8 digits plus a control letter; leading zeros are allowed. NIE: X, Y
  or Z plus 7 digits plus a control letter.
- Control letter: take the numeric part modulo 23 (X/Y/Z map to 0/1/2) and
  index the table `TRWAGMYFPDXBNJZSQVHLCKE`.
- Official forms are contiguous; spaces, hyphens and dots are not accepted.
- K/L/M special NIFs for children and legacy 10-character NIEs exist in
  official AEAT guidance but are outside the DNI/NIE validator scope.

### Implemented validator behaviour

- `validateSpanishDNI` uppercases the value, checks DNI or NIE shape, maps
  X/Y/Z to 0/1/2, applies the mod-23 table and returns only `true` or
  `false`.
- Lowercase spellings are accepted and validated after uppercasing; detection
  returns the original text span.
- The pattern accepts only contiguous 8 digits plus letter or X/Y/Z plus 7
  digits plus letter. Spaces, hyphens, dots, line breaks, 7-digit DNI values,
  9-digit DNI values, K/L/M NIFs and legacy 10-character NIEs are not
  detected.
- Regex guards reject captures inside longer tokens and separator-plus-digit
  continuations.
- Detection requires DNI, NIE, NIF, Documento Nacional de Identidad, Número de
  Identidad de Extranjero, Número de Identificación Fiscal, identificación
  fiscal, Spanish, Spain, España, español(a), Ministerio del Interior or
  Agencia Tributaria context. `NIFTY` does not unlock the pattern.
- The previous `SPANISH_DNI` pattern was permissive and accepted separated
  forms without context; the hardened pattern requires context and rejects
  separators. This behaviour change is recorded for maintainer review.

### Synthetic test plan (implemented)

- Synthetic DNI and NIE values with valid control letters, including leading
  zeros, X/Y/Z prefixes, lowercase spellings and an all-zero-leading DNI.
- Reject wrong DNI/NIE control letters, letters outside the table, 7 digits
  without a prefix, 9 digits plus letter, no letter, legacy 10-character NIE,
  too many digits, two-letter prefix, hyphens/spaces/dots, CR/LF/U+2028/U+2029
  line breaks, K/L/M special NIFs and empty input.
- Context matrix: DNI, NIE, NIF labels, full Spanish names, identificación
  fiscal, Spanish, Spain, Ministerio del Interior, Agencia Tributaria,
  lowercase label/value; multiple values, punctuation and line breaks;
  negative context without a keyword and `NIFTY`.
- Boundaries: prefix/suffix digits and letters, underscores, grouped digits,
  hyphen or space digit continuation, and NIE-specific variants.
- Integration: redaction and `government` category availability.
- Resource check: 2,000 and 8,000 near-matching DNI candidates with invalid
  control letters; relative scaling below 10x for 4x input, verified with the
  bounded command (`NODE_OPTIONS=--max-old-space-size=256`, 30 s timeout).
  No absolute times are reported.

### Limitations and open questions

- The check proves only shape and control letter; it does not prove that the
  Spanish authorities issued the number.
- K/L/M special NIFs and legacy 10-character NIEs are not covered; decide
  whether they need separate patterns or handling.
- The context requirement is new for this pattern. Official sources checked
  on 2026-12-26 (Ministerio del Interior, AEAT, BOE) define format, holders and
  the control letter only and do not address whether a label or nearby context
  is needed. The context requirement is a detector design choice pending
  maintainer confirmation. Add printed separator forms only if an official
  source shows them.
- Only contiguous values are detected; the earlier permissive separated form
  is no longer accepted.

## Europe — ITALIAN_FISCAL_CODE (codice fiscale)

Status: implemented in the 2026-12-25 batch (`ITALIAN_FISCAL_CODE`,
`validateItalianFiscalCode`); not yet released. The pattern, validator and 127
synthetic tests are in `packages/core/src/patterns/international.ts`,
`packages/core/src/validators/index.ts` and
`packages/core/tests/italian-fiscal-code-pattern.test.ts`.

### Primary sources

- Agenzia delle Entrate, "Codice fiscale e tessera sanitaria — risposte alle
  domande più frequenti":
  <https://www.agenziaentrate.gov.it/portale/codice-fiscale-e-tessera-sanitaria/risposte-alle-domande-piu-frequenti>
- Agenzia delle Entrate, "Che cos'è il codice fiscale" (updated 20 October
  2026):
  <https://www.agenziaentrate.gov.it/portale/codice-fiscale-e-tessera-sanitaria/che-cos->
- Agenzia delle Entrate, omocodia guide (2026):
  <https://www.agenziaentrate.gov.it/portale/documents/20143/9611273/FolderOmocodia_2026.pdf/ef418b5e-7a8a-ed43-12ff-59558ed1c63b>
- Agenzia delle Entrate, audizione del Direttore dell'Agenzia delle Entrate
  (10 February 2016), "Codice Fiscale e Omocodie", section 2 (repeats article
  6 wording on substitutions starting from the right):
  <https://www.agenziaentrate.gov.it/portale/documents/20143/318757/Audizione%2Bdel%2BDirettore%2Bdell%27Agenzia%2Bdelle%2BEntrate%2B10%2B02%2B2016_Audizione%2B-%2BCodice%2BFiscale%2Be%2BOmocodie%2B-%2B10%2Bfeb%2B2016%2Bdf.pdf/202e5395-f622-62e5-219a-7ce894d538a4>
- D.M. 23 December 1976, Gazzetta Ufficiale 29 December 1976 n. 345
  supplement (PDF):
  <https://www.gazzettaufficiale.it/eli/gu/1976/12/29/345/so/0/sg/pdf>
- D.M. 23 December 1976, articles 2-10 (including the article 6 omocodia table
  and the article 7 control-character tables), Gazzetta Ufficiale:
  <https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.codiceRedazionale=099A3188&art.dataPubblicazioneGazzetta=1999-04-27&art.flagTipoArticolo=6&art.idArticolo=1&art.idGruppo=0&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.progressivo=0&art.versione=1>

### Confirmed rules from the sources

- Ordinary codice fiscale: 16 characters: 3 surname letters, 3 name letters,
  2-digit birth year, month letter (`ABCDEHLMPRST` for January to December),
  2-digit day, a 4-character place code (letter plus 3 digits) and a final
  check letter.
- Day code is 01-31 for male and 41-71 for female (add 40).
- Check character: sum the values of positions 1, 3, ..., 15 with the
  odd-position table and positions 2, 4, ..., 14 with the even-position table
  from D.M. article 7; map the sum modulo 26 to A-Z. Article 7 defines the
  sixteenth character as the control of the exact transcription of the first
  fifteen characters, so the tables apply to the characters as written,
  including omocodia letters.
- Omocodia: D.M. article 6 (and the 2026 Agenzia guide) gives the substitution
  table for the seven numeric characters (year positions 7-8, day positions
  10-11, place digits positions 13-15): `0→L, 1→M, 2→N, 3→P, 4→Q, 5→R, 6→S,
  7→T, 8→U, 9→V`. The shape is
  `[A-Z]{6}[0-9LMNPQRSTUV]{2}[A-Z][0-9LMNPQRSTUV]{2}[A-Z][0-9LMNPQRSTUV]{3}[A-Z]`.
  D.M. article 6 says the substitutions are made "a partire da quella di
  destra" (starting from the rightmost digit). The 2026-12-26 check of D.M.
  article 6, the Agenzia FAQ, the 2026 guide and the 2016 audizione found no
  official statement that non-progressive subsets are invalid or must be
  rejected. This remains an open question below.
- 11-digit numeric codes: D.M. article 10 defines the provisional numeric code
  for natural persons with the same structure as article 8: seven serial
  digits, three office digits, and an eleventh numeric check digit calculated
  with the article 9 numeric algorithm (add the odd-position digits, double
  each even-position digit and sum its digits, total the two sums, subtract
  the units digit from 10). This is not the alphanumeric article 7 check
  character. The 2026-12-24 design statement that provisional codes use the DM
  check-character rule was corrected on 2026-12-25. The same 11-digit shape
  is also the article 8 code for subjects other than natural persons.
- Agenzia guidance states that codes generated by third-party software do not
  by themselves have fiscal value; validation proves formal correctness only.

### Implemented validator behaviour

- `validateItalianFiscalCode` accepts only the 16-character personal
  alphanumeric form (ordinary or omocodia), after uppercasing. It validates
  the month letter, day/sex code ranges, a real calendar date and the article
  7 check letter over the first fifteen characters as written. It returns
  only `true` or `false`.
- Date checks subtract 40 from day codes 41-71. Leap-day handling treats the
  two-digit year as 2000 + YY: 29 February is accepted when YY is divisible by
  4 (including 00, i.e. 2000) and rejected otherwise. The 1900/2100 ambiguity
  is recorded below.
- Omocodia letters in the seven numeric positions are decoded for the date
  check (year and day); the place code is checked syntactically only and is
  not matched against a municipality or foreign-state list. Any subset of the
  seven positions is accepted when the table letters, decoded date and check
  letter pass; the validator does not enforce right-to-left progression from
  article 6 ("a partire da quella di destra"). This is recorded as an open
  question below.
- The `ITALIAN_FISCAL_CODE` regex accepts ordinary and omocodia shapes
  contiguously and case-insensitively, with guards against longer tokens and
  separator-plus-digit continuations. Spaces, hyphens, dots, line breaks and
  inserted whitespace inside the code are rejected.
- Detection requires `codice fiscale`, `fiscal code`, `Agenzia delle Entrate`,
  `Italian`, `Italy`, `Italia` or an uppercase `CF` label in the context.
  Lowercase `cf` is not accepted as a label. The context requirement and
  uppercase-CF rule are new behaviour from the earlier permissive pattern.
- The 11-digit provisional numeric fiscal code is not covered by this pattern
  or validator.

### Synthetic test plan (implemented)

- 127 synthetic tests in `packages/core/tests/italian-fiscal-code-pattern.test.ts`:
  all 12 month letters, male and female day boundaries 01, 31, 41 and 71,
  leap days in 2000, 2004 and 2024, every omocodia substitution position and
  every digit-to-letter mapping, progressive omocodia levels 1-7 including a
  2024 leap-day code, non-progressive acceptance pending the open question,
  lowercase acceptance and ordinary codes.
- Reject wrong check letters, a check letter computed over decoded digits
  instead of the omocodia letters as written, invalid month letters, 31 April,
  30 February, 29 February in non-leap years, omocodia-encoded 31 April and
  29 February in non-leap 2023 with valid checks over the omocodia letters, day
  codes 00, 32, 40, 72 and 99, 15/17 characters, invalid omocodia letters,
  letters in place-code letter position, separators, dots, line breaks and
  empty values.
- Context matrix (codice fiscale, fiscal code, Agenzia delle Entrate,
  Italian, Italy, Italia, uppercase CF), negative context (no keyword,
  lowercase cf, Italianize, fiscale alone), multiple values, punctuation,
  line breaks, boundary guards, redaction, `government` category availability
  and a bounded 2,000/8,000 relative-scaling check. All fixtures are
  synthetic; no official examples are used.

### Limitations and open questions

- The check proves only shape, calendar date, omocodia mapping and check
  letter; it does not prove that the Agenzia delle Entrate issued the code.
- The two-digit year does not encode the century. Using 2000 + YY accepts a
  29 February in `00` (valid for 2000, invalid for 1900 or 2100) and cannot
  distinguish those centuries.
- The place code is checked syntactically only; no municipality or foreign
  state list is embedded.
- The 11-digit provisional numeric code (D.M. articles 8-10) is not
  implemented; its shape is also used for codes of subjects other than
  natural persons, so a separate, context-gated pattern needs a maintainer
  scope decision.
- The context requirement, uppercase-CF rule, rejection of separators and
  lowercase acceptance are behaviour choices; confirm with maintainers.
- Omocodia support follows D.M. article 6; its scope in this first hardening
  change still needs maintainer confirmation. D.M. article 6 says substitutions
  start from the rightmost digit; official sources checked on 2026-12-26 state
  that order but do not explicitly invalidate non-progressive subsets. The
  validator accepts any subset of the seven positions and does not enforce
  right-to-left progression. This remains an open question.

### Open questions for the Italy implementation (carried forward unchanged)

- Should omocodia codes be supported in the first hardening change, or should
  ordinary 16-character validation land first?
- Are 11-digit provisional numeric codes in scope; if so, as a separate
  pattern or a separately gated branch?
- How should the two-digit year `00` century ambiguity be treated for 29
  February, and is the check letter computed over omocodia letters as written?
- Should the pattern keep accepting lowercase, and should context be mandatory?
- Is syntactic place-code validation sufficient, or is an official and
  maintainable municipality/state list required?
- Does `ITALIAN_FISCAL_CODE` need to distinguish ordinary, omocodia and
  provisional codes in metadata, placeholders or reporting?

The 2026-12-25 implementation follows D.M. articles 2-7 for the ordinary and
omocodia 16-character form. These choices remain open for maintainer
confirmation.

New question recorded 2026-12-25 (additional to the six above): should
`validateItalianFiscalCode` reject omocodia combinations that do not progress
from the rightmost digit in the order 15, 14, 13, 11, 10, 8, 7, as D.M.
article 6's "a partire da quella di destra" suggests, or continue accepting
any subset of the seven numeric positions whose letters, decoded date and
check letter are valid? Official sources checked on 2026-12-26 do not
explicitly settle whether non-progressive subsets are invalid; the question
remains for the maintainer. The current implementation accepts any subset.

## Europe — BULGARIAN_PERSONAL_NUMBER (ЕГН / EGN)

Status: implemented in the 2026-12-25 batch (`BULGARIAN_PERSONAL_NUMBER`,
`validateBulgarianEGN`); not yet released. The pattern, validator and 123
synthetic tests are in
`packages/core/src/patterns/international/eastern-europe.ts`,
`packages/core/src/validators/index.ts` and
`packages/core/tests/bulgarian-egn-pattern.test.ts`. Eastern Europe is part of
this workspace's Europe ownership area.

### Primary sources

- GRAO (General Directorate "Civil Registration and Administrative Services"),
  Ordinance No. RD-02-20-9 of 21 May 2012 for the functioning of the Unified
  Civil Registration System, article 104 (consolidated text, in force
  21 February 2025): <https://www.grao.bg/normact/NaredbaFunkcESGR.pdf>
- GRAO election information page (EGN check-digit weights and date coding):
  <https://www.grao.bg/elections/InfoTerms.cshtml?Print=True>

### Confirmed rules

- An EGN has ten digits: positions 1-6 encode the birth date YYMMDD, positions
  7-9 are a three-digit serial from 000 to 999, and position 10 is a check
  digit. The ninth digit also encodes sex (even for men, odd for women).
- The month has 20 added for persons born up to and including 31 December
  1899, is unchanged for 1900-1999, and has 40 added for births from 2000 to
  2099. Article 104(3) gives no lower bound or century for the +20 group; the
  GRAO election page says before 1 January 1900. The 1800-1899 projection is
  not stated in any official source (checked 2026-12-26).
- The encoded date must be a real Gregorian date, including leap years.
- Check digit: weights 2, 4, 8, 5, 10, 9, 7, 3, 6 on the first nine digits;
  divide the weighted sum by 11; the remainder is the check digit, and a
  remainder of 10 gives check digit 0 (remainder 0 also gives 0).

### Implemented validator behaviour

- `validateBulgarianEGN` requires exactly ten contiguous digits, decodes the
  three month-offset ranges (21-32 projected to 1800-1899, 01-12 to
  1900-1999, 41-52 to 2000-2099), checks the real calendar date and verifies
  the article 104 check digit `(sum % 11) % 10`. It returns only `true` or
  `false`.
- Invalid month codes (00, 13-20, 33-40, 53-99), invalid days (00, 32,
  31 April, 30 February, 29 February in 1800 and 1900) are rejected even when
  the check digit is valid.
- Serial parity is not checked against a sex value because the EGN carries
  the only sex indication; both parities are accepted when the checksum
  passes.
- The `BULGARIAN_PERSONAL_NUMBER` regex accepts ten contiguous digits with
  guards against longer digit runs and separator-plus-digit continuations;
  line breaks and separators are rejected.
- Detection requires EGN, егн, Bulgarian/Bulgaria, България, a Bulgarian
  registry-name phrase (`Единен граждански номер`) or GRAO context. The
  earlier generic `personal number` phrase is no longer accepted on its own
  (behaviour change).

### Synthetic test plan (implemented)

- 123 synthetic tests in `packages/core/tests/bulgarian-egn-pattern.test.ts`:
  all 12 months in each of the 1800s, 1900s and 2000s encodings, century
  boundaries 1800/1899/1900/1999/2000/2099, leap days in 1896, 1904, 2000 and
  2004, check digit zero for remainder 0 and remainder 10, both ninth-digit
  parities, and ordinary synthetic values.
- Reject wrong check digits, changed digits, adjacent transposition, invalid
  dates with valid check digits (31 April, 30 February, 29 February in 1800
  and 1900, day 00/32, months 00, 13, 20, 33, 40, 53), 9/11 digits, letters,
  separators, dots, line breaks and empty values.
- Context matrix (EGN, егн, Bulgarian, Bulgaria, България, full registry name,
  GRAO), negative context (no keyword, generic personal number, EGN substring
  inside a word), multiple values, punctuation, line breaks, boundary guards,
  redaction, `government` category availability and a bounded 2,000/8,000
  relative-scaling check. All fixtures are synthetic; no official examples
  are used.

### Limitations and open questions

- The check proves only shape, encoded date and check digit; it does not prove
  that GRAO issued the EGN.
- The official text applies month +20 to persons born up to and including
  31 December 1899 and gives no lower bound or century; this validator projects
  those codes to 1800-1899 for calendar checks. Official sources do not settle
  the projection (checked 2026-12-26); it remains a maintainer decision.
- Region/serial ranges and sex parity are not validated beyond the checksum.
- Only contiguous ten-digit forms are covered; separators and line breaks are
  rejected.
- The tightened Bulgarian/EGN context (removing generic `personal number`)
  needs maintainer confirmation.

## Europe — HUNGARIAN_TAX_ID (adóazonosító jel)

Status: implemented on the active branch in the 2026-12-27 batch
(`HUNGARIAN_TAX_ID`, `validateHungarianTaxId`), with 83 synthetic tests in
`packages/core/tests/hungarian-tax-id-pattern.test.ts`; not yet released. The
pattern and validator are in
`packages/core/src/patterns/international/eastern-europe.ts` and
`packages/core/src/validators/index.ts`; the validator is exported from
`@openredaction/core`. The 2026-12-26 design is implemented without enforcing
a birth-date range.

### Primary sources

- Act XX of 1996 on identification methods replacing the personal
  identification number and the use of identification codes (1996. évi XX.
  törvény a személyazonosító jel helyébe lépő azonosítási módokról és az
  azonosító kódok használatáról), Annex 1 (adóazonosító jel), points 1-3:
  <https://njt.hu/jogszabaly/1996-20-00-00>
- Same Act, consolidated text current 1 October 2026:
  <https://njt.jog.gov.hu/jogszabaly/1996-20-00-00>

### Confirmed rules

- The adóazonosító jel is a ten-digit number.
- Digit 1 is the constant 8.
- Digits 2-6 are the number of days between the person's birth date and
  1 January 1867.
- Digits 7-9 are a randomly generated serial number.
- Digit 10 is a check digit. Multiply each of digits 1-9 by its position
  (1..9), sum the products, divide by 11, and take the remainder; the
  remainder is digit 10.
- If the remainder is 10, the number is not issued (Annex 1 point 3, second
  sentence). Such a first-nine value can never have a valid check digit.
- The Annex publishes no birth-date range, day-0 convention, lower or upper
  bound, sex rule, region rule or citizenship rule for digits 2-6.

### Implemented validator behaviour

- Accepts exactly ten contiguous ASCII digits and rejects separators, spaces
  and line breaks; the Act publishes only the ten-digit form.
- Rejects a first digit other than 8.
- Computes `sum(position × digit)` for positions 1-9 and takes modulo 11 in the
  private, unexported helper `hungarianTaxIdCheckDigit`.
  - If the remainder is 10, rejects.
  - Otherwise requires digit 10 to equal the remainder.
- Does not validate digits 2-6 as a real date or a day count. No official
  range or convention exists; any 5-digit value is accepted structurally.
- The regex uses boundary guards so it does not capture ten digits inside a
  longer digit run or a hyphen/space/digit continuation.
- Keeps the existing context terms (`hungar`, `magyar`, `adó`, `tax`,
  `adóazonosító`) and adds `adóigazolvány`, `NAV` and `Nemzeti Adó- és
  Vámhivatal`. The broad `adó` term still matches `adószám` (a different,
  11-digit tax number) and generic `tax`; this is recorded as a documented
  limitation for maintainer review.
- The validator returns only `true` or `false`; the formula helper stays
  private and unexported.

### Synthetic test plan (implemented)

Implemented as 83 synthetic tests in
`packages/core/tests/hungarian-tax-id-pattern.test.ts`:

- Generate synthetic valid values with check digit 0-9, including check digit
  0 and first digit 8.
- Reject first digit not 8 (0-7, 9), wrong check digit, single-digit changes
  and adjacent transposition.
- Reject a first-nine value whose weighted sum leaves remainder 10, including
  with each possible check digit (for example the synthetic first-nine
  `810000000`, sum 10, remainder 10).
- Accept structurally plausible digits 2-6 without a date check (no range
  rule), including `00000`; do not add an invented date range.
- Reject 9/11 digits, letters, separators, dots, CR/LF/U+2028/U+2029 line
  breaks, empty value and captures inside longer digit runs; apply the
  boundary guards consistently for hyphen/space-plus-digit continuations.
- Context matrix: `adóazonosító jel`, `adóazonosító szám`, `adóazonosító`,
  `adóigazolvány`, `NAV`, `Nemzeti Adó- és Vámhivatal`, `Hungarian tax`,
  `Hungary tax`, `magyar adó`, and negative context without a keyword; record
  current `adószám` and generic `tax` behaviour.
- Redaction, opt-in `government` category availability, multiple values,
  punctuation, line breaks and a bounded 2,000/8,000 relative-scaling check
  (256 MiB heap, 30 s timeout; no absolute timings).
- All fixtures synthetic; no official examples are available or used.

### Limitations and open questions

- The check proves only length, constant first digit and the weighted mod-11
  relation; it does not prove that NAV issued the number.
- The Annex defines digits 2-6 as days since 1 January 1867 but gives no
  usable date range or day-0 convention; the implementation leaves digits 2-6
  unchecked. Confirm this conservative choice with maintainers.
- The existing context matches `adószám` (a different tax identifier) and
  generic `tax`; this is kept and pending maintainer review.
- Only contiguous ten-digit values are covered. International patterns are
  opt-in via patterns/categories and are not in the default pattern set.

## Europe — RUSSIAN_SNILS (СНИЛС)

Status: implemented on the active branch in the 2026-12-27 batch
(`RUSSIAN_SNILS`, `validateRussianSNILS`), with 92 synthetic tests in
`packages/core/tests/russian-snils-pattern.test.ts`; not yet released. The
pattern and validator are in
`packages/core/src/patterns/international/eastern-europe.ts` and
`packages/core/src/validators/index.ts`; the validator is exported from
`@openredaction/core`. The 2026-12-26 design is implemented with the
low-number threshold as a documented design choice.

### Primary sources

- PFR (Pension Fund of Russia), information message of 21 February 2013,
  Annex approved 28 January 2013, section 8 (SNILS check-number algorithm):
  <https://www.consultant.ru/document/cons_doc_LAW_142584/1d9155a863a5949b14b95ecbb536aa84856a2a2e/>
- ESKS (Gosuslugi), "Валидация" (SNILS validation steps and all-zero
  exclusion):
  <https://info.gosuslugi.ru/articles/%D0%92%D0%B0%D0%BB%D0%B8%D0%B4%D0%B0%D1%86%D0%B8%D1%8F>
- SFR Order No. 1462 of 17 November 2025 (registered with the Ministry of
  Justice on 18 December 2025, No. 84665), section 33 (formats):
  <https://sfr.gov.ru/order/individual_records/~12288>
- SFR Order No. 1463 of 17 November 2025 (registered 18 December 2025,
  No. 84664), verification table (check digits must follow the SNILS
  check-number algorithm):
  <https://sfr.gov.ru/order/individual_records/~12285>

### Confirmed rules

- A SNILS has 11 digits. Current SFR Order No. 1462 section 33 publishes two
  formats: `XXX-XXX-XXX-XX` and `XXX-XXX-XXX XX`.
- For numbers greater than `001-001-998`, digits 10-11 are the check number.
  Multiply digits 1-9 from left to right by weights 9, 8, 7, 6, 5, 4, 3, 2, 1.
- If the weighted sum is below 100, the check number is the sum (formatted as
  two digits, 00-99).
- If the sum is 100 or more, take the sum modulo 101; a remainder of 100 maps
  to 00. The PFR 2013 examples state 99 → 99, 100 → 00, 101 → 00 and
  102 → 01.
- The 2013 PFR annex says the check is performed only for numbers greater than
  `001-001-998`.
- ESKS item 3 notes that the all-zero value `000-000-000 00` formally passes
  and must be excluded; item 5 repeats the weights 9, 8, 7, 6, 5, 4, 3, 2, 1
  (left to right) and the check-number branches.
- No official source found on 2026-12-26 supports a "three identical
  consecutive digits" prohibition. That claim appears only in non-official
  sources and must not be enforced.
- The first nine digits have no published date, region, gender or other
  structure; only the check number applies.

### Implemented validator behaviour

- Accepts only the two official layouts: `XXX-XXX-XXX-XX` and
  `XXX-XXX-XXX XX` (single ASCII hyphen in positions 4 and 8, then one ASCII
  hyphen or one ASCII space before the last two digits). Rejects compact
  11-digit, tab, newline, double-space, NBSP and partial-grouping forms.
- Rejects `000-000-000-00` and `000-000-000 00`.
- Parses the numeric value of digits 1-9. If it is at or below `001-001-998`
  (numeric value ≤ 1,001,998), skips the check-digit comparison. Otherwise
  computes the check number in the private, unexported helper
  `russianSnilsCheckNumber` and requires digits 10-11 to equal it.
- The check-number helper stays private and unexported; validation returns
  only `true` or `false`.
- Does not enforce the "three identical consecutive digits" rule.
- The regex uses boundary guards so the pattern does not capture inside
  longer digit runs or accept separator-plus-digit continuations.
- Context: keeps `russia`, `russian`, `snils`, `снилс`, `pension`,
  `пенсионный`; adds `страховой номер`, `ПФР`, `СФР`, `ЕФС-1` and
  `индивидуальный лицевой счёт` (also `счет` without ё). A bare 11-digit
  number without context is not detected.

### Synthetic test plan (implemented)

Implemented as 92 synthetic tests in
`packages/core/tests/russian-snils-pattern.test.ts`:

- Generate synthetic valid values for each check-number branch: sum < 100,
  sum = 100 (00), sum = 101 (00), sum > 101 with remainder 100 (00), and
  ordinary remainders. Do not use the official PFR/ESKS example
  `112-233-445 95` as a fixture.
- Valid values in both layouts (`XXX-XXX-XXX-XX` and `XXX-XXX-XXX XX`);
  invalid compact, tab, newline, double-space, NBSP and partial grouping.
- Low-number threshold: a number ≤ `001-001-998` with non-matching check
  digits is accepted (for example a synthetic low nine-digit body with any
  two check digits); the all-zero value is rejected even though it is below the
  threshold.
- Reject wrong check digits, single-digit changes and adjacent transpositions
  above the threshold; reject 10/12 digits, letters, empty input, captures in
  longer digit runs and separator-plus-digit continuations.
- Include a checksum-valid synthetic number containing three identical
  consecutive digits and assert acceptance, locking the non-enforcement of the
  unofficial rule.
- Context matrix, negative context, multiple values, punctuation, line breaks,
  redaction, opt-in `government` category availability and a bounded
  2,000/8,000 relative-scaling check (256 MiB heap, 30 s timeout; no absolute
  timings).
- All fixtures synthetic.

### Limitations and open questions

- The check proves only layout, non-all-zero and (above the threshold) the
  check number; it does not prove that the SFR issued the SNILS.
- The threshold `> 001-001-998` appears in the 2013 PFR information message
  but not in the current ESKS page or 2025 SFR orders. Skipping the check for
  low numbers follows the 2013 rule; this design choice is kept and pending
  maintainer confirmation.
- The "three identical consecutive digits" rule is not official and is not
  enforced.
- Only the exact all-zero value `000-000-000 00` is rejected; a zero
  first-nine body with non-zero check digits falls below the threshold and is
  accepted (documented edge).
- The first nine digits have no published semantics.
- Only the two official layouts are covered. International patterns are
  opt-in via patterns/categories and are not in the default pattern set.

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
