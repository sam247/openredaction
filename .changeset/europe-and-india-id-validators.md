---
"@openredaction/core": patch
---

Add German tax ID and French social security validators, and add Indian EPIC,
driving licence, passport, ABHA and UAN detection with validators.

- `GERMAN_TAX_ID`: enforce the ELSTER check digit, 11-digit shape, no leading
  zero, one repeated or tripled digit in the first 10 digits, no three equal
  consecutive digits, and grouped 2-3-3-3 or contiguous forms with German/tax
  context.
- `FRENCH_SOCIAL_SECURITY`: enforce the full 15-character NIR shape and
  mod-97 key with the Corsica adjustment, accepting contiguous or grouped
  forms with French/social-security context.
- Add `INDIAN_EPIC` (`validateIndianEPIC`), `INDIAN_DRIVING_LICENSE`
  (`validateIndianDrivingLicense`), `INDIAN_PASSPORT` (`validateIndianPassport`),
  `INDIAN_ABHA` (`validateIndianABHA`) and `INDIAN_UAN` (`validateIndianUAN`)
  with structural validation and context gating where official checksum or
  format specifications are not published.
