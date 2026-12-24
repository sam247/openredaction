---
"@openredaction/core": patch
---

Harden Dutch BSN, Polish PESEL and Spanish NIF/NIE detection with official
checksum validation, PESEL birth-date validation, exact contiguous formats,
boundary guards and context checks. Export `validateDutchBSN`,
`validatePolishPESEL` and `validateSpanishDNI`.

- `DUTCH_BSN`: enforce nine digits and the 11-proof; allow leading zeros as
  stated by official Dutch guidance and reject a `000` prefix.
- `POLISH_PESEL`: enforce eleven digits, the 1-3-7-9 checksum, valid calendar
  dates and the century month offsets.
- `SPANISH_DNI`: enforce contiguous DNI (`8 digits + letter`) and NIE
  (`X/Y/Z + 7 digits + letter`) formats, the mod-23 letter and X/Y/Z mapping.
