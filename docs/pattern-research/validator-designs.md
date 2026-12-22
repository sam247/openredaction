# Validator designs and synthetic test plans

Design notes for identifier validators in the OpenRedaction pattern coverage
workspace. Each section records the primary sources checked, the confirmed
rules, the proposed validator and regex behaviour, the synthetic test plan, and
open questions. Implementation status is recorded in the session log and the
handover.

Sources were consulted on 2026-12-22. No real personal identifiers are used in
this document or in tests.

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

Status: design started 2026-12-22; no implementation yet. Owned by this agent
after the region split confirmed on 2026-12-22.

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
  should not be detected as real IdNr values.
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
  concept must not be used for test or real transmissions; they must not be
  used as test fixtures. New synthetic IDs must be generated for tests.
- ELSTER requires that a failed check-digit calculation must not reveal the
  correct check digit in an external error message. The validator returns only
  a boolean and never exposes a computed check digit.
- The BZSt sample letter prints the IdNr in groups of 2-3-3-3 digits separated
  by spaces (`99 999 999 999`). Contiguous 11-digit forms are also common.

### Validator design draft

- Normalise inline spaces and non-breaking spaces for the grouped form; do not
  join across line breaks. Reject any non-digit character other than inline
  separators between the official groups.
- Require exactly 11 digits after normalisation; reject a leading `0`; apply
  the frequency rule and the no-three-consecutive-equal-digits rule.
- Compute the check digit over positions 1-10 with the ELSTER algorithm and
  compare with position 11. Return only `true`/`false`.
- Detection requires German/tax context such as `steuer`, `steuer-id`,
  `steueridentifikationsnummer`, `idnr`, `identifikationsnummer`, `finanzamt`,
  `elster`, `bzst`, `lohnsteuer`, `german`, `deutschland` or `tax`. This avoids
  treating arbitrary 11-digit numbers as personal identifiers.
- Regex must accept contiguous 11 digits and grouped 2-3-3-3 digits, with
  boundary guards that prevent partial captures inside longer digit runs or
  after concatenating adjacent groups. Keep the pattern linear and bounded.

### Synthetic test plan

- Generate synthetic valid IdNr values from the formula: double-digit and
  triple-digit cases, all with first digit 1-9 and no three consecutive equal
  digits. Never copy the ELSTER/ITZ example values into fixtures.
- Reject test IDs with leading zero; reject leading zeros generally.
- Reject wrong check digits (including single-digit changes and adjacent
  transpositions across the body), two repeated digits, one digit appearing four
  times, and three equal consecutive digits.
- Accept contiguous, spaced 2-3-3-3 and NBSP grouped forms; reject line-crossing
  groups, hyphen/dot variants unless confirmed as official, and values with
  extra digits or letters.
- Verify context gating in German and English, and reject `steuernummer`-only
  ambiguity unless the IdNr structure and context are both present.
- Add bounded relative-scaling tests for many 11-digit candidates and grouped
  candidates, using 256 MiB heap and 30 s timeout verification. Do not change
  overlap logic or duplicate the Testing & Research Agent's resource baseline.
- Update existing tests that use non-valid placeholder IdNr values only if
  maintainers approve replacing fixtures; do not weaken unrelated tests.

### Open questions before implementation

- Confirm whether any legitimate non-test IdNr can start with `0` (ELSTER says
  leading zeros are only for test IDs).
- Confirm whether hyphens or dots are officially printed as group separators
  (the BZSt sample uses spaces only).
- Confirm the context keyword set with maintainers, especially whether
  `Steuernummer` alone should never unlock the pattern.
- Check whether existing `GERMAN_TAX_ID` tests or docs need fixture updates
  before checksum enforcement, pending maintainer direction.

## Europe — FRENCH_SOCIAL_SECURITY (NIR / numéro de sécurité sociale)

Status: design started 2026-12-22; no implementation yet. Owned by this agent
after the region split confirmed on 2026-12-22.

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
  divided by 97:
  `key = 97 - (N mod 97)`, written on two digits (`01` to `97`).
  For Corsica, replace `A` or `B` with `0`, subtract `1,000,000` for `A` or
  `2,000,000` for `B`, then take the remainder. This is equivalent to treating
  `2A` as `19` and `2B` as `18` in the 13-digit number.
- The INSEE XML documentation gives worked examples: `278112B050002` with key
  `86`, `1211277131232` with key `50`, and `1510246102043` with key `25`.
  These were checked against the formula; they are documentation examples, not
  detection fixtures.
- INSEE advises applications to treat the NIR as an opaque identifier rather
  than inferring personal characteristics from its structure. Sources also
  describe special month codes (for example 20-99 or 31-42/62/63 in different
  official or administrative references).

### Validator design draft

- Require the full 15-character NIR with key. Do not validate a bare
  13-character body because the key is the main false-positive control and is
  present on official documents.
- Normalise inline spaces and hyphens used between groups (official example
  `1 21 12 77 131 232 - 50`; common printed form
  `1 85 05 75 123 456 78`). Support contiguous 15-character input. Do not join
  across line breaks. Reject letters other than `2A`/`2B` Corsica codes in the
  department field unless following the INSEE schema's `[0-9AB]` allowance is
  preferred; record the choice before implementation.
- Compute the key using the INSEE formula with the Corsica adjustment and
  compare with the final two digits. Enforce the INSEE XML shape
  `[0-9]{6}[0-9AB][0-9]{8}`; do not reject special month codes, historical
  commune codes or extension codes that valid NIRs can contain.
- Treat sex digit and department semantics as open questions. INSEE's formal
  XML type allows any digit in position 1; official descriptions use 1/2, and
  some administrative sources describe provisional numbers with other leading
  digits. Do not impose `^[12]` without confirming the treatment of provisional
  or special NIRs.
- Detection regex should support contiguous and spaced grouped forms with
  boundary guards against capturing inside longer digit runs or joining groups
  across line breaks. Because the key already rejects about 96% of arbitrary
  15-digit strings, context can be optional; test false positives against other
  15-digit identifiers before deciding whether to require French/social-security
  context.
- Never return the correct key from a failed validation to an external caller;
  the validator returns only a boolean.

### Synthetic test plan

- Build synthetic 13-character bodies with valid keys using a helper and the
  INSEE formula; include at least one Corsica `2A` and one `2B` case, one
  overseas department (97x/98x), one foreign-born (99x), and a special month
  code.
- Verify the formula against INSEE's published documentation examples
  (`278112B050002`/86, `1211277131232`/50, `1510246102043`/25) as a developer
  check, not as detection fixtures.
- Reject a wrong key, key `00`, misplaced key, wrong length, invalid character
  positions, and non-2A/2B letter placements as decided above.
- Test formatting: contiguous, spaces, NBSP, hyphen before the key, official
  grouped example shape, parentheses, punctuation, line breaks and multiple
  numbers in one text.
- Test boundaries: adjacent letters/digits, 16+ digit runs, partial captures,
  and separation from other long numbers (for example IBAN digit runs).
- Test context/no-context behaviour and a near-match corpus of 15-digit numbers
  with invalid keys to verify the key check reduces false positives.
- Add bounded relative-scaling tests on many near-matching candidates, verified
  in a 256 MiB heap / 30 s timeout process; do not change overlap logic or
  duplicate the testing agent's resource baseline.

### Open questions before implementation

- Are provisional NIRs with leading digits other than 1/2 issued, and which
  official source defines them? Should they be detected?
- Which special month codes must be accepted? INSEE's XML schema allows any
  digits; the design leaves month values unvalidated.
- Should department letters be limited to `2A`/`2B` or follow the INSEE XML
  pattern `[0-9AB]` literally?
- Should detection require French/social-security context, or rely on the
  mod-97 key with optional confidence boosting?
- Confirm existing `FRENCH_SOCIAL_SECURITY` fixtures that must be updated when
  checksum enforcement replaces the current permissive validator.
